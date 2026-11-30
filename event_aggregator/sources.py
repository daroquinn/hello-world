"""Fetch and parse events from calendar web pages.

Each source is just a URL. The parser is picked from the URL's host:

* www.austintexas.gov/events ...  -> City of Austin Drupal event listing
* liteandbriteatx.com/...         -> Lite + Brite newsletter (WordPress)
* anything else                   -> generic: iCalendar feed, or schema.org
                                     Event data (JSON-LD) embedded in the page

``chrome-distiller://`` (Chrome reader mode) links are unwrapped to the
original page URL they point at.
"""
from __future__ import annotations

import json
import re
from dataclasses import dataclass
from datetime import date, datetime, timedelta, timezone
from html import unescape
from typing import Callable
from urllib.parse import parse_qs, parse_qsl, urlencode, urljoin, urlparse, urlunparse
from zoneinfo import ZoneInfo

import requests
from bs4 import BeautifulSoup

from .models import LOCAL_TZ, Event

USER_AGENT = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/130.0 Safari/537.36 austin-events-aggregator"
)
TIMEOUT = 20

Fetcher = Callable[[str], requests.Response]


def default_fetch(url: str) -> requests.Response:
    resp = requests.get(url, headers={"User-Agent": USER_AGENT}, timeout=TIMEOUT)
    resp.raise_for_status()
    return resp


class SourceError(Exception):
    pass


@dataclass
class SourceResult:
    name: str
    url: str
    events: list[Event]
    error: str = ""


def normalize_url(url: str) -> str:
    """Unwrap reader-mode links (chrome-distiller://...?url=<real url>)."""
    url = url.strip()
    parsed = urlparse(url)
    if parsed.scheme not in ("http", "https"):
        inner = parse_qs(parsed.query).get("url")
        if inner:
            return inner[0]
    return url


def detect_kind(url: str) -> str:
    host = urlparse(url).netloc.lower()
    if host.endswith("austintexas.gov"):
        return "austin_gov"
    if host.endswith("liteandbriteatx.com"):
        return "lite_brite"
    if host == "calendar.austinchronicle.com":
        return "chronicle"
    return "generic"


def fetch_source(name: str, url: str, fetch: Fetcher = default_fetch, max_pages: int = 3) -> SourceResult:
    url = normalize_url(url)
    kind = detect_kind(url)
    try:
        if kind == "austin_gov":
            events = fetch_austin_gov(url, name, fetch, max_pages)
        elif kind == "lite_brite":
            events = fetch_lite_brite(url, name, fetch)
        elif kind == "chronicle":
            events = fetch_chronicle(url, name, fetch, max_pages)
        else:
            events = fetch_generic(url, name, fetch)
        return SourceResult(name, url, events)
    except requests.HTTPError as exc:
        code = exc.response.status_code if exc.response is not None else "?"
        hint = " (the site may block automated requests)" if code in (403, 429, 503) else ""
        return SourceResult(name, url, [], f"HTTP {code}{hint}")
    except Exception as exc:  # noqa: BLE001 - one bad source must not break the page
        return SourceResult(name, url, [], f"{type(exc).__name__}: {exc}")


def _join_unique(*chunks: str) -> str:
    """Join address pieces with commas, dropping blanks and repeats."""
    seen: list[str] = []
    for chunk in chunks:
        for part in chunk.split(","):
            part = " ".join(part.split()).strip()
            if part and part.lower() not in (x.lower() for x in seen):
                seen.append(part)
    return ", ".join(seen)


# ---------------------------------------------------------------- City of Austin

def _with_page(url: str, page: int) -> str:
    p = urlparse(url)
    q = [(k, v) for k, v in parse_qsl(p.query, keep_blank_values=True) if k != "page"]
    q.append(("page", str(page)))
    return urlunparse(p._replace(query=urlencode(q)))


def _local_naive(dt_attr: str) -> datetime:
    """The listing's time elements carry local wall-clock time with a bogus 'Z'."""
    return datetime.fromisoformat(dt_attr.rstrip("Z")).replace(tzinfo=LOCAL_TZ)


