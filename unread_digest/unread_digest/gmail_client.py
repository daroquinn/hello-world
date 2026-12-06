"""Fetch unread messages from Gmail.

Uses only the read-only ``gmail.metadata`` scope: headers and labels, never
message bodies. That scope can't use free-text search (``q=``), so unread mail
is selected with the ``UNREAD`` label instead.
"""

from __future__ import annotations

import os
from pathlib import Path
from typing import Iterator

from .core import Message, gmail_message_url, parse_date

SCOPES = ["https://www.googleapis.com/auth/gmail.metadata"]
HEADERS = ["Subject", "From", "Date", "Message-ID"]
BATCH_SIZE = 50  # Gmail recommends at most 50 requests per batch

CONFIG_DIR = Path(os.environ.get("UNREAD_DIGEST_HOME", Path.home() / ".config" / "unread-digest"))


def get_service(credentials_file: Path | None = None, token_file: Path | None = None):
    """Authorize (opening a browser on first run) and return a Gmail API client."""
    from google.auth.transport.requests import Request
    from google.oauth2.credentials import Credentials
    from google_auth_oauthlib.flow import InstalledAppFlow
    from googleapiclient.discovery import build

    credentials_file = credentials_file or CONFIG_DIR / "credentials.json"
    token_file = token_file or CONFIG_DIR / "token.json"

    creds = None
    if token_file.exists():
        creds = Credentials.from_authorized_user_file(str(token_file), SCOPES)
    if not creds or not creds.valid:
        if creds and creds.expired and creds.refresh_token:
            creds.refresh(Request())
        else:
            if not credentials_file.exists():
                raise FileNotFoundError(
                    f"OAuth client file not found at {credentials_file}. "
                    "See unread_digest/README.md, 'One-time setup'."
                )
            flow = InstalledAppFlow.from_client_secrets_file(str(credentials_file), SCOPES)
            creds = flow.run_local_server(port=0)
        token_file.parent.mkdir(parents=True, exist_ok=True)
        token_file.write_text(creds.to_json())
        token_file.chmod(0o600)
    return build("gmail", "v1", credentials=creds, cache_discovery=False)


def list_unread_ids(service, inbox_only: bool = True, limit: int | None = None) -> Iterator[str]:
    labels = ["UNREAD", "INBOX"] if inbox_only else ["UNREAD"]
    page_token = None
    count = 0
    while True:
        resp = (
            service.users()
            .messages()
            .list(userId="me", labelIds=labels, maxResults=500, pageToken=page_token)
            .execute()
        )
        for m in resp.get("messages", []):
            yield m["id"]
            count += 1
            if limit is not None and count >= limit:
                return
        page_token = resp.get("nextPageToken")
        if not page_token:
            return


def _to_message(raw: dict, account_index: int) -> Message:
    headers = {h["name"].lower(): h["value"] for h in raw.get("payload", {}).get("headers", [])}
    return Message(
        id=raw["id"],
        thread_id=raw.get("threadId", raw["id"]),
        subject=headers.get("subject", ""),
        sender=headers.get("from", ""),
        date=parse_date(headers.get("date")),
        snippet=raw.get("snippet", ""),
        url=gmail_message_url(raw["id"], account_index),
        rfc822_id=headers.get("message-id"),
    )


def fetch_messages(service, ids: list[str], account_index: int = 0) -> list[Message]:
    """Fetch metadata for many messages using batched requests."""
    results: dict[str, Message] = {}
    errors: list[str] = []

    def callback(request_id, response, exception):
        if exception is not None:
            errors.append(f"{request_id}: {exception}")
        else:
            results[request_id] = _to_message(response, account_index)

    for start in range(0, len(ids), BATCH_SIZE):
        batch = service.new_batch_http_request(callback=callback)
        for mid in ids[start : start + BATCH_SIZE]:
            batch.add(
                service.users().messages().get(
                    userId="me", id=mid, format="metadata", metadataHeaders=HEADERS
                ),
                request_id=mid,
            )
        batch.execute()

    if errors:
        import sys

        print(f"warning: {len(errors)} message(s) could not be fetched", file=sys.stderr)
    return [results[i] for i in ids if i in results]
