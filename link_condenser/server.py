#!/usr/bin/env python3
"""Local server for Link Condenser.

Serves the page and fetches a preview image for each link, which a browser page can't do by itself:
other sites don't allow it (CORS), and the Claude artifact viewer blocks it completely.

    python3 server.py            # then open http://127.0.0.1:8000/

Safety:
- Listens on 127.0.0.1 only.
- Fetches public web addresses only: private, loopback and link-local addresses are refused,
  checked again at every redirect.
- Refuses links that could act on an account or report a click (unsubscribe, confirm, login,
  tracking, tokens...), so building previews never unsubscribes you or confirms anything.
- Sends no cookies and no personal details; a generic user agent.
- Caps page and image sizes and time per request; images are served only by IDs this server issued.
Python 3.9+, standard library only.
"""
from __future__ import annotations

import argparse
import ipaddress
import json
import os
import re
import socket
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
import uuid
from collections import OrderedDict
from html.parser import HTMLParser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.abspath(__file__))
USER_AGENT = "Mozilla/5.0 (compatible; LinkCondenserPreview/1.0)"
TIMEOUT = 8
MAX_HTML = 1_500_000
MAX_IMAGE = 5_000_000
MAX_REDIRECTS = 5
# Tests set this to reach a fixture site on localhost. Never set it otherwise.
ALLOW_PRIVATE = os.environ.get("LINK_CONDENSER_ALLOW_PRIVATE") == "1"

ACTION = re.compile(
    r"(unsubscrib|optout|opt-out|confirm|verif|activat|validat|rsvp|accept|decline|approve|reject|vote|"
    r"log-?in|sign-?in|log-?out|sign-?out|password|reset|delete|remove|cancel|track|click|redirect|"
    r"token=|auth|magic|one-?click|preferences|manage)",
    re.I,
)
IMAGE_TYPES = {"image/jpeg", "image/png", "image/gif", "image/webp", "image/avif"}
YOUTUBE_ID = re.compile(r"(?:youtube\.com/(?:watch\?(?:.*&)?v=|shorts/|live/|embed/)|youtu\.be/)([\w-]{6,})")


class Blocked(Exception):
    """The address may not be fetched."""


def check_url(url: str) -> urllib.parse.SplitResult:
    parts = urllib.parse.urlsplit(url)
    if parts.scheme not in ("http", "https") or not parts.hostname:
        raise Blocked("not a web address")
    if ACTION.search(parts.path + "?" + parts.query):
        raise Blocked("could act on an account or report a click")
    if parts.username or parts.password:
        raise Blocked("address carries a login")
    port = parts.port or (443 if parts.scheme == "https" else 80)
    try:
        infos = socket.getaddrinfo(parts.hostname, port, proto=socket.IPPROTO_TCP)
    except socket.gaierror as e:
        raise Blocked("host not found") from e
    for info in infos:
        ip = ipaddress.ip_address(info[4][0].split("%")[0])
        if not ALLOW_PRIVATE and not ip.is_global:
            raise Blocked("private or local address")
    return parts


class _NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):  # handle redirects ourselves, re-checking each hop
        return None


_opener = urllib.request.build_opener(_NoRedirect)


def fetch(url: str, accept: str, limit: int) -> tuple[str, str, bytes]:
    """GET url (following safe redirects). Returns (final_url, content_type, body)."""
    for _ in range(MAX_REDIRECTS + 1):
        check_url(url)
        req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": accept, "Accept-Language": "en"})
        try:
            resp = _opener.open(req, timeout=TIMEOUT)
        except urllib.error.HTTPError as e:
            if e.code in (301, 302, 303, 307, 308) and e.headers.get("Location"):
                url = urllib.parse.urljoin(url, e.headers["Location"])
                continue
            raise
        with resp:
            ctype = (resp.headers.get("Content-Type") or "").split(";")[0].strip().lower()
            charset = resp.headers.get_content_charset() or ""
            body = resp.read(limit + 1)
            if len(body) > limit:
                if ctype.startswith("image/"):
                    raise Blocked("image too large")
                body = body[:limit]  # a page's <head> is near the top; a cut page is fine
            return resp.geturl(), ctype + (";" + charset if charset else ""), body
    raise Blocked("too many redirects")


class _MetaParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.meta: dict[str, str] = {}
        self.links: dict[str, str] = {}
        self.title = ""
        self._in_title = False

    def handle_starttag(self, tag, attrs):
        a = {k.lower(): (v or "") for k, v in attrs}
        if tag == "meta":
            key = (a.get("property") or a.get("name") or a.get("itemprop") or "").lower()
            if key and a.get("content") and key not in self.meta:
                self.meta[key] = a["content"].strip()
        elif tag == "link":
            rel = a.get("rel", "").lower()
            if rel and a.get("href") and rel not in self.links:
                self.links[rel] = a["href"].strip()
        elif tag == "title" and not self.title:
            self._in_title = True

    def handle_endtag(self, tag):
        if tag == "title":
            self._in_title = False

    def handle_data(self, data):
        if self._in_title:
            self.title += data


def parse_page(html: str, base: str) -> dict:
    """Title, description and preview image candidates from a page's meta tags."""
    p = _MetaParser()
    try:
        p.feed(html)
    except Exception:
        pass
    m = p.meta
    images = [m.get(k) for k in ("og:image:secure_url", "og:image", "og:image:url", "twitter:image", "twitter:image:src", "image")]
    images.append(p.links.get("image_src"))
    seen, out = set(), []
    for img in images:
        if img and not img.startswith("data:"):
            u = urllib.parse.urljoin(base, img)
            if u not in seen:
                seen.add(u)
                out.append(u)
    title = (m.get("og:title") or m.get("twitter:title") or p.title or "").strip()
    desc = (m.get("og:description") or m.get("twitter:description") or m.get("description") or "").strip()
    return {"title": re.sub(r"\s+", " ", title)[:200], "description": re.sub(r"\s+", " ", desc)[:300], "images": out}


