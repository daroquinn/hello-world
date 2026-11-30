"""Shared page rendering for the live app and the static build."""
from __future__ import annotations

from datetime import datetime
from itertools import groupby
from pathlib import Path

from jinja2 import Environment, FileSystemLoader, select_autoescape

from .gcal import template_link
from .models import LOCAL_TZ, Event
from .sources import SourceResult

_env = Environment(
    loader=FileSystemLoader(Path(__file__).parent / "templates"),
    autoescape=select_autoescape(["html"]),
)


def render_index(events: list[Event], results: list[SourceResult], *, static: bool,
                 api_enabled: bool = False, prefix: str = "") -> str:
    local = []
    for e in events:
        if not e.all_day:
            e = Event(**{**e.__dict__, "start": e.start.astimezone(LOCAL_TZ),
                         "end": e.end.astimezone(LOCAL_TZ) if e.end else None})
        local.append(e)
    today = datetime.now(LOCAL_TZ).date()
    # Ongoing multi-day events are listed under today rather than their past start.
    shown = sorted(local, key=lambda e: (max(e.day, today), e.multi_day, e.all_day, e.sort_key))
    days = [(d, list(g)) for d, g in groupby(shown, key=lambda e: max(e.day, today))]
    return _env.get_template("index.html").render(
        events=local, results=results, days=days, today=today, static=static, api_enabled=api_enabled,
        prefix=prefix, gcal_link=template_link,
        generated=datetime.now(LOCAL_TZ).strftime("%b %-d, %-I:%M %p"),
    )
