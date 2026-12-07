# Link Condenser

Paste any text (an email, newsletter, chat log or web page), or open a PDF, text, Markdown or HTML file, and get every link back as one list, ranked by interest. Each link gets a description taken from the words around it and comes back with its trackers removed. No sign-in, and nothing you paste or open is uploaded except as described for Claude titles, scans and previews below. The only network request is the PDF reader ([pdf.js](https://mozilla.github.io/pdf.js/) 4.10.38 from cdnjs), loaded the first time you open a PDF.

Open `index.html` in a browser (keep `linkcore.js` next to it). For preview images, run the local server instead:

```bash
python3 server.py          # then open http://127.0.0.1:8000/
```

To read scans offline, see "Reads scans and photos" below.

## What it does

- **Finds links:** bare URLs, `www.` addresses, Markdown `[text](url)` links and HTML `<a href>`. When you paste from an email or web page, the real target behind each "click here" is kept.
- **Strips trackers:** `utm_*`, `fbclid`, `gclid`, `msclkid`, Mailchimp/HubSpot/Marketo/Eloqua IDs, Amazon affiliate tags and `/ref=` paths, YouTube/Spotify `si`, X `s`/`t`, and more.
- **Unwraps redirects:** Google `/url`, Outlook Safe Links, Facebook/Instagram `l.php`, Proofpoint v2/v3, LinkedIn, YouTube, Slack, DuckDuckGo, and generic click-tracking redirects that carry the destination in a parameter.
- **Flags what it can't clean:** shorteners and opaque email-click links (bit.ly, list-manage, sendgrid…) can only be resolved by visiting them, which the tool never does, so they're marked "hidden destination".
- **Describes each link:** uses the anchor text when it's meaningful. Otherwise it uses the sentence around the link, or the label line above a URL that sits alone on its line, then the page's path, then the site name.
- **Reads headings:** a link inside a heading is named by the heading and described by the smaller text directly under it. Headings are `<h1>`–`<h6>` or text clearly larger than the body text in pasted HTML (inline `font-size`, `<font size>`, `<big>`), Markdown `#` lines, lines underlined with `===` or `---`, and in plain text a short ALL-CAPS line after a blank line. Text below that is the same size or larger is not used as a note; a smaller sub-heading is. Plain text has no sizes, so ordinary short lines are not guessed to be headings.
- **Reads PDFs:** clickable link annotations are kept with the words they sit on (or attached to the nearest line when they cover an image), wrapped lines and addresses split across lines are rejoined, and text larger than the body text becomes a heading, so the heading rules below apply. Scanned PDFs (no text layer) and password-protected PDFs are reported, not guessed at. Up to 500 pages are read. pdf.js runs with `isEvalSupported: false`.
- **Reads scans and photos:** images (PNG, JPEG, WebP, GIF, BMP, pasted screenshots) and PDF pages that are only a scanned picture are transcribed, with larger text marked as headings and addresses broken across lines rejoined, then condensed like any other text. Common OCR misreads in addresses (`https;//`, `www .`) are repaired.
  - **In the Claude artifact viewer**, Claude reads the scan (the page's `sample` capability, which asks permission on first use; only the picture is sent, under the viewer's account).
  - **Run from this repo**, [Tesseract.js](https://github.com/naptha/tesseract.js) reads it offline in the browser: run `ocr/fetch-ocr.sh` once, then serve this folder over http (`python3 -m http.server`) and open `index.html` from there.
- **Merges duplicates:** the same address after cleaning counts once, and links that share a name (link text or the words around them) are assumed to be duplicates. The clearest address is kept (preferring a real address over a shortener or redirect) and the others are listed under it. Names taken from the surrounding sentence only merge across different lines, so two links in one sentence stay separate. Fallback labels such as "YouTube video" or a bare domain never count as names. Links whose descriptions are more than 60% alike are also assumed to be duplicates: the descriptions are compared word by word, ignoring addresses, filler words and simple plurals, and both need at least four meaningful words. As with names, two links described by the same sentence on one line stay separate. Each merged link is listed under the one kept, with the reason.
- **Titles describe the link, not repeat it:** each entry's title is a short description of what the link probably points to, guessed from the whole text, not the exact link text (hover the title to see the original link text).
  - **In the Claude artifact viewer**, Claude writes the titles from the whole text once when you paste or open something (it asks permission first; your text goes to Claude under your account). If you then edit the text, an "Update titles" button appears instead of re-sending on every keystroke.
  - **Run locally**, or before Claude answers, titles come from rules: the kind of page plus its topic, e.g. "YouTube video: Talk on caching", "Google Doc: Q1 roadmap draft", "Unsubscribe page (lists.acme.dev)". With the local server, the linked page's own title is used as the topic.
- **Shows a preview image of each linked page** (local server only): `server.py` reads each page's `og:image` / `twitter:image` (YouTube uses the video thumbnail) and serves the picture back to the page. Safety rules:
  - listens on 127.0.0.1 only and fetches public addresses only (private, loopback and link-local addresses are refused, rechecked at every redirect);
  - never opens unsubscribe, confirm, login, tracking, token or other links that could change an account or report a click, nor shorteners and opaque email-click links; those entries say why they have no preview;
  - sends no cookies; caps size and time; serves only JPEG, PNG, GIF, WebP and AVIF (checked by content, so no SVG), only by IDs it issued.
  The Claude artifact viewer can't load other sites, so there the entries show no images and a note says so.
- **Hides link addresses by default:** the address under each entry is hidden; "Show addresses" reveals them (remembered between visits).
- **Keeps dates and other details:** dates (including weekdays, "next week", "Q1 2027"), times, prices, percentages, quantities such as "30 minutes" or "1.5 TB", and version numbers mentioned around a link are kept. The date and time go into the title; every detail stays in the description, added in brackets if the description had to be cut. Links described in near-identical words but with different dates (the March and the June meetup) are not merged.
- **Scrubs nonsense:** parts of an address that are random IDs or tokens (mixed-case letter and digit strings such as `pqvXyIgj1H6K…`) are never shown as a page name in the "Goes to" line or the title; the line falls back to the kind of page and its site. Ordinary words with numbers ("iPhone 15", "covid19", "GPT4", "Rust 1.83") are kept.
- **Lets you mark what interested you, and learns from it:** each link has "Interesting" and "Not for me" buttons. Press one again to clear it. Interesting links get a star, links you passed on are dimmed, and copied lists include your mark. Each mark is stored in this browser only, together with what it teaches: the site (and its parent site, e.g. `bbc.co.uk`), the kind of page, whether it was marketing, social or a vendor market, and the meaningful words describing it. Future lists use that:
  - a link you marked yourself moves +30 (interesting) or −40 (not for me) whenever it turns up again;
  - other links move by how you've marked similar ones: same site (up to ±12), same kind of page or flag (±6/±10, once marked twice), and shared words (up to ±12, once a word has been marked twice). Learned moves are capped at ±20, so the text itself still decides most of the order;
  - the reason shows on the entry ("you liked links from dbweekly.example.com"), and the score's tooltip shows how much your marks moved it.
  The list isn't reshuffled the moment you click; marks apply to the next list you paste or open, or right away with "Re-rank now". "Forget my marks" clears them all. The 2,000 most recent marks are kept.
- **Says where each link goes:** a "Goes to" line built from the address itself, such as "Blog post on eng.example.dev: “Outage postmortem”", "Zoom meeting (meeting ID …)", "Unsubscribe page on lists.example.com", "Instagram profile (@name)" or "Shortened link via bit.ly; where it really goes stays hidden until it is opened". Unwrapped redirects are noted.
- **Sets marketing aside:** subscription offers (subscribe, upgrade, premium, pricing and membership pages, free trials), sales and promotions (% off, discount codes, deals, shop/cart/checkout pages), ad clicks (gclid, msclkid, ad networks), paid campaigns (`utm_medium=cpc`, `paid_social`…), promotional `utm_campaign`s and affiliate links are always capped in "Probably skip", whatever the surrounding wording says.
- **Sets social media aside:** links to Facebook, Instagram, X/Twitter, TikTok, Threads, Bluesky, LinkedIn, Reddit, Pinterest, Snapchat, Tumblr, Mastodon, VK, Weibo, Truth Social, Nextdoor and Quora are always capped in "Probably skip". Video sites (YouTube, Vimeo) count as content, not social media.
- **Ranks by interest (0–100):** cue words ("must read", "comments by Friday", "recommend"), repeat mentions (merged into one entry), the kind of page (article, video, doc, meeting), and position. Unsubscribe, legal, share-button, social-profile, app-store and footer links sink to the bottom.
- **Groups vendor markets first:** links whose headline (the link text, heading or address) is mainly about a vendor market or a call for vendors go in a "Vendor markets & calls for vendors" section at the top of the list, collapsed until you open it. That covers calls for vendors, makers, crafters or exhibitors ("vendors wanted", "vendor applications", "become a vendor", "booth space"), and markets themselves: farmers, flea, craft, holiday, night and pop-up markets, craft fairs, bazaars and swap meets. A link under a heading also counts when the note under the heading is a call for vendors. Business uses such as "vendor risk management" or "software vendors" don't count, and neither do stock markets or marketing. Copied lists put this section first under its own heading.
- **Copies** the whole list as plain text or Markdown (each link followed by where it goes), or one clean link at a time.

## Tests

```bash
node --test test/linkcore.test.js
python3 -m pytest test/test_server.py
```
