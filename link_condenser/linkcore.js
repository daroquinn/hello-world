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

  /** Convert HTML (e.g. a pasted email) to text in which each link is [anchor text](url).
      Text that is larger than the body text, or inside <h1>–<h6>, becomes a Markdown "#" heading,
      so the heading rules below work the same for pasted HTML and typed Markdown. */
  const VOID = /^(br|img|hr|meta|link|input|wbr|col|area|base|source|track|embed|param)$/;
  const BLOCK = /^(p|div|li|tr|td|th|h[1-6]|blockquote|section|article|table|tbody|thead|tfoot|ul|ol|header|footer|center|dd|dt|dl|figure|figcaption|main|nav|aside|pre|address|form|hr)$/;
  const H_SIZE = { h1: 32, h2: 24, h3: 18.72, h4: 16, h5: 13.28, h6: 10.72 };
  const FONT_TAG = [0, 10, 13, 16, 18, 24, 32, 48];
  const SIZE_WORD = { "xx-small": 9, "x-small": 10, small: 13, medium: 16, large: 18, "x-large": 24, "xx-large": 32, "xxx-large": 48 };

  function sizeFor(tag, attrs, parent) {
    let size = parent.size, h = parent.h;
    if (H_SIZE[tag]) { size = H_SIZE[tag]; h = +tag[1]; }
    if (tag === "small") size *= 0.83;
    if (tag === "big") size *= 1.2;
    if (tag === "font") {
      const m = attrs.match(/\bsize\s*=\s*["']?([+-]?\d)/i);
      if (m) { const v = /^[+-]/.test(m[1]) ? 3 + Number(m[1]) : Number(m[1]); size = FONT_TAG[Math.max(1, Math.min(7, v))]; }
    }
    const st = attrs.match(/font-size\s*:\s*([\d.]+)\s*(px|pt|em|rem|%)?/i) || attrs.match(/\bfont\s*:[^;"']*?([\d.]+)(px|pt|em|rem|%)/i);
    if (st) {
      const n = Number(st[1]), u = (st[2] || "px").toLowerCase();
      size = u === "px" ? n : u === "pt" ? n * 4 / 3 : u === "em" ? n * parent.size : u === "rem" ? n * 16 : parent.size * n / 100;
    } else {
      const w = attrs.match(/font-size\s*:\s*([a-z-]+)/i);
      if (w) { const k = w[1].toLowerCase(); size = SIZE_WORD[k] || (k === "larger" ? parent.size * 1.2 : k === "smaller" ? parent.size / 1.2 : size); }
    }
    return { size, h };
  }

  function htmlToText(html) {
    const src = html
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<(script|style|head|title|noscript|template)\b[\s\S]*?<\/\1\s*>/gi, " ");
    const stack = [{ tag: "#root", size: 16, h: 0 }];
    const top = () => stack[stack.length - 1];
    const lines = [];
    let cur = { text: "", size: 0, h: 0 }, block = 0, anchor = null;
    const mark = (o, f) => { o.size = Math.max(o.size, f.size); if (f.h && (!o.h || f.h < o.h)) o.h = f.h; };
    const endLine = () => { if (cur.text.trim()) lines.push({ text: cur.text, size: cur.size, h: cur.h, block }); cur = { text: "", size: 0, h: 0 }; };
    const endBlock = () => { endLine(); block++; };
    const emit = (t) => {
      const target = anchor || cur;
      target.text += t;
      if (t.trim()) mark(target, top());
    };
    const closeAnchor = () => {
      if (!anchor) return;
      const text = anchor.text.replace(/\s+/g, " ").trim() || anchor.alt;
      cur.text += " [" + text.replace(/[[\]]/g, (c) => (c === "[" ? "(" : ")")) + "](" + anchor.href.replace(/\s/g, "%20").replace(/\)/g, "%29") + ") ";
      if (anchor.size) mark(cur, anchor);
      anchor = null;
    };
    const re = /<(\/?)([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>|([^<]+)|</g;
    let m;
    while ((m = re.exec(src))) {
      if (m[4] !== undefined || m[2] === undefined) { emit(decodeEntities(m[4] ?? "<").replace(/[\s ]+/g, " ")); continue; }
      const closing = m[1] === "/", tag = m[2].toLowerCase(), attrs = m[3] || "";
      if (closing) {
        if (tag === "a") closeAnchor();
        if (BLOCK.test(tag)) endBlock();
        const at = stack.map((f) => f.tag).lastIndexOf(tag);
        if (at > 0) stack.length = at;
        continue;
      }
      if (tag === "br") { if (anchor) anchor.text += " "; else endLine(); continue; }
      if (tag === "img") {
        const alt = attrs.match(/\balt\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
        if (anchor && alt) anchor.alt = decodeEntities(alt[1] ?? alt[2] ?? "").trim();
        continue;
      }
      if (BLOCK.test(tag)) { closeAnchor(); endBlock(); }
      if (VOID.test(tag)) continue;
      const f = sizeFor(tag, attrs, top());
      if (!/\/\s*$/.test(attrs)) stack.push({ tag, size: f.size, h: f.h });
      if (tag === "a") {
        closeAnchor();
        const hm = attrs.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
        const href = hm ? decodeEntities((hm[1] ?? hm[2] ?? hm[3] ?? "").trim()) : "";
        if (/^https?:\/\//i.test(href)) anchor = { href, text: "", size: 0, h: 0, alt: "" };
      }
    }
    closeAnchor();
    endBlock();

    // The body size is the size that carries the most text; clearly larger lines are headings.
    const tally = new Map();
    for (const l of lines) { const k = Math.round(l.size * 2) / 2; tally.set(k, (tally.get(k) || 0) + l.text.trim().length); }
    let base = 16, best = -1;
    for (const [k, n] of tally) if (n > best || (n === best && k < base)) { base = k; best = n; }
    let out = "", prevBlock = -1;
    for (const l of lines) {
      let t = decodeEntities(l.text).replace(/[ \t ]+/g, " ").trim();
      const visible = t.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");
      const big = l.size >= base * 1.2;
      if ((l.h || big) && visible.length <= 200) {
        const r = l.size / base;
        const level = l.h && !big ? l.h : r >= 1.9 ? 1 : r >= 1.45 ? 2 : l.h || 3;
        t = "#".repeat(Math.min(level, 6)) + " " + t;
        out += (out ? "\n\n" : "") + t + "\n";
        prevBlock = -2;
        continue;
      }
      out += (out ? (l.block === prevBlock ? "\n" : "\n\n") : "") + t;
      prevBlock = l.block;
    }
    return out.replace(/ *\n */g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  }

  // ---------- headings ----------
  const inlineText = (s) => s.replace(/\[([^\]]*)\]\((?:[^()\s]|\([^()\s]*\))*\)/g, "$1").replace(/\b(?:https?:\/\/|www\.)\S+/gi, " ").replace(/\s+/g, " ").trim();
  const ATX = /^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/;
  const SETEXT = /^\s{0,3}(=+|-+)\s*$/;

  /** Find heading lines and the smaller explanatory note directly under each.
      A heading is a Markdown "#" line, a line underlined with === or ---, or (in plain text)
      a short ALL-CAPS line set apart by a blank line above. Returns Map(lineIndex -> {level, title, note}). */
  function findHeadings(text) {
    const lines = text.split("\n");
    const kind = lines.map((line, i) => {
      const a = line.match(ATX);
      if (a && a[2]) return { level: a[1].length, title: inlineText(a[2]), span: 1 };
      const next = lines[i + 1];
      if (line.trim() && next !== undefined && SETEXT.test(next) && !/^\s*([-*+]|\d+\.)\s/.test(line) && !SETEXT.test(line))
        return { level: next.trim()[0] === "=" ? 1 : 2, title: inlineText(line), span: 2 };
      const vis = inlineText(line), letters = vis.replace(/[^A-Za-z]/g, "");
      if ((i === 0 || !lines[i - 1].trim()) && letters.length >= 4 && letters === letters.toUpperCase() && vis.split(/\s+/).length <= 12 && !/[.!?]$/.test(vis))
        return { level: 3, title: vis, span: 1, caps: true };
      return null;
    });
    const found = new Map();
    kind.forEach((k, i) => {
      if (!k || (i > 0 && kind[i - 1] && kind[i - 1].span === 2)) return;
      let j = i + k.span;
      while (j < lines.length && !lines[j].trim()) j++;
      let note = "";
      if (j < lines.length) {
        const nk = kind[j];
        if (nk && !(nk.level > k.level && !nk.caps)) note = ""; // same size or larger: not a note
        else if (nk) note = nk.title; // a smaller sub-heading reads as a deck under the title
        else if (!(k.caps && inlineText(lines[j]) === inlineText(lines[j]).toUpperCase())) {
          const para = [];
          for (let n = j; n < lines.length && lines[n].trim() && !kind[n] && para.length < 4; n++) para.push(lines[n]);
          note = inlineText(para.join(" "));
        }
      }
      found.set(i, { level: k.level, title: k.title, note: clip(note, 260) });
      if (k.span === 2) found.set(i + 1, found.get(i));
    });
    return found;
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
    try { u = new URL(s); } catch (_) { return { url: raw, host: "", removed: [], params: {}, via: [], unwrapped: false, opaque: false, ok: false }; }
    let unwrapped = false;
    const via = [];
    for (let i = 0; i < 5; i++) {
      const next = unwrapOnce(u);
      if (!next) break;
      const from = u.hostname.replace(/^www\./, "");
      try { u = new URL(/^www\./i.test(next) ? "https://" + next : next); unwrapped = true; via.push(from); } catch (_) { break; }
    }
    const host = u.hostname.toLowerCase();
    const removed = [];
    const kept = [];
    const params = {};
    for (const part of u.search.slice(1).split("&")) {
      if (!part) continue;
      const eq = part.indexOf("=");
      const key = safeDecode(eq === -1 ? part : part.slice(0, eq));
      if (trackerParam(key, host)) { removed.push(key); params[key.toLowerCase()] = eq === -1 ? "" : safeDecode(part.slice(eq + 1)).toLowerCase(); }
      else kept.push(part);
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
    return { url, host, removed, params, via, unwrapped, opaque: OPAQUE.test(host), ok: true };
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

  // Abbreviations whose full stop doesn't end a sentence ("No. 3", "Dr. Lee", "U.S. rules", "e.g. this").
  const ABBREV = /(?:^|[\s(])(?:no|nos|vol|pp?|fig|dr|mr|mrs|ms|prof|st|ave|blvd|mt|ft|inc|ltd|co|corp|jr|sr|vs|etc|approx|est|dept|govt|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec|e\.g|i\.e|u\.s|u\.k|a\.m|p\.m)\.$/i;
  /** Split a line into sentences, without breaking after an abbreviation. */
  function splitSentences(line, re) {
    const out = [];
    for (const part of line.split(re)) {
      if (out.length && ABBREV.test(out[out.length - 1])) out[out.length - 1] += " " + part;
      else out.push(part);
    }
    return out;
  }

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
    const sentences = splitSentences(line, /(?<=[.!?…])\s+(?=[^a-z])/);
    const si = sentences.findIndex((x) => x.includes(""));
    let sent = si >= 0 ? sentences[si] : line;
    // A link right after a sentence's full stop ("…until Jan 31. https://…") belongs to that sentence.
    if (si > 0 && !/[\p{L}\p{N}]/u.test(sent.replace(/[-]/g, ""))) sent = sentences[si - 1] + " " + sent;
    sent = sent.replace(//, link.anchor && !isUrlish(link.anchor) ? link.anchor : "")
      .replace(/([^]*)/g, "$1");
    sent = tidy(sent.replace(/[[\]()]\s*[[\]()]/g, " "));
    if (sent.split(/\s+/).filter(Boolean).length < 3 && !(link.anchor && sent)) {
      // URL alone on its line: borrow a short label line just above ("Watch the talk:").
      // Only lines directly above count: a blank line ends the label.
      const above = text.slice(0, ls).split("\n").slice(0, -1);
      const before = [];
      for (let k = above.length - 1; k >= 0 && before.length < 2; k--) {
        const x = above[k].trim().replace(/^#{1,6}\s+/, "");
        if (!x || SETEXT.test(x)) break;
        before.unshift(x);
      }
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

  // ---------- nonsense check ----------
  /** Does one word look like a random ID or token rather than a word? ("pqvXyIgj1H6K", "D1YabB9zZL9WGQ") */
  function randomWord(w) {
    if (w.length < 4) return false;
    if (w.length >= 25) return true;
    const letters = /\p{L}/u.test(w), digits = /\d/.test(w);
    if (letters && digits && !/^\p{L}{1,10}\d{1,4}$/u.test(w) && !/^\d{1,4}(?:st|nd|rd|th|s|k|m|bn|gb|tb|mb|px|am|pm|d|p|x)$/i.test(w) && !/^v\d/i.test(w)) return true;
    if (!letters) return false;
    // Ordinary case shapes: word, Word, WORD, CamelCase, iPhone, McDonald.
    const shape = w.replace(/['’]/g, "").replace(/\d+$/, "");
    if (shape && !/^(?:\p{Lu}+s?|(?:\p{Lu}{0,2}\p{Ll}+)+)$/u.test(shape)) return true;
    const low = w.toLowerCase();
    if (/[bcdfghjklmnpqrstvwxz]{6,}/.test(low)) return true;
    if (low.length >= 5 && /^[a-z]+$/.test(low) && !/[aeiouy]/.test(low)) return true;
    return false;
  }
  /** Is this text mostly random IDs or tokens? */
  function looksRandom(text) {
    const words = String(text || "").split(/[\s\-_+.]+/).filter(Boolean);
    if (!words.length) return false;
    const bad = words.filter(randomWord).length;
    return bad / words.length >= 0.3 || (bad >= 1 && words.length <= 2);
  }
  /** Remove random-looking quoted names and tokens from a sentence such as a "Goes to" line. */
  function scrubNoise(text) {
    return String(text || "")
      .replace(/:\s*“([^”]*)”/g, (m, q) => (looksRandom(q) ? "" : m))
      .replace(/\s*“([^”]*)”/g, (m, q) => (looksRandom(q) ? "" : m))
      // Loose tokens; site names (eng.example.dev), handles (@name) and anything in quotes or brackets stay.
      .replace(/(?:^|\s)\S+/g, (m) => {
        const w = m.trim().replace(/[.,;:!?)]+$/, "");
        return /[“”()@/]/.test(m) || /^[\w-]+(?:\.[\w-]+)+$/.test(w) || !randomWord(w) ? m : "";
      })
      .replace(/\s+([.,;:])/g, "$1").replace(/\s{2,}/g, " ").trim();
  }

  function slugTitle(path) {
    const segs = path.split("/").filter(Boolean).map((x) => safeDecode(x));
    for (let i = segs.length - 1; i >= 0; i--) {
      let s = segs[i].replace(/\.(html?|php|aspx?|jsp|csv|tsv|xlsx?|docx?|pptx?|zip|json|pdf|mp[34]|mov|epub|ics)$/i, "");
      if (s.length < 3 || !/[a-z]{2}/i.test(s) || /^[a-f0-9-]{12,}$/i.test(s) || /^(index|default|home|amp|p|a|post|article|en|us|watch|edit|view|status|dp|gp|product|document|d|j|s|u|item|items|share|shorts|live)$/i.test(s) || /^id\d+$/i.test(s) ||
        (/\d/.test(s) && /[a-z]/i.test(s) && !/[-_+. ]/.test(s) && s.length >= 6) || looksRandom(s)) continue;
      s = s.replace(/[-_+]+/g, " ").replace(/\s+\d{5,}$/, "").trim();
      return s.charAt(0).toUpperCase() + s.slice(1);
    }
    return "";
  }

  function siteInfo(url, host) {
    const h = host.replace(/^www\./, "");
    for (const [re, label, kind] of SITES) if (re.test(h)) { try { return { label: label(url), kind }; } catch (_) { return { label: h, kind }; } }
    if (/\.pdf($|\?)/i.test(url)) return { label: "PDF", kind: "doc" };
    const ext = (url.split(/[?#]/)[0].match(/\.([a-z0-9]{2,5})$/i) || [])[1];
    const FILES = { csv: "CSV data file", tsv: "TSV data file", xlsx: "Excel spreadsheet", xls: "Excel spreadsheet", docx: "Word document", doc: "Word document", pptx: "PowerPoint deck", ppt: "PowerPoint deck", zip: "ZIP archive", json: "JSON data file", mp3: "Audio file", mp4: "Video file", mov: "Video file", epub: "E-book", ics: "Calendar invite file" };
    if (ext && FILES[ext.toLowerCase()]) return { label: FILES[ext.toLowerCase()], kind: "doc" };
    return { label: "", kind: "" };
  }

  // ---------- interest ----------
  const STRONG = /\b(must[- ]read|must[- ]see|must[- ]watch|urgent|important|action required|deadline|due (by|on|date)|asap|time[- ]sensitive|rsvp|highly recommend|favou?rite|essential|required reading|game[- ]changer|breaking|top pick|best (of|thing)|(comments?|feedback|reply|respond|replies|sign[- ]off|review|due) (by|before) \w+|by (mon|tues|wednes|thurs|fri|satur|sun)day|by (eod|tomorrow|tonight|end of (day|week)))\b/i;
  const MEDIUM = /\b(recommend\w*|check (it |this |these )?out|worth (a |the )?(read|watch|look|listen)|worth (reading|watching|listening to|your time)|interesting|fascinating|insightful|thoughtful|invit\w*|apply|tutorial|guide|meeting|agenda|minutes|notes|draft|proposal|update|report|study|research|paper|video|talk|interview|podcast|slides|recording|postmortem|write-?up|timeline|explainer|analysis)\b/i;
  const NEG_CTX = /\b(unsubscrib\w*|opt[- ]out|manage (your )?(preferences|subscriptions?|email|notifications)|email preferences|privacy( policy)?|terms( of (service|use))?|cookie\w*|view (this email )?in (your )?browser|web version|forward (this )?to a friend|update your (profile|preferences)|you('re| are) receiving|this email was sent|copyright|©|all rights reserved|follow us|like us on|download (our|the) app|app store|google play|sponsored|advertisement|\bad\b)/i;
  const NEG_PATH = /(unsubscrib|optout|opt-out|\/preferences|email-settings|manage-?subscription|\/privacy|\/terms|\/legal|cookie|webversion|view-?in-?browser|\/forward|\/profile\/edit)/i;
  const SHARE = /(sharer\.php|\/intent\/(tweet|post)|\/share(Article)?\b|\/sharing\/|pinterest\.com\/pin\/create|reddit\.com\/submit)/i;
  const SOCIAL_ROOT = /^(facebook\.com|twitter\.com|x\.com|instagram\.com|tiktok\.com|threads\.net|bsky\.app|linkedin\.com|youtube\.com|pinterest\.com)$/;
  const STORE = /^(apps\.apple\.com|itunes\.apple\.com|play\.google\.com)$/;
  const ASSET = /\.(png|jpe?g|gif|webp|svg|ico|css|js|woff2?)($|\?)/i;

  // Marketing and subscription offers are never "interesting", whatever the wording around them.
  const SUB_CTX = /\b(subscribe|subscription|subscriber|upgrade( now| to| your)?|go premium|premium (plan|membership|access|tier)|paid (plan|tier|subscription)|membership|become a (paid )?(member|subscriber|patron|supporter)|support (us|our work)|join (our|the) (newsletter|mailing list|waitlist|community|club|program)|sign up (now|today|for (our|free|the newsletter))|free trial|start (your |a )?(free )?trial|try (it )?(for )?free|renew( now| your)?|unlock (full|all|unlimited)|patreon)\b/i;
  const MKT_CTX = /(\b\d+\s?% off\b|\bpercent off\b|\bsave (up to )?\$?\d+|\b(on |for )?sale\b|\bdeals?\b(?! with)|\bdiscount\w*|\bcoupons?\b|\bpromo(tion(al)?|s)?( code)?\b|\buse code\b|\blimited[- ]time\b|\b(special|exclusive|limited|introductory) (offer|deal|price|access|discount)\b|\boffer ends\b|\blast chance\b|\bdon'?t miss (out|our|this)\b|\bshop (now|the|our|all)\b|\bbuy (now|today|yours)\b|\border (now|today)\b|\badd to (cart|bag)\b|\bget (it|yours|started) (now|today)\b|\bsponsored\b|\badvertis\w*|\bpaid (partnership|post)\b|\bpartner content\b|\baffiliate\b|\brefer a friend\b|\breferral\b|\bgift (cards?|subscription)\b|\bblack friday\b|\bcyber monday\b|\b(book|request|get|schedule) a demo\b|\bwebinar\b|\bfree (shipping|download|ebook|guide|gift)\b|\bdownload (the|our) (app|ebook|e-book|whitepaper|guide)\b|\bnew arrivals\b|\bbest ?sellers?\b|\bearly access\b|\bwaitlist\b|\bpre-?order\b)/i;
  const SUB_SEG = /^(subscribe|subscription|subscriptions|upgrade|premium|membership|memberships|members|join|signup|sign-up|trial|free-trial|plans|pricing|donate|support-us|patron)$/i;
  const MKT_SEG = /^(checkout|cart|basket|bag|promo|promos|promotion|promotions|deal|deals|offer|offers|coupon|coupons|sale|sales|shop|store|referral|refer|gift|gifts|gift-card|demo|webinar|webinars|lp|landing|landing-page|campaign|campaigns|ads?|sponsored|affiliate|black-friday|cyber-monday|new-arrivals|bestsellers)$/i;
  const AD_HOST = /(^|\.)(doubleclick\.net|googleadservices\.com|googlesyndication\.com|adservice\.google\.[a-z.]+|adclick\.[^.]+\.[a-z]+|go\.pardot\.com|pardot\.com|mktg\.[^.]+\.[a-z]+|marketo\.(com|net)|ad\.[^.]+\.[a-z]+|ads\.[^.]+\.[a-z]+)$/i;
  const MKT_HOST = /^(shop|store|promo|promos|offer|offers|deal|deals|get|try|lp|go|info|pages|marketing|mktg|campaign|campaigns)\.[^.]+\.[a-z.]+$/i;
  const PAID_MEDIUM = /^(cpc|ppc|paid|paidsocial|paid[_-]?social|paid[_-]?search|social[_-]?paid|display|banner|ads?|affiliate|affiliates|sponsored|promo|retargeting|native|cpm)$/;
  const PROMO_CAMPAIGN = /(promo|sale|offer|discount|deal|upsell|upgrade|trial|black[_-]?friday|cyber|subscribe|subscription|winback|win-back|retarget|nurture|abandon|coupon|renew|acquisition|conversion|premium)/;
  const AFFILIATE_KEYS = /^(tag|linkcode|linkid|ascsubtag|aff|affid|aff_id|affiliate|affiliate_id|irclickid|irgwc|clickref|partnerref|ranmid|raneaid|ransiteid|cjevent|cjdata|awc|sscid|clickid)$/;
  const AD_CLICK = /^(gclid|gclsrc|dclid|gbraid|wbraid|msclkid|yclid|twclid|ttclid|li_fat_id|s_kwcid|ef_id|hsa_\w+)$/;

  /** Returns {kind, reason} when a link is marketing or a subscription offer, else null. */
  // ---------- pleas for donations and fundraising ----------
  // Asking the reader for money: "donate", "chip in", "your gift", "help us reach our goal"...
  const PLEA_CTX = /\b(?:donate|donating|donations?|give (?:today|now|monthly|generously|what you can)|make (?:a|your) (?:gift|donation|pledge)|chip in|pledge (?:today|now|your)|your (?:gift|donation|support) (?:today|will|can|helps?|goes)|(?:support|fund|sustain) (?:our|this|the) (?:work|mission|cause|campaign|journalism|newsroom|reporting|project|show|podcast)|(?:become|join as) a (?:sustaining member|sustainer|monthly donor|donor|patron|supporter)|matching (?:gift|donation)s?|gifts? (?:will be|are) matched|double your (?:gift|impact|donation)|(?:year-end|end-of-year|annual|spring|emergency) (?:appeal|campaign|fund|giving)|giving ?tuesday|help us (?:reach|hit|meet|raise)|every (?:dollar|gift|donation) (?:counts|helps|matters)|tax-deductible|(?:we|they) (?:need|rely on) your (?:help|support|donations?|gifts?)|keep (?:us|this|our \w+) (?:going|independent|free|alive|on the air)|crowdfund(?:ing)?|fundrais(?:e|er|ers|ing) (?:page|campaign|drive|goal|appeal)|(?:our|this|a) fundraiser|back (?:us|this|our) on (?:kickstarter|indiegogo|patreon))\b/i;
  // News about money being raised isn't a plea: "the startup raised $20M in its Series B".
  const FUNDING_NEWS = /\b(?:rais(?:ed|es)|funding round|series [a-f]\b|seed round|venture|investors?|valuation|IPO)\b/i;
  const PLEA_HOST = /(?:^|\.)(?:gofundme\.com|kickstarter\.com|indiegogo\.com|patreon\.com|donorbox\.org|givebutter\.com|classy\.org|actblue\.com|winred\.com|justgiving\.com|every\.org|givelively\.org|fundly\.com|crowdrise\.com|buymeacoffee\.com|ko-fi\.com|opencollective\.com|givecampus\.com|networkforgood\.org|blackbaud\.com|bloomerang\.co|charitynavigator\.org\/donate)$/i;
  const PLEA_HOST_PART = /^(?:donate|give|giving|support|fundraise|fundraising)\./i;
  const PLEA_SEG = /^(?:donate|donation|donations|donate-now|give|give-now|giving|make-a-gift|fundraiser|fundraising|support-us|become-a-supporter|pledge|appeal|year-end-appeal)$/i;
  /** Is this link a plea for money (a donation, fundraiser or crowdfunding page)? Returns {reason} or null. */
  function fundraisingOf(item) {
    let u; try { u = new URL(item.url); } catch (_) { return null; }
    const h = (item.host || u.hostname).replace(/^www\./, "");
    const segs = u.pathname.split("/").filter(Boolean).map((x) => safeDecode(x).toLowerCase());
    if (PLEA_HOST.test(h) || (h === "github.com" && segs[0] === "sponsors") || (/(?:^|\.)paypal\.com$/.test(h) && segs.includes("donate")))
      return { reason: "fundraising or donation site" };
    if (PLEA_HOST_PART.test(h) || segs.some((x) => PLEA_SEG.test(x)))
      return { reason: "donation page" };
    const ctx = (item.anchor || "") + " " + (item.context || "");
    const m = ctx.match(PLEA_CTX);
    if (m && !(FUNDING_NEWS.test(ctx) && !/\b(?:donat|give|gift|chip in|pledge|help us)/i.test(m[0])))
      return { reason: "plea for donations (“" + m[0].trim().toLowerCase() + "”)" };
    return null;
  }

  // ---------- ads, sponsored and paid content (removed from the list) ----------
  const SPONSOR_WORDS = "(?:sponsored(?: (?:by|content|post|message|link|section))?|sponsors?|our sponsors?|(?:a )?(?:word|message|note) from (?:our|this week's|today's) sponsors?|today's sponsor|this (?:week|issue|episode)'s sponsors?|presented by|brought to you by|together with|in partnership with|paid (?:post|content|partnership|promotion|placement)|partner(?:ed)? (?:content|post)|promoted(?: post| content)?|advertisement|advertorial|ad|ads|#ad|#sponsored|#spon|#paid)";
  // A short line that labels what follows as paid: "SPONSORED", "— Presented by Acme —", "A word from our sponsor".
  const SPONSOR_LINE = new RegExp("^\\s*(?:#{1,6}\\s*)?[\\[(\\-–—*_|•·:\\s]*" + SPONSOR_WORDS + "\\b[^\\n]{0,48}$", "i");
  // Words inside a link's own sentence that mark it as paid: "(sponsored)", "#ad", "Sponsored by Acme".
  // Only clear markers count: "Sponsor booths" or "our conference sponsors" are not paid content, and "presented by" only as a label line.
  const SPONSOR_CTX = /[\[(]\s*(?:sponsored|sponsor|ad|ads|paid|promoted|partner|advertisement)\s*[\])]|^\s*(?:sponsored|sponsor|promoted|advertisement|ad|paid post|partner content)\s*[:\-–—|]|(?:^|\s)#(?:ad|ads|sponsored|spon|paid)\b|\b(?:sponsored|brought to you|paid for|underwritten) by\b|\bpaid (?:post|partnership|promotion|placement)\b|\bpartner(?:ed)? content\b|\badvertorial\b|\badvertisement\b|\bin paid partnership with\b/i;
  /** Line numbers that sit under a "Sponsored" label: to the next blank line, or to the next heading when the label is a heading. */
  function sponsorLines(text, headings) {
    const lines = String(text).split("\n"), out = new Set();
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i].trim();
      if (!l || l.length > 70 || !SPONSOR_LINE.test(l) || /https?:\/\//.test(l)) continue;
      const isHeading = (headings && headings.has(i)) || /^#{1,6}\s/.test(l) || /^[^a-z]*$/.test(l.replace(/https?:\S+/g, ""));
      out.add(i);
      let content = false;
      for (let j = i + 1; j < lines.length; j++) {
        const t = lines[j].trim();
        // A label line without heading markup ("SPONSORED") covers only the one paragraph it labels.
        // (Real headings carry # markup, which pasted HTML headings and larger text get too; an ALL-CAPS line doesn't.)
        if (!t && isHeading && !/^#{1,6}\s/.test(l) && content) break;
        if (t) content = true;
        if (isHeading ? (/^#{1,6}\s/.test(t) || (headings && headings.has(j) && j > i + 1)) : !t) break;
        if (isHeading && !t && j + 1 < lines.length && !lines[j + 1].trim()) break; // two blank lines end a section too
        out.add(j);
      }
    }
    return out;
  }
  /** Is this link an ad, or sponsored or paid content? Returns {reason} or null. */
  function paidOf(item, sponsored) {
    if (item.marketing && item.marketing.kind === "advertising") return { reason: item.marketing.reason };
    if (sponsored && item.lines.some((n) => sponsored.has(n))) return { reason: "in a sponsored section" };
    const m = ((item.anchor || "") + " " + (item.context || "") + " " + (item.headingTitle || "")).match(SPONSOR_CTX);
    if (m) return { reason: "marked as paid (“" + m[0].replace(/^[\s([]+|[\s)\]:\-–—|]+$/g, "").toLowerCase() + "”)" };
    return null;
  }

  // ---------- the sender's own podcast or newsletter ----------
  // Platforms where each show or newsletter has its own subdomain, so the whole host names the source.
  const PER_SOURCE_HOST = /(?:^|\.)(?:substack\.com|beehiiv\.com|ghost\.io|buttondown\.(?:email|com)|podbean\.com|libsyn\.com|simplecast\.com|buzzsprout\.com|transistor\.fm|captivate\.fm|mailchi\.mp|medium\.com|tumblr\.com|blogspot\.com|wordpress\.com)$/i;
  // Email-sending services: their links say nothing about who sent the email.
  const ESP_HOST = /(?:^|\.)(?:list-manage\.com|mailchimp\.com|mcusercontent\.com|campaign-archive\.com|sendgrid\.net|sendgrid\.com|hubspot(?:email)?\.(?:com|net)|hs-sites\.com|constantcontact\.com|ctctcdn\.com|mailerlite\.com|convertkit\.com|ck\.page|kit\.com|klaviyo\.com|exacttarget\.com|marketo\.(?:com|net)|createsend\.com|cmail\d*\.com|mailgun\.org|sparkpostmail\.com|mandrillapp\.com|substackcdn\.com|beehiiv\.net|rs6\.net|e\.customeriomail\.com|google\.com|gmail\.com|outlook\.com|hotmail\.com|yahoo\.com|icloud\.com)$/i;
  const PODCAST_HOST = /(?:^|\.)(?:podcasts\.apple\.com|overcast\.fm|pca\.st|pocketcasts\.com|castbox\.fm|podcasts\.google\.com|anchor\.fm|podbean\.com|libsyn\.com|simplecast\.com|buzzsprout\.com|transistor\.fm|captivate\.fm|megaphone\.fm|podcastaddict\.com|stitcher\.com|player\.fm|podchaser\.com|art19\.com|omny\.fm|spreaker\.com|rss\.com)$/i;
  const NEWSLETTER_HOST = /(?:^|\.)(?:substack\.com|beehiiv\.com|buttondown\.(?:email|com)|mailchi\.mp|campaign-archive\.com|revue\.co|tinyletter\.com|ghost\.io)$/i;
  const SHOW_SEG = /^(?:podcasts?|episodes?|show|shows|listen|newsletters?|subscribe|sign-?up|digest|archive|issues?)$/i;
  const SHOW_CTX = /\b(?:podcasts?|episodes?|newsletters?|listen (?:now|here|on|to (?:the|our|this|my))|subscribe (?:to|on) (?:our|the|my|this)|sign up for (?:our|the|my) (?:\w+ )?(?:newsletter|digest|emails?)|(?:weekly|daily|monthly) (?:digest|newsletter|roundup|briefing)|our (?:show|digest)|past issues|previous issues|read (?:it )?online)\b/i;
  const OWN_SHOW = /\b(?:our|my) (?:(?:new|latest|weekly|daily|monthly|other|sister|companion|free) )*(?:podcasts?|show|newsletters?|digest|briefing|weekly|substack|episodes?)\b/i;
  const SENDER_LINK = /\b(?:unsubscrib\w*|opt[- ]out|manage (?:your )?(?:preferences|subscriptions?|email)|email preferences|update your (?:profile|preferences)|view (?:this email )?in (?:your )?browser|web version|forward (?:this )?to a friend)\b/i;

  /** The site a host belongs to (blog.acme.com → acme.com, news.bbc.co.uk → bbc.co.uk). */
  function siteOf(host) {
    const parts = String(host || "").toLowerCase().replace(/^www\./, "").split(".");
    const keep = parts.length > 2 && /^(?:co|com|org|net|gov|ac|edu|ne|or|go)$/.test(parts[parts.length - 2]) && parts[parts.length - 1].length === 2 ? 3 : 2;
    return parts.slice(-keep).join(".");
  }
  /** Who a link's address belongs to: the site, or the show's own subdomain on a hosting platform. */
  function sourceKey(host) {
    const h = String(host || "").toLowerCase().replace(/^www\./, "");
    return PER_SOURCE_HOST.test(h) && h.split(".").length > 2 ? h : siteOf(h);
  }

  /**
   * Who sent this text, as far as the text shows: the From: line, the site its unsubscribe and
   * "view in browser" links belong to, the site most of its links point to, and the name in its
   * copyright or "you're receiving this" line. Returns {sources: Set of source keys, names: [..]}.
   */
  function senderOf(text, items) {
    const sources = new Set(), names = [];
    const addName = (n) => {
      n = String(n || "").replace(/["<>]/g, "").replace(/\b(?:Inc|LLC|Ltd|Limited|GmbH|Co|Corp|Corporation)\.?$/i, "").replace(/[\s,.;:]+$/, "").trim();
      if (n.length >= 3 && n.length <= 60 && !/^(?:the|this|our|all|team|newsletter|no-?reply)$/i.test(n) && !names.includes(n)) names.push(n);
    };
    for (const m of String(text).matchAll(/^\s*(?:From|Sender|Reply-To)\s*:\s*(.+)$/gim)) {
      const line = m[1];
      const em = line.match(/[\w.+-]+@([\w-]+(?:\.[\w-]+)+)/);
      if (em && !ESP_HOST.test(em[1])) sources.add(sourceKey(em[1].replace(/^(?:mail|email|e|news|newsletter|info|hello|mg|em|send|bounce)\d*\./i, "")));
      addName(line.replace(/<[^>]*>/g, "").replace(/[\w.+-]+@[\w.-]+/g, "").replace(/\bvia\b.*$/i, ""));
    }
    const counts = new Map();
    let counted = 0;
    for (const it of items) {
      const key = sourceKey(it.host);
      if (SENDER_LINK.test((it.anchor || "") + " " + (it.context || "") + " " + it.url) && !ESP_HOST.test(it.host) && !SHORTENER.test(it.host) && !socialNetwork(it.host)) sources.add(key);
      if (socialNetwork(it.host) || it.opaque || ESP_HOST.test(it.host) || PODCAST_HOST.test(it.host)) continue;
      counts.set(key, (counts.get(key) || 0) + it.mentions);
      counted += it.mentions;
    }
    const top = [...counts].sort((a, b) => b[1] - a[1])[0];
    if (top && top[1] >= 3 && top[1] / counted >= 0.35) sources.add(top[0]);
    for (const m of String(text).matchAll(/(?:©|\(c\)|copyright)\s*(?:\d{4}(?:\s*[-–]\s*\d{4})?\s*,?\s*)?([A-Z][\w&'’.\- ]{2,50}?)(?=[.,|•·\n]|\s{2}|\s+all rights|$)/gim)) addName(m[1]);
    for (const m of String(text).matchAll(/receiving this (?:email|newsletter|message) because you (?:subscribed|signed up|opted in) (?:to|for|at|on) (?:the )?([A-Z][\w&'’.\- ]{2,50}?)(?=[.,|\n]|$)/gim)) addName(m[1]);
    return { sources, names };
  }

  /** Is this link the sender's own podcast or newsletter? Returns {reason} or null. */
  function selfPromoOf(item, sender) {
    if (!sender) return null;
    let u; try { u = new URL(item.url); } catch (_) { return null; }
    const h = (item.host || u.hostname).replace(/^www\./, "");
    const segs = u.pathname.split("/").filter(Boolean).map((x) => safeDecode(x).toLowerCase());
    const ctx = (item.anchor || "") + " " + (item.context || "");
    const spotifyShow = /(?:^|\.)spotify\.com$/.test(h) && /^(?:show|episode)$/.test(segs[0] || "");
    const ytPodcast = /(?:^|\.)youtube\.com$/.test(h) && /podcast/i.test(ctx);
    const showHost = PODCAST_HOST.test(h) || spotifyShow || ytPodcast;
    const newsHost = NEWSLETTER_HOST.test(h);
    const showPath = segs.some((x) => SHOW_SEG.test(x));
    const showWords = SHOW_CTX.test(ctx);
    if (!(showHost || newsHost || showPath || showWords)) return null;
    const what = showHost || /podcast|episode|listen/i.test(ctx + " " + segs.join(" ")) ? "podcast" : "newsletter";
    const fromSender = sender.sources.has(sourceKey(h)) && (showPath || showWords || newsHost || showHost);
    const ownWords = OWN_SHOW.test(ctx);
    const named = sender.names.some((n) => new RegExp("(?:^|[^\\p{L}])" + n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?:[^\\p{L}]|$)", "iu").test(ctx + " " + h.replace(/[.-]/g, " ")));
    if (fromSender || ownWords || (named && (showHost || newsHost || showWords))) return { reason: "the sender's own " + what };
    return null;
  }

  const NEWSLETTER_SEG = /^(?:newsletters?|subscribe|digest|briefings?|issues?|signup|sign-up)$/i;
  const NEWSLETTER_CTX = /\bnewsletters?\b|\b(?:weekly|daily|monthly|morning|evening|weekend) (?:digest|roundup|briefing|email)\b|\bsubscribe (?:to|on) (?:our|the|my|this|her|his|their)\b|\bsign up for (?:our|the|my|this) (?:\w+ )?(?:newsletter|digest|emails?|briefing|list)\b|\bpast issues\b|\b(?:latest|this week's|today's|previous|full) issue\b|\bread (?:it )?online\b|\bsubstack\b/i;
  /** Is this link a newsletter: a sign-up, an issue or a newsletter's own site? Returns {reason} or null. */
  function newsletterOf(item) {
    // The word "newsletter" anywhere in the headline (link text, heading, the page's own title) or in the
    // summary this tool wrote for the link puts it in the section.
    const head = [item.textTitle, item.anchor, item.headingTitle, item.pageTitle].filter(Boolean).join(" \n ");
    if (/newsletter/i.test(head)) return { reason: "newsletter in the headline" };
    if (/newsletter/i.test((item.title || "") + " \n " + (item.destination || ""))) return { reason: "newsletter in the summary" };
    let u; try { u = new URL(item.url); } catch (_) { return null; }
    const h = (item.host || u.hostname).replace(/^www\./, "");
    if (/(?:^|\.)(?:github|gitlab|bitbucket)\.(?:com|org)$/.test(h)) return null; // /issues there are bug trackers
    if (NEWSLETTER_HOST.test(h) || /newsletter|digest|weekly\b/i.test(h.split(".").slice(0, -1).join("."))) return { reason: "newsletter" };
    const segs = u.pathname.split("/").filter(Boolean).map((x) => safeDecode(x).toLowerCase());
    if (segs.some((x) => NEWSLETTER_SEG.test(x))) return { reason: "newsletter" };
    if (NEWSLETTER_CTX.test((item.textTitle || item.anchor || "") + " " + (item.context || ""))) return { reason: "newsletter" };
    return null;
  }

  function marketingOf(item) {
    const ctx = item.anchor + " " + item.context;
    const u = new URL(item.url), h = item.host.replace(/^www\./, "");
    const segs = u.pathname.split("/").filter(Boolean).map((x) => safeDecode(x));
    const pr = item.params || {};
    if (AD_HOST.test(h)) return { kind: "advertising", reason: "ad link" };
    const keys = Object.keys(pr);
    if (keys.some((k) => AD_CLICK.test(k))) return { kind: "advertising", reason: "came from an ad click" };
    if (PAID_MEDIUM.test(pr.utm_medium || "")) return { kind: "advertising", reason: "paid campaign (" + pr.utm_medium + ")" };
    if (keys.some((k) => AFFILIATE_KEYS.test(k) && (k !== "tag" || AMAZON.test(item.host)))) return { kind: "affiliate", reason: "affiliate link" };
    const sm = ctx.match(SUB_CTX); if (sm) return { kind: "subscription", reason: "subscription offer (“" + sm[0].trim().toLowerCase() + "”)" };
    const seg = segs.find((x) => SUB_SEG.test(x)); if (seg) return { kind: "subscription", reason: "subscription or pricing page" };
    const mm = ctx.match(MKT_CTX); if (mm) return { kind: "marketing", reason: "marketing (“" + mm[0].trim().toLowerCase() + "”)" };
    if (segs.some((x) => MKT_SEG.test(x))) return { kind: "marketing", reason: "shopping or promotion page" };
    if (MKT_HOST.test(h)) return { kind: "marketing", reason: "marketing site" };
    if (PROMO_CAMPAIGN.test((pr.utm_campaign || "") + " " + (pr.utm_content || ""))) return { kind: "marketing", reason: "promotional campaign" };
    return null;
  }

  const SHORTENER = /^(bit\.ly|t\.co|tinyurl\.com|ow\.ly|buff\.ly|goo\.gl|lnkd\.in|rebrand\.ly|cutt\.ly|is\.gd|shorturl\.at|tiny\.cc|s\.id|dlvr\.it|trib\.al|amzn\.to|bl\.ink|t\.ly|aka\.ms)$/;
  // Social networks. Video sites (YouTube, Vimeo) are treated as content, not social media.
  const SOCIAL = [
    [/(^|\.)(facebook\.com|fb\.com|fb\.me|fb\.watch|messenger\.com)$/, "Facebook"], [/(^|\.)(instagram\.com|instagr\.am)$/, "Instagram"],
    [/(^|\.)(twitter\.com|x\.com)$/, "X (Twitter)"], [/(^|\.)tiktok\.com$/, "TikTok"], [/(^|\.)threads\.(net|com)$/, "Threads"],
    [/(^|\.)bsky\.(app|social)$/, "Bluesky"], [/(^|\.)(linkedin\.com|lnkd\.in)$/, "LinkedIn"], [/(^|\.)(reddit\.com|redd\.it)$/, "Reddit"],
    [/(^|\.)(pinterest\.[a-z.]+|pin\.it)$/, "Pinterest"], [/(^|\.)snapchat\.com$/, "Snapchat"], [/(^|\.)tumblr\.com$/, "Tumblr"],
    [/(^|\.)(mastodon\.social|mastodon\.online|mstdn\.social|mas\.to|fosstodon\.org|hachyderm\.io|techhub\.social|infosec\.exchange)$/, "Mastodon"],
    [/(^|\.)(vk\.com|ok\.ru)$/, "VK"], [/(^|\.)weibo\.(com|cn)$/, "Weibo"], [/(^|\.)truthsocial\.com$/, "Truth Social"],
    [/(^|\.)nextdoor\.(com|co\.uk)$/, "Nextdoor"], [/(^|\.)(quora\.com)$/, "Quora"], [/(^|\.)(myspace\.com)$/, "Myspace"],
  ];
  function socialNetwork(host) {
    const h = host.toLowerCase().replace(/^www\./, "");
    for (const [re, name] of SOCIAL) if (re.test(h)) return name;
    return "";
  }
  /** Links to social media: grouped in the self-promotion section, not ranked down. */
  function socialOf(item) {
    const name = socialNetwork(item.host);
    return name ? { kind: "social", reason: "social media (" + name + ")" } : null;
  }

  /** A plain description of where the link goes, built from the address itself. */
  /** The short kind of a destination, from its "Goes to" sentence: "Blog post", "YouTube video", "Unsubscribe page". */
  function kindOf(destination) {
    return (destination || "").split(/ on | via |: | \(|\.(\s|$)/)[0].trim() || "Web page";
  }

  // Openers and tails that say how a link is offered rather than what it is.
  const LEAD = /^(?:(?:must[- ]read|must[- ]see|must[- ]watch|(?:i |we )?(?:highly |really )?recommend(?:ed)?(?: this| these)?|check(?: it| this| these)? out|see|read|watch|listen to|here(?:'s| is| are)?|also(?: see)?|reminder(?: that)?|fyi|p\.?s\.?|interesting read on|worth (?:a )?read(?:ing)?|don'?t miss|new|link to|the link to|more on|re|about|on|follow us on|follow us|like us on|join us on|find us on|connect with us on)\b[\s,:\-–—]*)+/i;
  const TAIL = /(?:\s+(?:is|are)\s+(?:here|at|in|on|available|attached|below|now live|ready|up)\b.*|\s+(?:here|below|above|link)|,?\s+(?:if you (?:need|want) (?:it|them|to)\b.*|looks nice|please)|[\s:,;.!—–-]+)$/i;

  /** A descriptive fallback title (used until, or instead of, Claude's): the kind of destination plus its topic. */
  function describeTitle(item) {
    if (item.citation) {
      const c = item.citation;
      // An identifier in running text ("RFC 9110", "arXiv 2301.04589") is its own best name.
      if (c.label && !item.pageTitle && item.anchor === c.label) return withWhen(c.label, item);
      const topic = (item.pageTitle || item.textTitle || c.label || c.text || "").replace(/\s+/g, " ").trim();
      const label = CITE_KIND[item.citation.kind] || "Reference";
      return withWhen(topic.toLowerCase().startsWith(label.toLowerCase()) ? topic : label + ": " + clip(topic, 90), item);
    }
    const kind = kindOf(item.destination);
    let topic = (item.pageTitle || item.textTitle || "").replace(/\s+/g, " ").trim();
    for (let i = 0; i < 3; i++) topic = topic.replace(LEAD, "").replace(TAIL, "").trim();
    topic = topic.replace(/^(?:the|a|an|this|these|that|those|our|my|your)\s+/i, "").replace(/…$/, "");
    const slug = slugTitle(new URL(item.url).pathname);
    const n = topic.split(/\s+/).filter(Boolean).length, sn = slug.split(/\s+/).length;
    if (!item.pageTitle && !/^[\d\s]+$/.test(slug) && ((n < 2 && sn >= 2) || (n <= 3 && sn >= 3 && sn > n))) topic = slug;
    const words = (x) => x.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
    const kw = new Set(words(kind));
    const host = item.host.replace(/^www\./, "");
    if (!topic || words(topic).every((w) => kw.has(w))) return withWhen(kind === "Web page" ? "Page on " + host : kind + " (" + host + ")", item);
    topic = clip(topic.charAt(0).toUpperCase() + topic.slice(1), 70);
    return withWhen(kind === "Web page" || kind === "Article" && /article/i.test(topic) ? topic : kind + ": " + topic, item);
  }
  /** Add the date and time the text gives for a link to its title, unless the title already says them. */
  function withWhen(title, item) {
    const add = whenOf(item).filter((d) => !detailIn(d, title)).map((d) => d.text);
    return add.length ? title + " — " + add.join(", ") : title;
  }

  // Links whose page should not be fetched for a preview: fetching could act on an account or report a click.
  const ACTION_URL = /(unsubscrib|optout|opt-out|confirm|verif|activat|validat|rsvp|accept|decline|approve|reject|vote|log-?in|sign-?in|log-?out|sign-?out|password|reset|delete|remove|cancel|track|click|redirect|token=|auth|magic|one-?click|preferences|manage)/i;
  /** Why no preview should be fetched for this link, or "" when it is safe to fetch. */
  function previewBlockReason(item) {
    if (item.opaque) return "hidden tracking link: opening it would tell the sender you clicked";
    let u; try { u = new URL(item.url); } catch (_) { return "not a web address"; }
    if (!/^https?:$/.test(u.protocol)) return "not a web address";
    if (SHARE.test(item.url)) return "share button";
    if (item.citation && /scholar\.google\./.test(u.hostname)) return "a search for a reference, not a page";
    if (ACTION_URL.test(u.pathname + u.search)) return "opening it could change an account or subscription";
    return "";
  }

  /** A plain description of where the link goes, with any random-looking IDs scrubbed out. */
  function destinationOf(item) { return item.citation ? citationDestination(item) : scrubNoise(destinationRaw(item)); }
  function destinationRaw(item) {
    const u = new URL(item.url), h = item.host.replace(/^www\./, "");
    const segs = u.pathname.split("/").filter(Boolean).map((x) => safeDecode(x).toLowerCase());
    const path = u.pathname.toLowerCase();
    const slug = slugTitle(u.pathname);
    const net = socialNetwork(h);
    const has = (re) => segs.some((x) => re.test(x));
    let what = "", withSlug = true;
    if (item.opaque) {
      return (SHORTENER.test(h) ? "Shortened link via " + h : "Email click-tracking link via " + h) + ". Where it really goes stays hidden until it is opened.";
    }
    if (/unsubscrib|optout|opt-out/.test(path + u.search)) { what = "Unsubscribe page"; withSlug = false; }
    else if (/preferences|email-settings|manage-?subscription/.test(path)) { what = "Email preferences page"; withSlug = false; }
    else if (/privacy/.test(path)) { what = "Privacy policy"; withSlug = false; }
    else if (/\/terms|\/legal|\/tos\b/.test(path)) { what = "Terms or legal page"; withSlug = false; }
    else if (/webversion|view-?in-?browser/.test(path)) { what = "Web version of this email"; withSlug = false; }
    else if (SHARE.test(item.url)) return "Share button: opens a pre-filled post on " + (net || h) + ", not an article.";
    else if (/^apps\.apple\.com$|^itunes\.apple\.com$/.test(h)) return "App Store listing for an app" + (slug ? ": “" + slug + "”" : "") + ".";
    else if (h === "play.google.com") return "Google Play listing for an app.";
    else if (ASSET.test(path)) { what = "Image or file"; withSlug = false; }
    else if (net) {
      const first = segs[0] || "";
      if (/status|posts?|p|reel|reels|video|comments|pulse|feed|watch/.test(segs[1] || first) || segs.length > 2) what = "Post on " + net;
      else if (/^(company|in|user|c|channel|r|u)$/.test(first) && segs[1]) return net + " page (" + first + "/" + segs[1] + ").";
      else if (first) return net + " profile (" + (first.startsWith("@") ? first : "@" + first) + ").";
      else return net + " home page.";
      withSlug = false;
    }
    else if (item.site) {
      what = item.site; withSlug = !/:/.test(item.site);
      const zid = /zoom\.us$/.test(h) && path.match(/\/[jw]\/(\d{9,11})/);
      if (zid) { what += " (meeting ID " + zid[1] + ")"; withSlug = false; }
      if (/youtube|vimeo|docs\.google|drive\.google|meet\.google|teams/.test(h)) withSlug = false;
    }
    else if (AMAZON.test(item.host) && (has(/^dp$/) || /\/gp\/product\//.test(path))) { what = "Amazon product page"; withSlug = false; }
    else if (item.marketing && item.marketing.kind === "advertising" && AD_HOST.test(h)) return "Ad-network redirect via " + h + ". The advertiser's page is not visible from the address.";
    else if (has(/^(pricing|plans)$/)) what = "Pricing page";
    else if (has(/^(subscribe|subscription|subscriptions|upgrade|premium|membership|memberships|join|signup|sign-up|trial|free-trial)$/)) what = "Subscription sign-up page";
    else if (has(/^(checkout|cart|basket|bag)$/)) what = "Checkout page";
    else if (has(/^(donate|support-us|patron)$/)) what = "Donation page";
    else if (has(/^(promo|promos|promotion|promotions|deal|deals|offer|offers|coupon|coupons|sale|sales|black-friday|cyber-monday)$/)) what = "Promotion page";
    else if (has(/^(webinar|webinars|demo)$/)) what = "Webinar or demo sign-up";
    else if (has(/^(products?|shop|store|collections?|item|items)$/)) what = "Shop or product page";
    else if (has(/^(tickets?|register|registration|rsvp)$/)) what = "Ticket or registration page";
    else if (has(/^(events?|meetups?|conference)$/)) what = "Event page";
    else if (has(/^(docs|documentation|help|support|kb|knowledge-base|guides?|manual|reference|faq)$/)) what = "Help or documentation page";
    else if (has(/^(careers|jobs)$/)) what = "Jobs page";
    else if (item.fundraising) what = "Donation or fundraising page";
    else if (item.selfPromo) what = /podcast/.test(item.selfPromo.reason) ? "The sender's own podcast" : "The sender's own newsletter";
    else if (has(/^(about|about-us|team|contact)$/)) what = "About or contact page";
    else if (has(/^(podcast|podcasts|episodes?)$/)) what = "Podcast episode";
    else if (/\/(19|20)\d{2}\/\d{1,2}\//.test(path) || has(/^(blog|news|posts?|articles?|stories|story|p|insights|journal|newsletter)$/))
      what = has(/^blog$/) || /^blog\./.test(h) || /eng(ineering)?\./.test(h) ? "Blog post" : "Article";
    else if (segs.length === 0) { what = "Home page"; withSlug = false; }
    else if ((segs[segs.length - 1] || "").split(/[-_]/).length >= 4 && !looksRandom(segs[segs.length - 1])) what = "Article";
    else what = "Web page";
    let out = what;
    if (!item.site || !/(google|youtube|zoom|github|vimeo|spotify|figma|notion|teams|eventbrite|wikipedia|apple)/i.test(item.site)) out += " on " + h;
    const norm = (x) => x.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
    const title = norm(item.title || ""), sl = norm(slug || "");
    if (withSlug && sl.length > 3 && !norm(what).includes(sl) && !title.includes(sl) && !(title && sl.includes(title))) out += ": “" + slug + "”";
    if (item.via && item.via.length) out += " (unwrapped from a " + item.via[0] + " redirect)";
    return out + ".";
  }

  function score(item, idx, total, textLen, themes) {
    let s = 50; const why = [];
    const ctx = (item.anchor + " " + item.context).toLowerCase();
    const u = new URL(item.url), h = item.host.replace(/^www\./, ""), path = u.pathname;
    const add = (n, r) => { s += n; if (r) why.push(r); };
    const sm = ctx.match(STRONG); if (sm) add(16, "“" + sm[0] + "”");
    const mm = ctx.match(MEDIUM); if (mm && !sm) add(8, "“" + mm[0] + "”"); else if (mm) add(4);
    if (item.mentions > 1) add(Math.min(3, item.mentions - 1) * 6, item.citation ? "" : "mentioned " + item.mentions + "×");
    const neg = ctx.match(NEG_CTX);
    if (NEG_PATH.test(path + u.search)) add(-35, "account or legal page");
    else if (neg && !(item.social && /^(?:follow us|like us on)$/i.test(neg[0]))) add(-25, "“" + neg[0] + "”");
    if (SHARE.test(item.url)) add(-25, "share button");
    // Social media isn't ranked down; it goes in the collapsed self-promotion section instead. A YouTube channel page still is.
    if (/^youtube\.com$/.test(h) && path.split("/").filter(Boolean).length <= 2 && !/\/(watch|shorts|live)\b/.test(path)) add(-18, "channel page");
    if (STORE.test(h)) add(-18, "app store");
    if (ASSET.test(path)) add(-25, "image or asset");
    if ((path === "/" || path === "") && !u.search && !item.anchorUseful) add(-10, "homepage");
    if (item.kind) add(5, item.kind === "meeting" ? "meeting link" : item.kind);
    else if (/\d{4}\/\d{2}\//.test(path) || (path.split("/").pop() || "").split(/[-_]/).length >= 4) add(5, "article");
    if (item.anchorUseful) add(4);
    if (item.inHeading) add(6, "headline");
    if (total > 3) { const b = Math.round(4 * (1 - idx / (total - 1))); if (b >= 3) add(b, "early in the text"); }
    // Subject matter weighs most: what the link is about, and how much the rest of the text cares about that.
    const subj = subjectOf(item, themes);
    item.subject = subj;
    if (!item.citation) {
      // A link with a described subject beats one that's only "here" or a page name.
      if (subj.words <= 1) add(-10, "no clear subject");
      else if (subj.words === 2) add(-4);
      else if (subj.words >= 4) { const b = (subj.words >= 10 ? 6 : subj.words >= 6 ? 4 : 2) + (subj.specific ? 3 : 0); add(b, b >= 7 ? "detailed subject" : ""); }
    }
    const central = Math.min(16, subj.central * 2);
    if (central >= 6) add(central, "main topic: " + subj.top.join(", "));
    else if (central) add(central);
    if (item.citation) add(4, item.mentions > 1 ? "cited " + item.mentions + "×" : "reference");
    else if (item.start > textLen * 0.85 && s <= 50 && total > 3) add(-6, "in the footer");
    const setAside = item.marketing || item.fundraising || item.selfPromo;
    if (item.social && !setAside) {
      why.unshift(item.social.reason);
    } else if (setAside) {
      // Marketing never ranks above the "Probably skip" line, and upbeat wording earns nothing.
      s = Math.min(s, 30) - 10;
      why.length = 0;
      why.push(setAside.reason);
    } else if (/^(email|e-mail|newsletter)$/.test((item.params || {}).utm_medium || "")) {
      add(-8, "from a mailing-list email");
    }
    return { score: Math.max(0, Math.min(100, s)), why };
  }

  // ---------- PDF ----------
  /** Turn text extracted from a PDF into the same Markdown-ish text the rest of the pipeline reads.
      pages: [{items: [{str, x, y, w, h}], links: [{url, rect: [x1, y1, x2, y2]}]}] in PDF units (y grows upward),
      as pdf.js getTextContent() and getAnnotations() give them. Link annotations become [text](url);
      larger-than-body lines become # headings; wrapped lines and URLs split over lines are rejoined. */
  function pdfToText(pages) {
    const lines = [];
    pages.forEach((page, pi) => {
      const items = (page.items || []).filter((i) => i.str && i.str.length).slice()
        .sort((a, b) => b.y - a.y || a.x - b.x);
      const links = (page.links || []).filter((l) => /^https?:\/\//i.test(l.url || "")).map((l) => {
        const [x1, y1, x2, y2] = l.rect;
        return { url: l.url, x1: Math.min(x1, x2) - 1, x2: Math.max(x1, x2) + 1, y1: Math.min(y1, y2) - 1, y2: Math.max(y1, y2) + 1, used: false };
      });
      const rows = [];
      for (const it of items) {
        const row = rows.find((r) => Math.abs(r.y - it.y) <= Math.max(r.h, it.h, 1) * 0.5);
        if (row) { row.items.push(it); row.h = Math.max(row.h, it.h); } else rows.push({ y: it.y, h: it.h, items: [it], para: it.para });
      }
      rows.sort((a, b) => b.y - a.y);
      const pageLines = rows.map((row) => {
        row.items.sort((a, b) => a.x - b.x);
        const runs = [];
        let prevEnd = null, size = 0;
        for (const it of row.items) {
          const cx = it.x + it.w / 2, cy = it.y + it.h * 0.35;
          const li = links.findIndex((l) => cx >= l.x1 && cx <= l.x2 && cy >= l.y1 && cy <= l.y2);
          const last = runs[runs.length - 1];
          const gap = prevEnd === null ? 0 : it.x - prevEnd;
          const sep = prevEnd !== null && gap > it.h * 0.12 && !(last && /\s$/.test(last.text)) && !/^\s/.test(it.str) ? " " : "";
          if (last && last.link === li) last.text += sep + it.str;
          else { if (sep && last) last.text += sep; runs.push({ text: it.str, link: li }); }
          prevEnd = it.x + it.w;
          if (it.str.trim()) size = Math.max(size, it.h);
        }
        const text = runs.map((r) => {
          if (r.link < 0) return r.text;
          links[r.link].used = true;
          const t = r.text.trim(), pre = r.text.match(/^\s*/)[0], post = r.text.match(/\s*$/)[0];
          return pre + "[" + t.replace(/[[\]]/g, (c) => (c === "[" ? "(" : ")")) + "](" + links[r.link].url.replace(/\s/g, "%20").replace(/\)/g, "%29") + ")" + post;
        }).join("").replace(/\s+/g, " ").trim();
        const x0 = row.items[0].x, x1 = Math.max(...row.items.map((i) => i.x + i.w));
        return { text, size, y: row.y, page: pi, para: row.para, x0, x1 };
      }).filter((l) => l.text);
      // Link areas with no text over them (images, buttons): attach the address to the nearest line.
      for (const l of links) {
        if (l.used) continue;
        const cy = (l.y1 + l.y2) / 2;
        let near = null;
        for (const pl of pageLines) if (!near || Math.abs(pl.y - cy) < Math.abs(near.y - cy)) near = pl;
        if (near) near.text += " " + l.url; else pageLines.push({ text: l.url, size: 0, y: cy, page: pi });
      }
      lines.push(...pageLines);
    });
    if (!lines.length) return "";
    const tally = new Map();
    for (const l of lines) { const k = Math.round(l.size * 2) / 2; tally.set(k, (tally.get(k) || 0) + l.text.length); }
    let base = 0, best = -1;
    for (const [k, n] of tally) if (n > best || (n === best && k < base)) { base = k; best = n; }
    // A body line reaching (nearly) the right edge of the body text on its page wrapped onto the next line.
    const byPage = new Map();
    for (const l of lines) { if (!byPage.has(l.page)) byPage.set(l.page, []); byPage.get(l.page).push(l); }
    for (const pl of byPage.values()) {
      const body = pl.filter((l) => l.x1 !== undefined && l.size < base * 1.2);
      if (!body.length) continue;
      const left = Math.min(...body.map((l) => l.x0)), right = Math.max(...body.map((l) => l.x1));
      for (const l of body) l.full = (l.x1 - left) >= (right - left) * 0.8;
    }
    const visible = (t) => t.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");
    const isHead = (l) => base > 0 && l.size >= base * 1.2 && visible(l.text).length <= 200;
    // Join a line onto the paragraph so far: rejoin split addresses and hyphenated words, run wrapped
    // lines together, but keep a line break where a line clearly ended (short line, or a new sentence after it).
    const join = (a, b, prevFull, allowBreak = true) => {
      if (/(https?:\/\/|www\.)\S*$/.test(a) && (/[/\-._?=&#%]$/.test(a) || /^[/?#&=]/.test(b)) && !/^\[/.test(b)) return a + b;
      if (/[a-z]-$/.test(a) && /^[a-z]/.test(b) && !/(https?:\/\/|www\.)\S*$/.test(a)) return a.slice(0, -1) + b;
      const ended = /[.!?:)”"]$|(https?:\/\/|www\.)\S+$|\)$/.test(a) && /^[A-Z0-9\[“"(]/.test(b);
      return a + (allowBreak && (prevFull === false || ended) ? "\n" : " ") + b;
    };
    const paras = [];
    let cur = null;
    for (const l of lines) {
      const head = isHead(l);
      const breakHere = !cur || l.page !== cur.page || head !== cur.head ||
        Math.abs(l.size - cur.size) > Math.max(l.size, cur.size) * 0.15 ||
        cur.lastY - l.y > Math.max(l.size, cur.size) * 1.75 || cur.lastY < l.y ||
        (l.para !== undefined && l.para !== cur.para);
      if (breakHere) { cur = { text: l.text, size: l.size, head, page: l.page, lastY: l.y, para: l.para, full: l.full }; paras.push(cur); }
      else { cur.text = join(cur.text, l.text, cur.full, !head); cur.lastY = l.y; cur.full = l.full; }
    }
    return paras.map((p) => {
      if (!p.head) return p.text;
      const r = p.size / base;
      return "#".repeat(r >= 1.9 ? 1 : r >= 1.45 ? 2 : 3) + " " + p.text;
    }).join("\n\n");
  }

  // ---------- OCR (scanned images) ----------
  /** Repair the ways OCR usually mangles web addresses: "https;//", "http: //", "www .example". */
  function fixOcrUrls(text) {
    return text
      .replace(/\b(h\s?t\s?t\s?p\s?s?)\s*[:;.,]\s*[\/\\|l1I]\s*[\/\\|l1I]\s*/gi, (m, p) => p.replace(/\s/g, "").toLowerCase() + "://")
      .replace(/\bwww\s*[.,]\s*(?=[a-z0-9])/gi, "www.")
      .replace(/((?:https?:\/\/|www\.)[^\s]*?)\s*([.\/])\s+(?=(?:com|org|net|io|dev|app|co|edu|gov|uk|html?|php)\b)/gi, "$1$2");
  }

  /** Convert Tesseract.js results into pdfToText pages. Coordinates are scaled by `scale`
      (pixels per PDF unit for a rendered PDF page, 1 for an image) so pages share one size scale. */
  function ocrToPage(result, scale, extraLinks) {
    const data = result && (result.data || result);
    const H = (data && data.imageHeight) || 0;
    const items = [];
    let top = 0;
    for (const block of (data && data.blocks) || []) {
      for (const p of block.paragraphs || []) {

        for (const line of p.lines || []) {
          if (!/[A-Za-z0-9]{2}/.test(line.text || (line.words || []).map((w) => w.text).join(" "))) continue;
          const lb = line.bbox;
          const size = (line.rowAttributes && line.rowAttributes.row_height) || (lb.y1 - lb.y0);
          const base = line.baseline && Number.isFinite(line.baseline.y0) ? (line.baseline.y0 + line.baseline.y1) / 2 : lb.y1;
          top = Math.max(top, lb.y1);
          for (const w of line.words || []) {
            const t = (w.text || "").trim();
            if (!t || (w.confidence < 25 && !/[A-Za-z0-9]{2}/.test(t))) continue;
            items.push({ str: t, x: w.bbox.x0 / scale, y: ((H || 1e5) - base) / scale, w: (w.bbox.x1 - w.bbox.x0) / scale, h: size / scale });
          }
        }
      }
    }
    return { items, links: extraLinks || [] };
  }

  // ---------- details (dates, times, prices...) ----------
  const MON = "(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\\.?";
  const DAY = "(?:mon(?:day)?|tue(?:s(?:day)?)?|wed(?:nesday)?|thu(?:rs(?:day)?)?|fri(?:day)?|sat(?:urday)?|sun(?:day)?)\\.?";
  const ORD = "\\d{1,2}(?:st|nd|rd|th)?(?![\\d:])";
  const TIME = "\\d{1,2}(?::\\d{2})?\\s?(?:[ap]\\.?m\\.?)(?:\\s?(?:[A-Z]{2,4}T|UTC|GMT|ET|PT|CT|MT))?|\\d{1,2}:\\d{2}(?:\\s?(?:[A-Z]{2,4}T|UTC|GMT|ET|PT|CT|MT))?|noon|midnight";
  const DETAIL_KINDS = [
    // dates: "Friday, Dec 12, 2026", "12 December", "Dec 12-14", "2026-12-07", "12/7/2026", "Q1 2027", "this Friday", "tomorrow"
    ["date", `(?:(?:this|next|last)\\s+)?${DAY},?\\s+(?:${MON}\\s+${ORD}(?:\\s*[-–]\\s*${ORD})?(?:,?\\s+\\d{4})?|${ORD}\\s+${MON}(?:,?\\s+\\d{4})?)` +
      `|${MON}\\s+${ORD}(?:\\s*[-–]\\s*${ORD})?(?:,?\\s+\\d{4})?|${ORD}\\s+(?:of\\s+)?${MON}(?:,?\\s+\\d{4})?|${MON}\\s+\\d{4}` +
      `|\\d{4}-\\d{2}-\\d{2}|\\d{1,2}/\\d{1,2}(?:/\\d{2,4})?|\\bQ[1-4]\\s+\\d{4}|\\bQ[1-4]\\b` +
      `|(?:(?:this|next|last)\\s+)?${DAY}|(?:this|next|last)\\s+(?:week|month|year|weekend)|today|tonight|tomorrow|yesterday|end of (?:the )?(?:day|week|month|year)`],
    ["time", TIME],
    ["money", "[$€£¥]\\s?\\d[\\d,]*(?:\\.\\d+)?(?:\\s?(?:[kmb]n?|million|billion))?\\b|\\b\\d[\\d,]*(?:\\.\\d+)?\\s?(?:USD|EUR|GBP|dollars|euros)\\b|\\b(?:USD|EUR|GBP)\\s?\\d[\\d,]*(?:\\.\\d+)?"],
    ["percent", "\\b\\d+(?:\\.\\d+)?\\s?(?:%|percent\\b)"],
    ["amount", "\\b\\d[\\d,]*(?:\\.\\d+)?\\s?(?:[KMGT]B|minutes?|mins?|hours?|hrs?|days?|weeks?|months?|years?|pages?|seats?|spots?|people|users|attendees|miles|km)\\b"],
    ["version", "\\bv\\d+(?:\\.\\d+)+\\b|\\bversion\\s+\\d+(?:\\.\\d+)*"],
  ];
  const DETAIL_RE = new RegExp(DETAIL_KINDS.map(([k, r]) => `(?<${k}>${r})`).join("|"), "gi");
  /** Dates, times, prices and other specifics mentioned in a description, in order: [{kind, text}]. */
  function detailsOf(text) {
    const out = [], seen = new Set();
    const s = String(text || "").replace(/\b(?:https?:\/\/|www\.)\S+/g, " ");
    for (const m of s.matchAll(DETAIL_RE)) {
      const kind = Object.keys(m.groups).find((k) => m.groups[k] !== undefined);
      const t = m[0].replace(/\s+/g, " ").replace(/[.,]$/, "").trim();
      // A bare weekday or month-like word must be a real word, not part of one ("mon" in "monitor" is stopped by \b below).
      if (!t || !new RegExp("(^|[^\\p{L}\\p{N}])" + t.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&") + "($|[^\\p{L}\\p{N}])", "iu").test(s)) continue;
      if (kind === "date" && /^(?:may|mar|sun|sat|wed)$/i.test(t) && !/^[A-Z]/.test(t)) continue; // "may", "sat" as ordinary words
      if (kind === "date" && /^\d{1,2}\/\d{1,2}$/.test(t) && !/^(?:[1-9]|1[0-2])\/(?:[1-9]|[12]\d|3[01])$/.test(t)) continue;
      const key = t.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ kind, text: t });
    }
    return out;
  }
  const detailIn = (d, text) => String(text || "").toLowerCase().includes(d.text.toLowerCase());
  /** Make sure an entry's description states every detail, adding the ones a cut (or a missing description) lost. */
  function keepDetails(it) {
    // A reference-list entry with no sentence around it is described by the citation itself.
    const base = it.descBase || (it.citation && it.citation.kind !== "intext" && it.citation.text ? clip(it.citation.text, 180) : "");
    const missing = it.details.filter((d) => !detailIn(d, base));
    it.description = !missing.length ? base : base ? base + " (" + missing.map((d) => d.text).join(", ") + ")" : missing.map((d) => d.text).join(" · ");
  }
  const dateSet = (it) => it.details.filter((d) => d.kind === "date" || d.kind === "time").map((d) => d.text.toLowerCase());
  function datesDiffer(a, b) {
    const x = dateSet(a), y = dateSet(b);
    return x.length > 0 && y.length > 0 && !x.some((d) => y.includes(d));
  }
  /**
   * The names and numbers that tell one listing from another: capitalised words that don't start a sentence
   * ("Stripe", "Berlin") and numbers ("2", "v3"), lowercased. In a Title Case headline only the numbers count.
   */
  function namesOf(text) {
    const out = new Set();
    const chunks = String(text || "").replace(/\b(?:https?:\/\/|www\.)\S+/g, " ").split(/[.!?:;|()\[\]"“”]+(?:\s+|$)|\n|\s[—–-]\s|,\s/);
    for (const chunk of chunks) {
      const words = chunk.split(/\s+/).map((w) => w.replace(/^[^\p{L}\p{N}$]+|[^\p{L}\p{N}]+$/gu, "").replace(/['’]s$/, "")).filter(Boolean);
      const long = words.slice(1).filter((w) => w.length > 3 && /^\p{L}/u.test(w) && !MONTHS_DAYS.test(w));
      const titleCase = long.length >= 3 && long.filter((w) => /^\p{Lu}/u.test(w)).length > long.length * 0.6;
      words.forEach((w, i) => {
        if (/\d/.test(w)) { out.add(w.toLowerCase()); return; }
        if (i === 0 || titleCase || w.length < 2 || !/^\p{Lu}/u.test(w) || MONTHS_DAYS.test(w) || /^(?:I|OK|FAQ|PDF|URL)$/.test(w)) return;
        out.add(w.toLowerCase());
      });
    }
    return out;
  }
  /** Two descriptions name different things: each has a name or number the other lacks ("… at Stripe" / "… at Notion"). */
  function namesDiffer(a, b) {
    const x = namesOf(a), y = namesOf(b);
    return [...x].some((w) => !y.has(w)) && [...y].some((w) => !x.has(w));
  }
  /** The date and time to show in a title: the first of each. */
  function whenOf(it) {
    const d = (it.details || []).find((x) => x.kind === "date"), t = (it.details || []).find((x) => x.kind === "time");
    return [d, t].filter(Boolean);
  }

  // ---------- duplicate descriptions ----------
  const BODY_DUPLICATE = 0.6;
  const MIN_BODY_WORDS = 4;
  const BODY_STOP = new Set("a an the and or but of to in on at for with by from as is are was were be been it its this that these those our your their my we you they i he she here there".split(" "));
  /** The words that carry a description's meaning: lowercased, addresses and filler words dropped, simple plurals folded. */
  function bodyWords(text) {
    return String(text || "").toLowerCase()
      .replace(/\b(?:https?:\/\/|www\.)\S+/g, " ")
      .split(/[^\p{L}\p{N}]+/u)
      .filter((w) => w && !BODY_STOP.has(w))
      .map((w) => (w.length > 4 && /[^s]s$/.test(w) ? w.slice(0, -1) : w));
  }
  /** How alike two descriptions are, 0–1: shared words (counted with repeats) over the average length. */
  function bodySimilarity(a, b) {
    if (!a.length || !b.length) return 0;
    const count = new Map();
    a.forEach((w) => count.set(w, (count.get(w) || 0) + 1));
    let common = 0;
    b.forEach((w) => { const n = count.get(w); if (n) { common++; count.set(w, n - 1); } });
    return (2 * common) / (a.length + b.length);
  }

  // ---------- vendor markets and calls for vendors ----------
  const SELLERS = "(?:vendors?|makers?|artisans?|crafters?|exhibitors?|artists? and vendors|stallholders?|food trucks?|sellers?|merchants?)";
  // On their own these settle it, in a headline or the address: "Call for vendors", "Vendor applications open".
  const VENDOR_CALL = new RegExp([
    `\\bcalls? for ${SELLERS}`,
    `\\b${SELLERS} (?:wanted|needed|sought)\\b`,
    `\\b(?:seeking|looking for|recruiting|accepting|inviting|now booking) (?:local |new |more )?${SELLERS}`,
    "\\bvendor[- ](?:applications?|apps?|registration|sign-?ups?|booths?|spaces?|spots?|stalls?|tables?|fees?|opportunit(?:y|ies)|info(?:rmation)?|packets?|forms?|calls?|markets?|fairs?|shows?|village|days?|lottery|waitlist)\\b",
    "\\b(?:become|be|apply (?:to be|as|to become)) an? (?:vendor|exhibitor|stallholder)\\b",
    "\\bexhibitor applications?\\b",
    "\\b(?:booth|stall|table) (?:space|rentals?|applications?|registration)\\b",
  ].join("|"), "i");
  // A headline about the market itself: "Holiday craft fair", "Saturday farmers market reopens", "Night bazaar".
  const VENDOR_MARKET = /\b(?:farmers'?|flea|night|street|christmas|holiday|craft|crafts|makers'?|maker's|artisan|art|arts and crafts|vintage|pop-?up|winter|summer|spring|fall|autumn|harvest|community|outdoor|indoor|local|handmade|antiques?|swap|open-air|sunday|saturday|weekend|seasonal|small business|indie|food) (?:markets?|fairs?|bazaars?|shows?|meets?)\b|\bbazaars?\b|\bcraft fairs?\b|\bswap meets?\b|\bmarket days?\b|\bmarket stalls?\b|\bvendors?\b[^.]{0,40}\b(?:markets?|fairs?|bazaars?|expos?|festivals?|shows?)\b|\b(?:markets?|fairs?|bazaars?|expos?|festivals?|shows?)\b[^.]{0,40}\bvendors?\b/i;
  // Business "vendors" that aren't about selling at a market.
  const NOT_VENDOR = /\bvendors?[- ](?:risk|management|lock-?in|neutral|agnostic|security|onboarding|portal|selection|consolidation|payments?|invoices?|contracts?|due diligence|assessments?)\b|\b(?:third-party|software|cloud|saas|it|security|tech|technology) vendors?\b|\bvendor[- ]market share\b/gi;
  const vendorText = (x) => String(x || "").replace(NOT_VENDOR, " ").replace(/[-_/]+/g, " ");
  /** Is this link's headline mainly about a vendor market or a call for vendors? Returns a short reason or null. */
  function vendorOf(it) {
    if (it.social) return null;
    let slug = "";
    try { slug = decodeURIComponent(new URL(it.url).pathname); } catch (_) {}
    // When the name was taken from the sentence around the link, that whole sentence is the headline
    // (its "Call for vendors:" label is trimmed from the name but still counts).
    const head = vendorText(it.textTitle + " \n " + (it.nameFrom === "context" ? it.context : "") + " \n " + (it.pageTitle || "") + " \n " + slug);
    if (VENDOR_CALL.test(head)) return "call for vendors";
    // A heading's link is described by the note under it ("Spring Fling — call for vendors, apply by March 1").
    if (it.headingNote && VENDOR_CALL.test(vendorText(it.descBase || it.context))) return "call for vendors";
    if (VENDOR_MARKET.test(head)) return "vendor market";
    return null;
  }

  // ---------- learning from the user's interest marks ----------
  const FEEDBACK_STOP = new Set("read more about link page post article click here view open available today week join learn using update updates news latest also just".split(" "));
  /** What a mark on this link teaches: its site, the kind of page, a few flags, and the meaningful words describing it. */
  function featuresOf(item) {
    const f = [];
    const host = (item.host || "").replace(/^www\./, "");
    if (host) {
      f.push("site:" + host);
      const parts = host.split(".");
      // The whole site too (blog.acme.com → acme.com), keeping country endings whole (news.bbc.co.uk → bbc.co.uk).
      const keep = parts.length > 2 && /^(?:co|com|org|net|gov|ac|edu|ne|or|go)$/.test(parts[parts.length - 2]) && parts[parts.length - 1].length === 2 ? 3 : 2;
      if (parts.length > keep) f.push("site:" + parts.slice(-keep).join("."));
    }
    const kind = kindOf(item.destination).toLowerCase();
    if (kind !== "web page") f.push("kind:" + kind); // the catch-all kind says nothing about taste
    if (item.marketing) f.push("flag:marketing");
    if (item.fundraising) f.push("flag:fundraising");
    if (item.selfPromo) f.push("flag:self-promotion");
    if (item.social) f.push("flag:social");
    if (item.vendor) f.push("flag:vendor");
    const words = new Set(bodyWords((item.textTitle || "") + " " + (item.descBase || item.context || ""))
      .filter((w) => w.length >= 4 && !/\d/.test(w) && !FEEDBACK_STOP.has(w)));
    [...words].slice(0, 24).forEach((w) => f.push("word:" + w));
    return [...new Set(f)];
  }
  /** Tally the stored marks: [{v: "yes" | "no", f: features}] → Map(feature → {y, n}). */
  function buildFeedback(marks) {
    const model = new Map();
    for (const m of marks || []) {
      if (!m || (m.v !== "yes" && m.v !== "no") || !Array.isArray(m.f)) continue;
      for (const k of m.f) {
        const c = model.get(k) || { y: 0, n: 0 };
        c[m.v === "yes" ? "y" : "n"]++;
        model.set(k, c);
      }
    }
    return model;
  }
  const LEARN_CAP = 24;
  /**
   * How much the user's past marks move this link's score, and why.
   * feedback: {model: Map from buildFeedback, marks: {url: {v, f}}}. The link's own mark counts directly
   * (+30 / −40) and is left out of what is learned from the others, so one mark isn't counted twice.
   */
  function feedbackAdjust(item, feedback) {
    if (!feedback || !feedback.model) return { delta: 0, why: [] };
    const own = feedback.marks && (feedback.marks[item.url] || (item.alts || []).map((a) => feedback.marks[a]).find(Boolean));
    const count = (k) => {
      const c = feedback.model.get(k);
      if (!c) return null;
      let y = c.y, n = c.n;
      if (own && own.f && own.f.includes(k)) { if (own.v === "yes") y--; else n--; }
      return y + n > 0 ? { y, n } : null;
    };
    // Smoothed lean from −1 (always "not for me") to +1 (always "interesting").
    const lean = (c) => (c.y - c.n) / (c.y + c.n + 1);
    let learned = 0; const why = [];
    const feats = featuresOf(item);
    let siteBest = null;
    for (const k of feats.filter((x) => x.startsWith("site:"))) {
      const c = count(k);
      if (c && (!siteBest || c.y + c.n > siteBest.c.y + siteBest.c.n)) siteBest = { k, c };
    }
    if (siteBest) {
      const d = lean(siteBest.c) * 8;
      learned += d;
      if (Math.abs(d) >= 3) why.push((d > 0 ? "you liked links from " : "you passed on links from ") + siteBest.k.slice(5));
    }
    for (const k of feats.filter((x) => x.startsWith("kind:") || x.startsWith("flag:"))) {
      const c = count(k);
      if (!c || c.y + c.n < 2) continue; // a kind of page or a flag counts once it has been marked twice
      const d = lean(c) * (k.startsWith("flag:") ? 10 : 4);
      learned += d;
      if (Math.abs(d) >= 3) why.push((d > 0 ? "you liked " : "you passed on ") + (k.startsWith("kind:") ? k.slice(5).toLowerCase() + "s" : k.slice(5) + " links"));
    }
    // Words count only once they've been marked at least twice, so one mark doesn't swing every link that shares a word.
    const wordLeans = feats.filter((x) => x.startsWith("word:")).map((k) => ({ k, c: count(k) })).filter((x) => x.c && x.c.y + x.c.n >= 2)
      .map((x) => ({ w: x.k.slice(5), l: lean(x.c) })).sort((a, b) => Math.abs(b.l) - Math.abs(a.l)).slice(0, 4);
    if (wordLeans.length) {
      const d = (wordLeans.reduce((t, x) => t + x.l, 0) / wordLeans.length) * 18;
      learned += d;
      if (Math.abs(d) >= 3) why.push((d > 0 ? "like links you marked interesting (" : "like links you passed on (") + wordLeans.slice(0, 2).map((x) => x.w).join(", ") + ")");
    }
    learned = Math.max(-LEARN_CAP, Math.min(LEARN_CAP, learned));
    let delta = learned;
    if (own && own.v === "yes") { delta += 30; why.unshift("you marked it interesting"); }
    if (own && own.v === "no") { delta -= 40; why.unshift("you marked it not for me"); }
    return { delta: Math.round(delta), why };
  }

  // Merging one assumed duplicate into the entry that is kept.
  /**
   * Pairs of addresses the reader said are not duplicates ([[urlA, urlB]], order free). Returns a test that two
   * entries (with everything already merged into them) must be kept apart.
   */
  function apartTest(pairs) {
    const set = new Set((pairs || []).map(([a, b]) => [a, b].sort().join("\n")));
    if (!set.size) return () => false;
    const urls = (it) => [it.url, ...(it.alts || [])];
    return (x, y) => urls(x).some((a) => urls(y).some((b) => set.has([a, b].sort().join("\n"))));
  }
  const better = (a, b) => (a.opaque !== b.opaque ? !a.opaque : a.unwrapped !== b.unwrapped ? !a.unwrapped : a.order < b.order);
  const absorb = (keep, drop, why) => {
    keep.alts.push(drop.url, ...drop.alts);
    keep.altWhy[drop.url] = why;
    Object.assign(keep.altWhy, drop.altWhy);
    keep.mentions += drop.mentions;
    keep.lines.push(...drop.lines);
    drop.removed.forEach((r) => { if (!keep.removed.includes(r)) keep.removed.push(r); });
    keep.order = Math.min(keep.order, drop.order);
    keep.start = Math.min(keep.start, drop.start);
    if (drop.descBase.length > keep.descBase.length) { keep.descBase = drop.descBase; keep.context = drop.context; }
    drop.details.forEach((d) => { if (!keep.details.some((k) => k.text.toLowerCase() === d.text.toLowerCase())) keep.details.push(d); });
    keepDetails(keep);
  };

  // ---------- duplicate subjects, judged from the tool's own summaries ----------
  /** The subject words of a summary title, without its "Kind: " label or added date. */
  function summaryWords(title) {
    let t = String(title || "").replace(/\s+—\s+[^—]*$/, "");
    const colon = t.match(/^([^:]{2,40}):\s+(.+)$/);
    if (colon) t = colon[2];
    return bodyWords(t);
  }
  const MIN_SUMMARY_WORDS = 3;
  const SECTION_ORDER = { vendor: 0, promo: 1, "": 2 };
  const sectionRank = (it) => SECTION_ORDER[it.section || ""];
  // Marketing, social, fundraising, the sender's own shows and account pages are never the same subject as an ordinary link.
  const setAsideOf = (it) => (it.marketing ? "m" : it.social ? "s" : it.fundraising ? "f" : it.selfPromo ? "p" : NEG_PATH.test(it.url) ? "a" : "");
  /**
   * Move links whose summary (from titleOf, e.g. Claude's title) mentions a newsletter into the
   * self-promotion and newsletters section, unless they are in the vendor section. Returns items, re-sorted.
   */
  function sectionBySummary(items, titleOf) {
    for (const it of items) {
      if (it.section) continue;
      if (/newsletter/i.test((titleOf(it) || "") + " \n " + (it.destination || ""))) { it.newsletter = { reason: "newsletter in the summary" }; it.section = "promo"; }
    }
    return items.slice().sort((a, b) => sectionRank(a) - sectionRank(b) || (b.score || 0) - (a.score || 0) || a.order - b.order);
  }

  /**
   * Merge links whose summaries (titles written by this tool or by Claude) are more than 60% alike,
   * plus any pairs named in opts.sameAs ([[urlKept, urlOther]]). Kept entries take the better score.
   * Returns {items (sorted), merged: count}.
   */
  function mergeSummaries(items, titleOf, opts) {
    opts = opts || {};
    const out = [];
    let merged = 0;
    const join = (keepIdx, it) => {
      const prev = out[keepIdx].it;
      const keep = better(prev, it) ? prev : it, drop = keep === prev ? it : prev;
      absorb(keep, drop, "summary");
      if (typeof drop.score === "number") {
        keep.score = Math.max(keep.score || 0, drop.score);
        keep.tier = keep.score >= 70 ? 1 : keep.score >= 45 ? 2 : 3;
      }
      out[keepIdx] = { it: keep, words: subject(keep) };
      merged++;
    };
    const same = new Map();
    for (const [a, b] of opts.sameAs || []) { same.set(b, a); }
    const apart = apartTest(opts.keepApart);
    const urlsOf = (it) => [it.url, ...it.alts];
    // Words that only name the site or the kind of page ("YouTube video (youtube.com)") say nothing about the subject.
    const subject = (it) => {
      const noise = new Set(bodyWords((it.host || "") + " " + kindOf(it.destination) + " page site link"));
      return summaryWords(titleOf(it)).filter((w) => !noise.has(w));
    };
    for (const it of items) {
      const words = subject(it);
      // Claude said this link covers the same subject as one already kept.
      const target = urlsOf(it).map((u) => same.get(u)).find(Boolean);
      let hit = target ? out.findIndex((o) => urlsOf(o.it).includes(target) && !apart(o.it, it)) : -1;
      if (hit < 0 && words.length >= MIN_SUMMARY_WORDS) {
        hit = out.findIndex((o) => o.words.length >= MIN_SUMMARY_WORDS &&
          !o.it.lines.some((n) => it.lines.includes(n)) &&
          !datesDiffer(o.it, it) &&
          // Different sections (vendor markets vs. the rest) or set-aside status mean different things.
          (o.it.section || "") === (it.section || "") && setAsideOf(o.it) === setAsideOf(it) && !apart(o.it, it) &&
          !namesDiffer(titleOf(o.it), titleOf(it)) &&
          !namesDiffer(o.it.descBase || o.it.context, it.descBase || it.context) &&
          bodySimilarity(o.words, words) > BODY_DUPLICATE);
      }
      if (hit >= 0) join(hit, it); else out.push({ it, words });
    }
    const list = out.map((o) => o.it);
    list.sort((a, b) => sectionRank(a) - sectionRank(b) || (b.score || 0) - (a.score || 0) || a.order - b.order);
    return { items: list, merged };
  }

  // ---------- arguments made in the text ----------
  // Words that mark a sentence as a claim the writer is arguing for, not just news or a link label.
  const ARGUE_STRONG = /\b(?:I|we) (?:(?:really|still|strongly|firmly) )?(?:think|believe|argue|contend|would argue|maintain|reckon|am convinced|are convinced|doubt|disagree|suspect)\b|\bin (?:my|our) (?:view|opinion|experience)\b|\bmy (?:take|argument|point|view|bet) is\b|\bthe (?:real |bigger |core |main )?(?:problem|issue|point|lesson|case|argument|takeaway|mistake|answer|truth|reality) (?:is|here is|isn't|is not)\b|\bthe case (?:for|against)\b|\bthat's why\b|\bthis is why\b|\b(?:it's|it is) (?:time to|a mistake to|wrong to|better to|worth|clear that|no longer)\b|\b(?:we|you|they|companies|teams|everyone|nobody|no one|people) (?:should|shouldn't|should not|must|mustn't|need to|ought to|have to|can't afford to)\b|\bstop (?:\w+ing)\b|\b(?:is|are) (?:overrated|underrated|broken|a trap|a myth|the future|dead)\b/i;
  const ARGUE_SUPPORT = /^(?:because|that's because|this is because|the reason is|since|after all|here's why|for example|for instance|the data shows?|studies show)\b/i;
  const NOT_ARGUMENT = /\b(?:unsubscrib\w*|opt[- ]out|privacy|terms of|you('re| are) receiving|view (?:this email )?in (?:your )?browser|forward (?:this )?to a friend|all rights reserved|©|click here|sign up|subscribe|register (?:now|today|here)|buy now|shop now|% off|discount|promo code|donate)\b/i;
  /** Sentences of the text, with links taken out (their words kept), never crossing a line break. */
  function sentencesOf(text) {
    const out = [];
    String(text).split("\n").forEach((line, ln) => {
      const clean = line.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\b(?:https?:\/\/|www\.)\S+/g, "").replace(/^#{1,6}\s+|^\s*(?:[-*+•]|\d+[.)])\s+/, "").trim();
      if (!clean) return;
      for (const sent of splitSentences(clean, /(?<=[.!?…])\s+(?=["“(]?[A-Z0-9])/)) { const t = tidy(sent); if (t) out.push({ text: t, line: ln }); }
    });
    return out;
  }
  /** Turn an arguing sentence into a short summary of the claim: drop hedges and asides, keep it under ~170 characters. */
  function claimSummary(sent) {
    let t = sent.replace(/^(?:so|and|but|look|honestly|frankly|ultimately|in short|bottom line|the bottom line|tl;?dr)[,:—-]?\s+/i, "")
      .replace(/^(?:I|we) (?:(?:really|still|strongly|firmly) )?(?:think|believe|would argue|argue|contend|maintain|reckon|am convinced|are convinced)(?: that)?,?\s+/i, "")
      .replace(/^in (?:my|our) (?:view|opinion|experience),?\s+/i, "")
      .replace(/\s*\([^)]*\)/g, "").replace(/\s+[—–-]\s+[^—–-]{0,60}\s+[—–-]\s+/g, " ");
    t = t.charAt(0).toUpperCase() + t.slice(1);
    return clip(t, 170);
  }
  /**
   * The arguments the text makes, picked by rule: sentences where the writer argues a point
   * ("we should…", "the real problem is…", "I think…"), each with the sentence after it when that
   * sentence gives the reason ("Because…"). Boilerplate, sales lines and sponsored sections are skipped.
   * Returns [{summary, support, quote}] (at most 6), in the order they appear.
   */
  function argumentsOf(input) {
    const text = looksLikeHtml(input) ? htmlToText(input) : String(input || "");
    const skip = sponsorLines(text, findHeadings(text));
    const sents = sentencesOf(text).filter((x) => !skip.has(x.line));
    const found = [];
    sents.forEach((x, i) => {
      const words = x.text.split(/\s+/).length;
      if (words < 6 || words > 80 || /\?$/.test(x.text) || NOT_ARGUMENT.test(x.text) || !ARGUE_STRONG.test(x.text)) return;
      const next = sents[i + 1];
      // The reason: a "Because…" sentence right after, or the next plain sentence of the same paragraph.
      const plainNext = next && next.line === x.line && !ARGUE_STRONG.test(next.text) && !NOT_ARGUMENT.test(next.text) &&
        !/:\s*$/.test(next.text) && next.text.split(/\s+/).length >= 5 && !/^(?:here(?:'s| is| are)|read|see|details|also)\b/i.test(next.text);
      const support = next && ((next.line - x.line <= 1 && ARGUE_SUPPORT.test(next.text)) || plainNext) ? clip(next.text, 170) : "";
      const summary = claimSummary(x.text);
      const words2 = bodyWords(summary);
      if (found.some((f) => bodySimilarity(bodyWords(f.summary), words2) > BODY_DUPLICATE)) return;
      found.push({ summary, support, quote: x.text });
    });
    return found.slice(0, 6);
  }

  // ---------- other information: what the text says that the rest of the output doesn't ----------
  const GREETING = /^(?:hi|hello|hey|dear|greetings|good (?:morning|afternoon|evening)|thanks|thank you|many thanks|cheers|best|all the best|regards|kind regards|best regards|warm(?:ly| regards)|sincerely|yours|see you|talk soon|happy (?:\w+day|holidays|new year)|have a (?:great|good|nice) (?:\w+)|enjoy|xo)\b/i;
  const HEADER_LINE = /^\s*(?:from|to|cc|bcc|subject|date|sent|reply-to)\s*:/i;
  /**
   * The substantive things the text says that the output doesn't otherwise show: facts, announcements,
   * logistics, numbers, requests, news. Leaves out link descriptions (anything already shown as a link's
   * title or context), the arguments, greetings and sign-offs, email headers, boilerplate, sales lines and
   * sponsored sections. Short sentences are kept when they carry a date, time, price or other detail.
   * Returns [{text, heading, details}] in the order they appear (at most 40).
   */
  function otherInfoOf(input, items, args) {
    const text = looksLikeHtml(input) ? htmlToText(input) : String(input || "");
    const headings = findHeadings(text);
    const skip = sponsorLines(text, headings);
    const shown = [];
    for (const it of items || []) for (const x of [it.textTitle, it.descBase, it.context, it.anchor, it.citation && it.citation.text]) if (x) shown.push(bodyWords(x));
    for (const a of args || []) for (const x of [a.summary, a.support, a.quote]) if (x) shown.push(bodyWords(x));
    const covered = (words) => shown.some((w) => w.length && bodySimilarity(w, words) > BODY_DUPLICATE);
    const lines = text.split("\n");
    const headingAt = (ln) => {
      for (let i = ln; i >= 0; i--) { const h = headings.get(i); if (h && h.title) return i === ln ? "" : h.title; }
      return "";
    };
    const out = [];
    for (const x of sentencesOf(text)) {
      const raw = lines[x.line] || "";
      if (skip.has(x.line) || headings.has(x.line) || HEADER_LINE.test(raw)) continue;
      let t = x.text.replace(/[:\s]+$/, "").replace(/^(?:also|plus|and|oh,? and|p\.?s\.?|fyi|reminder|quick note|one more thing)[:,—-]?\s+/i, "");
      t = t.charAt(0).toUpperCase() + t.slice(1);
      const n = t.split(/\s+/).length;
      const details = detailsOf(t);
      if (n < 4 && !details.length) continue;                       // fragments and labels
      if (GREETING.test(t) && n <= 8) continue;                       // "Hi all," "Thanks, Dana"
      if (NOT_ARGUMENT.test(t) || NEG_CTX.test(t)) continue;          // boilerplate and sales lines
      if (/:$/.test(x.text.trim()) && n <= 8) continue;               // a label for the link below it
      if (ARGUE_STRONG.test(t)) continue;                             // arguments have their own box
      const words = bodyWords(t);
      if (words.length < 2 || covered(words)) continue;               // already shown with a link or argument
      if (out.some((o) => bodySimilarity(bodyWords(o.text), words) > BODY_DUPLICATE)) continue;
      out.push({ text: clip(t, 240), heading: headingAt(x.line), details: details.map((d) => d.text) });
      if (out.length >= 40) break;
    }
    return out;
  }

  // ---------- food ----------
  // Words that on their own make a headline about food or drink.
  const FOOD_STRONG = /\b(?:food(?:ie|s)?|recipes?|restaurants?|caf[eé]s?|bistro|diner|bakery|bakeries|brunch|breakfast|lunch(?:es|eon)?|dinners?|supper|potluck|picnic|barbecue|bbq|catering|caterer|chefs?|cooking|cookbook|cuisine|dining|dine|meals?|meal[- ]prep|snacks?|desserts?|pastr(?:y|ies)|cakes?|cupcakes?|pizzas?|pizzeria|tacos?|burritos?|burgers?|sandwich(?:es)?|sushi|ramen|noodles?|dumplings?|pasta|curry|soups?|salads?|steak|vegan|vegetarian|gluten[- ]free|groceries|grocery|supermarket|bread|sourdough|cheese|chocolate|ice cream|gelato|coffee|espresso|latte|tea ?(?:house|room|time)|wine(?:ry|ries|s)?|brewer(?:y|ies)|craft beer|beers?|cocktails?|happy hour|tasting|food trucks?|farmers'? markets?|baking|bake sale|cookout|feast|thanksgiving dinner|nutrition|calories|kitchen table|takeout|take-away|takeaway|delivery app|doordash|uber eats|grubhub|deliveroo|michelin|bon app[eé]tit|delicious|tasty|yummy|menu tasting|tapas|dim sum|bagels?|donuts?|doughnuts?|pancakes?|waffles?|smoothies?|juice bar|eat(?:s|ing|ery)?)\b/i;
  // Words that are food only alongside another food word ("menu", "kitchen", "pie", "chips", "beans"...).
  const FOOD_WEAK = /\b(?:menus?|kitchens?|pies?|chips|beans|jam|nuts|mint|pepper|salt|sugar|taste|flavou?rs?|spicy|sweet|fresh|organic|fruit|vegetables?|veggies|chicken|beef|pork|fish|seafood|rice|eggs?|butter|cream|honey|apples?|lemons?|tomato(?:es)?|potato(?:es)?|cookies?|brew(?:ing)?|cook|cooks|bake|baked|grill(?:ed|ing)?|roast(?:ed)?|fried|hungry|appetite|drinks?|treats?|pubs?|bars?|grocer|fda|recall(?:s|ed)?|inspections?|inspectors?|permits?|licen[cs]es?|dyes?|additives?|ingredients?|diners?|eateries)\b/gi;
  // Phrases that look like food but aren't: browser cookies, Java, pie charts, AI chips, "food for thought"...
  const NOT_FOOD = /\b(?:cookie (?:policy|banner|consent|settings|notice|preferences)|(?:third-party|browser|tracking|session|http) cookies?|cookies? (?:policy|banner|consent|settings)|java(?:script)?|coffeescript|pie charts?|(?:ai|gpu|silicon|semiconductor|computer|memory|chip) chips|chips? (?:shortage|maker|makers|design|act|war|export)|raspberry pi|spam|food for thought|dog ?food(?:ing)?|eat (?:your|our) own|bread and butter|bread ?crumbs?|kitchen sink|salt ?stack|homebrew|brew install|pickle|jam session|game jam|traffic jam|apple (?:inc|watch|tv|music|pay|silicon|store|vision)|mint(?:ed|ing) (?:nft|tokens?|coins?)|eats? (?:into|away)|eating (?:into|away)|honey ?pot|nuts and bolts|fresh (?:start|look|eyes|install)|sweet spot|taste of (?:success|victory)|meal ticket|recipe for (?:disaster|success)|(?:design|code|deploy|build|config) recipes?|cooking the books|half-baked|baked in|bake[- ]off|feast or famine|butter(?:fingers|cms)|happy path|pub\/sub|pubsub|pub-sub|progress bars?|status bars?|menu bars?|nav(?:igation)? bars?|sidebars?|tool ?bars?|bar charts?|bar graphs?|(?:software|firmware|vehicle|car|product) recalls?|(?:code|security|home|safety) inspections?|(?:open[- ]source |software |mit |apache |gpl )licen[cs]es?|licen[cs]e keys?|building permits?|subway (?:line|station|map|system|train)s?)\b/gi;
  // Food establishments: places that sell or serve food and drink, including well-known chains.
  const FOOD_PLACE = /\b(?:delis?|delicatessens?|food halls?|food courts?|cafeterias?|canteens?|steakhouses?|taverns?|gastropubs?|taprooms?|distiller(?:y|ies)|creamer(?:y|ies)|butchers?|butcher shops?|fishmongers?|patisseries?|chocolatiers?|coffee shops?|coffeehouses?|teahouses?|juice bars?|ice cream shops?|donut shops?|food stalls?|hawker cent(?:er|re)s?|noodle shops?|pizza places?|fast[- ]food|drive[- ]thrus?|grocers?|grocery stores?|supermarkets?|food banks?|soup kitchens?|food pantr(?:y|ies)|mcdonald'?s|starbucks|chipotle|kfc|taco bell|wendy'?s|burger king|domino'?s|dunkin'?|panera|chick-fil-a|in-n-out|shake shack|sweetgreen|pret a manger|whole foods|trader joe'?s|kroger|safeway|aldi|lidl|tesco|sainsbury'?s|instacart|doordash|uber eats|grubhub|deliveroo|just eat)\b/i;
  // Food regulation: safety, inspections, recalls, labelling, additives, food programmes and taxes.
  const FOOD_RULES = /\b(?:food safety|food[- ]?borne|food poisoning|salmonella|listeria|e\.? ?coli|botulism|norovirus|health inspections?|restaurant inspections?|health code|health department (?:grades?|inspections?)|food recalls?|recall(?:ed|s)? (?:of )?(?:\w+ ){0,3}(?:meat|beef|chicken|eggs?|cheese|milk|lettuce|spinach|peanut butter|flour|formula|snacks?|cereal|produce)|allergens?|allergen labell?ing|food labell?ing|nutrition labels?|nutrition facts|menu labell?ing|calorie labell?ing|front-of-pack|raw milk|food additives?|food dyes?|(?:red|yellow) (?:dye|no\.?) ?\d*|artificial dyes?|seed oils?|ultra-?processed|school (?:lunch(?:es)?|meals?|nutrition)|snap benefits|food stamps|\bwic\b|soda tax|sugar tax|liquor licen[cs]es?|alcohol licen[cs]es?|food (?:permits?|licen[cs]es?|codes?|standards|inspectors?|regulations?|policy|security|insecurity|prices|inflation)|cottage food|pesticide residues?|gmo labell?ing|usda|fsis|food standards agency|efsa|fda (?:food|ban|bans|banned|warns|approves) (?:\w+ ){0,2}(?:dye|additive|food|snack|drink|beverage|ingredient|formula)s?|tipped minimum wage)\b/i;
  /** Is this text about food or drink, a place that serves it, or the rules around it? One clear word, or two softer ones together. */
  function isFoodText(text) {
    const t = String(text || "").replace(NOT_FOOD, " ");
    if (FOOD_STRONG.test(t) || FOOD_PLACE.test(t) || FOOD_RULES.test(t)) return true;
    return (t.match(FOOD_WEAK) || []).length >= 2;
  }
  /** Is this link's headline (its text, heading, page title or the summary written for it) about food? */
  function foodOf(item) {
    const head = [item.textTitle, item.title, item.headingTitle, item.pageTitle].filter(Boolean).join(" \n ");
    if (isFoodText(head)) return true;
    // A soft word in the headline counts when the words around the link back it up ("New menu" + "for the cafeteria").
    const soft = (head.replace(NOT_FOOD, " ").match(FOOD_WEAK) || []).length;
    return soft >= 1 && isFoodText(item.descBase || item.context || "");
  }
  /**
   * How much of the text's substance is about food: the share of its substantial sentences (six words or more,
   * not boilerplate, not sponsored) that are, plus ordinary links whose headline isn't one of those sentences. 0–1.
   */
  // ---------- subject matter ----------
  // Words that say how to reach a link, not what it is about.
  // Words that say how to reach a link, how much the writer likes it, or when — not what it is about.
  const SUBJECT_GENERIC = new Set(("here link links page pages site website click read more check watch listen info information details sign register please thanks thank full below above find visit " +
    "highly recommend recommended recommends must worth great good really interesting important definitely love loved favorite favourite awesome amazing excellent best nice cool useful helpful quick short long " +
    "thoughts comments feedback take look looking want need make made think thought know first last next ahead " +
    "three four five seven eight nine twelve hundred thousand year years month months week weeks today tomorrow yesterday time times").split(" "));
  /** The words naming what a link is about: its headline and description, without filler or generic link words. */
  const subjectText = (item) => {
    let slug = "";
    // Every folder of the address counts ("/billing/k8s-runbook" is about billing), except random IDs.
    try { slug = decodeURIComponent(new URL(item.url).pathname).split(/[\/._-]+/).filter((w) => w && !looksRandom(w)).join(" "); } catch (_) {}
    return (item.textTitle || "") + " " + (item.descBase || item.context || "") + " " + (item.pageTitle || "") + " " + (item.citation ? "" : slug);
  };
  function subjectWords(item) {
    return new Set(bodyWords(subjectText(item))
      .filter((w) => w.length >= 4 && !/\d/.test(w) && !FEEDBACK_STOP.has(w) && !SUBJECT_GENERIC.has(w)));
  }
  /**
   * What the text as a whole is about: for each subject word, how many of its substantial sentences
   * (six words or more, not boilerplate or sponsored) use it.
   */
  function themesOf(text, sponsored) {
    const themes = new Map(); // word → the lines of the sentences that use it
    const sents = sentencesOf(text).filter((x) => !(sponsored && sponsored.has(x.line)) && x.text.split(/\s+/).length >= 6 && !NOT_ARGUMENT.test(x.text));
    for (const x of sents) {
      for (const w of new Set(bodyWords(x.text))) {
        if (w.length < 4 || /\d/.test(w) || FEEDBACK_STOP.has(w) || SUBJECT_GENERIC.has(w)) continue;
        if (!themes.has(w)) themes.set(w, []);
        themes.get(w).push(x.line);
      }
    }
    return themes;
  }
  /**
   * How much a link's subject matters to this text. words: how many subject words it has (0–1 means no
   * clear subject); central: how strongly the rest of the text returns to its subject (0 = an aside);
   * top: the words that make it central; specific: it names a particular thing (a name or number).
   */
  function subjectOf(item, themes) {
    const words = [...subjectWords(item)];
    // Only the rest of the text makes a subject central: sentences on the link's own lines don't count.
    const own = new Set(item.lines || []);
    const scored = words.map((w) => ({ w, n: ((themes && themes.get(w)) || []).filter((line) => !own.has(line)).length })).filter((x) => x.n > 0)
      .sort((a, b) => b.n - a.n).slice(0, 4);
    // Show the words as the text spells them ("Kubernetes", not the folded "kubernete").
    const raw = subjectText(item).match(/[\p{L}\p{N}]+/gu) || [];
    const spell = (w) => raw.find((r) => r.toLowerCase() === w) || raw.find((r) => r.toLowerCase() === w + "s") || w;
    return {
      words: words.length,
      central: scored.reduce((t, x) => t + Math.min(2, x.n), 0),
      top: scored.slice(0, 2).map((x) => spell(x.w)),
      specific: namesOf((item.textTitle || "") + ". " + (item.descBase || item.context || "")).size > 0,
    };
  }

  /**
   * Claude's rating of a link's subject (1 = no real subject … 5 = substantive) as a score change:
   * ±12 at the ends. Set-aside links (marketing, fundraising, self-promotion) never gain from it.
   */
  function subjectAdjust(item, rating) {
    const r = Math.round(Number(rating));
    if (!(r >= 1 && r <= 5) || r === 3) return { delta: 0, why: "" };
    let delta = (r - 3) * 6;
    if (delta > 0 && (item.marketing || item.fundraising || item.selfPromo)) delta = 0;
    return { delta, why: delta > 0 ? "substantive subject" : delta < 0 ? "slight subject" : "" };
  }

  function foodShare(text, items, sponsored) {
    const sents = sentencesOf(text).filter((x) => !sponsored.has(x.line) && x.text.split(/\s+/).length >= 6 && !NOT_ARGUMENT.test(x.text));
    let food = sents.filter((x) => isFoodText(x.text)).length, all = sents.length;
    // Links whose headline isn't already one of those sentences (a bare link label, an HTML button) count once each.
    const covered = new Set(sents.map((x) => x.line));
    for (const it of items) {
      if (it.marketing || it.social || it.fundraising || NEG_PATH.test(it.url) || it.lines.some((n) => covered.has(n))) continue;
      all++;
      if (it.food) food++;
    }
    return all ? food / all : 0;
  }

  // ---------- references and citations ----------
  const REF_HEADING = /^\s*(?:#{1,6}\s*)?(?:\*\*)?(references?|bibliography|works cited|sources|citations|further reading|reading list|literature cited|notes|footnotes|endnotes)(?:\*\*)?\s*:?\s*$/i;
  const MONTHS_DAYS = /^(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?|monday|tuesday|wednesday|thursday|friday|saturday|sunday|spring|summer|fall|autumn|winter|in|since|by|from|until|through|fy|q[1-4]|est|founded|updated|edited|revised|circa|ca|c|vol|no|version|copyright|from|as of|the|a|an|and|or|see|also|e\.g|i\.e)$/i;
  const SCHOLAR = (q) => "https://scholar.google.com/scholar?q=" + encodeURIComponent(q.replace(/\s+/g, " ").trim().slice(0, 220));
  // Identifiers that point at one publication or record: [kind, pattern, url from the match, label].
  const CITE_IDS = [
    ["doi", /\b(?:doi:\s*)?(10\.\d{4,9}\/[^\s"<>,;]+[^\s"<>,;.)\]])/gi, (m) => "https://doi.org/" + m[1], (m) => "DOI " + m[1]],
    ["arxiv", /\barXiv:\s*(\d{4}\.\d{4,5}(?:v\d+)?|[a-z-]+(?:\.[A-Z]{2})?\/\d{7}(?:v\d+)?)\b/gi, (m) => "https://arxiv.org/abs/" + m[1], (m) => "arXiv " + m[1]],
    ["pmid", /\bPMID:?\s*(\d{5,9})\b/g, (m) => "https://pubmed.ncbi.nlm.nih.gov/" + m[1] + "/", (m) => "PMID " + m[1]],
    ["pmcid", /\b(PMC\d{5,8})\b/g, (m) => "https://www.ncbi.nlm.nih.gov/pmc/articles/" + m[1] + "/", (m) => m[1]],
    ["isbn", /\bISBN(?:-1[03])?:?\s*((?:97[89][-\s]?)?\d{1,5}[-\s]?\d{1,7}[-\s]?\d{1,7}[-\s]?[\dX])\b/gi, (m) => "https://openlibrary.org/isbn/" + m[1].replace(/[-\s]/g, ""), (m) => "ISBN " + m[1].replace(/\s/g, "-")],
    ["rfc", /\bRFC\s?(\d{3,5})\b/g, (m) => "https://www.rfc-editor.org/rfc/rfc" + m[1], (m) => "RFC " + m[1]],
    ["cve", /\b(CVE-\d{4}-\d{4,7})\b/gi, (m) => "https://www.cve.org/CVERecord?id=" + m[1].toUpperCase(), (m) => m[1].toUpperCase()],
  ];
  const AUTHORISH = (seg) => /\bet al\b|&|\band\b.*,|^[\p{Lu}][\p{L}'’-]+,\s*(?:[\p{Lu}]\.\s*)+/u.test(seg) || /^(?:[\p{Lu}]\.\s*)+[\p{Lu}][\p{L}'’-]+(?:,|$)/u.test(seg) || /^[\p{Lu}][\p{L}'’-]+,\s+[\p{Lu}][\p{L}'’.-]+(?:\s+[\p{Lu}]\.)*$/u.test(seg);
  /** The title inside a reference-list entry: quoted or italic text, or the first sentence-like part that isn't the authors or the year. */
  function citationTitle(entry) {
    const q = entry.match(/[“"]([^”"]{8,200})[”"]/) || entry.match(/(?:^|\s)[*_]([^*_]{8,200})[*_](?=[\s.,;:]|$)/);
    if (q) return tidy(q[1]).replace(/[.,]$/, "");
    const body = entry.replace(/^\s*(?:\[\d+\]|\d+[.)])\s*/, "").replace(/\b(?:https?:\/\/|www\.)\S+/g, "").replace(/\b(?:doi:\s*)?10\.\d{4,9}\/\S+/gi, "");
    const parts = body.split(/(?<=[.?!])\s+(?=[\p{Lu}\d“"(])|\s*\(\s*(?:19|20)\d{2}[a-z]?\s*\)\.?\s*/u).map((x) => tidy(x).replace(/[.,]$/, "")).filter(Boolean);
    const pick = parts.find((x) => x.split(/\s+/).length >= 3 && !AUTHORISH(x) && !/^(?:19|20)\d{2}[a-z]?$/.test(x) && !/^(?:in|vol|pp?|retrieved|available|accessed)\b/i.test(x));
    return clip(pick || tidy(body), 140);
  }
  const surnamesOf = (entry) => (entry.match(/[\p{Lu}][\p{Ll}'’-]{1,}(?=,|\s+(?:[\p{Lu}]\.|et al|and|&))/gu) || []).map((x) => x.toLowerCase());
  const yearOf = (entry) => { const m = entry.match(/\b((?:19|20)\d{2})[a-z]?\b/); return m ? m[1] : ""; };
  const looksLikeCitation = (line) => /\b(?:19|20)\d{2}[a-z]?\b/.test(line) && (/[“"][^”"]{8,}[”"]|\bet al\b|\b(?:journal|proceedings|press|vol\.|pp\.|doi|university|conference|review|quarterly)\b/i.test(line) || AUTHORISH(line.replace(/^\s*(?:\[\d+\]|\d+[.)])\s*/, "")));

  /**
   * References and citations in the text that have no web link of their own, as link-like entries for the ranked list:
   * reference-list entries (under "References", "Bibliography", "Sources"… or numbered like "[3] Smith, J. (2021)…"),
   * identifiers (DOI, arXiv, PMID, PMCID, ISBN, RFC, CVE), and in-text citations ("(Smith et al., 2023)", "[3]"), which
   * count as further mentions of the matching reference. Entries with no identifier open a Google Scholar search.
   * links: the real links already found (their spans are skipped).
   */
  function findCitations(text, links) {
    const out = [];
    const taken = (a, b) => links.some((l) => a < l.end && b > l.start) || out.some((o) => a < o.end && b > o.start);
    const lines = text.split("\n");
    const starts = []; { let p = 0; for (const l of lines) { starts.push(p); p += l.length + 1; } }
    const idIn = (str) => {
      for (const [kind, re, url, label] of CITE_IDS) { re.lastIndex = 0; const m = re.exec(str); if (m) return { kind, url: url(m), label: label(m) }; }
      return null;
    };
    // 1. Reference-list entries.
    const refs = [];
    let inRefs = false, refKind = "", blank = 0;
    lines.forEach((line, ln) => {
      const t = line.trim();
      const h = t.match(REF_HEADING);
      if (h) { inRefs = true; refKind = h[1].toLowerCase(); blank = 0; return; }
      if (!t) { if (inRefs && ++blank >= 2) inRefs = false; return; }
      if (/^#{1,6}\s/.test(t)) { inRefs = false; return; }
      blank = 0;
      const numbered = t.match(/^\s*(?:\[(\d+)\]|(\d+)[.)])\s+(.*)$/);
      const strictSection = /^(?:notes|footnotes|endnotes)$/.test(refKind);
      const isRef = (inRefs && t.split(/\s+/).length >= 4 && (!strictSection || looksLikeCitation(t))) || (numbered && looksLikeCitation(numbered[3]));
      if (!isRef) return;
      const s0 = starts[ln] + line.indexOf(t), e0 = s0 + t.length;
      const num = numbered ? Number(numbered[1] || numbered[2]) : null;
      if (taken(s0, e0)) { refs.push({ num, text: t, url: null, surnames: surnamesOf(t), year: yearOf(t) }); return; } // it has a real link
      const id = idIn(t);
      const entry = t.replace(/^\s*(?:\[\d+\]|\d+[.)])\s*/, "").replace(/^[-*•]\s+/, "");
      const title = citationTitle(entry);
      const url = id ? id.url : SCHOLAR(entry.replace(/\b(?:19|20)\d{2}\b.*$/, (y) => y.slice(0, 4)).slice(0, 160) + " " + title);
      refs.push({ num, text: entry, url, surnames: surnamesOf(entry), year: yearOf(entry) });
      out.push({ raw: url, anchor: title, start: s0, end: e0, ctx: "", citation: { kind: id ? id.kind : "ref", text: entry, label: id ? id.label : "" } });
    });
    // 2. Identifiers in running text.
    for (const [kind, re, url, label] of CITE_IDS) {
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(text))) {
        const a = m.index, b = m.index + m[0].length;
        if (taken(a, b)) continue;
        // Skip identifiers that are part of a web address ("doi.org/10…" is already a link).
        if (/[\w./-]$/.test(text.slice(Math.max(0, a - 1), a)) && kind === "doi") continue;
        out.push({ raw: url(m), anchor: label(m), start: a, end: b, citation: { kind, text: m[0], label: label(m) } });
      }
    }
    // 3. In-text citations: "(Smith et al., 2023)", "Smith and Lee (2021)", "[3]".
    const authorYear = /\(([^()\n]{3,160}?(?:19|20)\d{2}[a-z]?[^()\n]{0,40})\)/g;
    let m;
    while ((m = authorYear.exec(text))) {
      for (const part of m[1].split(/\s*;\s*/)) {
        const c = part.match(/^(?:see |e\.g\.,? |cf\.? )?([\p{Lu}][\p{L}'’-]+)(?:\s+et al\.?|\s+(?:and|&)\s+[\p{Lu}][\p{L}'’-]+)?,?\s+((?:19|20)\d{2})[a-z]?(?:,\s*p+\.\s*[\d–-]+)?$/u);
        if (!c || MONTHS_DAYS.test(c[1])) continue;
        addCite(c[1], c[2], m.index, m.index + m[0].length, part);
      }
    }
    const narrative = /\b([\p{Lu}][\p{L}'’-]+)(?:\s+et al\.?|\s+(?:and|&)\s+[\p{Lu}][\p{L}'’-]+)?\s+\(((?:19|20)\d{2})[a-z]?\)/gu;
    while ((m = narrative.exec(text))) if (!MONTHS_DAYS.test(m[1])) addCite(m[1], m[2], m.index, m.index + m[0].length, m[0].replace(/[()]/g, ""));
    if (refs.some((r) => r.num)) {
      const nums = /\[(\d{1,3}(?:\s*[,–-]\s*\d{1,3})*)\](?!\()/g;
      while ((m = nums.exec(text))) {
        const a = m.index, b = a + m[0].length;
        if (out.some((o) => o.citation.kind !== "intext" && a >= o.start && a < o.end)) continue; // the entry's own number
        const ids = [];
        for (const piece of m[1].split(/\s*,\s*/)) {
          const r = piece.match(/^(\d+)\s*[–-]\s*(\d+)$/);
          if (r) for (let k = +r[1]; k <= +r[2] && k - +r[1] < 30; k++) ids.push(k); else ids.push(+piece);
        }
        for (const k of ids) {
          const ref = refs.find((x) => x.num === k);
          if (ref && ref.url) out.push({ raw: ref.url, anchor: m[0], start: a, end: b, citation: { kind: "intext", text: m[0], label: "" } });
        }
      }
    }
    function addCite(surname, year, a, b, label) {
      if (taken(a, b)) return;
      const ref = refs.find((r) => r.year === year && r.surnames.includes(surname.toLowerCase()));
      if (ref && !ref.url) return; // the reference has a real link; its mention is in the text already
      const url = ref ? ref.url : SCHOLAR(label.replace(/\bet al\.?/, "") + " " + year);
      out.push({ raw: url, anchor: text.slice(a, b), start: a, end: b, citation: { kind: ref ? "intext" : "ref", text: tidy(label), label: "" } });
    }
    return out.sort((x, y) => x.start - y.start);
  }
  const CITE_KIND = { ref: "Reference", doi: "Paper", arxiv: "arXiv paper", pmid: "PubMed paper", pmcid: "PubMed Central paper", isbn: "Book", rfc: "RFC", cve: "Vulnerability record", intext: "Reference" };
  function citationDestination(item) {
    const c = item.citation;
    switch (c.kind) {
      case "doi": return "Publication by its " + c.label + ", resolved at doi.org.";
      case "arxiv": return "Paper on arXiv (" + c.label + ").";
      case "pmid": case "pmcid": return "Medical paper record on PubMed (" + c.label + ").";
      case "isbn": return "Book record on Open Library (" + c.label + ").";
      case "rfc": return "Internet standard " + c.label + " at the RFC Editor.";
      case "cve": return "Security vulnerability record " + c.label + " at cve.org.";
      default: return "Google Scholar search (the reference has no link)";
    }
  }

  // ---------- main ----------
  function dedupeKey(url) {
    try { const u = new URL(url); return u.hostname.replace(/^www\./, "") + u.pathname.replace(/\/+$/, "") + u.search + u.hash; }
    catch (_) { return url; }
  }

  /** Full pipeline. Returns {items, stats}. items sorted by interest, descending. */
  function condense(input, opts) {
    opts = opts || {};
    const text = looksLikeHtml(input) ? htmlToText(input) : input;
    const realLinks = findLinks(text);
    // References and citations become entries too (with a link built from their identifier, or a search).
    const links = realLinks.concat(findCitations(text, realLinks)).sort((a, b) => a.start - b.start);
    const byKey = new Map();
    const nl = []; for (let i = text.indexOf("\n"); i !== -1; i = text.indexOf("\n", i + 1)) nl.push(i);
    const lineOf = (pos) => { let lo = 0, hi = nl.length; while (lo < hi) { const m = (lo + hi) >> 1; if (nl[m] < pos) lo = m + 1; else hi = m; } return lo; };
    const headings = findHeadings(text);
    links.forEach((l) => {
      const c = cleanUrl(l.raw);
      if (!c.ok) return;
      const key = dedupeKey(c.url);
      const head = headings.get(lineOf(l.start));
      let ctx = (l.ctx !== undefined ? l.ctx : contextFor(text, l, links)).replace(/^#{1,6}\s+/, "");
      // An in-text citation ("[2]", "Smith et al., 2023") keeps its words in the sentence but doesn't name the reference.
      const naming = !(l.citation && l.citation.kind === "intext");
      let anchorUseful = naming && !!l.anchor && !GENERIC_ANCHOR.test(l.anchor) && !isUrlish(l.anchor);
      if (head) {
        // A link inside a heading is named by the heading and described by the note under it.
        if (!anchorUseful && head.title && !GENERIC_ANCHOR.test(head.title) && !isUrlish(head.title)) { l = Object.assign({}, l, { anchor: head.title }); anchorUseful = true; }
        if (head.note) ctx = head.note;
      }
      let it = byKey.get(key);
      if (!it) {
        it = { url: c.url, host: c.host, raw: l.raw, headingNote: false, inHeading: false, removed: [], params: {}, via: [], lines: [], alts: [], unwrapped: false, opaque: c.opaque, anchor: "", anchorUseful: false, context: "", said: [], mentions: 0, start: l.start, order: byKey.size };
        byKey.set(key, it);
      }
      it.mentions++;
      if (l.citation && (!it.citation || it.citation.kind === "intext")) it.citation = l.citation;
      it.said.push(ctx, l.anchor || "");
      it.lines.push(lineOf(l.start));
      c.removed.forEach((r) => { if (!it.removed.includes(r)) it.removed.push(r); });
      Object.assign(it.params, c.params);
      c.via.forEach((v) => { if (!it.via.includes(v)) it.via.push(v); });
      it.unwrapped = it.unwrapped || c.unwrapped;
      if (anchorUseful && (!it.anchorUseful || l.anchor.length > it.anchor.length)) { it.anchor = l.anchor; it.anchorUseful = true; }
      else if (!it.anchor && l.anchor && naming) it.anchor = l.anchor;
      if (head) { it.inHeading = true; if (head.title) it.headingTitle = head.title; }
      if (head && head.note) { if (!it.headingNote) { it.context = ctx; it.headingNote = true; } }
      else if (!it.headingNote && ctx.length > it.context.length) it.context = ctx;
    });
    let items = [...byKey.values()];
    items.forEach((it) => {
      const site = siteInfo(it.url, it.host);
      it.kind = site.kind;
      const slug = slugTitle(new URL(it.url).pathname);
      const base = it.anchorUseful ? it.anchor : it.context ? (it.context.length <= 90 ? it.context : it.context.split(/(?<=[.!?,;])\s+/)[0]) : site.label || slug || "";
      it.nameFrom = it.anchorUseful ? "anchor" : it.context ? "context" : "fallback";
      let t = tidy(base);
      const colon = !it.anchorUseful && t.match(/^(.{6,}?):\s+(.+)$/);
      if (colon && colon[2].split(/\s+/).length >= 3) t = tidy(colon[2]);
      t = t || it.host.replace(/^www\./, "");
      it.textTitle = it.title = clip(t.charAt(0).toUpperCase() + t.slice(1), 110);
      it.site = site.label;
      const ctx = it.context && tidy(it.context) !== it.title && !it.title.startsWith(tidy(it.context).replace(/…$/, "")) ? it.context : "";
      it.description = it.descBase = clip(ctx, 180);
      // Dates, times, prices and other specifics from every mention, kept even when the description is cut.
      it.details = detailsOf(it.said.join(" \n "));
      delete it.said;
      keepDetails(it);
    });

    items.forEach((it) => { it.altWhy = {}; });

    // Links that share a name are assumed to be the same thing: keep one, remember the others.
    const byName = new Map();
    const apart = apartTest(opts.keepApart);
    let merged = [];
    for (const it of items) {
      const name = it.nameFrom === "fallback" ? "" : it.title.toLowerCase().replace(/…$/, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
      const prev = name.length >= 3 ? byName.get(name) : null;
      // A name taken from surrounding words only counts across lines: two links in one sentence share its words.
      if (prev && !(it.nameFrom === "context" && prev.lines.some((n) => it.lines.includes(n))) && !apart(prev, it)) {
        const keep = better(prev, it) ? prev : it, drop = keep === prev ? it : prev;
        absorb(keep, drop, "name");
        if (keep !== prev) { merged[merged.indexOf(prev)] = keep; }
        byName.set(name, keep);
        continue;
      }
      if (name.length >= 3 && !(prev && apart(prev, it))) byName.set(name, it);
      merged.push(it);
    }

    // Links whose descriptions are more than 60% alike are assumed to be the same thing too.
    const kept = [];
    for (const it of merged) {
      const words = bodyWords(it.descBase || it.context);
      let hit = -1;
      if (words.length >= MIN_BODY_WORDS) {
        hit = kept.findIndex((k) => k.words.length >= MIN_BODY_WORDS &&
          // The same sentence around two links on one line describes both of them; that isn't a duplicate.
          !k.it.lines.some((n) => it.lines.includes(n)) &&
          // Alike words but different dates (the March and the June meetup) are different things.
          !datesDiffer(k.it, it) && !apart(k.it, it) &&
          // Alike words but different names or numbers (the Stripe and the Notion job) are different things.
          !namesDiffer(k.it.descBase || k.it.context, it.descBase || it.context) &&
          bodySimilarity(k.words, words) > BODY_DUPLICATE);
      }
      if (hit < 0) { kept.push({ it, words }); continue; }
      const prev = kept[hit].it;
      const keep = better(prev, it) ? prev : it, drop = keep === prev ? it : prev;
      absorb(keep, drop, "description");
      kept[hit] = { it: keep, words: bodyWords(keep.descBase || keep.context) };
    }
    merged = kept.map((k) => k.it);
    items = merged;
    const sender = senderOf(text, items);
    const classify = (it) => {
      it.social = socialOf(it);
      it.marketing = it.social ? null : marketingOf(it);
      // A plea for money is set aside like marketing (and named as what it is, even when it's also a promotion).
      it.fundraising = it.social ? null : fundraisingOf(it);
      // So is the sender plugging its own podcast or newsletter.
      it.selfPromo = it.social || it.fundraising ? null : selfPromoOf(it, sender);
      if (it.fundraising || it.selfPromo) it.marketing = null;
      it.destination = destinationOf(it);
      it.title = describeTitle(it);
      it.vendor = vendorOf(it);
      it.newsletter = it.social ? null : newsletterOf(it);
      // Collapsed sections at the top: vendor markets first, then self-promotion and newsletters.
      it.section = it.vendor ? "vendor" : it.selfPromo || it.newsletter || it.social ? "promo" : "";
    };
    items.forEach(classify);
    // Ads and sponsored or paid content are removed altogether (listed in stats.removed so the page can show what went).
    const sponsored = sponsorLines(text, headings);
    const removed = [];
    items = items.filter((it) => {
      const paid = paidOf(it, sponsored);
      if (!paid) return true;
      removed.push({ url: it.url, host: it.host, title: it.textTitle, reason: paid.reason, count: 1 + it.alts.length });
      return false;
    });
    // Food headlines get a marker, but only when most of the text's substance is about something else
    // (in a recipe newsletter, marking every link as food would say nothing).
    items.forEach((it) => { it.food = foodOf(it); });
    const share = foodShare(text, items, sponsored);
    const foodMarkers = share < 0.5;
    items.forEach((it) => { it.foodMark = foodMarkers && it.food; });
    // Now that every link has a summary of its own, check those too: two links summed up alike are the same subject.
    const before = items.length;
    items = mergeSummaries(items, (it) => it.title, { keepApart: opts.keepApart }).items;
    if (items.length !== before) items.forEach((it) => { classify(it); it.food = foodOf(it); it.foodMark = foodMarkers && it.food; });
    const themes = themesOf(text, sponsored);
    items.forEach((it) => {
      Object.assign(it, score(it, it.order, items.length, text.length, themes));
      it.baseScore = it.score;
      if (opts.feedback) {
        const fb = feedbackAdjust(it, opts.feedback);
        it.learned = fb.delta;
        if (fb.delta) {
          it.score = Math.max(0, Math.min(100, it.score + fb.delta));
          it.why = fb.why.concat(it.why);
        }
      }
      it.tier = it.score >= 70 ? 1 : it.score >= 45 ? 2 : 3;
    });
    // Vendor markets and calls for vendors get their own section, first in the list.
    items.sort((a, b) => sectionRank(a) - sectionRank(b) || b.score - a.score || a.order - b.order);
    const stats = {
      found: links.length,
      unique: items.length,
      merged: links.length - items.length - removed.reduce((n, r) => n + r.count, 0),
      sameName: items.reduce((n, i) => n + i.alts.filter((a) => i.altWhy[a] === "name").length, 0),
      sameDescription: items.reduce((n, i) => n + i.alts.filter((a) => i.altWhy[a] === "description").length, 0),
      sameSummary: items.reduce((n, i) => n + i.alts.filter((a) => i.altWhy[a] === "summary").length, 0),
      paramsRemoved: items.reduce((n, i) => n + i.removed.length, 0),
      linksCleaned: items.filter((i) => i.removed.length || i.unwrapped).length,
      unwrapped: items.filter((i) => i.unwrapped).length,
      opaque: items.filter((i) => i.opaque).length,
      marketing: items.filter((i) => i.marketing).length,
      social: items.filter((i) => i.social).length,
      fundraising: items.filter((i) => i.fundraising).length,
      selfPromo: items.filter((i) => i.selfPromo).length,
      foodShare: Math.round(share * 100) / 100,
      foodMarkers,
      food: items.filter((i) => i.foodMark).length,
      removed,
      removedCount: removed.reduce((n, r) => n + r.count, 0),
      sender: { sources: [...sender.sources], names: sender.names },
      setAside: items.filter((i) => i.marketing || i.fundraising || i.selfPromo).length,
      vendors: items.filter((i) => i.vendor).length,
      promo: items.filter((i) => i.section === "promo").length,
      newsletters: items.filter((i) => i.newsletter).length,
    };
    return { items, stats, text };
  }

  const SECTION_NAMES = { vendor: "Vendor markets and calls for vendors", promo: "Self-promotion and newsletters" };
  /** The collapsed sections first, each under its own heading, then everything else; each part numbered from 1. */
  function sections(items, head, block, gap) {
    const parts = ["vendor", "promo"].map((k) => [SECTION_NAMES[k], items.filter((i) => i.section === k)]).filter(([, l]) => l.length);
    const rest = items.filter((i) => !i.section);
    if (!parts.length) return block(rest);
    if (rest.length) parts.push(["Everything else", rest]);
    return parts.map(([h, l]) => head(h) + block(l)).join(gap);
  }
  // The user's own mark on a link, when the page passes one in (interest: "yes" | "no").
  const userMark = (it) => (it.foodMark ? " [food]" : "") + (it.interest === "yes" ? " [interesting]" : it.interest === "no" ? " [not for me]" : "");
  /** The "Other information in the text" part that closes a copied list, when there is any. */
  function infoBlock(opts, head, line, sep) {
    const info = (opts && opts.info) || [];
    if (!info.length) return "";
    return "\n\n" + head("Other information in the text") + info.map(line).join(sep);
  }
  /** The "Arguments in the text" part that opens a copied list, when there are any. */
  function argsBlock(opts, head, line, sep) {
    const args = (opts && opts.arguments) || [];
    if (!args.length) return "";
    return head("Arguments in the text") + args.map(line).join(sep) + "\n\n" + head("Links");
  }
  function toPlain(items, opts) {
    const args = argsBlock(opts, (h) => h.toUpperCase() + "\n\n", (x, i) => (i + 1) + ". " + x.summary + (x.support ? "\n   Why: " + x.support : ""), "\n\n");
    return args + sections(items, (h) => h.toUpperCase() + "\n\n", (list) => list.map((it, i) => (i + 1) + ". " + it.title + userMark(it) + "\n   " + it.url + "\n   Goes to: " + it.destination +
      (it.description ? "\n   Context: " + it.description : "")).join("\n\n"), "\n\n") + infoBlock(opts, (h) => h.toUpperCase() + "\n\n", (x) => "- " + (x.heading ? x.heading + ": " : "") + (x.summary || x.text), "\n");
  }
  function toMarkdown(items, opts) {
    const args = argsBlock(opts, (h) => "## " + h + "\n\n", (x) => "- " + x.summary + (x.support ? "  \n  _Why: " + x.support.replace(/[_*]/g, "") + "_" : ""), "\n");
    return args + sections(items, (h) => "## " + h + "\n\n", (list) => list.map((it, i) => (i + 1) + ". [" + it.title.replace(/[[\]]/g, "") + "](" + it.url.replace(/\)/g, "%29") + ")" + userMark(it) + " — " + it.destination +
      (it.description ? "  \n   _" + it.description.replace(/[_*]/g, "") + "_" : "")).join("\n"), "\n\n") + infoBlock(opts, (h) => "## " + h + "\n\n", (x) => "- " + (x.heading ? "**" + x.heading.replace(/[*_]/g, "") + ":** " : "") + (x.summary || x.text), "\n");
  }


  return { condense, findCitations, citationTitle, otherInfoOf, isFoodText, foodOf, argumentsOf, claimSummary, sectionBySummary, newsletterOf, paidOf, sponsorLines, mergeSummaries, summaryWords, senderOf, selfPromoOf, fundraisingOf, featuresOf, buildFeedback, feedbackAdjust, looksRandom, scrubNoise, vendorOf, detailsOf, withWhen, bodySimilarity, bodyWords, describeTitle, subjectOf, subjectAdjust, themesOf, namesOf, namesDiffer, kindOf, previewBlockReason, pdfToText, ocrToPage, fixOcrUrls, socialNetwork, findHeadings, marketingOf, destinationOf, cleanUrl, findLinks, htmlToText, looksLikeHtml, contextFor, slugTitle, toPlain, toMarkdown };
});
