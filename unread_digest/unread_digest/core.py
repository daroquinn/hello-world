"""Provider-independent logic: normalize subjects, build links, group messages.

Nothing in this module talks to the network, so it can be unit-tested directly.
"""

from __future__ import annotations

import re
from dataclasses import dataclass, field
from email.utils import parsedate_to_datetime, parseaddr
from datetime import datetime
from urllib.parse import quote

# Reply/forward prefixes in several languages, e.g. "Re:", "RE[2]:", "Fwd:", "AW:", "SV:".
_PREFIX_RE = re.compile(
    r"^\s*(?:re|fw|fwd|aw|wg|sv|vs|antw|tr|rif|r)\s*(?:\[\d+\]|\(\d+\))?\s*:\s*",
    re.IGNORECASE,
)
# Mailing-list tags such as "[dev-list] ".
_LIST_TAG_RE = re.compile(r"^\s*\[[^\]]{1,40}\]\s*")
_WS_RE = re.compile(r"\s+")

NO_SUBJECT = "(no subject)"


def normalize_subject(subject: str | None) -> str:
    """Return a grouping key: prefixes and list tags stripped, whitespace folded."""
    s = _WS_RE.sub(" ", subject or "").strip()
    while True:
        stripped = _LIST_TAG_RE.sub("", _PREFIX_RE.sub("", s), count=1)
        if stripped == s:
            break
        s = stripped
    return s or NO_SUBJECT


def gmail_message_url(message_id: str, account_index: int = 0) -> str:
    """Link that opens the full message in the Gmail web UI."""
    return f"https://mail.google.com/mail/u/{account_index}/#all/{quote(message_id)}"


def gmail_rfc822_search_url(rfc822_id: str, account_index: int = 0) -> str:
    """Fallback link that finds the message by its Message-ID header.

    Works even if the Gmail-internal ID changes (e.g. after a re-import).
    """
    query = quote(f"rfc822msgid:{rfc822_id.strip('<>')}")
    return f"https://mail.google.com/mail/u/{account_index}/#search/{query}"


@dataclass(frozen=True)
class Message:
    id: str
    thread_id: str
    subject: str
    sender: str
    date: datetime | None
    snippet: str
    url: str
    rfc822_id: str | None = None

    @property
    def sender_name(self) -> str:
        name, addr = parseaddr(self.sender)
        return name or addr or self.sender


@dataclass
class SubjectGroup:
    subject: str  # normalized display subject
    messages: list[Message] = field(default_factory=list)

    @property
    def latest(self) -> datetime | None:
        dates = [m.date for m in self.messages if m.date]
        return max(dates) if dates else None


def parse_date(value: str | None) -> datetime | None:
    if not value:
        return None
    try:
        return parsedate_to_datetime(value)
    except (TypeError, ValueError, IndexError):
        return None


def _sort_key(d: datetime | None) -> float:
    if d is None:
        return float("-inf")
    try:
        return d.timestamp()
    except (OverflowError, OSError, ValueError):
        return float("-inf")


def group_by_subject(messages: list[Message]) -> list[SubjectGroup]:
    """Group messages by normalized subject (case-insensitive).

    Groups are ordered newest-activity first; messages within a group newest first.
    The display subject is the first-seen spelling of the normalized subject.
    """
    groups: dict[str, SubjectGroup] = {}
    for msg in messages:
        display = normalize_subject(msg.subject)
        key = display.casefold()
        groups.setdefault(key, SubjectGroup(subject=display)).messages.append(msg)

    for g in groups.values():
        g.messages.sort(key=lambda m: _sort_key(m.date), reverse=True)
    return sorted(groups.values(), key=lambda g: _sort_key(g.latest), reverse=True)
