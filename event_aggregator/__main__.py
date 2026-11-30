"""Command line entry point.

    python -m event_aggregator               # desktop mode: serve locally + open browser
    python -m event_aggregator serve         # server mode (for hosting); no browser
    python -m event_aggregator build site/   # write a static site to site/
    python -m event_aggregator list          # print upcoming events in the terminal
"""
from __future__ import annotations

import argparse
import os
import threading
import webbrowser
from pathlib import Path

from .app import CONFIG_DIR, create_app


def main() -> None:
    p = argparse.ArgumentParser(prog="event_aggregator", description="Aggregate online event calendars.")
    p.add_argument("command", nargs="?", default="desktop", choices=["desktop", "serve", "build", "list"])
    p.add_argument("out", nargs="?", default="site", help="output folder for 'build'")
    p.add_argument("--host", default=os.environ.get("HOST", "127.0.0.1"))
    p.add_argument("--port", type=int, default=int(os.environ.get("PORT", 8765)))
    p.add_argument("--config", type=Path, default=CONFIG_DIR, help="folder holding sources.json / credentials.json")
    args = p.parse_args()

    if args.command == "build":
        from .build import build
        n = build(Path(args.out), args.config / "sources.json")
        print(f"Wrote {n} events to {args.out}/")
        return
    if args.command == "list":
        from .store import Store
        store = Store(args.config / "sources.json")
        for r in store.results():
            if r.error:
                print(f"! {r.name}: {r.error}")
        for e in store.events():
            when = e.start.strftime("%a %b %d") if e.all_day else e.start.strftime("%a %b %d %I:%M %p")
            print(f"{when:22} {e.title}  [{e.source}]  {e.location}")
        return

    app = create_app(args.config)
    if args.command == "desktop":
        url = f"http://{args.host}:{args.port}/"
        threading.Timer(1.0, lambda: webbrowser.open(url)).start()
        print(f"Austin Events running at {url} (Ctrl+C to quit)")
    app.run(host=args.host, port=args.port, debug=False)


if __name__ == "__main__":
    main()
