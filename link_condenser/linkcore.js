/* Link Condenser core: find links in text, strip trackers, describe and rank them.
   Pure functions, no network. Works in the browser (window.LinkCore) and Node (require). */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.LinkCore = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // ---------- HTML input ----------
  const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", hellip: "…", mdash: "—", ndash: "–", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", copy: "©", zwnj: "", zwj: "" };
  function decodeEntities(s) {
    return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
      if (e[0] === "#") {
        const n = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
        try { return String.fromCodePoint(n); } catch (_) { return m; }
      }
      const v = ENT[e.toLowerCase()];
      return v === undefined ? m : v;
    });
  }
  const stripTags = (s) => s.replace(/<[^>]*>/g, " ");

  function looksLikeHtml(s) {
    return /<a\s[^>]*href\s*=|<(p|div|br|table|span|li)\b[^>]*>/i.test(s);
  }

  /** Convert HTML (e.g. a pasted email) to text in which each link is [anchor text](url). */
  function htmlToText(html) {
    let s = html
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<(script|style|head|title|noscript)\b[\s\S]*?<\/\1\s*>/gi, " ");
    s = s.replace(/<a\b([^>]*?)>([\s\S]*?)<\/a\s*>/gi, (m, attrs, inner) => {
      const h = attrs.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
      const href = h ? decodeEntities((h[1] ?? h[2] ?? h[3] ?? "").trim()) : "";
      let text = decodeEntities(stripTags(inner)).replace(/\s+/g, " ").trim();
      if (!text) {
        const alt = inner.match(/\balt\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
        text = alt ? decodeEntities(alt[1] ?? alt[2] ?? "").trim() : "";
      }
      if (!/^https?:\/\//i.test(href)) return " " + text + " ";
      return " [" + text.replace(/[[\]]/g, (c) => (c === "[" ? "(" : ")")) + "](" + href.replace(/\s/g, "%20").replace(/\)/g, "%29") + ") ";
    });
    s = s
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/(p|div|li|tr|h[1-6]|blockquote|section|article|table)\s*>/gi, "\n")
      .replace(/<(p|div|li|tr|h[1-6]|blockquote)\b[^>]*>/gi, "\n");
    s = decodeEntities(stripTags(s));
    return s.replace(/[ \t ]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  }

  // ---------- finding links ----------
  const TRAIL = /[.,;:!?'"*’”>]$/;
  function trimUrl(u) {
    for (;;) {
      if (TRAIL.test(u)) { u = u.slice(0, -1); continue; }
      const last = u[u.length - 1];
      const pairs = { ")": "(", "]": "[", "}": "{" };
      if (pairs[last]) {
        const open = u.split(pairs[last]).length - 1, close = u.split(last).length - 1;
        if (close > open) { u = u.slice(0, -1); continue; }
      }
      return u;
    }
  }

  /** Returns [{raw, anchor, start, end}] in order of appearance. */
  function findLinks(text) {
    const out = [];
    const masked = text.split("");
    // Markdown links [text](url), with balanced parentheses in the url.
    const md = /\[([^\]\n]{0,400})\]\(\s*<?(?=https?:\/\/|www\.)/gi;
    let m;
    while ((m = md.exec(text))) {
      let i = md.lastIndex, depth = 0, j = i;
      for (; j < text.length; j++) {
        const c = text[j];
        if (/\s/.test(c)) break;
        if (c === "(") depth++;
        else if (c === ")") { if (depth === 0) break; depth--; }
      }
      if (text[j] !== ")" && !/\s/.test(text[j] || "")) continue;
      let close = text.indexOf(")", j);
      if (close === -1) continue;
      const raw = text.slice(i, j).replace(/>$/, "");
      out.push({ raw, anchor: m[1].trim(), start: m.index, end: close + 1 });
      for (let k = m.index; k <= close; k++) masked[k] = " ";
      md.lastIndex = close + 1;
    }
    const plain = /\b(?:https?:\/\/|www\.)[^\s<>"`]+/gi;
    const mt = masked.join("");
    while ((m = plain.exec(mt))) {
      const raw = trimUrl(m[0]);
      if (raw.length < 8) continue;
      out.push({ raw, anchor: "", start: m.index, end: m.index + raw.length });
    }
    return out.sort((a, b) => a.start - b.start);
  }

  // ---------- trackers ----------
  const TRACK_EXACT = new Set(("fbclid gclid gclsrc dclid gbraid wbraid msclkid yclid twclid ttclid li_fat_id igshid igsh " +
    "mkt_tok mc_cid mc_eid _hsenc _hsmi __hssc __hstc __hsfp hsctatracking oly_anon_id oly_enc_id rb_clickid s_cid " +
    "s_kwcid ef_id _ga _gl _ke trk trkcampaign trackingid sr_share spm scm ref_src ref_url cmpid ncid icid wt.mc_id " +
    "wt_mc_id ga_source ga_medium ga_campaign mbid cvid ocid xtor sc_channel sc_campaign sc_outcome sc_geo sc_country " +
    "rcm sh_kit at_medium at_campaign at_custom1 at_custom2 at_custom3 at_custom4 guccounter guce_referrer " +
    "guce_referrer_sig ns_mchannel ns_source ns_campaign ns_linkname ns_fee pd_rd_r pd_rd_w pd_rd_wg pd_rd_i pf_rd_p " +
    "pf_rd_r pf_rd_s pf_rd_t pf_rd_i pf_rd_m _encoding linkcode linkid ascsubtag share_id smid smtyp campaign_id " +
    "email_source email_campaign vero_conv vero_id elqtrackid elqtrack elq elqaid elqat elqcampaignid user_id_hash " +
    "lipi licu trackingcode refid tracking_source cn-reloaded rss_source").split(" "));
  const TRACK_PREFIX = /^(utm_|hsa_|mtm_|pk_|piwik_|matomo_|vero_|oly_|__hs|_bta_|mkt_|itm_|stm_|cm_mmc|mc_|_branch_)/i;
  const AMAZON = /(^|\.)amazon\.[a-z.]+$/;

  function trackerParam(key, host) {
    const k = key.toLowerCase();
    if (TRACK_EXACT.has(k) || TRACK_PREFIX.test(k)) return true;
    if (k === "si" && /(youtube\.com|youtu\.be|spotify\.com)$/.test(host)) return true;
    if (k === "feature" && /(youtube\.com|youtu\.be)$/.test(host)) return true;
    if ((k === "tag" || k === "ref_") && AMAZON.test(host)) return true;
    if (k === "ref" && !/(github|gitlab|bitbucket)\./.test(host)) return true;
    if ((k === "s" || k === "t") && /(^|\.)(twitter|x)\.com$/.test(host)) return true;
    if (k === "context" && /(^|\.)instagram\.com$/.test(host)) return true;
    if (k === "share" && /(^|\.)reddit\.com$/.test(host)) return true;
    return false;
  }

  const REDIRECT_KEYS = ["url", "u", "q", "uddg", "target", "dest", "destination", "redirect", "redirect_url", "redirect_uri", "to", "goto", "link", "out", "z", "r"];
  function safeDecode(s) { try { return decodeURIComponent(s.replace(/\+/g, " ")); } catch (_) { return s; } }
  function paramValue(u, key) {
    for (const part of u.search.slice(1).split("&")) {
      const eq = part.indexOf("=");
      if (eq > 0 && part.slice(0, eq).toLowerCase() === key) return safeDecode(part.slice(eq + 1));
    }
    return null;
  }
  const isHttp = (s) => typeof s === "string" && /^https?:\/\/[^\s]+$/i.test(s.trim());

  /** If u is a known redirect wrapper, return the destination string. */
  function unwrapOnce(u) {
    const h = u.hostname, p = u.pathname;
    if (/(^|\.)urldefense\.proofpoint\.com$/.test(h) && /\/v2\/url/.test(p)) {
      const v = paramValue(u, "u");
      if (v) return safeDecode(v.replace(/-/g, "%").replace(/_/g, "/"));
    }
    if (/(^|\.)urldefense\.com$/.test(h)) {
      const m = u.href.match(/\/v3\/__(.+?)__;/);
      if (m) return m[1];
    }
    if (/(^|\.)href\.li$/.test(h) && isHttp(u.search.slice(1))) return u.search.slice(1);
    const known = [
      [/safelinks\.protection\.outlook\.com$/, "url"], [/(^|\.)google\.[a-z.]+$/, p === "/url" ? "q" : null],
      [/^l[m]?\.facebook\.com$/, "u"], [/^l\.instagram\.com$/, "u"], [/(^|\.)youtube\.com$/, p === "/redirect" ? "q" : null],
      [/(^|\.)linkedin\.com$/, /\/redir\//.test(p) ? "url" : null], [/^slack-redir\.net$/, "url"],
      [/(^|\.)duckduckgo\.com$/, p.startsWith("/l/") ? "uddg" : null], [/^t\.umblr\.com$/, "z"],
      [/^out\.reddit\.com$/, "url"], [/steamcommunity\.com$/, /linkfilter/.test(p) ? "url" : null], [/^vk\.com$/, /away/.test(p) ? "to" : null],
    ];
    for (const [re, key] of known) {
      if (key && re.test(h)) { const v = paramValue(u, key); if (isHttp(v)) return v.trim(); }
    }
    if (/(^|\.)google\.[a-z.]+$/.test(h) && p === "/url") { const v = paramValue(u, "url"); if (isHttp(v)) return v; }
    // Generic: a redirect-looking path or host carrying a full URL in a parameter.
    const redirecty = /^(click|clicks|links?|track(ing)?|email|e|go|l|r|t|out|redirect|ablink|trk)\d*\./.test(h) ||
      /(redirect|redir|click|track|\/out\b|\/away|\/exit|\/link\b|\/l\/|\/r\/)/i.test(p);
    if (redirecty) for (const k of REDIRECT_KEYS) { const v = paramValue(u, k); if (isHttp(v)) return v.trim(); }
    return null;
  }

  const OPAQUE = /^(bit\.ly|t\.co|tinyurl\.com|ow\.ly|buff\.ly|goo\.gl|lnkd\.in|rebrand\.ly|cutt\.ly|is\.gd|shorturl\.at|tiny\.cc|s\.id|dlvr\.it|trib\.al|amzn\.to|mailchi\.mp|bl\.ink|t\.ly|aka\.ms)$|list-manage\.com$|sendgrid\.net$|hubspotlinks\.com$|hs-sites|mandrillapp\.com$|mailgun|awstrack\.me$|exacttarget\.com$|createsend\d*\.com$|cmail\d+\.com$|^(click|clicks|links?|track(ing)?|trk|email|e|go|r|t)\d*\.[^.]+\.[a-z.]+$/i;

  /** Clean one URL. Returns {url, host, removed[], unwrapped, opaque, ok}. */
  function cleanUrl(raw) {
    let s = raw.trim().replace(/&amp;/g, "&");
    if (/^www\./i.test(s)) s = "https://" + s;
    let u;
    try { u = new URL(s); } catch (_) { return { url: raw, host: "", removed: [], unwrapped: false, opaque: false, ok: false }; }
    let unwrapped = false;
    for (let i = 0; i < 5; i++) {
      const next = unwrapOnce(u);
      if (!next) break;
      try { u = new URL(/^www\./i.test(next) ? "https://" + next : next); unwrapped = true; } catch (_) { break; }
    }
    const host = u.hostname.toLowerCase();
    const removed = [];
    const kept = [];
    for (const part of u.search.slice(1).split("&")) {
      if (!part) continue;
      const key = safeDecode(part.split("=")[0]);
      if (trackerParam(key, host)) removed.push(key); else kept.push(part);
    }
    let path = u.pathname;
    if (AMAZON.test(host)) {
      const p2 = path.replace(/\/ref=[^/]*\/?$/i, "");
      if (p2 !== path) { removed.push("ref (path)"); path = p2 || "/"; }
    }
    let hash = u.hash;
    if (/^#(xtor|utm_|at_|ito|_ga)/i.test(hash)) { removed.push(hash.slice(1).split("=")[0]); hash = ""; }
    const port = u.port ? ":" + u.port : "";
    const url = u.protocol + "//" + host + port + path + (kept.length ? "?" + kept.join("&") : "") + hash;
    return { url, host, removed, unwrapped, opaque: OPAQUE.test(host), ok: true };
  }

  // ---------- describing ----------
  const GENERIC_ANCHOR = /^(click here|click|here|this|this link|link|read more|more|learn more|continue reading|read|view|open|go|website|url|details|see more|see here|watch|listen|download|view online|view in browser|tap here|>+|»|→)$/i;
  const tidy = (s) => s.replace(/\s+/g, " ").replace(/^[\s\-–—:•*>|·,;]+|[\s\-–—:•*>|·,;(]+$/g, "").trim();
  function clip(s, n) {
    if (s.length <= n) return s;
    const cut = s.slice(0, n), sp = cut.lastIndexOf(" ");
    return (sp > n * 0.6 ? cut.slice(0, sp) : cut).replace(/[\s,;:.-]+$/, "") + "…";
  }
  const isUrlish = (s) => /^(https?:\/\/|www\.)/i.test(s) || /^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(s);

  /** The sentence around a link, with links replaced by their anchor text. */
  function contextFor(text, link, all) {
    const ls = text.lastIndexOf("\n", link.start - 1) + 1;
    let le = text.indexOf("\n", link.end); if (le === -1) le = text.length;
    const inLine = all.filter((l) => l.start >= ls && l.end <= le);
    let line = "", pos = ls;
    for (const l of inLine) {
      line += text.slice(pos, l.start) + (l === link ? "" : "" + (l.anchor && !isUrlish(l.anchor) ? l.anchor : "") + "");
      pos = l.end;
    }
    line += text.slice(pos, le);
    const sentences = line.split(/(?<=[.!?…])\s+(?=[^a-z])/);
    let sent = sentences.find((x) => x.includes("")) || line;
    sent = sent.replace(//, link.anchor && !isUrlish(link.anchor) ? link.anchor : "")
      .replace(/([^]*)/g, "$1");
    sent = tidy(sent.replace(/[[\]()]\s*[[\]()]/g, " "));
    if (sent.split(/\s+/).filter(Boolean).length < 3 && !(link.anchor && sent)) {
      // URL alone on its line: borrow a short label line just above ("Watch the talk:").
      const before = text.slice(0, ls).split("\n").map((x) => x.trim()).filter(Boolean);
      let prev = before[before.length - 1];
      const prev2 = before[before.length - 2];
      if (prev && prev.split(/\s+/).length <= 5 && /:$/.test(prev) && prev2 && prev2.length < 200 && !/https?:\/\//.test(prev2)) prev = prev2 + " " + prev;
      if (prev && prev.length < 240 && !/https?:\/\//.test(prev)) sent = tidy((prev + " " + sent).trim());
    }
    return sent;
  }

  const SITES = [
    [/(^|\.)(youtube\.com|youtu\.be)$/, (u) => (/\/(watch|shorts|live)|youtu\.be/.test(u) ? "YouTube video" : "YouTube"), "video"],
    [/(^|\.)vimeo\.com$/, () => "Vimeo video", "video"],
    [/^github\.com$/, (u) => { const p = new URL(u).pathname.split("/").filter(Boolean); return p.length >= 2 ? "GitHub: " + p[0] + "/" + p[1] : "GitHub"; }, "code"],
    [/^docs\.google\.com$/, (u) => (/\/forms\//.test(u) ? "Google Form" : /\/spreadsheets\//.test(u) ? "Google Sheet" : /\/presentation\//.test(u) ? "Google Slides" : "Google Doc"), "doc"],
    [/^drive\.google\.com$/, () => "Google Drive file", "doc"],
    [/^forms\.gle$/, () => "Google Form", "doc"],
    [/(^|\.)zoom\.us$/, () => "Zoom meeting", "meeting"],
    [/^meet\.google\.com$/, () => "Google Meet call", "meeting"],
    [/^teams\.microsoft\.com$/, () => "Teams meeting", "meeting"],
    [/(^|\.)calendar\.google\.com$/, () => "Calendar event", "meeting"],
    [/(^|\.)eventbrite\.[a-z.]+$/, () => "Eventbrite event", "event"],
    [/(^|\.)wikipedia\.org$/, (u) => "Wikipedia: " + slugTitle(new URL(u).pathname), "article"],
    [/(^|\.)figma\.com$/, () => "Figma file", "doc"],
    [/(^|\.)notion\.(so|site)$/, () => "Notion page", "doc"],
    [/(^|\.)spotify\.com$/, () => "Spotify", "audio"],
    [/(^|\.)podcasts\.apple\.com$/, () => "Podcast episode", "audio"],
  ];

  function slugTitle(path) {
    const segs = path.split("/").filter(Boolean).map((x) => safeDecode(x));
    for (let i = segs.length - 1; i >= 0; i--) {
      let s = segs[i].replace(/\.(html?|php|aspx?|jsp)$/i, "");
      if (s.length < 3 || !/[a-z]{2}/i.test(s) || /^[a-f0-9-]{12,}$/i.test(s) || /^(index|default|home|amp|p|a|post|article|en|us|watch|edit|view|status|dp|gp|product|document|d|j|s|u|item|items|share|shorts|live)$/i.test(s) ||
        (/\d/.test(s) && /[a-z]/i.test(s) && !/[-_+. ]/.test(s) && s.length >= 6)) continue;
      s = s.replace(/[-_+]+/g, " ").replace(/\s+\d{5,}$/, "").trim();
      return s.charAt(0).toUpperCase() + s.slice(1);
    }
    return "";
  }

  function siteInfo(url, host) {
    const h = host.replace(/^www\./, "");
    for (const [re, label, kind] of SITES) if (re.test(h)) { try { return { label: label(url), kind }; } catch (_) { return { label: h, kind }; } }
    if (/\.pdf($|\?)/i.test(url)) return { label: "PDF", kind: "doc" };
    return { label: "", kind: "" };
  }

  // ---------- interest ----------
  const STRONG = /\b(must[- ]read|must[- ]see|must[- ]watch|don'?t miss|do not miss|urgent|important|action required|deadline|due (by|on|date)|asap|time[- ]sensitive|last chance|rsvp|highly recommend|favou?rite|essential|required reading|you'?ll love|game[- ]changer|breaking|exclusive|top pick|best (of|thing)|(comments?|feedback|reply|respond|replies|sign[- ]off|review|due) (by|before) \w+|by (mon|tues|wednes|thurs|fri|satur|sun)day|by (eod|tomorrow|tonight|end of (day|week)))\b/i;
  const MEDIUM = /\b(recommend\w*|check (it |this |these )?out|worth (a |the )?(read|watch|look|listen)|interesting|great|amazing|fascinating|new|launch\w*|announc\w*|introduc\w*|invit\w*|register|sign up|apply|join|free|deal|discount|tutorial|guide|meeting|agenda|update|report|study|research|video|talk|interview|podcast|slides|recording|tickets?)\b/i;
  const NEG_CTX = /\b(unsubscrib\w*|opt[- ]out|manage (your )?(preferences|subscriptions?|email|notifications)|email preferences|privacy( policy)?|terms( of (service|use))?|cookie\w*|view (this email )?in (your )?browser|web version|forward (this )?to a friend|update your (profile|preferences)|you('re| are) receiving|this email was sent|copyright|©|all rights reserved|follow us|like us on|download (our|the) app|app store|google play|sponsored|advertisement|\bad\b)/i;
  const NEG_PATH = /(unsubscrib|optout|opt-out|\/preferences|email-settings|manage-?subscription|\/privacy|\/terms|\/legal|cookie|webversion|view-?in-?browser|\/forward|\/profile\/edit)/i;
  const SHARE = /(sharer\.php|\/intent\/(tweet|post)|\/share(Article)?\b|\/sharing\/|pinterest\.com\/pin\/create|reddit\.com\/submit)/i;
  const SOCIAL_ROOT = /^(facebook\.com|twitter\.com|x\.com|instagram\.com|tiktok\.com|threads\.net|bsky\.app|linkedin\.com|youtube\.com|pinterest\.com)$/;
  const STORE = /^(apps\.apple\.com|itunes\.apple\.com|play\.google\.com)$/;
  const ASSET = /\.(png|jpe?g|gif|webp|svg|ico|css|js|woff2?)($|\?)/i;

  function score(item, idx, total, textLen) {
    let s = 50; const why = [];
    const ctx = (item.anchor + " " + item.context).toLowerCase();
    const u = new URL(item.url), h = item.host.replace(/^www\./, ""), path = u.pathname;
    const add = (n, r) => { s += n; if (r) why.push(r); };
    const sm = ctx.match(STRONG); if (sm) add(20, "“" + sm[0] + "”");
    const mm = ctx.match(MEDIUM); if (mm && !sm) add(10, "“" + mm[0] + "”"); else if (mm) add(5);
    if (item.mentions > 1) add(Math.min(3, item.mentions - 1) * 8, "mentioned " + item.mentions + "×");
    const neg = ctx.match(NEG_CTX);
    if (NEG_PATH.test(path + u.search)) add(-35, "account or legal page");
    else if (neg) add(-25, "“" + neg[0] + "”");
    if (SHARE.test(item.url)) add(-25, "share button");
    else if (SOCIAL_ROOT.test(h) && path.split("/").filter(Boolean).length <= 2 && !/\/(watch|status|posts?|p|reel|shorts|pulse)\b/.test(path)) add(-18, "social profile");
    if (STORE.test(h)) add(-18, "app store");
    if (ASSET.test(path)) add(-25, "image or asset");
    if ((path === "/" || path === "") && !u.search && !item.anchorUseful) add(-10, "homepage");
    if (item.kind) add(8, item.kind === "meeting" ? "meeting link" : item.kind);
    else if (/\d{4}\/\d{2}\//.test(path) || (path.split("/").pop() || "").split(/[-_]/).length >= 4) add(8, "article");
    if (item.anchorUseful) add(4);
    if (total > 3) { const b = Math.round(6 * (1 - idx / (total - 1))); if (b >= 4) add(b, "early in the text"); }
    if (item.start > textLen * 0.85 && s <= 50 && total > 3) add(-6, "in the footer");
    return { score: Math.max(0, Math.min(100, s)), why };
  }

  // ---------- main ----------
  function dedupeKey(url) {
    try { const u = new URL(url); return u.hostname.replace(/^www\./, "") + u.pathname.replace(/\/+$/, "") + u.search + u.hash; }
    catch (_) { return url; }
  }

  /** Full pipeline. Returns {items, stats}. items sorted by interest, descending. */
  function condense(input) {
    const text = looksLikeHtml(input) ? htmlToText(input) : input;
    const links = findLinks(text);
    const byKey = new Map();
    links.forEach((l) => {
      const c = cleanUrl(l.raw);
      if (!c.ok) return;
      const key = dedupeKey(c.url);
      const ctx = contextFor(text, l, links);
      const anchorUseful = !!l.anchor && !GENERIC_ANCHOR.test(l.anchor) && !isUrlish(l.anchor);
      let it = byKey.get(key);
      if (!it) {
        it = { url: c.url, host: c.host, raw: l.raw, removed: [], unwrapped: false, opaque: c.opaque, anchor: "", anchorUseful: false, context: "", mentions: 0, start: l.start, order: byKey.size };
        byKey.set(key, it);
      }
      it.mentions++;
      c.removed.forEach((r) => { if (!it.removed.includes(r)) it.removed.push(r); });
      it.unwrapped = it.unwrapped || c.unwrapped;
      if (anchorUseful && (!it.anchorUseful || l.anchor.length > it.anchor.length)) { it.anchor = l.anchor; it.anchorUseful = true; }
      else if (!it.anchor && l.anchor) it.anchor = l.anchor;
      if (ctx.length > it.context.length) it.context = ctx;
    });
    const items = [...byKey.values()];
    items.forEach((it) => {
      const site = siteInfo(it.url, it.host);
      it.kind = site.kind;
      const slug = slugTitle(new URL(it.url).pathname);
      const base = it.anchorUseful ? it.anchor : it.context && it.context.length <= 90 ? it.context : site.label || slug || "";
      let t = tidy(base);
      const colon = !it.anchorUseful && t.match(/^(.{6,}?):\s+(.+)$/);
      if (colon && colon[2].split(/\s+/).length >= 3) t = tidy(colon[2]);
      t = t || it.host.replace(/^www\./, "");
      it.title = clip(t.charAt(0).toUpperCase() + t.slice(1), 110);
      it.site = site.label;
      const ctx = it.context && tidy(it.context) !== it.title && !it.title.startsWith(tidy(it.context).replace(/…$/, "")) ? it.context : "";
      it.description = clip(ctx || (slug && slug !== it.title ? slug : ""), 180);
      Object.assign(it, score(it, it.order, items.length, text.length));
      it.tier = it.score >= 70 ? 1 : it.score >= 45 ? 2 : 3;
    });
    items.sort((a, b) => b.score - a.score || a.order - b.order);
    const stats = {
      found: links.length,
      unique: items.length,
      merged: links.length - items.length,
      paramsRemoved: items.reduce((n, i) => n + i.removed.length, 0),
      linksCleaned: items.filter((i) => i.removed.length || i.unwrapped).length,
      unwrapped: items.filter((i) => i.unwrapped).length,
      opaque: items.filter((i) => i.opaque).length,
    };
    return { items, stats, text };
  }

  function toPlain(items) {
    return items.map((it, i) => (i + 1) + ". " + it.title + (it.description ? " — " + it.description : "") + "\n   " + it.url).join("\n");
  }
  function toMarkdown(items) {
    return items.map((it, i) => (i + 1) + ". [" + it.title.replace(/[[\]]/g, "") + "](" + it.url.replace(/\)/g, "%29") + ")" + (it.description ? " — " + it.description : "")).join("\n");
  }

  return { condense, cleanUrl, findLinks, htmlToText, looksLikeHtml, contextFor, slugTitle, toPlain, toMarkdown };
});
