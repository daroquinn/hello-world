const test = require("node:test");
const assert = require("node:assert/strict");
const L = require("../linkcore.js");

test("strips common trackers and keeps real parameters", () => {
  const c = L.cleanUrl("https://example.com/post?id=7&utm_source=news&utm_medium=email&fbclid=abc&page=2#top");
  assert.equal(c.url, "https://example.com/post?id=7&page=2#top");
  assert.deepEqual(c.removed, ["utm_source", "utm_medium", "fbclid"]);
});

test("site-specific trackers", () => {
  assert.equal(L.cleanUrl("https://www.youtube.com/watch?v=abc123&si=XYZ&feature=share").url, "https://www.youtube.com/watch?v=abc123");
  assert.equal(L.cleanUrl("https://www.amazon.com/dp/B000123/ref=sr_1_1?tag=aff-20&keywords=lamp").url, "https://www.amazon.com/dp/B000123?keywords=lamp");
  assert.equal(L.cleanUrl("https://github.com/o/r/blob/x?ref=main").url, "https://github.com/o/r/blob/x?ref=main");
  assert.equal(L.cleanUrl("https://site.com/a?ref=newsletter").url, "https://site.com/a");
  assert.equal(L.cleanUrl("https://x.com/user/status/1?s=20&t=abc").url, "https://x.com/user/status/1");
});

test("unwraps redirect wrappers", () => {
  const g = L.cleanUrl("https://www.google.com/url?q=https%3A%2F%2Fexample.org%2Fa%3Futm_source%3Dx&sa=D");
  assert.equal(g.url, "https://example.org/a");
  assert.ok(g.unwrapped);
  assert.equal(L.cleanUrl("https://nam02.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.org%2Fdoc&data=05").url, "https://example.org/doc");
  assert.equal(L.cleanUrl("https://l.facebook.com/l.php?u=https%3A%2F%2Fexample.org%2F&h=AT0").url, "https://example.org/");
  assert.equal(L.cleanUrl("https://urldefense.proofpoint.com/v2/url?u=https-3A__example.org_page&d=DwM").url, "https://example.org/page");
  assert.equal(L.cleanUrl("https://click.mail.shop.com/track?url=https%3A%2F%2Fshop.com%2Fsale").url, "https://shop.com/sale");
});

test("flags opaque redirects it cannot resolve offline", () => {
  assert.ok(L.cleanUrl("https://bit.ly/3abc").opaque);
  assert.ok(L.cleanUrl("https://news.us1.list-manage.com/track/click?u=1&id=2").opaque);
  assert.ok(!L.cleanUrl("https://example.com/").opaque);
});

test("finds plain, markdown, www and parenthesised links with clean ends", () => {
  const t = "See https://en.wikipedia.org/wiki/Foo_(bar). Also (www.example.com/x), and [Docs](https://d.io/a_(b)) here.";
  const raws = L.findLinks(t).map((l) => l.raw);
  assert.deepEqual(raws, ["https://en.wikipedia.org/wiki/Foo_(bar)", "www.example.com/x", "https://d.io/a_(b)"]);
});

test("HTML input uses anchor text and decodes entities", () => {
  const html = '<p>Read <a href="https://ex.com/a?x=1&amp;utm_source=n">the full report</a> now.</p><p><a href="https://ex.com/unsubscribe">Unsubscribe</a></p>';
  const { items } = L.condense(html);
  assert.equal(items[0].textTitle, "The full report");
  assert.equal(items[0].url, "https://ex.com/a?x=1");
  assert.equal(items[items.length - 1].url, "https://ex.com/unsubscribe");
});

test("descriptions come from context, and a URL alone borrows the line above", () => {
  const t = "Watch the keynote recording:\nhttps://www.youtube.com/watch?v=k1\n\nThe new pricing page is at https://acme.com/pricing if you need it.";
  const { items } = L.condense(t);
  const yt = items.find((i) => i.host.includes("youtube"));
  assert.match(yt.textTitle, /keynote recording/);
  const p = items.find((i) => i.url.endsWith("/pricing"));
  assert.match(p.textTitle + " " + p.description, /new pricing page/);
});

test("ranking: strong cues and repeats beat footer and share links", () => {
  const t = [
    "Hi team,",
    "Must read before Friday: https://blog.acme.com/2026/12/how-we-cut-costs-by-half?utm_campaign=q4",
    "Also see https://blog.acme.com/2026/12/how-we-cut-costs-by-half again later.",
    "Random homepage: https://acme.com/",
    "Share on Twitter https://twitter.com/intent/tweet?text=hi",
    "Unsubscribe here: https://acme.com/email/unsubscribe?id=1",
  ].join("\n");
  const { items: all, stats } = L.condense(t);
  // The share button is social media, so it sits in the collapsed self-promotion section; the rest is the ranked list.
  assert.equal(all.find((i) => i.url.includes("intent/tweet")).section, "promo");
  const items = all.filter((i) => !i.section);
  assert.equal(items[0].url, "https://blog.acme.com/2026/12/how-we-cut-costs-by-half");
  assert.equal(items[0].mentions, 2);
  assert.equal(items[0].tier, 1);
  assert.equal(stats.merged, 1);
  assert.ok(items[items.length - 1].url.includes("unsubscribe"));
});

test("generic anchors fall back to sentence context", () => {
  const { items } = L.condense("The conference agenda is ready, [click here](https://conf.io/agenda).");
  assert.match(items[0].textTitle, /conference agenda/);
});

test("copy formats", () => {
  const { items } = L.condense("Great talk: https://ex.com/talk?utm_source=x");
  assert.match(L.toPlain(items), /^1\. .+\n {3}https:\/\/ex\.com\/talk\n {3}Goes to: .+ex\.com/);
  assert.match(L.toMarkdown(items), /^1\. \[.+\]\(https:\/\/ex\.com\/talk\) — .+ex\.com/);
});

test("empty and junk input", () => {
  assert.equal(L.condense("").items.length, 0);
  assert.equal(L.condense("no links at all. www. http://").items.length, 0);
});

const tierOf = (text, frag) => L.condense(text).items.find((i) => i.url.includes(frag));

test("marketing and subscription offers never rank as interesting", () => {
  const cases = [
    ["Huge news! 50% off everything this weekend: https://acme.com/collections/all", "acme.com"],
    ["Don't miss out, upgrade to Premium today: https://news.site/account", "news.site"],
    ["Must read! Become a paid subscriber https://writer.substack.com/subscribe", "substack"],
    ["Check this out https://shop.brand.com/new", "shop.brand.com"],
    ["Highly recommend https://www.amazon.com/dp/B01?tag=me-20", "amazon.com"],
    ["Register for our free webinar https://acme.io/events/x", "acme.io"],
  ];
  for (const [text, frag] of cases) {
    const it = tierOf(text, frag);
    assert.ok(it.marketing, "not flagged: " + text);
    assert.equal(it.tier, 3, text);
    assert.ok(it.score <= 20, text);
  }
});

