from datetime import date, datetime
from urllib.parse import parse_qs, urlparse

from event_aggregator.gcal import api_body, template_link, to_ics
from event_aggregator.models import LOCAL_TZ, Event
from event_aggregator.sources import (
    find_when_in_text, google_calendar_feeds, normalize_url, parse_austin_gov, parse_chronicle,
    parse_chronicle_when, parse_ics, parse_jsonld_events, parse_lite_brite, parse_squarespace_json,
)

TODAY = date(2026, 11, 30)


def dt(y, mo, d, h, mi=0):
    return datetime(y, mo, d, h, mi, tzinfo=LOCAL_TZ)


def test_unwraps_chrome_distiller_links():
    url = ("chrome-distiller://abc_123/?title=Lite&time=1&url=https%3A%2F%2Fliteandbriteatx.com"
           "%2F2026%2F11%2F27%2Flite-brite-21-reused-austin-events-11-27%2F")
    assert normalize_url(url) == "https://liteandbriteatx.com/2026/11/27/lite-brite-21-reused-austin-events-11-27/"
    assert normalize_url("https://example.com/x?url=y") == "https://example.com/x?url=y"


AUSTIN_HTML = """
<div class="event-listing-data">
  <div class="time-date">
    <div class="publish-date"><time datetime="2026-12-05T17:00:00Z">Dec 5, 2026</time></div>
    <div class="publish-time"><time datetime="2026-12-05T11:00:00Z">11:00 AM</time>
      - <time datetime="2026-12-05T13:00:00Z">1:00 PM</time></div>
  </div>
  <div class="views-field-title"><a href="/parks/events/holiday-cheer">Holiday Cheer</a></div>
  <div class="event-location"><p class="address"><span class="organization">Montopolis Recreation Center</span><br>
  <span class="address-line1">1200 Montopolis Dr</span><br><span class="locality">Austin</span>,
  <span class="administrative-area">TX</span> <span class="postal-code">78741</span><br>
  <span class="country">United States</span></p></div>
</div>"""


def test_austin_gov_listing():
    [e] = parse_austin_gov(AUSTIN_HTML, "City", "https://www.austintexas.gov/events")
    assert e.title == "Holiday Cheer"
    assert e.start == dt(2026, 12, 5, 11) and e.end == dt(2026, 12, 5, 13)
    assert e.url == "https://www.austintexas.gov/parks/events/holiday-cheer"
    assert e.location == "Montopolis Recreation Center, 1200 Montopolis Dr, Austin, TX, 78741"


LITE_HTML = """
<h2>EVENTS WE'RE EYEING</h2>
<h3 class="wp-block-heading">Saturday 11/28</h3>
<ul class="wp-block-list">
<li><a href="https://example.com/slam">Slam Portal</a> at HOPE Outdoor Gallery<br><em>Space opera wrestling</em></li>
<li>(weekly thru 12/19) <a href="https://example.com/goat">Doom Metal Goat Yoga</a> at Jester King<br><em>Goats</em></li>
</ul>
<h3>Friday 1/1</h3>
<ul><li><a href="https://example.com/ny">New Year Thing</a> at Somewhere<br><em>x</em></li></ul>
"""


def test_lite_brite_post():
    events = parse_lite_brite(LITE_HTML, date(2026, 11, 27), "L+B", "https://liteandbriteatx.com/p/")
    assert [e.title for e in events] == ["Slam Portal", "Doom Metal Goat Yoga", "New Year Thing"]
    slam, goat, ny = events
    assert slam.start == date(2026, 11, 28) and slam.all_day
    assert slam.location == "HOPE Outdoor Gallery, Austin, TX"
    assert slam.url == "https://example.com/slam"
    assert "Space opera wrestling" in slam.description
    assert goat.tags == ["weekly thru 12/19"] and goat.location.startswith("Jester King")
    assert ny.start == date(2027, 1, 1)  # year rolls over


