"""Command line entry point: ``python -m unread_digest``."""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

from . import render
from .core import group_by_subject


def build_parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(
        prog="unread-digest",
        description="List links to your unread Gmail messages, grouped by subject.",
    )
    p.add_argument("-f", "--format", choices=["text", "markdown", "json", "html"], default="text")
    p.add_argument("-o", "--output", type=Path, help="write to this file instead of stdout")
    p.add_argument("--all-labels", action="store_true",
                   help="include unread mail outside the inbox (archived, other labels)")
    p.add_argument("--limit", type=int, help="fetch at most this many unread messages")
    p.add_argument("--account-index", type=int, default=0,
                   help="the N in mail.google.com/mail/u/N, if you're signed into several accounts")
    p.add_argument("--credentials", type=Path, help="path to OAuth client JSON")
    p.add_argument("--token", type=Path, help="path to store the authorized token")
    return p


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)

    from . import gmail_client

    try:
        service = gmail_client.get_service(args.credentials, args.token)
    except FileNotFoundError as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 2

    ids = list(gmail_client.list_unread_ids(service, inbox_only=not args.all_labels, limit=args.limit))
    messages = gmail_client.fetch_messages(service, ids, args.account_index)
    groups = group_by_subject(messages)

    if args.format == "json":
        out = render.to_json(groups, args.account_index)
    else:
        out = {"text": render.to_text, "markdown": render.to_markdown, "html": render.to_html}[
            args.format
        ](groups)

    if args.output:
        args.output.write_text(out, encoding="utf-8")
        print(f"wrote {len(messages)} message(s) in {len(groups)} group(s) to {args.output}",
              file=sys.stderr)
    else:
        print(out)
    return 0