def parse_austin_gov(html: str, source: str, base_url: str) -> list[Event]:
    soup = BeautifulSoup(html, "html.parser")
    events = []
    for item in soup.select(".event-listing-data"):
        title_a = item.select_one(".views-field-title a")
        date_el = item.select_one(".publish-date time")
        if not title_a or not date_el:
            continue
        times = item.select(".publish-time time")
        if times:
            start = _local_naive(times[0]["datetime"])
            end = _local_naive(times[1]["datetime"]) if len(times) > 1 else None
            if end and end <= start:
                end = None
            if end and end.date() != start.date():  # spans days/months: treat as a date range
                start, end = start.date(), end.date()
        else:
            start = datetime.fromisoformat(date_el["datetime"].replace("Z", "+00:00")).astimezone(LOCAL_TZ).date()
            end = None
        loc_el = item.select_one(".event-location .address")
        location = ""
        if loc_el:
            location = _join_unique(*(p for p in loc_el.get_text("\n").split("\n") if p.strip() != "United States"))
        events.append(Event(
            title=title_a.get_text(strip=True),
            start=start,
            end=end,
            url=urljoin(base_url, title_a["href"]),
            location=location,
            source=source,
        ))
    return events


def fetch_austin_gov(url: str, source: str, fetch: Fetcher, max_pages: int) -> list[Event]:
    events: list[Event] = []
    for page in range(max_pages):
        page_url = url if page == 0 else _with_page(url, page)
        batch = parse_austin_gov(fetch(page_url).text, source, url)
        if not batch:
            break
        events.extend(batch)
    return events


# ---------------------------------------------------------------- Lite + Brite

_DAY_HEADING = re.compile(r"^(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day\s+(\d{1,2})/(\d{1,2})", re.I)
_PREFIX = re.compile(r"^\s*\(([^)]*)\)\s*")


def _infer_year(month: int, day: int, ref: date) -> date:
    """Pick the year that puts month/day closest to the post's publish date."""
    candidates = []
    for y in (ref.year - 1, ref.year, ref.year + 1):
        try:
            candidates.append(date(y, month, day))
        except ValueError:
            pass
    return min(candidates, key=lambda d: abs((d - ref).days))


def parse_lite_brite(content_html: str, post_date: date, source: str, post_url: str = "") -> list[Event]:
    soup = BeautifulSoup(content_html, "html.parser")
    events = []
    for h3 in soup.find_all("h3"):
        m = _DAY_HEADING.match(h3.get_text(" ", strip=True))
        if not m:
            continue
        day = _infer_year(int(m.group(1)), int(m.group(2)), post_date)
        ul = h3.find_next_sibling()
        if not ul or ul.name not in ("ul", "ol"):
            continue
        for li in ul.find_all("li", recursive=False):
            a = li.find("a")
            em = li.find("em")
            blurb = em.get_text(" ", strip=True) if em else ""
            if em:
                em.extract()
            text = li.get_text(" ", strip=True)
            note = ""
            pm = _PREFIX.match(text)
            if pm:
                note = pm.group(1)
                text = text[pm.end():]
            title = a.get_text(" ", strip=True) if a else text
            venue = ""
            vm = re.search(r"\bat\s+(.+)$", text[len(title):] if text.startswith(title) else text)
            if vm:
                venue = vm.group(1).strip()
            desc = " — ".join(x for x in (blurb, f"({note})" if note else "") if x)
            if post_url:
                desc += f"\n\nVia Lite + Brite: {post_url}"
            events.append(Event(
                title=title,
                start=day,
                url=a["href"] if a and a.has_attr("href") else post_url,
                location=venue + (", Austin, TX" if venue else ""),
                description=desc.strip(),
                source=source,
                tags=[note] if note else [],
            ))
    return events


def fetch_lite_brite(url: str, source: str, fetch: Fetcher) -> list[Event]:
    """A post URL parses that post; any other site URL parses the latest newsletter."""
    base = "https://liteandbriteatx.com/wp-json/wp/v2/posts"
    path = urlparse(url).path.strip("/")
    is_post = bool(re.match(r"\d{4}/\d{2}/\d{2}/[^/]+", path))
    if is_post:
        slug = path.split("/")[-1]
        posts = fetch(f"{base}?slug={slug}").json()
    else:
        recent = fetch(f"{base}?per_page=10").json()
        posts = [p for p in recent if re.search(r"Austin Events", unescape(p["title"]["rendered"]), re.I)][:1]
    events = []
    for post in posts:
        post_date = datetime.fromisoformat(post["date"]).date()
        events.extend(parse_lite_brite(post["content"]["rendered"], post_date, source, post.get("link", url)))
    return events