def test_chronicle_when_formats():
    w = lambda s: parse_chronicle_when(s, TODAY)  # noqa: E731
    assert w("Wed., Dec. 9, 6-9 p.m.") == [(dt(2026, 12, 9, 18), dt(2026, 12, 9, 21))]
    assert w("Sat., Dec. 12, 11 a.m.-4 p.m.") == [(dt(2026, 12, 12, 11), dt(2026, 12, 12, 16))]
    assert w("Mon., Nov. 30") == [(date(2026, 11, 30), None)]
    assert w("Nov. 27-30") == [(date(2026, 11, 27), date(2026, 11, 30))]
    assert w("Nov. 13-Dec. 24") == [(date(2026, 11, 13), date(2026, 12, 24))]
    assert w("Nov. 14 - March 21, 2027") == [(date(2026, 11, 14), date(2027, 3, 21))]
    assert w("Through Jan. 3") == [(TODAY, date(2027, 1, 3))]
    assert w("Mondays-Fridays, 8 a.m.-5 p.m. Continues through Dec. 11") == [(TODAY, date(2026, 12, 11))]
    assert w("Through Nov. 29") == []
    assert w("Mondays-Sundays, 2 p.m.-2 a.m. Continues through Dec. 30") == [(TODAY, date(2026, 12, 30))]
    many = w("Mon., Nov. 30, 3-9 p.m., Mon., Dec. 7, 3-9 p.m. and Mon., Dec. 14, 3-9 p.m.")
    assert [s for s, _ in many] == [dt(2026, 11, 30, 15), dt(2026, 12, 7, 15), dt(2026, 12, 14, 15)]
    assert w("Fri., Dec. 4, 10 p.m.-2 a.m.") == [(dt(2026, 12, 4, 22), dt(2026, 12, 5, 2))]
    assert w("Nov. - Dec.") == []


CHRON_HTML = """<ul><li class="fdn-pres-item"><div class="fdn-event-search-text-block">
<p class="fdn-teaser-headline"><a href="https://calendar.austinchronicle.com/event/x-1">Holiday Reuse Art Market</a></p>
<p class="fdn-teaser-subheadline"> Sat., Dec. 5, 11 a.m.-4 p.m. </p>
<div class="fdn-event-teaser-location-block"><p class="fdn-event-teaser-location"><a>Austin Creative Reuse</a></p>
<p class="fdn-inline-split-list fdn-teaser-infoline"><span> 2005 Wheless, Austin </span><span>East</span></p></div>
<span class="fdn-event-teaser-price"> Free </span>
<a class="fdn-teaser-tag-link">Visual Arts</a>
<div class="fdn-teaser-description">Fifty vendors.</div></div></li></ul>"""


def test_chronicle_listing():
    [e] = parse_chronicle(CHRON_HTML, "Chronicle", TODAY)
    assert e.title == "Holiday Reuse Art Market"
    assert e.start == dt(2026, 12, 5, 11) and e.end == dt(2026, 12, 5, 16)
    assert e.location == "Austin Creative Reuse, 2005 Wheless, Austin"
    assert "Price: Free" in e.description and e.tags == ["Visual Arts"]


def test_jsonld_and_ics():
    html = """<script type="application/ld+json">{"@graph":[{"@type":"MusicEvent","name":"Show",
      "startDate":"2026-12-10T20:00:00-06:00","location":{"name":"Club","address":{"streetAddress":"1 Main",
      "addressLocality":"Austin"}},"url":"/e/1"}]}</script>"""
    [e] = parse_jsonld_events(html, "S", "https://ex.com/cal")
    assert e.title == "Show" and e.location == "Club, 1 Main, Austin" and e.url == "https://ex.com/e/1"

    ics = ("BEGIN:VCALENDAR\r\nBEGIN:VEVENT\r\nSUMMARY:Fest\\, big\r\nDTSTART;VALUE=DATE:20261212\r\n"
           "DTEND;VALUE=DATE:20261214\r\nLOCATION:Park\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n")
    [f] = parse_ics(ics, "S", today=TODAY)
    assert f.title == "Fest, big" and f.start == date(2026, 12, 12) and f.end == date(2026, 12, 13)


def test_google_calendar_outputs():
    timed = Event("Show", dt(2026, 12, 10, 20), "S", end=dt(2026, 12, 10, 22), location="Club")
    q = parse_qs(urlparse(template_link(timed)).query)
    assert q["action"] == ["TEMPLATE"] and q["text"] == ["Show"]
    assert q["dates"] == ["20261211T020000Z/20261211T040000Z"]

    allday = Event("Market", date(2026, 12, 5), "S", end=date(2026, 12, 6))
    assert parse_qs(urlparse(template_link(allday)).query)["dates"] == ["20261205/20261207"]
    assert api_body(allday)["end"] == {"date": "2026-12-07"}

    ics = to_ics([timed, allday])
    assert "DTSTART:20261211T020000Z" in ics and "DTSTART;VALUE=DATE:20261205" in ics
    assert "DTEND;VALUE=DATE:20261207" in ics
    assert sorted(x.title for x in parse_ics(ics, "S", today=TODAY)) == ["Market", "Show"]