test("ad clicks and paid campaigns are removed from the list, not just ranked low", () => {
  for (const text of ["Amazing new guide https://brand.com/guide?utm_medium=cpc&utm_source=google", "Interesting https://store.com/item?gclid=abc"]) {
    const r = L.condense(text);
    assert.equal(r.items.length, 0, text);
    assert.equal(r.stats.removedCount, 1, text);
  }
});

test("ordinary content about pricing or launches is not mistaken for marketing", () => {
  const it = tierOf("Interesting read on pricing pages: https://pricinglab.io/blog/why-three-tiers-win", "pricinglab");
  assert.equal(it.marketing, null);
  assert.ok(it.tier <= 2);
  const doc = tierOf("Must read before Friday: https://eng.acme.dev/2026/12/outage-postmortem?utm_source=slack", "postmortem");
  assert.equal(doc.marketing, null);
  assert.equal(doc.tier, 1);
});

test("every link gets a description of where it goes", () => {
  const t = [
    "Notes https://eng.acme.dev/2026/12/outage-postmortem",
    "Video https://www.youtube.com/watch?v=abc",
    "Call https://zoom.us/j/8812345670?pwd=x",
    "Short https://bit.ly/3x",
    "Follow https://www.instagram.com/acme/",
    "Bye https://lists.acme.dev/unsubscribe?id=1",
    "Tweet https://twitter.com/intent/tweet?text=hi",
    "Via https://www.google.com/url?q=https%3A%2F%2Fex.org%2Fnews%2Fbig-story",
  ].join("\n");
  const d = Object.fromEntries(L.condense(t).items.map((i) => [new URL(i.url).hostname, i.destination]));
  assert.match(d["eng.acme.dev"], /^Blog post on eng\.acme\.dev: “Outage postmortem”\.$/);
  assert.equal(d["www.youtube.com"], "YouTube video.");
  assert.equal(d["zoom.us"], "Zoom meeting (meeting ID 8812345670).");
  assert.match(d["bit.ly"], /^Shortened link via bit\.ly\. .*hidden/);
  assert.equal(d["www.instagram.com"], "Instagram profile (@acme).");
  assert.equal(d["lists.acme.dev"], "Unsubscribe page on lists.acme.dev.");
  assert.match(d["twitter.com"], /^Share button/);
  assert.match(d["ex.org"], /^Article on ex\.org: “Big story” \(unwrapped from a google\.com redirect\)\.$/);
  for (const v of Object.values(d)) assert.ok(v && v.length > 5);
});

test("links sharing a name are merged as duplicates", () => {
  const t = [
    '<p>Read <a href="https://news.example.com/story-123?utm_source=x">The 2027 Budget Explained</a> today.</p>',
    '<p>Mirror: <a href="https://bit.ly/abc">The 2027 budget explained</a></p>',
    '<p>Also <a href="https://other.org/budget">the 2027 budget explained!</a></p>',
    '<p><a href="https://unrelated.com/a">Something else entirely</a></p>',
  ].join("");
  const { items, stats } = L.condense(t);
  assert.equal(items.length, 2);
  const b = items.find((i) => /budget/i.test(i.title));
  assert.equal(b.url, "https://news.example.com/story-123"); // non-shortened, earliest kept
  assert.deepEqual(b.alts.sort(), ["https://bit.ly/abc", "https://other.org/budget"]);
  assert.equal(b.mentions, 3);
  assert.equal(stats.sameName, 2);
});

test("context names merge across lines but not within one sentence", () => {
  const two = L.condense("Compare https://a.com/one-thing and https://b.com/other-thing before the review.");
  assert.equal(two.items.length, 2);
  const lines = L.condense("Agenda for Monday: https://a.com/agenda-v1\n\nAgenda for Monday: https://docs.example.com/agenda-final");
  assert.equal(lines.items.length, 1);
});

test("fallback labels are not treated as names", () => {
  const { items } = L.condense("https://www.youtube.com/watch?v=one\n\nhttps://www.youtube.com/watch?v=two");
  assert.equal(items.length, 2);
});

