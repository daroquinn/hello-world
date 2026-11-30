"""Saved list of calendar sources and a short-lived cache of fetched events."""
from __future__ import annotations

import json
import os
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from .models import Event
from .sources import SourceResult, dedupe, fetch_source, normalize_url, upcoming

DEFAULT_SOURCES = [
    {
        "name": "City of Austin",
        "url": "https://www.austintexas.gov/events?label%5BAustin+Arts+Culture+Music+and+Entertainment%5D=Austin+Arts+Culture+Music+and+Entertainment&label%5BAustin+Center+for+Events%5D=Austin+Center+for+Events&label%5BAustin+City+Council%5D=Austin+City+Council&label%5BAustin+Development+Services%5D=Austin+Development+Services&label%5BAustin+Economic+Development%5D=Austin+Economic+Development&label%5BAustin+Parks+and+Recreation%5D=Austin+Parks+and+Recreation&label%5BAustin+Public+Health%5D=Austin+Public+Health&label%5BAustin+Resource+Recovery%5D=Austin+Resource+Recovery&label%5BAustinTravis+County+Emergency+Medical+Services%5D=AustinTravis+County+Emergency+Medical+Services&label%5BAustin+Watershed+Protection%5D=Austin+Watershed+Protection&label%5BDougherty+Arts+Center%5D=Dougherty+Arts+Center&label%5BEmma+S+Barrientos+Mexican+American+Cultural+Center%5D=Emma+S+Barrientos+Mexican+American+Cultural+Center",
    },
    {
        "name": "Austin Chronicle",
        "url": "https://calendar.austinchronicle.com/austin/EventSearch?eventCategory=13461899%2C12198154&eventSection=11485675%2C12198199%2C12198204%2C12198229&sortType=date&v=g",
    },
    {
        "name": "Lite + Brite",
        # The site root always resolves to the latest weekly newsletter.
        "url": "https://liteandbriteatx.com/",
    },
    {"name": "Austin Sister Cities", "url": "https://www.austinsistercities.com/events"},
    {"name": "Capital Area Master Naturalists", "url": "https://camn.org/camn-calendar/"},
    {"name": "KUT", "url": "https://www.kut.org/tags/kut-events"},
    {"name": "Community Impact", "url": "https://communityimpact.com/austin/calendar/"},
]

CACHE_SECONDS = int(os.environ.get("CACHE_SECONDS", 30 * 60))


class Store:
    def __init__(self, path: Path):
        self.path = path
        self._lock = threading.Lock()
        self._cache: tuple[float, list[SourceResult]] | None = None

    # -- sources
    def sources(self) -> list[dict]:
        if not self.path.exists():
            self.save_sources(DEFAULT_SOURCES)
        return json.loads(self.path.read_text(encoding="utf-8"))

    def save_sources(self, sources: list[dict]) -> None:
        self.path.parent.mkdir(parents=True, exist_ok=True)
        self.path.write_text(json.dumps(sources, indent=2) + "\n", encoding="utf-8")
        self._cache = None

    def add_source(self, name: str, url: str) -> None:
        url = normalize_url(url)
        sources = [s for s in self.sources() if s["url"] != url]
        sources.append({"name": name.strip() or url, "url": url})
        self.save_sources(sources)

    def remove_source(self, url: str) -> None:
        self.save_sources([s for s in self.sources() if s["url"] != url])

    # -- events
    def results(self, refresh: bool = False) -> list[SourceResult]:
        with self._lock:
            if not refresh and self._cache and time.time() - self._cache[0] < CACHE_SECONDS:
                return self._cache[1]
            srcs = self.sources()
            with ThreadPoolExecutor(max_workers=max(1, len(srcs))) as pool:
                results = list(pool.map(lambda s: fetch_source(s["name"], s["url"]), srcs))
            self._cache = (time.time(), results)
            return results

    def events(self, refresh: bool = False) -> list[Event]:
        return upcoming(dedupe([e for r in self.results(refresh) for e in r.events]))

    def find(self, event_id: str) -> Event | None:
        return next((e for e in self.events() if e.id == event_id), None)
