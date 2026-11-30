"""Build a static copy of the site (index.html, events.ics, events.json, per-event .ics).

Upload the output folder anywhere (GitHub Pages, Netlify, S3...). Static pages
use the no-setup Google Calendar links and the subscribable .ics feed.
"""
from __future__ import annotations

import json
from pathlib import Path

from .gcal import to_ics
from .render import render_index
from .store import Store


def build(out_dir: Path, sources_file: Path) -> int:
    store = Store(sources_file)
    results = store.results(refresh=True)
    events = store.events()
    (out_dir / "event").mkdir(parents=True, exist_ok=True)
    (out_dir / "index.html").write_text(render_index(events, results, static=True), encoding="utf-8")
    (out_dir / "events.ics").write_text(to_ics(events), encoding="utf-8", newline="")
    (out_dir / "events.json").write_text(json.dumps([e.to_dict() for e in events], indent=1), encoding="utf-8")
    for e in events:
        (out_dir / "event" / f"{e.id}.ics").write_text(to_ics([e], e.title), encoding="utf-8", newline="")
    for r in results:
        status = f"ERROR {r.error}" if r.error else f"{len(r.events)} events"
        print(f"{r.name}: {status}")
    return len(events)