def _decode(body: bytes, ctype: str) -> str:
    charset = ctype.split(";", 1)[1] if ";" in ctype else ""
    if not charset:
        m = re.search(rb'<meta[^>]+charset=["\']?([\w-]+)', body[:4096], re.I)
        charset = m.group(1).decode("ascii", "ignore") if m else "utf-8"
    try:
        return body.decode(charset, errors="replace")
    except LookupError:
        return body.decode("utf-8", errors="replace")


def _looks_like_image(body: bytes) -> str:
    if body[:3] == b"\xff\xd8\xff":
        return "image/jpeg"
    if body[:8] == b"\x89PNG\r\n\x1a\n":
        return "image/png"
    if body[:6] in (b"GIF87a", b"GIF89a"):
        return "image/gif"
    if body[:4] == b"RIFF" and body[8:12] == b"WEBP":
        return "image/webp"
    if body[4:12] in (b"ftypavif", b"ftypavis"):
        return "image/avif"
    return ""


class Cache:
    def __init__(self, size: int):
        self.size, self.data, self.lock = size, OrderedDict(), threading.Lock()

    def get(self, key):
        with self.lock:
            if key in self.data:
                self.data.move_to_end(key)
                return self.data[key]
        return None

    def put(self, key, value):
        with self.lock:
            self.data[key] = value
            self.data.move_to_end(key)
            while len(self.data) > self.size:
                self.data.popitem(last=False)


previews = Cache(500)  # url -> (time, result)
images = Cache(300)    # id -> (content_type, bytes)


def get_image(url: str) -> str | None:
    """Fetch one image; returns an id for /api/image, or None."""
    try:
        _, ctype, body = fetch(url, "image/avif,image/webp,image/png,image/jpeg,image/gif;q=0.9", MAX_IMAGE)
    except (Blocked, OSError, ValueError, urllib.error.URLError):
        return None
    kind = _looks_like_image(body)
    if not kind or kind not in IMAGE_TYPES:
        return None  # not a raster image we serve (SVG and others are skipped)
    iid = uuid.uuid4().hex
    images.put(iid, (kind, body))
    return iid


def preview(url: str) -> dict:
    hit = previews.get(url)
    if hit and time.time() - hit[0] < 3600:
        return hit[1]
    result = {"ok": False, "title": "", "description": "", "image": None}
    try:
        yt = YOUTUBE_ID.search(url)
        if yt:  # the thumbnail address is known; no need to load YouTube's page
            candidates = [f"https://i.ytimg.com/vi/{yt.group(1)}/hqdefault.jpg"]
        else:
            final, ctype, body = fetch(url, "text/html,application/xhtml+xml;q=0.9,*/*;q=0.5", MAX_HTML)
            if ctype.startswith("image/"):
                kind = _looks_like_image(body)
                if kind in IMAGE_TYPES:
                    iid = uuid.uuid4().hex
                    images.put(iid, (kind, body))
                    result.update(ok=True, image=f"api/image?id={iid}")
                previews.put(url, (time.time(), result))
                return result
            meta = parse_page(_decode(body, ctype), final)
            result.update(title=meta["title"], description=meta["description"])
            candidates = meta["images"]
        for c in candidates[:3]:
            iid = get_image(c)
            if iid:
                result["image"] = f"api/image?id={iid}"
                break
        result["ok"] = True
    except Blocked as e:
        result["error"] = str(e)
    except (OSError, ValueError, urllib.error.URLError) as e:
        result["error"] = "couldn't load the page" if not isinstance(e, urllib.error.HTTPError) else f"the site answered {e.code}"
    previews.put(url, (time.time(), result))
    return result


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def log_message(self, fmt, *args):  # keep the terminal quiet; errors still print
        if args and str(args[1] if len(args) > 1 else "").startswith(("4", "5")):
            super().log_message(fmt, *args)

    def _json(self, obj, code=200):
        body = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parts = urllib.parse.urlsplit(self.path)
        q = urllib.parse.parse_qs(parts.query)
        if parts.path == "/api/health":
            return self._json({"ok": True, "previews": True})
        if parts.path == "/api/preview":
            url = (q.get("url") or [""])[0]
            if not url:
                return self._json({"ok": False, "error": "no url"}, 400)
            return self._json(preview(url))
        if parts.path == "/api/image":
            hit = images.get((q.get("id") or [""])[0])
            if not hit:
                return self._json({"ok": False, "error": "unknown image"}, 404)
            ctype, body = hit
            self.send_response(200)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "private, max-age=3600")
            self.send_header("X-Content-Type-Options", "nosniff")
            self.send_header("Content-Security-Policy", "default-src 'none'")
            self.end_headers()
            self.wfile.write(body)
            return None
        if parts.path.startswith("/api/"):
            return self._json({"ok": False, "error": "not found"}, 404)
        return super().do_GET()


def main():
    ap = argparse.ArgumentParser(description="Serve Link Condenser with link previews.")
    ap.add_argument("--port", type=int, default=8000)
    args = ap.parse_args()
    httpd = ThreadingHTTPServer(("127.0.0.1", args.port), Handler)
    print(f"Link Condenser: http://127.0.0.1:{args.port}/   (Ctrl+C to stop)")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
