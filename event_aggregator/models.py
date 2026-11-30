"""Core data model for aggregated events."""
from __future__ import annotations

import hashlib
from dataclasses import dataclass, field, asdict
from datetime import date, datetime
from zoneinfo import ZoneInfo

LOCAL_TZ = ZoneInfo("America/Chicago")


@dataclass
class Event:
    title: str
    start: datetime | date  # datetime (tz-aware) for timed events, date for all-day
    source: str  # human-readable source name
    end: datetime | date | None = None  # for all-day events: the last day, inclusive
    url: str = ""
    location: str = ""
    description: str = ""
    tags: list[str] = field(default_factory=list)

    @property
    def all_day(self) -> bool:
        return not isinstance(self.start, datetime)

    @property
    def id(self) -> str:
        key = f"{self.title.strip().lower()}|{self.start.isoformat()}|{self.location.strip().lower()}"
        return hashlib.sha1(key.encode()).hexdigest()[:12]

    @property
    def sort_key(self) -> datetime:
        if isinstance(self.start, datetime):
            return self.start
        return datetime(self.start.year, self.start.month, self.start.day, tzinfo=LOCAL_TZ)

    @property
    def day(self) -> date:
        if isinstance(self.start, datetime):
            return self.start.astimezone(LOCAL_TZ).date()
        return self.start

    @property
    def last_day(self) -> date:
        """Last calendar day the event occupies (all-day ``end`` is inclusive)."""
        if self.end is None:
            return self.day
        if isinstance(self.end, datetime):
            return self.end.astimezone(LOCAL_TZ).date()
        return self.end

    @property
    def multi_day(self) -> bool:
        return self.last_day > self.day

    def to_dict(self) -> dict:
        d = asdict(self)
        d["start"] = self.start.isoformat()
        d["end"] = self.end.isoformat() if self.end else None
        d["all_day"] = self.all_day
        d["id"] = self.id
        return d
