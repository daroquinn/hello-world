"""Output formats for grouped unread mail."""

from __future__ import annotations

import html
import json

from .core import SubjectGroup, gmail_rfc822_search_url


def _date(m) -> str:
    return m.date.strftime("%Y-%m-%d %H:%M") if m.date else "unknown date"


def to_text(groups: list[SubjectGroup]) -> str:
    total = sum(len(g.messages) for g in groups)
    lines = [f"{total} unread message(s) in {len(groups)} subject group(s)", ""]
    for g in groups:
        lines.append(f"== {g.subject} ({len(g.messages)})")
        for m in g.messages:
            lines.append(f"   {_date(m)}  {m.sender_name}")
            lines.append(f"   {m.url}")
        lines.append("")
    return "\n".join(lines)


def to_markdown(groups: list[SubjectGroup]) -> str:
    total = sum(len(g.messages) for g in groups)
    lines = [f"# Unread mail: {total} message(s), {len(groups)} subject(s)", ""]
    for g in groups:
        lines.append(f"## {g.subject} ({len(g.messages)})")
        lines.append("")
        for m in g.messages:
            sender = m.sender_name.replace("[", "\\[").replace("]", "\\]")
            lines.append(f"- [{_date(m)} from {sender}]({m.url})")
        lines.append("")
    return "\n".join(lines)


def to_json(groups: list[SubjectGroup], account_index: int = 0) -> str:
    data = [
        {
            "subject": g.subject,
            "count": len(g.messages),
            "messages": [
                {
                    "id": m.id,
                    "thread_id": m.thread_id,
                    "original_subject": m.subject,
                    "from": m.sender,
                    "date": m.date.isoformat() if m.date else None,
                    "snippet": m.snippet,
                    "url": m.url,
                    "search_url": gmail_rfc822_search_url(m.rfc822_id, account_index)
                    if m.rfc822_id
                    else None,
                }
                for m in g.messages
            ],
        }
        for g in groups
    ]
    return json.dumps(data, indent=2, ensure_ascii=False)


def to_html(groups: list[SubjectGroup]) -> str:
    e = html.escape
    total = sum(len(g.messages) for g in groups)
    parts = [
        "<!DOCTYPE html><html><head><meta charset='utf-8'>",
        "<title>Unread mail</title><style>",
        "body{font:15px/1.5 system-ui,sans-serif;max-width:52rem;margin:2rem auto;padding:0 1rem}",
        "details{border-bottom:1px solid #ddd;padding:.5rem 0}summary{cursor:pointer;font-weight:600}",
        ".n{color:#666;font-weight:400}li{margin:.25rem 0}.s{color:#666;font-size:.9em}",
        "</style></head><body>",
        f"<h1>Unread mail</h1><p>{total} message(s) in {len(groups)} subject group(s)</p>",
    ]
    for g in groups:
        parts.append(
            f"<details open><summary>{e(g.subject)} <span class='n'>({len(g.messages)})</span></summary><ul>"
        )
        for m in g.messages:
            parts.append(
                f"<li><a href='{e(m.url)}' target='_blank' rel='noopener'>{e(_date(m))} from "
                f"{e(m.sender_name)}</a><br><span class='s'>{e(m.snippet)}</span></li>"
            )
        parts.append("</ul></details>")
    parts.append("</body></html>")
    return "\n".join(parts)