def test_ics_recurrence_exdate_and_cancellation():
    ics = "\r\n".join([
        "BEGIN:VCALENDAR", "VERSION:2.0",
        "BEGIN:VEVENT", "UID:a", "SUMMARY:Trail Workday",
        "DTSTART;TZID=America/Chicago:20260904T090000", "DTEND;TZID=America/Chicago:20260904T110000",
        "RRULE:FREQ=WEEKLY;BYDAY=FR", "EXDATE;TZID=America/Chicago:20261211T090000", "END:VEVENT",
        "BEGIN:VEVENT", "UID:a", "SUMMARY:Trail Workday", "STATUS:CANCELLED",
        "RECURRENCE-ID;TZID=America/Chicago:20261218T090000",
        "DTSTART;TZID=America/Chicago:20261218T090000", "DTEND;TZID=America/Chicago:20261218T110000",
        "END:VEVENT", "END:VCALENDAR", ""])
    days = sorted(e.start for e in parse_ics(ics, "S", today=TODAY, horizon_days=30))
    assert days == [dt(2026, 12, 4, 9), dt(2026, 12, 25, 9)]


def test_nested_jsonld_and_all_day_spans():
    html = """<script type="application/ld+json">{"@type":"CollectionPage","mainEntity":{"@type":"ItemList",
      "itemListElement":[{"@type":"ListItem","item":{"@type":"Event","name":"Exhibit",
        "startDate":"2026-11-05T06:00:00.000Z","endDate":"2026-12-03T05:59:59.999Z"}},
      {"@type":"ListItem","item":{"@type":"Event","name":"Open Mic",
        "startDate":"2026-11-03T00:30:00Z","endDate":"2026-12-01T02:30:00Z"}}]}}</script>"""
    exhibit, mic = parse_jsonld_events(html, "S", "https://ex.com/")
    assert (exhibit.start, exhibit.end) == (date(2026, 11, 5), date(2026, 12, 2))
    assert (mic.start, mic.end) == (date(2026, 11, 2), date(2026, 11, 30))


def test_embedded_google_calendar_feed():
    html = '<iframe src="https://calendar.google.com/calendar/embed?src=abc%40group.calendar.google.com&#038;ctz=America%2FChicago">'
    assert google_calendar_feeds(html) == [
        "https://calendar.google.com/calendar/ical/abc%40group.calendar.google.com/public/basic.ics"]


def test_squarespace_events():
    data = {"upcoming": [{"title": "Supper Club", "startDate": 1796515200000, "endDate": 1796526000000,
                          "fullUrl": "/events/2026/12/supper-club", "excerpt": "<p>Dinner</p>",
                          "location": {"addressTitle": "Cafe", "addressLine1": "1 Main St", "addressLine2": "Austin, TX"}}],
            "past": []}
    [e] = parse_squarespace_json(data, "S", "https://www.austinsistercities.com/events")
    assert e.title == "Supper Club" and e.url == "https://www.austinsistercities.com/events/2026/12/supper-club"
    assert e.start == dt(2026, 12, 5, 18) and e.end == dt(2026, 12, 5, 21)
    assert e.location == "Cafe, 1 Main St, Austin, TX" and e.description == "Dinner"


def test_when_from_prose():
    text = ("The annual Holiday Sing-Along is a free event from 5 to 8 p.m. Saturday, Dec. 5, on Congress "
            "Avenue. Hosts lead a sing-along at 6 p.m.")
    assert find_when_in_text("The holiday sing-along is Dec. 5", text, date(2026, 11, 12)) == (
        dt(2026, 12, 5, 17), dt(2026, 12, 5, 20))
    assert find_when_in_text("Trivia night, Sept. 30", "Come play.", date(2026, 8, 28)) == (date(2026, 9, 30), None)


def test_page_renders_with_portable_date_formats():
    from pathlib import Path

    from event_aggregator.render import render_index
    from event_aggregator.sources import SourceResult

    timed = Event("Show", dt(2030, 12, 10, 20, 5), "S", end=dt(2030, 12, 10, 22))
    allday = Event("Market", date(2030, 12, 5), "S", end=date(2030, 12, 7))
    html = render_index([allday, timed], [SourceResult("S", "https://ex.com", [timed, allday])], static=True)
    assert "8:05 PM" in html and "Tuesday, December 10" in html and "thru Dec 7" in html
    # "%-d"/"%-I" crash strftime on Windows.
    pkg = Path(__file__).parent.parent / "event_aggregator"
    for f in list(pkg.glob("*.py")) + list(pkg.glob("templates/*.html")):
        assert "%-" not in f.read_text(encoding="utf-8"), f
