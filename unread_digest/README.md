# unread-digest

Lists your unread Gmail messages as links that open each full message, grouped by subject.

```
7 unread message(s) in 3 subject group(s)

== Trip planning (3)
   2026-12-05 18:02  Bo Smith
   https://mail.google.com/mail/u/0/#all/18c2f0a1b2c3d4e5
   ...
```

## How it works

1. **Find unread mail.** It asks the Gmail API for messages with the `UNREAD` label (and `INBOX`, unless you pass `--all-labels`).
2. **Fetch headers only.** It reads Subject, From, Date and Message-ID in batches of 50. The OAuth scope is `gmail.metadata`, so the tool **cannot read message bodies, send, delete, or mark anything read**.
3. **Group by subject.** Subjects are normalized before grouping: `Re:`, `Fwd:`, `AW:`, `SV:`, `Re[2]:` and similar prefixes are removed, as are `[list-name]` tags and extra spaces, and case is ignored. So "Budget", "RE: budget" and "[team] Fwd: Budget" land in one group. Groups are sorted by newest message first.
4. **Build links.** Each message gets `https://mail.google.com/mail/u/N/#all/<id>`, which opens the full message in Gmail. JSON output also includes a backup link that searches by `rfc822msgid:`.

## One-time setup

1. In the [Google Cloud console](https://console.cloud.google.com/), create a project and enable the **Gmail API**.
2. Under **Google Auth Platform**, configure the consent screen (External, Testing) and add yourself as a test user.
3. Create an **OAuth client ID** of type **Desktop app** and download the JSON.
4. Save it as `~/.config/unread-digest/credentials.json` (or pass `--credentials PATH`).
5. Install the dependencies: `pip install -r requirements.txt`

The first run opens a browser so you can sign in. The resulting token is saved (mode 600) to `~/.config/unread-digest/token.json`. Set `UNREAD_DIGEST_HOME` to keep both files somewhere else.

## Usage

Run these from this folder:

```bash
python -m unread_digest                          # plain text to the terminal
python -m unread_digest -f html -o unread.html   # clickable page, collapsible groups
python -m unread_digest -f markdown              # for notes apps
python -m unread_digest -f json                  # for scripts
python -m unread_digest --all-labels --limit 200
python -m unread_digest --account-index 1        # if this account is /mail/u/1 in your browser
```

## Tests

```bash
python -m pytest
```

The tests use a fake Gmail service, so they need no credentials or network access.

## Layout

| File | Role |
|---|---|
| `unread_digest/core.py` | Subject normalization, link building, grouping (no network) |
| `unread_digest/gmail_client.py` | OAuth sign-in, listing unread IDs, batched header fetches |
| `unread_digest/render.py` | Text, Markdown, JSON and HTML output |
| `unread_digest/cli.py` | Command-line options |
