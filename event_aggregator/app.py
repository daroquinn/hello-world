"""Flask web app: aggregated event list, source management, Google Calendar hooks."""
from __future__ import annotations

import json
import os
from pathlib import Path

from flask import Flask, Response, abort, jsonify, redirect, request

from .gcal import GoogleCalendarClient, to_ics
from .render import render_index
from .store import Store

CONFIG_DIR = Path(os.environ.get("EVENTS_CONFIG_DIR", Path.cwd() / "config"))


def create_app(config_dir: Path = CONFIG_DIR) -> Flask:
    app = Flask(__name__)
    store = Store(config_dir / "sources.json")
    gcal = GoogleCalendarClient(config_dir)
    app.config["store"] = store

    @app.get("/")
    def index():
        return render_index(store.events(), store.results(), static=False, api_enabled=gcal.available)

    @app.post("/sources/add")
    def add_source():
        url = request.form.get("url", "").strip()
        if url:
            store.add_source(request.form.get("name", ""), url)
        return redirect("/")

    @app.post("/sources/remove")
    def remove_source():
        store.remove_source(request.form.get("url", ""))
        return redirect("/")

    @app.post("/refresh")
    def refresh():
        store.results(refresh=True)
        return redirect("/")

    @app.get("/events.ics")
    def feed():
        return Response(to_ics(store.events()), mimetype="text/calendar")

    @app.get("/events.json")
    def feed_json():
        return Response(json.dumps([e.to_dict() for e in store.events()], indent=1), mimetype="application/json")

    @app.get("/event/<event_id>.ics")
    def one(event_id: str):
        e = store.find(event_id) or abort(404)
        return Response(to_ics([e], e.title), mimetype="text/calendar",
                        headers={"Content-Disposition": f'attachment; filename="{event_id}.ics"'})

    @app.post("/api/gcal/<event_id>")
    def add_to_gcal(event_id: str):
        if not gcal.available:
            return jsonify(error="Google Calendar API not configured (see README)"), 400
        e = store.find(event_id)
        if not e:
            return jsonify(error="event not found"), 404
        try:
            return jsonify(link=gcal.insert(e))
        except Exception as exc:  # noqa: BLE001
            return jsonify(error=str(exc)), 502

    return app
