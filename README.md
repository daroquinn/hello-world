# hello-world
this is intimidating lmao

I'm here because I'm trying to learn to use SBURB Legacy, which is an HTML5 engine produced by WhatPumpkin for the explicit purpose of creating Homestuck-style walkabouts.  It's intimidating.  I took one university-level HTML class, but the person teaching it wasn't really qualified, honestly. 

---

# Austin Events aggregator

Pulls events from several online calendars into one filterable page, with
buttons to put any event on your Google Calendar.

Calendars supported out of the box (edit `config/sources.json`, or use the
**Calendars** panel in the app):

| Source | How it's read |
| --- | --- |
| City of Austin (`austintexas.gov/events?...`) | listing page, any filter combination, first 3 pages |
| Austin Chronicle (`calendar.austinchronicle.com/austin/EventSearch?...`) | listing page, any filter combination, first 3 pages |
| Lite + Brite (`liteandbriteatx.com`) | the site root = latest weekly newsletter; a post URL = that post |
| Austin Sister Cities (`austinsistercities.com/events`) | the site's Squarespace event feed |
| Capital Area Master Naturalists (`camn.org/camn-calendar/`) | the Google Calendar embedded in the page, including repeating events |
| KUT (`kut.org/tags/kut-events`) | KUT's event-announcement articles; date and time are read from the article text |
| Community Impact (`communityimpact.com/austin/calendar/`) | schema.org event data on the page |
| Anything else | an `.ics` feed, a Squarespace events page, a page with an embedded Google Calendar, or any page with schema.org Event data |

`chrome-distiller://…` (Chrome reader-mode) links are fine to paste: the real
page URL is pulled out of them.

## Run it

**Without typing commands:** install Python from python.org (on Windows, tick
"Add python.exe to PATH" in the installer). Then double-click
**`Start Austin Events.bat`** on Windows or **`Start Austin Events (Mac).command`**
on a Mac. The first run takes a minute to set up; after that the app opens in
your browser in a few seconds. Keep the window that appears open while you use
the app, and close it to quit.

**From a terminal:**

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt     # Windows: .venv\Scripts\pip
.venv/bin/python -m event_aggregator          # desktop mode: opens http://127.0.0.1:8765
```

Other modes:

```bash
python -m event_aggregator serve --host 0.0.0.0 --port 8000  # host it on a server
python -m event_aggregator build site/                         # write a static site
python -m event_aggregator list                                # print events in the terminal
```

## Google Calendar

Every event has three options:

* **＋ Google Calendar** opens Google Calendar with the event filled in, and you
  click Save. This needs no setup and works on the hosted page too.
* **.ics** downloads the event for any calendar app.
* **Add directly** (desktop app only, optional) inserts the event with one
  click through the Google Calendar API. To turn it on:
  1. In Google Cloud Console, create a project and enable the **Google Calendar API**.
  2. Set up the OAuth consent screen (External, and add yourself as a test user).
  3. Create an OAuth client ID of type **Desktop app**, download the JSON, and
     save it as `config/credentials.json`.
  4. Restart the app. The first click opens a Google sign-in. The token is saved
     to `config/token.json`, and both files are git-ignored.
  Set `GOOGLE_CALENDAR_ID` to add events to a calendar other than your primary one.

To **subscribe** to everything, use `events.ics` from the hosted site. In Google
Calendar, go to *Other calendars → + → From URL* and paste
`https://<you>.github.io/hello-world/events.ics`. Google refreshes it every few hours.

## Hosting on GitHub Pages

`.github/workflows/events-site.yml` rebuilds the static site every 6 hours and
publishes it. Turn it on once under **Settings → Pages → Source: GitHub Actions**.
The static page has search, filters, the Google Calendar links and the .ics
feed. Adding or removing calendars there is done by editing
`config/sources.json`.

## Tests

```bash
.venv/bin/pip install pytest && .venv/bin/python -m pytest
```
