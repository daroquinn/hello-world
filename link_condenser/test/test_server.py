"""Tests for the preview server. Run: python3 -m pytest link_condenser/test"""
import importlib
import io
import os
import struct
import sys
import threading
import zlib
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import pytest

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))


def png(w=4, h=2):
    raw = b"".join(b"\x00" + b"\xff\x00\x00" * w for _ in range(h))
    def chunk(t, d):
        return struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xFFFFFFFF)
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw)) + chunk(b"IEND", b"")


PNG = png()
HITS = []


class Site(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def do_GET(self):
        HITS.append(self.path)
        if self.path == "/article":
            body = (b'<html><head><meta charset="utf-8"><title>Fallback title</title>'
                    b'<meta property="og:title" content="How we moved 40 TB">'
                    b'<meta property="og:description" content="A migration story.">'
                    b'<meta property="og:image" content="/img/cover.png"></head><body>x</body></html>')
            self._send(200, "text/html; charset=utf-8", body)
        elif self.path == "/twitter-only":
            self._send(200, "text/html", b'<meta name="twitter:image" content="/img/cover.png"><title> Plain  page </title>')
        elif self.path == "/moved":
            self.send_response(302)
            self.send_header("Location", "/article")
            self.end_headers()
        elif self.path == "/svg-only":
            self._send(200, "text/html", b'<meta property="og:image" content="/img/logo.svg">')
        elif self.path == "/img/cover.png":
            self._send(200, "image/png", PNG)
        elif self.path == "/img/logo.svg":
            self._send(200, "image/svg+xml", b"<svg xmlns='http://www.w3.org/2000/svg'><script>alert(1)</script></svg>")
        else:
            self._send(404, "text/plain", b"no")

    def _send(self, code, ctype, body):
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


@pytest.fixture(scope="module")
def site():
    httpd = ThreadingHTTPServer(("127.0.0.1", 0), Site)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    yield f"http://127.0.0.1:{httpd.server_address[1]}"
    httpd.shutdown()


@pytest.fixture()
def server(monkeypatch):
    monkeypatch.setenv("LINK_CONDENSER_ALLOW_PRIVATE", "1")
    import server as mod
    mod = importlib.reload(mod)
    yield mod
    monkeypatch.delenv("LINK_CONDENSER_ALLOW_PRIVATE")
    importlib.reload(mod)


def test_preview_reads_open_graph_and_proxies_the_image(site, server):
    r = server.preview(site + "/article")
    assert r["ok"] and r["title"] == "How we moved 40 TB" and r["description"] == "A migration story."
    iid = r["image"].split("id=")[1]
    assert server.images.get(iid) == ("image/png", PNG)


def test_twitter_image_title_fallback_and_redirects(site, server):
    r = server.preview(site + "/twitter-only")
    assert r["image"] and r["title"] == "Plain page"
    r = server.preview(site + "/moved")
    assert r["title"] == "How we moved 40 TB" and r["image"]


def test_svg_images_are_not_served(site, server):
    r = server.preview(site + "/svg-only")
    assert r["ok"] and r["image"] is None


def test_action_links_are_never_fetched(site, server):
    HITS.clear()
    for path in ("/unsubscribe?u=1", "/account/confirm?token=x", "/login", "/email/track/open", "/r?redirect=x"):
        r = server.preview(site + path)
        assert not r["ok"] and "account" in r["error"]
    assert HITS == []


def test_private_addresses_are_refused_by_default(site):
    import server as mod
    mod = importlib.reload(mod)
    assert not mod.ALLOW_PRIVATE
    for url in (site + "/article", "http://localhost/", "http://10.0.0.1/", "http://169.254.169.254/latest/meta-data/", "file:///etc/passwd"):
        with pytest.raises(mod.Blocked):
            mod.check_url(url)


def test_youtube_uses_the_known_thumbnail_address(server, monkeypatch):
    seen = []
    monkeypatch.setattr(server, "get_image", lambda u: seen.append(u) or None)
    r = server.preview("https://www.youtube.com/watch?v=dQw4caching")
    assert seen == ["https://i.ytimg.com/vi/dQw4caching/hqdefault.jpg"] and r["ok"]


def test_http_endpoints(site, server):
    import urllib.request
    httpd = server.ThreadingHTTPServer(("127.0.0.1", 0), server.Handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{httpd.server_address[1]}"
    try:
        assert b'"previews": true' in urllib.request.urlopen(base + "/api/health").read()
        import json, urllib.parse
        r = json.loads(urllib.request.urlopen(base + "/api/preview?url=" + urllib.parse.quote(site + "/article")).read())
        img = urllib.request.urlopen(base + "/" + r["image"])
        assert img.headers["Content-Type"] == "image/png" and img.headers["Content-Security-Policy"] == "default-src 'none'"
        assert b"Link Condenser" in urllib.request.urlopen(base + "/index.html").read()
    finally:
        httpd.shutdown()