# ---------------------------------------------------------------- Austin Chronicle

_MONTHS = {m: i for i, m in enumerate(
    ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"], 1)}
_MON = r"(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.?"
_TIME = r"\d{1,2}(?::\d{2})?(?:\s*[ap]\.m\.)?"
_TIME_RANGE = re.compile(rf"\b({_TIME})(?:\s*-\s*({_TIME}))?", re.I)
_DATE = re.compile(rf"\b({_MON})\s+(\d{{1,2}})(?:,?\s+(\d{{4}}))?", re.I)
_OCCURRENCE = re.compile(
    rf"(?:Mon|Tue|Tues|Wed|Thu|Thur|Thurs|Fri|Sat|Sun)\.,\s+({_MON})\s+(\d{{1,2}})(?:,\s+(\d{{4}}))?"
    rf"(?:,\s+({_TIME}(?:\s*-\s*{_TIME})?))?", re.I)


def _month(token: str) -> int:
    return _MONTHS[token.lower()[:3]]


def _resolve(month: int, day: int, year: str | None, today: date) -> date:
    if year:
        return date(int(year), month, day)
    d = date(today.year, month, day)
    # Listings never show long-past dates; Jan seen in Nov means next year.
    if (today - d).days > 120:
        d = date(today.year + 1, month, day)
    return d


def _clock(token: str, meridiem: str | None) -> tuple[int, int, str | None]:
    token = token.strip().lower()
    m = re.match(r"(\d{1,2})(?::(\d{2}))?\s*([ap])?", token)
    hour, minute, mer = int(m.group(1)), int(m.group(2) or 0), m.group(3) or meridiem
    if mer == "p" and hour != 12:
        hour += 12
    if mer == "a" and hour == 12:
        hour = 0
    return hour, minute, mer


def _apply_times(day: date, time_text: str | None):
    """Return (start, end) datetimes for e.g. '6-9 p.m.', '11 a.m.-4 p.m.', '7:30 p.m.'."""
    if not time_text:
        return None
    m = _TIME_RANGE.search(time_text)
    if not m or not re.search(r"[ap]\.m\.", time_text, re.I):
        return None
    end_tok = m.group(2)
    end_mer = re.search(r"([ap])\.m\.", end_tok or "", re.I)
    start_has = re.search(r"([ap])\.m\.", m.group(1), re.I)
    default_mer = (end_mer or start_has).group(1).lower()
    sh, sm, _ = _clock(m.group(1), None if start_has else default_mer)
    start = datetime(day.year, day.month, day.day, sh, sm, tzinfo=LOCAL_TZ)
    end = None
    if end_tok:
        eh, em, _ = _clock(end_tok, default_mer)
        end = datetime(day.year, day.month, day.day, eh, em, tzinfo=LOCAL_TZ)
        if end <= start:
            end += timedelta(days=1)
    return start, end


def parse_chronicle_when(text: str, today: date) -> list[tuple]:
    """Turn the Chronicle's free-text schedule into (start, end) pairs.

    Timed occurrences give tz-aware datetimes; date ranges give inclusive
    (first_day, last_day) dates; an empty list means "couldn't tell".
    """
    text = " ".join(text.split())
    occurrences = list(_OCCURRENCE.finditer(text))
    if occurrences and not re.match(r"(?:Through|Mondays|Tuesdays|Wednesdays|Thursdays|Fridays|Saturdays|Sundays)", text):
        out = []
        for m in occurrences:
            day = _resolve(_month(m.group(1)), int(m.group(2)), m.group(3), today)
            times = _apply_times(day, m.group(4))
            out.append(times if times else (day, None))
        return out

    dates = list(_DATE.finditer(text))
    if not dates:
        return []
    first = dates[0]
    first_day = _resolve(_month(first.group(1)), int(first.group(2)), first.group(3), today)
    ongoing = re.match(r"Through\b", text) or "Continues through" in text
    if ongoing:
        return [(today, first_day)] if first_day >= today else []

    # Ranges: "Nov. 27-30", "Nov. 13-Dec. 24", "Nov. 30 - Dec. 23"
    rest = text[first.end():]
    rng = re.match(rf"\s*-\s*(?:({_MON})\s+)?(\d{{1,2}})(?:,?\s+(\d{{4}}))?", rest, re.I)
    if rng:
        month = _month(rng.group(1)) if rng.group(1) else first_day.month
        last = _resolve(month, int(rng.group(2)), rng.group(3), first_day)
        if last < first_day:
            last = date(last.year + 1, last.month, last.day)
        return [(first_day, last)]
    after = rest.lstrip(", ")
    times = _apply_times(first_day, after) if after else None
    return [times if times else (first_day, None)]


def parse_chronicle(html: str, source: str, today: date | None = None) -> list[Event]:
    today = today or datetime.now(LOCAL_TZ).date()
    soup = BeautifulSoup(html, "html.parser")
    events = []
    for li in soup.select("li.fdn-pres-item"):
        a = li.select_one(".fdn-teaser-headline a")
        when_el = li.select_one(".fdn-teaser-subheadline")
        if not a or not when_el:
            continue
        when = " ".join(when_el.get_text(" ").split())
        venue = li.select_one(".fdn-event-teaser-location")
        addr = li.select_one(".fdn-event-teaser-location-block .fdn-teaser-infoline span")
        location = _join_unique(
            venue.get_text(" ", strip=True) if venue else "",
            " ".join(addr.get_text().split()) if addr else "")
        desc_el = li.select_one(".fdn-teaser-description")
        desc = " ".join(desc_el.get_text(" ").split()) if desc_el else ""
        if len(desc) > 400:
            desc = desc[:400].rsplit(" ", 1)[0] + "…"
        price = li.select_one(".fdn-event-teaser-price")
        tags = [t.get_text(strip=True) for t in li.select(".fdn-teaser-tag-link")]
        details = "\n".join(x for x in (
            f"When: {when}",
            f"Price: {' '.join(price.get_text().split())}" if price else "",
            desc) if x)
        slots = parse_chronicle_when(when, today) or [(today, None)]
        for start, end in slots:
            events.append(Event(
                title=a.get_text(" ", strip=True), start=start, end=end, url=a.get("href", ""),
                location=location, description=details, source=source, tags=tags,
            ))
    return events


def fetch_chronicle(url: str, source: str, fetch: Fetcher, max_pages: int) -> list[Event]:
    events: list[Event] = []
    for page in range(1, max_pages + 1):
        batch = parse_chronicle(fetch(url if page == 1 else _with_page(url, page)).text, source)
        if not batch:
            break
        events.extend(batch)
    return events


# ---------------------------------------------------------------- Generic

def _parse_iso(value: str) -> datetime | date | None:
    if not value:
        return None
    value = value.strip()
    try:
        if len(value) == 10:
            return date.fromisoformat(value)
        dt = datetime.fromisoformat(value.replace("Z", "+00:00"))
        return dt if dt.tzinfo else dt.replace(tzinfo=LOCAL_TZ)
    except ValueError:
        return None


def _iter_jsonld(obj):
    if isinstance(obj, list):
        for x in obj:
            yield from _iter_jsonld(x)
    elif isinstance(obj, dict):
        yield obj
        for key in ("@graph", "itemListElement", "item", "subEvent"):
            if key in obj:
                yield from _iter_jsonld(obj[key])


def _location_text(loc) -> str:
    if isinstance(loc, list):
        loc = loc[0] if loc else ""
    if isinstance(loc, str):
        return loc
    if not isinstance(loc, dict):
        return ""
    name = loc.get("name", "")
    addr = loc.get("address", "")
    if isinstance(addr, dict):
        addr = ", ".join(str(addr[k]) for k in ("streetAddress", "addressLocality", "addressRegion") if addr.get(k))
    return ", ".join(x for x in (name, addr) if x)


def parse_jsonld_events(html: str, source: str, base_url: str) -> list[Event]:
    soup = BeautifulSoup(html, "html.parser")
    events = []
    for tag in soup.find_all("script", type="application/ld+json"):
        try:
            data = json.loads(tag.string or "")
        except (json.JSONDecodeError, TypeError):
            continue
        for node in _iter_jsonld(data):
            types = node.get("@type", [])
            types = types if isinstance(types, list) else [types]
            if not any(str(t).endswith("Event") for t in types):
                continue
            start = _parse_iso(str(node.get("startDate", "")))
            if not start or not node.get("name"):
                continue
            events.append(Event(
                title=unescape(str(node["name"])),
                start=start,
                end=_parse_iso(str(node.get("endDate", ""))),
                url=urljoin(base_url, str(node.get("url", base_url))),
                location=_location_text(node.get("location")),
                description=BeautifulSoup(unescape(str(node.get("description", ""))), "html.parser").get_text(" ", strip=True)[:500],
                source=source,
            ))
    return events


def _unfold_ics(text: str) -> list[str]:
    lines: list[str] = []
    for raw in text.splitlines():
        if raw.startswith((" ", "\t")) and lines:
            lines[-1] += raw[1:]
        else:
            lines.append(raw)
    return lines


def _ics_unescape(v: str) -> str:
    return v.replace("\\n", "\n").replace("\\N", "\n").replace("\\,", ",").replace("\\;", ";").replace("\\\\", "\\")


def _ics_dt(params: str, value: str) -> datetime | date:
    if len(value) == 8:
        return datetime.strptime(value, "%Y%m%d").date()
    if value.endswith("Z"):
        return datetime.strptime(value, "%Y%m%dT%H%M%SZ").replace(tzinfo=timezone.utc)
    tz = LOCAL_TZ
    m = re.search(r"TZID=([^;:]+)", params)
    if m:
        try:
            tz = ZoneInfo(m.group(1).strip('"'))
        except Exception:  # noqa: BLE001
            pass
    return datetime.strptime(value, "%Y%m%dT%H%M%S").replace(tzinfo=tz)


def parse_ics(text: str, source: str) -> list[Event]:
    events = []
    cur: dict | None = None
    for line in _unfold_ics(text):
        if line == "BEGIN:VEVENT":
            cur = {}
        elif line == "END:VEVENT" and cur is not None:
            if "SUMMARY" in cur and "DTSTART" in cur:
                end = cur.get("DTEND")
                if end is not None and not isinstance(end, datetime):
                    end = end - timedelta(days=1)  # iCalendar all-day DTEND is exclusive
                    end = end if end > cur["DTSTART"] else None
                events.append(Event(
                    title=cur["SUMMARY"], start=cur["DTSTART"], end=end,
                    url=cur.get("URL", ""), location=cur.get("LOCATION", ""),
                    description=cur.get("DESCRIPTION", "")[:500], source=source,
                ))
            cur = None
        elif cur is not None and ":" in line:
            head, value = line.split(":", 1)
            name, _, params = head.partition(";")
            name = name.upper()
            if name in ("DTSTART", "DTEND"):
                try:
                    cur[name] = _ics_dt(params, value)
                except ValueError:
                    pass
            elif name in ("SUMMARY", "LOCATION", "DESCRIPTION", "URL"):
                cur[name] = _ics_unescape(value)
    return events


def fetch_generic(url: str, source: str, fetch: Fetcher) -> list[Event]:
    resp = fetch(url)
    ctype = resp.headers.get("Content-Type", "")
    text = resp.text
    if "text/calendar" in ctype or text.lstrip().startswith("BEGIN:VCALENDAR"):
        return parse_ics(text, source)
    events = parse_jsonld_events(text, source, url)
    if not events:
        raise SourceError("no machine-readable events found on this page (needs an .ics feed or schema.org Event data)")
    return events


def dedupe(events: list[Event]) -> list[Event]:
    seen: dict[str, Event] = {}
    for e in events:
        seen.setdefault(e.id, e)
    return list(seen.values())


def upcoming(events: list[Event], today: date | None = None) -> list[Event]:
    today = today or datetime.now(LOCAL_TZ).date()
    return sorted((e for e in events if e.last_day >= today), key=lambda e: e.sort_key)
