import json

import pytest

from unread_digest import gmail_client, render
from unread_digest.core import (
    Message,
    group_by_subject,
    gmail_message_url,
    gmail_rfc822_search_url,
    normalize_subject,
    parse_date,
)


@pytest.mark.parametrize(
    "raw, expected",
    [
        ("Lunch?", "Lunch?"),
        ("Re: Lunch?", "Lunch?"),
        ("RE: re: Fwd: Lunch?", "Lunch?"),
        ("Re[2]: Lunch?", "Lunch?"),
        ("AW: SV: Lunch?", "Lunch?"),
        ("[team] Re: Lunch?", "Lunch?"),
        ("Re: [team]   Lunch?  ", "Lunch?"),
        ("", "(no subject)"),
        (None, "(no subject)"),
        ("Re:", "(no subject)"),
        ("Rebuild plan", "Rebuild plan"),  # "Re" without a colon is not a prefix
        ("Fwd/notes", "Fwd/notes"),
    ],
)
def test_normalize_subject(raw, expected):
    assert normalize_subject(raw) == expected


def test_links():
    assert gmail_message_url("18c2f") == "https://mail.google.com/mail/u/0/#all/18c2f"
    assert gmail_message_url("18c2f", 2).startswith("https://mail.google.com/mail/u/2/")
    assert gmail_rfc822_search_url("<a@b.com>") == (
        "https://mail.google.com/mail/u/0/#search/rfc822msgid%3Aa%40b.com"
    )


def _msg(id, subject, date):
    return Message(id=id, thread_id=id, subject=subject, sender="Ann <ann@x.com>",
                   date=parse_date(date), snippet="hi", url=gmail_message_url(id))


def test_grouping_and_order():
    msgs = [
        _msg("1", "Budget", "Mon, 1 Dec 2026 09:00:00 +0000"),
        _msg("2", "Re: budget", "Wed, 3 Dec 2026 09:00:00 +0000"),
        _msg("3", "Party", "Tue, 2 Dec 2026 09:00:00 +0000"),
        _msg("4", "", None),
    ]
    groups = group_by_subject(msgs)
    assert [g.subject for g in groups] == ["Budget", "Party", "(no subject)"]
    assert [m.id for m in groups[0].messages] == ["2", "1"]


def test_bad_date_is_tolerated():
    assert parse_date("not a date") is None
    groups = group_by_subject([_msg("1", "x", "garbage")])
    assert groups[0].latest is None


# --- fake Gmail API --------------------------------------------------------

class _Req:
    def __init__(self, fn):
        self.fn = fn

    def execute(self):
        return self.fn()


class FakeGmail:
    def __init__(self, store):
        self.store = store  # id -> (subject, from, date)
        self.list_calls = []

    def users(self):
        return self

    def messages(self):
        return self

    def list(self, userId, labelIds, maxResults, pageToken=None):
        self.list_calls.append(labelIds)
        ids = sorted(self.store)
        half = len(ids) // 2
        if pageToken is None:
            return _Req(lambda: {"messages": [{"id": i} for i in ids[:half]], "nextPageToken": "p2"})
        return _Req(lambda: {"messages": [{"id": i} for i in ids[half:]]})

    def get(self, userId, id, format, metadataHeaders):
        assert format == "metadata"
        subject, frm, date = self.store[id]
        return _Req(lambda: {
            "id": id, "threadId": "t" + id, "snippet": "snip " + id,
            "payload": {"headers": [
                {"name": "Subject", "value": subject},
                {"name": "From", "value": frm},
                {"name": "Date", "value": date},
                {"name": "Message-ID", "value": f"<{id}@mail>"},
            ]},
        })

    def new_batch_http_request(self, callback):
        svc = self

        class Batch:
            def __init__(self):
                self.items = []

            def add(self, req, request_id):
                self.items.append((req, request_id))

            def execute(self):
                for req, rid in self.items:
                    callback(rid, req.execute(), None)

        return Batch()


def test_end_to_end_with_fake_service():
    store = {
        "a1": ("Trip", "Bo <bo@x.com>", "Mon, 1 Dec 2026 09:00:00 +0000"),
        "a2": ("Re: Trip", "Cy <cy@x.com>", "Tue, 2 Dec 2026 09:00:00 +0000"),
        "a3": ("Invoice", "billing@x.com", "Sun, 30 Nov 2026 09:00:00 +0000"),
        "a4": ("[news] Invoice", "news@x.com", "Sat, 29 Nov 2026 09:00:00 +0000"),
    }
    svc = FakeGmail(store)
    ids = list(gmail_client.list_unread_ids(svc))
    assert sorted(ids) == sorted(store)
    assert svc.list_calls[0] == ["UNREAD", "INBOX"]

    groups = group_by_subject(gmail_client.fetch_messages(svc, ids))
    assert [(g.subject, len(g.messages)) for g in groups] == [("Trip", 2), ("Invoice", 2)]
    assert groups[0].messages[0].url == "https://mail.google.com/mail/u/0/#all/a2"

    data = json.loads(render.to_json(groups))
    assert data[0]["messages"][0]["search_url"].endswith("rfc822msgid%3Aa2%40mail")
    for fn in (render.to_text, render.to_markdown, render.to_html):
        out = fn(groups)
        assert "#all/a1" in out and "Invoice" in out


def test_limit_and_all_labels():
    store = {f"m{i}": ("s", "x@x.com", "") for i in range(6)}
    svc = FakeGmail(store)
    assert len(list(gmail_client.list_unread_ids(svc, inbox_only=False, limit=2))) == 2
    assert svc.list_calls[0] == ["UNREAD"]


def test_html_escapes_subjects():
    groups = group_by_subject([_msg("1", "<script>x</script>", None)])
    assert "<script>x" not in render.to_html(groups)