test("HTML: larger text becomes a heading, and the smaller text under it describes its link", () => {
  const html = `
    <table><tr><td style="font-family:Arial;font-size:14px">Hi there, here is this week's roundup of things worth your time and a few notes.</td></tr>
    <tr><td style="font-size:24px;font-weight:bold"><a href="https://ex.com/2026/12/rust-in-production?utm_source=nl">Rust in production</a></td></tr>
    <tr><td style="font-size:14px">A three-year retrospective from the payments team on memory safety, hiring and build times.</td></tr>
    <tr><td><h2><a href="https://ex.com/events/summit">Summit</a></h2><p>Our yearly meetup, now with a remote track.</p></td></tr>
    <tr><td style="font-size:14px">Plain paragraph with <a href="https://ex.com/other">a link</a> in it.</td></tr></table>`;
  const text = L.htmlToText(html);
  assert.match(text, /^## \[Rust in production\]/m);
  assert.match(text, /^## \[Summit\]/m);
  const { items } = L.condense(html);
  const rust = items.find((i) => i.url.includes("rust"));
  assert.equal(rust.textTitle, "Rust in production");
  assert.match(rust.description, /^A three-year retrospective/);
  const summit = items.find((i) => i.url.includes("summit"));
  assert.match(summit.description, /yearly meetup/);
  const other = items.find((i) => i.url.endsWith("/other"));
  assert.match(other.description, /Plain paragraph/);
});

test("Markdown and underlined headings use the note below; same-size text below is not a note", () => {
  const md = [
    "# Weekly links",
    "",
    "## [Why three tiers win](https://pricinglab.io/blog/why-three-tiers-win)",
    "A short explainer on anchoring and decoy pricing, with real conversion data.",
    "",
    "Big Launch https://acme.dev/launch",
    "===========",
    "",
    "Everything that shipped in version 4.",
    "",
    "## Section with https://a.dev/x",
    "## Another heading right below",
  ].join("\n");
  const { items } = L.condense(md);
  const p = items.find((i) => i.host === "pricinglab.io");
  assert.equal(p.textTitle, "Why three tiers win");
  assert.match(p.description, /anchoring and decoy pricing/);
  const launch = items.find((i) => i.url.includes("launch"));
  assert.equal(launch.textTitle, "Big Launch");
  assert.match(launch.description, /shipped in version 4/);
  const sec = items.find((i) => i.host === "a.dev");
  assert.equal(sec.textTitle, "Section with");
  assert.ok(!/Another heading/.test(sec.description));
});

test("plain text ALL-CAPS heading after a blank line", () => {
  const t = "Intro paragraph here.\n\nREAD THIS FIRST https://ex.com/start-here-guide\nHow to set up your account in five minutes.";
  const it = L.condense(t).items[0];
  assert.match(it.description, /set up your account/);
});

test("social media links go in the self-promotion section without being ranked down; video sites are not social media", () => {
  const t = [
    "Must read, highly recommend this thread https://x.com/someone/status/123",
    "Great discussion https://www.reddit.com/r/programming/comments/abc/some_post/",
    "Our page https://www.linkedin.com/company/acme",
    "Essential https://old.reddit.com/r/x",
    "Must watch https://www.tiktok.com/@a/video/1",
    "Highly recommend this talk https://www.youtube.com/watch?v=k",
  ].join("\n");
  const { items, stats } = L.condense(t);
  for (const it of items.filter((i) => !i.host.includes("youtube"))) {
    assert.ok(it.social, it.url);
    assert.equal(it.section, "promo", it.url);
    assert.match(it.why[0], /^social media \(/);
  }
  assert.ok(items.find((i) => i.host === "x.com").score > 30, "a recommended thread isn't capped");
  const yt = items.find((i) => i.host.includes("youtube"));
  assert.equal(yt.social, null);
  assert.equal(yt.section, "");
  assert.equal(items[items.length - 1], yt, "the main list comes after the sections");
  assert.equal(stats.social, 5);
  assert.match(items.find((i) => i.host === "x.com").destination, /^Post on X \(Twitter\)/);
});

const item = (str, x, y, h, w) => ({ str, x, y, h, w: w ?? str.length * h * 0.5 });

test("PDF: headings by size, notes, link annotations, wrapped lines and split URLs", () => {
  const pages = [{
    items: [
      item("Quarterly Engineering Review", 72, 720, 24),
      item("Rust in production", 72, 680, 16),
      item("A three-year retrospective on memory safety and", 72, 660, 11),
      item("build times from the payments team.", 72, 647, 11),
      item("Full data is at https://data.example.org/reports/2026/", 72, 610, 11),
      item("q4-latency.csv for anyone who wants it, and we keep infor-", 72, 597, 11),
      item("mation in one place.", 72, 584, 11),
      item("Click", 72, 550, 11, 25), item(" here", 97, 550, 11, 25), item(" for the agenda.", 122, 550, 11),
    ],
    links: [
      { url: "https://eng.example.org/2026/12/rust-in-production?utm_source=pdf", rect: [70, 676, 220, 698] },
      { url: "https://example.org/agenda", rect: [70, 548, 148, 562] },
      { url: "https://example.org/logo-target", rect: [400, 700, 500, 740] },
    ],
  }];
  const text = L.pdfToText(pages);
  assert.match(text, /^# Quarterly Engineering Review/m);
  assert.match(text, /^## \[Rust in production\]\(https:\/\/eng\.example\.org/m);
  assert.match(text, /memory safety and build times/);
  assert.match(text, /https:\/\/data\.example\.org\/reports\/2026\/q4-latency\.csv for anyone/);
  assert.match(text, /keep information in one place/);
  const { items } = L.condense(text);
  const rust = items.find((i) => i.url.includes("rust"));
  assert.equal(rust.url, "https://eng.example.org/2026/12/rust-in-production");
  assert.match(rust.description, /three-year retrospective/);
  assert.ok(items.find((i) => i.url === "https://data.example.org/reports/2026/q4-latency.csv"));
  const agenda = items.find((i) => i.url.endsWith("/agenda"));
  assert.match(agenda.title, /agenda/i);
  assert.ok(items.find((i) => i.url.endsWith("/logo-target")));
});

test("PDF with no text gives empty output", () => {
  assert.equal(L.pdfToText([{ items: [], links: [] }]), "");
});

test("OCR address repair", () => {
  assert.equal(L.fixOcrUrls("see https;//example.com/a and http : //x.org"), "see https://example.com/a and http://x.org");
  assert.equal(L.fixOcrUrls("visit www . example.com today"), "visit www.example.com today");
  assert.equal(L.fixOcrUrls("go to https://example. com/path"), "go to https://example.com/path");
});

test("OCR results become headings, notes and links", () => {
  const word = (text, x0, x1, conf = 95) => ({ text, confidence: conf, bbox: { x0, x1, y0: 0, y1: 0 } });
  const line = (y, h, words) => ({ bbox: { x0: 0, x1: 900, y0: y - h, y1: y }, baseline: { y0: y - h * 0.2, y1: y - h * 0.2 }, rowAttributes: { row_height: h }, words });
  const result = { data: { imageHeight: 1200, blocks: [{ paragraphs: [
    { lines: [line(120, 60, [word("Weekly", 50, 250), word("Digest", 270, 450)])] },
    { lines: [line(220, 40, [word("Read:", 50, 150), word("https://blog.example.org/2026/12/", 160, 700)]),
              line(265, 40, [word("cache-invalidation-explained", 50, 600)])] },
    { lines: [line(340, 26, [word("A", 50, 60), word("clear", 70, 140), word("walkthrough", 150, 330), word("of", 340, 370), word("cache", 380, 470), word("keys.", 480, 560)])] },
    { lines: [line(420, 26, [word("Follow", 50, 140), word("us", 150, 190), word("https://instagram.com/acme", 200, 600)])] },
    { lines: [line(470, 26, [word("~~", 50, 70, 10)])] },
  ] }] } };
  const text = L.fixOcrUrls(L.pdfToText([L.ocrToPage(result, 1)]));
  assert.match(text, /^# Weekly Digest/m);
  assert.match(text, /^## Read: https:\/\/blog\.example\.org\/2026\/12\/cache-invalidation-explained$/m);
  assert.match(text, /^A clear walkthrough of cache keys\.$/m);
  assert.ok(!/~~/.test(text));
  const { items } = L.condense(text);
  const blog = items.find((i) => i.host === "blog.example.org");
  assert.equal(blog.url, "https://blog.example.org/2026/12/cache-invalidation-explained");
  assert.match(blog.description, /walkthrough of cache keys/);
  assert.ok(items.find((i) => i.host === "instagram.com").social);
});

test("a short label only borrows the line directly above, not across a blank line", () => {
  const { items } = L.condense("An unrelated paragraph about something else.\n\nFollow us: https://instagram.com/acme");
  assert.ok(!/unrelated/.test(items[0].title + items[0].description));
});


test("titles describe the destination instead of repeating the link text", () => {
  const t = [
    "I highly recommend this talk on caching: https://www.youtube.com/watch?v=k",
    "Maya put together [the Q1 roadmap draft](https://docs.google.com/document/d/1A/edit) for review.",
    "Interesting read on pricing pages: https://pricinglab.io/blog/why-three-tiers-win",
    "Follow us on Instagram https://instagram.com/acme",
    "Unsubscribe: https://lists.acme.dev/unsubscribe?id=1",
  ].join("\n");
  const by = Object.fromEntries(L.condense(t).items.map((i) => [i.host.replace(/^www\./, ""), i]));
  assert.equal(by["youtube.com"].title, "YouTube video: Talk on caching");
  assert.equal(by["docs.google.com"].title, "Google Doc: Q1 roadmap draft");
  assert.equal(by["pricinglab.io"].title, "Blog post: Why three tiers win");
  assert.equal(by["instagram.com"].title, "Instagram profile (instagram.com)");
  assert.equal(by["lists.acme.dev"].title, "Unsubscribe page (lists.acme.dev)");
  for (const it of Object.values(by)) assert.notEqual(it.title, it.textTitle);
});

test("previews are never fetched for tracking, account or share links", () => {
  const t = "a https://bit.ly/x\nb https://acme.com/unsubscribe?u=1\nc https://twitter.com/intent/tweet?text=x\nd https://acme.com/account/confirm?token=abc\ne https://acme.com/blog/real-post";
  const r = Object.fromEntries(L.condense(t).items.map((i) => [i.url, L.previewBlockReason(i)]));
  assert.match(r["https://bit.ly/x"], /tracking/);
  assert.match(r["https://acme.com/unsubscribe?u=1"], /account or subscription/);
  assert.match(r["https://twitter.com/intent/tweet?text=x"], /share/);
  assert.match(r["https://acme.com/account/confirm?token=abc"], /account/);
  assert.equal(r["https://acme.com/blog/real-post"], "");
});

test("links whose descriptions are more than 60% alike are merged as duplicates", () => {
  const t = [
    "Read the new report on how our team cut cloud costs by 40 percent this year: https://a.example.com/report",
    "Later in the issue:",
    "See how our team cut cloud costs by 40 percent this year, in the new report https://b.example.org/cost-story",
    "Unrelated: the quarterly hiring plan for the platform group https://c.example.com/hiring",
    "Our team cut travel costs by 10 percent last spring, says the finance note https://e.example.com/travel",
    "Two in one line: compare old pricing https://d.example.com/x and new pricing https://d.example.com/y",
  ].join("\n");
  const { items, stats } = L.condense(t);
  const a = items.find((i) => i.url === "https://a.example.com/report");
  assert.deepEqual(a.alts, ["https://b.example.org/cost-story"]);
  assert.equal(a.altWhy["https://b.example.org/cost-story"], "description");
  assert.equal(stats.sameDescription, 1);
  for (const u of ["https://c.example.com/hiring", "https://e.example.com/travel", "https://d.example.com/x", "https://d.example.com/y"])
    assert.ok(items.some((i) => i.url === u), u + " kept separate");
  assert.ok(L.bodySimilarity(L.bodyWords("our team cut cloud costs by 40 percent"), L.bodyWords("our team cut travel costs by 10 percent last spring")) <= 0.6);
});

test("dates, times, prices and other details from the text are kept in the title and description", () => {
  const long = "Our yearly community gathering returns with workshops, lightning talks, a hiring fair, sponsor booths, a hallway track and plenty of time to meet the people behind the projects you rely on every single day, on Saturday, March 14, 2027 at 9:30 am PT; early tickets are $120 until Jan 31.";
  const t = [
    "Webinar on caching at the edge, Thursday, Dec 11 at 3 pm ET: https://events.example.com/webinars/edge-caching",
    long + " https://conf.example.org/2027",
    "Monthly meetup on Rust tooling and testing, March 5: https://meet.example.com/rust-march",
    "Monthly meetup on Rust tooling and testing, June 4: https://meet.example.com/rust-june",
  ].join("\n");
  const { items } = L.condense(t);
  const by = Object.fromEntries(items.map((i) => [new URL(i.url).pathname, i]));
  const web = by["/webinars/edge-caching"];
  assert.match(web.title, /Dec 11/); assert.match(web.title, /3 pm ET/);
  const conf = by["/2027"];
  assert.ok(conf.descBase.endsWith("…"), "long description is cut");
  for (const d of ["Saturday, March 14, 2027", "9:30 am PT", "$120", "Jan 31"]) assert.ok(conf.description.includes(d), d + " kept");
  assert.match(conf.title, /March 14, 2027/);
  // Near-identical wording but different dates: two separate meetups, not duplicates.
  assert.ok(by["/rust-march"] && by["/rust-june"]);
  assert.match(by["/rust-june"].title, /June 4/);
  assert.deepEqual(L.detailsOf("We may monitor sat data next week, v2.4.1, EUR 200, 1.5 TB").map((d) => d.text), ["next week", "v2.4.1", "EUR 200", "1.5 TB"]);
});

test("vendor markets and calls for vendors are grouped first, in their own section", () => {
  const t = [
    "Postmortem of last week's checkout outage, must read: https://eng.example.dev/blog/outage",
    "Call for vendors: apply by March 1 for a table at the Spring Fling https://springfling.example.org/apply",
    "Saturday farmers market reopens on Main Street https://town.example.gov/news/farmers-market",
    "Holiday craft fair, Dec 13 at the library https://library.example.org/events/craft-fair",
    "Details for vendors https://maker.example.com/vendor-applications",
    "Stocks slump as Treasury yields climb https://www.reuters.com/markets/us/stocks-slump/",
    "Our vendor risk management review and third-party vendors list https://docs.example.com/vendors",
    "Join our marketing webinar https://acme.com/webinars/email",
  ].join("\n");
  const { items, stats } = L.condense(t);
  const vendor = items.filter((i) => i.vendor).map((i) => new URL(i.url).pathname);
  assert.deepEqual(vendor.sort(), ["/apply", "/news/farmers-market", "/events/craft-fair", "/vendor-applications"].sort());
  assert.equal(stats.vendors, 4);
  assert.ok(items.slice(0, 4).every((i) => i.vendor), "vendor links come first");
  const plain = L.toPlain(items);
  assert.match(plain, /^VENDOR MARKETS AND CALLS FOR VENDORS\n\n1\. /);
  assert.match(plain, /\n\nEVERYTHING ELSE\n\n1\. /);
  assert.match(L.toMarkdown(items), /^## Vendor markets and calls for vendors\n\n1\. \[/);
  assert.doesNotMatch(L.toPlain(items.filter((i) => !i.vendor)), /VENDOR MARKETS/);
});

test("random IDs are scrubbed from where a link goes", () => {
  const junk = "pqvXyIgj1H6K0b2701CAan4r3tQLUDOG8NG87RGJhQNnRT96B4nPY_v1dS-D1YabB9zZL9WGQakHccedz9JZvL8Qy_r4E-QdNGiXnm4pwO85jz4FGaX33qpAslzbSnBu95DwzH4Wp7dBJO96_NK";
  const t = "Read this https://news.example.com/r/" + junk + "\nTalk notes https://eng.example.dev/blog/why-we-moved-40tb";
  const { items } = L.condense(t);
  const bad = items.find((i) => i.host === "news.example.com");
  assert.equal(bad.destination, "Web page on news.example.com.");
  assert.doesNotMatch(bad.title, /pqvX|D1Yab/);
  assert.match(items.find((i) => i.host === "eng.example.dev").destination, /“Why we moved 40tb”/);
  for (const ok of ["iPhone 15 review", "Q1 roadmap draft", "covid19 data 2026", "PowerPoint tips for LinkedIn", "strengths and rhythms", "GPT4 eval", "Rust 1.83 release notes"])
    assert.equal(L.looksRandom(ok), false, ok);
  for (const bad2 of ["x7Gh2kQ", "aB3dE5 notes", junk]) assert.equal(L.looksRandom(bad2), true, bad2);
  assert.equal(L.scrubNoise("Web page on s3.amazonaws.com: “aB3dE5x9Qz”."), "Web page on s3.amazonaws.com.");
});

test("descriptions 60% alike merge; the user's interest marks show in copied lists", () => {
  const a = L.bodyWords("Join the platform team for a deep dive into our new deploy pipeline and rollback tooling");
  const b = L.bodyWords("Deep dive with the platform team into the new deploy pipeline, plus a live Q&A and lunch");
  assert.ok(L.bodySimilarity(a, b) > 0.6 && L.bodySimilarity(a, b) <= 0.75);
  const t = "Join the platform team for a deep dive into our new deploy pipeline and rollback tooling https://a.example.com/x\nLater:\nDeep dive with the platform team into the new deploy pipeline, plus a live Q&A and lunch https://b.example.org/y";
  const { items } = L.condense(t);
  assert.equal(items.length, 1);
  const marked = items.map((i) => Object.assign({}, i, { interest: "yes" }));
  assert.match(L.toPlain(marked), /\[interesting\]/);
  assert.match(L.toMarkdown(marked.map((i) => Object.assign(i, { interest: "no" }))), /\) \[not for me\] — /);
});

test("interest marks teach the ranking: similar links move up or down", () => {
  const before = [
    "Deep dive: Postgres vacuum tuning for large tables https://dbweekly.example.com/issues/vacuum-tuning",
    "Kubernetes autoscaling patterns explained https://k8s.example.org/blog/autoscaling",
    "Celebrity gossip roundup https://gossip.example.net/roundup",
  ].join("\n");
  const first = L.condense(before).items;
  const pg = first.find((i) => i.host === "dbweekly.example.com"), gossip = first.find((i) => i.host === "gossip.example.net");
  const marks = {
    [pg.url]: { v: "yes", f: L.featuresOf(pg) },
    [gossip.url]: { v: "no", f: L.featuresOf(gossip) },
  };
  const fb = { model: L.buildFeedback(Object.values(marks)), marks };
  // A later email: a new link from the liked site, and a new one from the passed-on site.
  const later = [
    "Gossip of the week https://gossip.example.net/weekly",
    "Postgres index bloat, explained https://dbweekly.example.com/issues/index-bloat",
    "Kubernetes autoscaling patterns explained https://k8s.example.org/blog/autoscaling",
  ].join("\n");
  const plain = L.condense(later).items, learned = L.condense(later, { feedback: fb }).items;
  const by = (list, h) => list.find((i) => i.host === h);
  assert.ok(by(learned, "dbweekly.example.com").score > by(plain, "dbweekly.example.com").score);
  assert.ok(by(learned, "gossip.example.net").score < by(plain, "gossip.example.net").score);
  assert.equal(by(learned, "k8s.example.org").score, by(plain, "k8s.example.org").score, "unrelated links don't move");
  assert.equal(learned[0].host, "dbweekly.example.com");
  assert.ok(by(learned, "dbweekly.example.com").why.some((w) => /you liked links from dbweekly\.example\.com/.test(w)));
  // A marked link itself moves by its own mark, and learning is capped.
  const again = L.condense(before, { feedback: fb }).items;
  assert.ok(again.find((i) => i.url === pg.url).why[0] === "you marked it interesting");
  assert.ok(Math.abs(by(learned, "gossip.example.net").learned) <= 20);
});

test("pleas for donations and fundraising are set aside", () => {
  const t = [
    "Must read: our postmortem of last week's checkout outage https://eng.example.dev/blog/outage",
    "We rely on your support. Donate today to keep our newsroom independent: https://news.example.org/donate",
    "Our year-end appeal: every dollar counts https://www.example.org/give-now",
    "Help Maria's family rebuild after the fire https://www.gofundme.com/f/help-maria-rebuild",
    "Chip in $5 before midnight https://act.example.com/s/c/abc",
    "Sponsor my open-source work https://github.com/sponsors/someone",
    "Acme raised $20M in its Series B fundraising round https://technews.example.com/acme-series-b",
    "Our conference sponsors and the full schedule https://conf.example.com/sponsors",
  ].join("\n");
  const { items, stats } = L.condense(t);
  const by = (h, p) => items.find((i) => i.host.replace(/^www\./, "") === h && (!p || i.url.includes(p)));
  for (const [h, p] of [["news.example.org"], ["example.org", "give-now"], ["gofundme.com"], ["act.example.com"], ["github.com"]]) {
    const it = by(h, p);
    assert.ok(it.fundraising, h + " is a plea");
    assert.equal(it.tier, 3, h + " is in Probably skip");
  }
  assert.equal(stats.fundraising, 5);
  assert.equal(by("technews.example.com").fundraising, null, "news about a funding round isn't a plea");
  assert.equal(by("conf.example.com").fundraising, null, "a sponsors page isn't a plea");
  assert.equal(items[0].host, "eng.example.dev");
  assert.match(by("news.example.org").destination, /^Donation/);
  assert.match(by("act.example.com").destination, /^Donation or fundraising page/);
});

test("the sender's own podcasts and newsletters are set aside; others' are not", () => {
  const t = `From: The Morning Byte <hello@morningbyte.news>
Subject: Issue 212

Today: why the cloud bill doubled https://morningbyte.news/2026/12/cloud-bill
Plus the chip shortage, explained https://morningbyte.news/2026/12/chip-shortage
New on our podcast: a chat with the Postgres maintainers https://podcasts.apple.com/us/podcast/morning-byte/id123?i=1
Listen to the Hard Fork episode on AI chips https://podcasts.apple.com/us/podcast/hard-fork/id999?i=2
Sign up for our weekend digest https://morningbyte.news/newsletters/weekend
A great newsletter from a friend: Platformer https://www.platformer.news/
Rust 2027 roadmap https://blog.rust-lang.org/2026/12/roadmap.html

You are receiving this email because you subscribed to The Morning Byte.
Unsubscribe https://morningbyte.news/unsubscribe?u=1`;
  const { items, stats } = L.condense(t);
  assert.ok(stats.sender.sources.includes("morningbyte.news"));
  const by = (frag) => items.find((i) => i.url.includes(frag));
  assert.match(by("id123").selfPromo.reason, /sender's own podcast/);
  assert.match(by("newsletters/weekend").selfPromo.reason, /sender's own newsletter/);
  for (const own of ["id123", "newsletters/weekend"]) assert.equal(by(own).tier, 3);
  for (const other of ["id999", "platformer.news", "cloud-bill", "rust-lang"]) assert.equal(by(other).selfPromo, null, other);
  assert.ok(by("id999").score > by("id123").score);
  assert.doesNotMatch(by("id999").destination, /Id999/);
  // Without any sign of who sent it, "our podcast" in the text still names the sender's own show.
  const lone = L.condense("Catch our podcast this week https://overcast.fm/+abc123\nGreat talk on caching https://www.youtube.com/watch?v=xyz").items;
  assert.ok(lone.find((i) => i.host === "overcast.fm").selfPromo);
});

test("summaries written by the tool or by Claude are checked again for the same subject", () => {
  const t = [
    "Must read: the write-up from Friday https://eng.example.dev/blog/checkout-outage",
    "Meanwhile the status page has the details https://status.example.dev/incidents/4412",
    "Unrelated: the Q1 hiring plan https://docs.example.dev/hiring",
  ].join("\n");
  const { items } = L.condense(t);
  assert.equal(items.length, 3, "the email's own wording doesn't show they're the same");
  const titles = {
    "https://eng.example.dev/blog/checkout-outage": "Postmortem of the December checkout outage",
    "https://status.example.dev/incidents/4412": "Checkout outage postmortem and incident timeline",
    "https://docs.example.dev/hiring": "Hiring plan for the first quarter",
  };
  const r = L.mergeSummaries(items, (i) => titles[i.url]);
  assert.equal(r.merged, 1);
  const kept = r.items.find((i) => i.alts.length);
  assert.equal(kept.altWhy[kept.alts[0]], "summary");
  // Claude can also say so outright, even when the titles differ.
  const again = L.condense(t).items;
  const r2 = L.mergeSummaries(again, (i) => i.url, { sameAs: [["https://eng.example.dev/blog/checkout-outage", "https://docs.example.dev/hiring"]] });
  assert.equal(r2.items.length, 2);
  // Site-and-kind fallback titles never match each other.
  assert.equal(L.condense("https://www.youtube.com/watch?v=one\n\nhttps://www.youtube.com/watch?v=two").items.length, 2);
});

test("ads, sponsored sections and paid posts are removed; ordinary mentions of sponsors are not", () => {
  const t = `Hi all, here is this week.

Must read: our postmortem of last week's checkout outage https://eng.example.dev/blog/outage

SPONSORED

Ship faster with Acme CI. Try it free for 30 days https://acme-ci.com/start

## Together with Northwind Cloud
Spin up GPUs in seconds https://northwind.cloud/gpus

## Reading list
Rust 2027 roadmap https://blog.rust-lang.org/2026/12/roadmap.html
Why we left Kubernetes (sponsored) https://cloudco.example/blog/why-we-left
Talk presented by Jane Doe at RustConf https://www.youtube.com/watch?v=abc
Brought to you by Linode: the cloud for devs https://linode.example/devs
Our conference sponsors and the full schedule https://conf.example.com/sponsors
Hackathon with sponsor booths and prizes https://hack.example.org/
Ad: Get 50% off https://deal.example/x
Guide https://brand.com/guide?utm_medium=cpc

More reading after the break https://eng.example.dev/blog/more-reading`;
  const { items, stats } = L.condense(t);
  const gone = stats.removed.map((r) => r.host).sort();
  assert.deepEqual(gone, ["acme-ci.com", "brand.com", "cloudco.example", "deal.example", "linode.example", "northwind.cloud"]);
  assert.equal(stats.removedCount, 6);
  for (const h of ["eng.example.dev", "blog.rust-lang.org", "www.youtube.com", "conf.example.com", "hack.example.org"])
    assert.ok(items.some((i) => i.host === h), h + " kept");
  assert.equal(items.filter((i) => i.host === "eng.example.dev").length, 2, "the section label doesn't reach past its own block");
});

test("newsletters and self-promotion get their own section, after vendor markets", () => {
  const t = `From: The Morning Byte <hello@morningbyte.news>

Today: why the cloud bill doubled https://morningbyte.news/2026/12/cloud-bill
New on our podcast: a chat with the Postgres maintainers https://podcasts.apple.com/us/podcast/morning-byte/id123?i=1
Sign up for our weekend digest https://morningbyte.news/newsletters/weekend
Lenny on pricing https://www.lennysnewsletter.com/p/pricing
Read the latest from Stratechery https://stratechery.substack.com/p/ai-chips
Holiday craft fair, Dec 13 at the library https://library.example.org/events/craft-fair
Bug: crash on start https://github.com/acme/app/issues/12
Rust 2027 roadmap https://blog.rust-lang.org/2026/12/roadmap.html`;
  const { items, stats } = L.condense(t);
  const sec = (frag) => items.find((i) => i.url.includes(frag)).section;
  assert.equal(sec("craft-fair"), "vendor");
  for (const f of ["id123", "newsletters/weekend", "lennysnewsletter", "stratechery"]) assert.equal(sec(f), "promo", f);
  for (const f of ["cloud-bill", "github.com", "rust-lang"]) assert.equal(sec(f), "", f);
  assert.equal(stats.promo, 4);
  assert.deepEqual([...new Set(items.map((i) => i.section))], ["vendor", "promo", ""], "vendor, then promo, then the rest");
  const plain = L.toPlain(items);
  assert.ok(plain.indexOf("VENDOR MARKETS") < plain.indexOf("SELF-PROMOTION AND NEWSLETTERS") && plain.indexOf("SELF-PROMOTION AND NEWSLETTERS") < plain.indexOf("EVERYTHING ELSE"));
});

test("the word newsletter in a headline or in the tool's own summary puts a link in the newsletters section", () => {
  const t = [
    "Why our e-newsletter open rates fell https://blog.example.org/open-rates",
    "Great piece https://news.example.com/stories/newsletter-economics",
    "Rust 2027 roadmap https://blog.rust-lang.org/2026/12/roadmap.html",
    "Deep dive on chips https://a.example.com/x",
  ].join("\n");
  const { items } = L.condense(t);
  const by = (h) => items.find((i) => i.url.includes(h));
  assert.match(by("open-rates").newsletter.reason, /headline/);
  assert.match(by("newsletter-economics").newsletter.reason, /summary/);
  assert.equal(by("rust-lang").section, "");
  // A summary written later (Claude's title) counts too.
  const moved = L.sectionBySummary(items, (i) => (i.host === "a.example.com" ? "Weekly newsletter issue on AI chips" : i.title));
  assert.equal(moved.find((i) => i.host === "a.example.com").section, "promo");
  assert.equal(moved[moved.length - 1].section, "", "sections still come first");
});

test("the arguments a text makes are summed up first; news, links, ads and boilerplate are not arguments", () => {
  const t = `From: Dana at Platform Weekly <dana@platformweekly.dev>

Hi all,

I think most teams adopted Kubernetes years before they needed it. Because the operational cost only pays off past a few dozen services, small teams spend more time on YAML than on product. Here's the write-up from Friday: https://eng.example.dev/blog/leaving-k8s

The real problem is that nobody owns the bill. We should give every team a monthly cost report and let them decide. Read the cost dashboard guide https://docs.example.dev/cost-dashboards

Also: our offsite is March 5 in Lisbon. Details https://intranet.example.dev/offsite

In my view, on-call rotations of one week are too long. Two or three days keeps people sharper and burns out fewer engineers.

SPONSORED
You should try Acme CI today, it's the best CI on the market https://acme-ci.com/start

Sign up for our newsletter https://platformweekly.dev/subscribe
Unsubscribe https://platformweekly.dev/unsubscribe`;
  const args = L.argumentsOf(t);
  assert.deepEqual(args.map((a) => a.summary), [
    "Most teams adopted Kubernetes years before they needed it.",
    "The real problem is that nobody owns the bill.",
    "We should give every team a monthly cost report and let them decide.",
    "On-call rotations of one week are too long.",
  ]);
  assert.match(args[0].support, /^Because the operational cost/);
  assert.match(args[3].support, /^Two or three days/);
  assert.equal(L.argumentsOf("Our offsite is March 5 in Lisbon. Details https://x.example/offsite").length, 0);
  // A plain SPONSORED label covers only its own paragraph.
  assert.deepEqual(L.condense(t).stats.removed.map((r) => r.host), ["acme-ci.com"]);
  // Copied lists open with the arguments.
  const plain = L.toPlain(L.condense(t).items, { arguments: args });
  assert.match(plain, /^ARGUMENTS IN THE TEXT\n\n1\. Most teams adopted Kubernetes[^\n]+\n   Why: Because/);
  assert.match(L.toMarkdown(L.condense(t).items, { arguments: args }), /^## Arguments in the text\n\n- Most teams/);
  assert.doesNotMatch(L.toPlain(L.condense(t).items), /ARGUMENTS/);
});

test("food headlines are marked only when most of the text is about something else", () => {
  const tech = `Hi team,

I think most teams adopted Kubernetes years before they needed it. Here is the write-up https://eng.example.dev/blog/leaving-k8s
The AI chips shortage, explained https://news.example.com/chips-shortage
Update the cookie consent banner before launch https://docs.example.dev/cookie-banner
Pie charts are a trap for dashboards https://viz.example.org/pie-charts
New lunch menu at the cafeteria starting Monday https://intranet.example.dev/cafeteria
Taco Tuesday team outing, RSVP by Friday https://intranet.example.dev/tacos
Postgres 18 release notes https://postgresql.example.org/18
The roadmap for Q1 is ready for comments by Friday https://docs.example.dev/q1`;
  const r = L.condense(tech);
  assert.equal(r.stats.foodMarkers, true);
  const marked = r.items.filter((i) => i.foodMark).map((i) => new URL(i.url).pathname).sort();
  assert.deepEqual(marked, ["/cafeteria", "/tacos"], "chips, cookies and pie charts aren't food");
  assert.match(L.toPlain(r.items), /\[food\]/);
  const recipes = `This week in the kitchen: three soups for cold nights.
Our favourite roasted tomato soup recipe https://cook.example.com/tomato-soup
A five-minute miso ramen for busy weeknights https://cook.example.com/miso-ramen
Sourdough bread for beginners https://cook.example.com/sourdough
Our chef explains how to season cast iron https://cook.example.com/cast-iron`;
  const r2 = L.condense(recipes);
  assert.equal(r2.stats.foodMarkers, false);
  assert.ok(r2.items.every((i) => !i.foodMark), "a food newsletter gets no food markers");
  assert.ok(r2.items.filter((i) => i.food).length >= 3, "but its links are still recognised as food");
  assert.equal(L.isFoodText("Java cookies and the kitchen sink"), false);
  assert.equal(L.isFoodText("Fresh fruit and cream in the kitchen"), true);
});

test("food establishments and food regulation count as food; tech look-alikes don't", () => {
  for (const t of ["FDA bans red dye No. 3 in candy", "Salmonella outbreak linked to cucumbers", "City restaurant inspections now posted online",
    "New deli opens on Main Street", "Starbucks to close 400 stores", "Raw milk bill passes the state senate", "Food prices rose 3% this year",
    "Liquor license approved for new bar", "School lunch rules tightened"]) assert.equal(L.isFoodText(t), true, t);
  for (const t of ["Pub/sub patterns in Kafka", "Software recall for 2M cars", "Security inspection checklist", "MIT license explained",
    "Progress bars in the CLI", "Tesla recalls vehicles", "Bar charts vs line charts", "Subway line closures this weekend"]) assert.equal(L.isFoodText(t), false, t);
  // "No. 3" doesn't end the sentence, so the headline stays whole.
  assert.equal(L.condense("FDA bans red dye No. 3 in candy and cereal https://news.example.com/red-dye").items[0].textTitle, "FDA bans red dye No. 3 in candy and cereal");
});

test("other information: what the text says besides its links and arguments", () => {
  const t = `From: Dana <dana@platformweekly.dev>
Subject: Weekly notes

Hi all,

I think most teams adopted Kubernetes years before they needed it. Here's the write-up from Friday: https://eng.example.dev/blog/leaving-k8s

Also: our offsite is March 5 in Lisbon.
Read the cost dashboard guide https://docs.example.dev/cost-dashboards

SPONSORED
Acme CI has a free tier for small teams this month https://acme-ci.com/start

## Office notes
The office is closed Dec 24 through Jan 1.
Parking passes for 2027 cost $40 and go on sale Monday.
Welcome to Priya and Tom, who join the data team this week.
Thanks,
Dana

Unsubscribe https://platformweekly.dev/unsubscribe`;
  const { items } = L.condense(t);
  const info = L.otherInfoOf(t, items, L.argumentsOf(t));
  assert.deepEqual(info.map((x) => x.text), [
    "Our offsite is March 5 in Lisbon.",
    "The office is closed Dec 24 through Jan 1.",
    "Parking passes for 2027 cost $40 and go on sale Monday.",
    "Welcome to Priya and Tom, who join the data team this week.",
  ], "no greetings, headers, link lines, arguments, sponsored lines or sign-offs");
  assert.equal(info[1].heading, "Office notes");
  assert.deepEqual(info[2].details, ["$40", "Monday"]);
  const plain = L.toPlain(items, { info });
  assert.match(plain, /\n\nOTHER INFORMATION IN THE TEXT\n\n- Our offsite is March 5 in Lisbon\.\n- Office notes: The office is closed/);
});

test("references and citations become rated entries", () => {
  const t = require("fs").readFileSync(require("path").join(__dirname, "cite-sample.txt"), "utf8");
  const { items } = L.condense(t);
  const by = (re) => items.find((i) => re.test(i.title));
  const memcache = by(/Scaling Memcache/);
  assert.ok(memcache, "reference-list entry without a link gets an entry");
  assert.equal(memcache.mentions, 2, "in-text (Nishtala et al., 2013) merges with [1]");
  assert.match(memcache.url, /scholar\.google\.com\/scholar\?q=/);
  const fifo = by(/FIFO queues/);
  assert.equal(fifo.url, "https://doi.org/10.1145/3600006.3613147");
  assert.equal(fifo.mentions, 2, "[2] counts as a citation of the DOI reference");
  assert.ok(by(/Designing Data-Intensive Applications/));
  assert.ok(items.some((i) => /rfc9110/i.test(i.url)), "RFC identifier in running text");
  assert.ok(items.some((i) => /CVE-2024-3094/.test(i.url)), "CVE identifier in running text");
  assert.ok(items.some((i) => /arxiv\.org\/abs\/2301\.04589/.test(i.url)), "arXiv identifier");
  assert.ok(!items.some((i) => /March 2025/.test(i.title)), "a dated aside is not a citation");
  assert.ok(items.every((i) => !/\s,|\s\./.test(i.title)), "titles keep the cited words");
});

test("listings that differ only by a name, place or number stay separate", () => {
  const t = `Open roles this week:
Senior backend engineer at Stripe, remote, apply here https://stripe.com/jobs/1
Senior backend engineer at Notion, remote, apply here https://notion.so/careers/2
Senior backend engineer at Figma, remote, apply here https://figma.com/careers/3
Events:
Rust meetup in Berlin on March 3, register https://meetup.com/rust-berlin/events/1
Rust meetup in Paris on March 3, register https://meetup.com/rust-paris/events/2
Read the postmortem of the outage on the main cluster https://eng.example.dev/blog/outage
Postmortem of the main cluster outage, read it https://bit.ly/3xYz`;
  const { items } = L.condense(t);
  assert.equal(items.length, 6, "three jobs, two meetups, one postmortem");
  assert.ok(items.every((i) => i.mentions === 1 || /postmortem/i.test(i.title)));
  let big = "";
  for (let i = 0; i < 50; i++) big += `Item ${i} read https://ex${i}.example.com/post/${i} and more words about topic ${i}.\n`;
  assert.equal(L.condense(big).items.length, 50);
  assert.ok(L.namesDiffer("Rust meetup in Berlin", "Rust meetup in Paris"));
  assert.ok(!L.namesDiffer("Acme Raises Money For Big Expansion", "Acme raises money for expansion"), "Title Case words aren't names");
});

test("unmerged pairs are kept apart", () => {
  const t = `Read the postmortem of the outage on the main cluster https://eng.example.dev/blog/outage
Postmortem of the main cluster outage, read it https://bit.ly/3xYz`;
  assert.equal(L.condense(t).items.length, 1);
  const apart = [["https://bit.ly/3xYz", "https://eng.example.dev/blog/outage"]];
  const r = L.condense(t, { keepApart: apart });
  assert.equal(r.items.length, 2);
  assert.equal(L.mergeSummaries(r.items, (i) => i.title, { keepApart: apart }).items.length, 2);
  assert.equal(L.mergeSummaries(r.items, (i) => i.title, { sameAs: [[r.items[0].url, r.items[1].url]], keepApart: apart }).items.length, 2, "even when Claude calls them the same");
});

test("a bare reference is described by its citation and goes to a short Scholar line", () => {
  const t = require("fs").readFileSync(require("path").join(__dirname, "cite-sample.txt"), "utf8");
  const book = L.condense(t).items.find((i) => /Designing Data-Intensive/.test(i.title));
  assert.match(book.description, /^Kleppmann, M\. Designing Data-Intensive Applications/);
  const ref = L.condense("References\n[1] Smith, J. (2020). A study of caches. Journal of Systems.").items[0];
  assert.equal(ref.destination, "Google Scholar search (the reference has no link)");
});

test("subject matter weighs most: the text's main topic beats asides", () => {
  const t = require("fs").readFileSync(require("path").join(__dirname, "theme-sample.txt"), "utf8");
  const { items } = L.condense(t);
  const rank = (re) => items.findIndex((i) => re.test(i.title));
  for (const main of [/autoscaler/i, /invoicing/i, /runbook/i]) {
    assert.ok(rank(main) < rank(/plant/i) && rank(main) < rank(/bowling/i), "main-topic link above the asides: " + main);
  }
  const auto = items.find((i) => /autoscaler/i.test(i.title));
  assert.ok(auto.why.some((w) => /^main topic: .*Kubernetes/.test(w)), "reason names the topic as written");
  assert.equal(items.find((i) => /plant/i.test(i.title)).subject.central, 0, "an aside isn't central");
  const bare = L.condense("Click here: https://example.com/").items[0];
  assert.ok(bare.why.includes("no clear subject"));
});

test("Claude's subject rating moves the score by up to ±12", () => {
  assert.deepEqual(L.subjectAdjust({}, 5), { delta: 12, why: "substantive subject" });
  assert.deepEqual(L.subjectAdjust({}, 1), { delta: -12, why: "slight subject" });
  assert.equal(L.subjectAdjust({}, 3).delta, 0);
  assert.equal(L.subjectAdjust({}, "x").delta, 0);
  assert.equal(L.subjectAdjust({ marketing: { reason: "sale" } }, 5).delta, 0, "set-aside links never gain");
});
