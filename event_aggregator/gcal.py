"""Google Calendar integration.

Three ways to get an event into Google Calendar, from least to most setup:

1. ``template_link`` - a calendar.google.com "add event" link. Opens Google
   Calendar prefilled; you click Save. No setup, works on any hosted page.
2. ``to_ics`` - an iCalendar file (one event, or the whole feed). The feed URL
   can be subscribed to in Google Calendar ("Other calendars > From URL").
3. ``GoogleCalendarClient`` - one-click insert through the Google Calendar API.
   Needs an OAuth client (credentials.json) and only runs where the app can
   open a browser for sign-in (the local/desktop app).
"""
from __future__ import annotations

import os
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import urlencode

from .models import LOCAL_TZ, Event

TZ_NAME = "America/Chicago"
SCOPES = ["https://www.googleapis.com/auth/calendar.events"]


def _end(event: Event):
    """End as calendars expect it: all-day ends are exclusive (day after last)."""
    if event.all_day:
        return (event.end or event.start) + timedelta(days=1)
    if event.end:
        return event.end
    return event.start + timedelta(hours=2)


def _details(event: Event) -> str:
    parts = [event.description] if event.description else []
    if event.url:
        parts.append(event.url)
    parts.append(f"Source: {event.source}")
    return "\n\n".join(parts)


def _fmt(value, all_day: bool) -> str:
    if all_day:
        return value.strftime("%Y%m%d")
    return value.astimezone(timezone.utc).strftime("%Y%m%dT%H%M%SZ")


def template_link(event: Event) -> str:
    end = _end(event)
    params = {
        "action": "TEMPLATE",
        "text": event.title,
        "dates": f"{_fmt(event.start, event.all_day)}/{_fmt(end, event.all_day)}",
        "details": _details(event),
        "location": event.location,
        "ctz": TZ_NAME,
    }
    return "https://calendar.google.com/calendar/render?" + urlencode(params)


# ---------------------------------------------------------------- iCalendar

def _esc(text: str) -> str:
    return text.replace("\\", "\\\\").replace(";", "\\;").replace(",", "\\,").replace("\n", "\\n")


def _fold(line: str) -> str:
    out, cur = [], line
    while len(cur.encode()) > 75:
        cut = 74
        while len(cur[:cut].encode()) > 74:
            cut -= 1
        out.append(cur[:cut])
        cur = " " + cur[cut:]
    out.append(cur)
    return "\r\n".join(out)


def to_ics(events: list[Event], cal_name: str = "Austin Events") -> str:
    stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    lines = [
        "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//austin-events-aggregator//EN",
        "CALSCALE:GREGORIAN", "METHOD:PUBLISH", f"X-WR-CALNAME:{_esc(cal_name)}", f"X-WR-TIMEZONE:{TZ_NAME}",
    ]
    for e in events:
        end = _end(e)
        lines += ["BEGIN:VEVENT", f"UID:{e.id}@austin-events-aggregator", f"DTSTAMP:{stamp}"]
        if e.all_day:
            lines += [f"DTSTART;VALUE=DATE:{_fmt(e.start, True)}", f"DTEND;VALUE=DATE:{_fmt(end, True)}"]
        else:
            lines += [f"DTSTART:{_fmt(e.start, False)}", f"DTEND:{_fmt(end, False)}"]
        lines.append(f"SUMMARY:{_esc(e.title)}")
        if e.location:
            lines.append(f"LOCATION:{_esc(e.location)}")
        lines.append(f"DESCRIPTION:{_esc(_details(e))}")
        if e.url:
            lines.append(f"URL:{e.url}")
        lines.append("END:VEVENT")
    lines.append("END:VCALENDAR")
    return "\r\n".join(_fold(line) for line in lines) + "\r\n"


# ---------------------------------------------------------------- Calendar API

def api_body(event: Event) -> dict:
    end = _end(event)
    if event.all_day:
        start_f, end_f = {"date": event.start.isoformat()}, {"date": end.isoformat()}
    else:
        start_f = {"dateTime": event.start.isoformat(), "timeZone": TZ_NAME}
        end_f = {"dateTime": end.isoformat(), "timeZone": TZ_NAME}
    return {
        "summary": event.title,
        "location": event.location,
        "description": _details(event),
        "start": start_f,
        "end": end_f,
        "source": {"title": event.source, "url": event.url} if event.url.startswith("http") else None,
    }


class GoogleCalendarClient:
    """Direct inserts via the Calendar API (optional; needs google-api-python-client)."""

    def __init__(self, config_dir: Path):
        self.credentials_file = Path(os.environ.get("GOOGLE_CREDENTIALS_FILE", config_dir / "credentials.json"))
        self.token_file = config_dir / "token.json"
        self.calendar_id = os.environ.get("GOOGLE_CALENDAR_ID", "primary")

    @property
    def available(self) -> bool:
        if not self.credentials_file.exists():
            return False
        try:
            import googleapiclient  # noqa: F401
            import google_auth_oauthlib  # noqa: F401
        except ImportError:
            return False
        return True

    def _creds(self):
        from google.auth.transport.requests import Request
        from google.oauth2.credentials import Credentials
        from google_auth_oauthlib.flow import InstalledAppFlow

        creds = None
        if self.token_file.exists():
            creds = Credentials.from_authorized_user_file(str(self.token_file), SCOPES)
        if creds and creds.valid:
            return creds
        if creds and creds.expired and creds.refresh_token:
            creds.refresh(Request())
        else:
            flow = InstalledAppFlow.from_client_secrets_file(str(self.credentials_file), SCOPES)
            creds = flow.run_local_server(port=0)  # opens a browser for Google sign-in
        self.token_file.write_text(creds.to_json(), encoding="utf-8")
        return creds

    def insert(self, event: Event) -> str:
        from googleapiclient.discovery import build

        service = build("calendar", "v3", credentials=self._creds(), cache_discovery=False)
        body = {k: v for k, v in api_body(event).items() if v}
        created = service.events().insert(calendarId=self.calendar_id, body=body).execute()
        return created.get("htmlLink", "")
