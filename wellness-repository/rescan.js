/* Rescan & self-correct for every resource (reading guides, worksheets, reference sheets, self-care practices).
   - The reader supplies the original (pasted text, a .pdf/.txt/.md file) and/or turns on web search.
   - Claude (sample capability) compares the guide with it and returns findings as JSON.
   - Editors apply a finding: it's stored in db "corrections/<resourceId>" and overlaid on the static text at render,
     highlighted as a correction, and can be undone. Nothing in the library files is changed.
   Exposes window.Rescan, used by app.js. */
window.Rescan = (() => {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const plain = html => new DOMParser().parseFromString(`<body>${html}</body>`, "text/html").body.textContent.replace(/\s+/g, " ").trim();
  const MAXSRC = 60000;
  const PDFJS = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/";
  const KINDS = { citation: "Citation", data: "Data or figures", claim: "Claim vs. source", language: "Language" };

  /* ---------- overlay corrections onto a resource ---------- */
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const ENT = { "&": "(?:&|&amp;)", "<": "(?:<|&lt;)", ">": "(?:>|&gt;)", '"': '(?:"|&quot;|\\\\")', "'": "(?:'|&#39;|’)", "’": "(?:’|')", "–": "(?:–|&ndash;)", "—": "(?:—|&mdash;)" };
  // Match plain text inside HTML, tolerating tags between characters and entity spellings.
  function htmlRegex(find) {
    const parts = [...find.trim()].map(ch => /\s/.test(ch) ? "\\s+" : (ENT[ch] || reEsc(ch)));
    return new RegExp(parts.join("(?:<[^>]+>)*"));
  }
  function htmlReplace(html, find, rep) {
    if (!find) return [html, false];
    const m = htmlRegex(find).exec(html);
    if (!m) return [html, false];
    // Tags caught inside the match must survive: a closer whose opener is before the match goes in front of the
    // mark, and an opener whose closer is after it goes behind, so the page's markup stays balanced.
    const before = [], after = [];
    for (const t of m[0].match(/<[^>]+>/g) || []) {
      const c = /^<\/\s*([a-z0-9]+)/i.exec(t), o = !c && /^<\s*([a-z0-9]+)/i.exec(t);
      if (c) { const k = after.map(x => x[0]).lastIndexOf(c[1].toLowerCase()); if (k >= 0) after.splice(k, 1); else before.push(t); }
      else if (o && !/\/>$/.test(t) && !/^(br|hr|img|wbr|input)$/i.test(o[1])) after.push([o[1].toLowerCase(), t]);
    }
    return [html.slice(0, m.index) + before.join("") + `<mark class="fix" title="Corrected after a rescan">${esc(rep)}</mark>` + after.map(x => x[1]).join("") + html.slice(m.index + m[0].length), true];
  }
  function plainReplace(s, find, rep) { const i = String(s).indexOf(find); return i < 0 ? [s, false] : [s.slice(0, i) + rep + s.slice(i + find.length), true]; }

  function apply(r, edits) {
    if (!edits?.length) return r;
    const o = JSON.parse(JSON.stringify(r));
    o.errata = []; o.fixedCount = 0;
    o.sections.forEach(s => s.errata = []);
    for (const e of edits) {
      let ok = false;
      const L = String(e.loc || "");
      if (L === "title" || L === "summary") { [o[L], ok] = plainReplace(o[L], e.find, e.replace); if (ok) o[L + "Fixed"] = true; }
      else if (/^s\d+$/.test(L) && o.sections[+L.slice(1)]) {
        const s = o.sections[+L.slice(1)];
        if (o.community) [s.h, ok] = plainReplace(s.h, e.find, e.replace); else [s.h, ok] = htmlReplace(s.h, e.find, e.replace);
        if (!ok) [s.body, ok] = htmlReplace(s.body, e.find, e.replace);
        if (!ok) { s.errata.push(e); ok = true; }
      } else if (L.startsWith("q:")) {
        for (const s of o.sections) for (const q of s.qs || []) if (q.id === L.slice(2)) {
          const rep = (str) => o.community ? plainReplace(str, e.find, e.replace) : htmlReplace(str, e.find, e.replace);
          for (const k of ["prompt", "explain"]) if (!ok && q[k]) [q[k], ok] = rep(q[k]);
          if (!ok && q.options) q.options = q.options.map(op => { if (ok) return op; let v; [v, ok] = rep(op); return v; });
          if (!ok) { s.errata.push(e); ok = true; }
        }
      } else if (/^src\d+$/.test(L) && o.sources[+L.slice(3)]) {
        const src = o.sources[+L.slice(3)];
        [src.cite, ok] = plainReplace(src.cite, e.find, e.replace);
        if (!ok) [src.find, ok] = plainReplace(src.find, e.find, e.replace);
        if (ok) src.fixed = true;
      }
      if (!ok) o.errata.push(e); else o.fixedCount++;
    }
    return o;
  }

  /* What kind of resource this is, for prompts and labels. */
  const KIND = { academic: "reading guide", worksheet: "worksheet", reference: "reference sheet", selfcare: "self-care practice" };
  const noun = r => KIND[r.cat] || "resource";
  function describe(r) {
    return r.cat === "academic"
      ? `a "reading guide": a plain-language study guide that summarises published work for a mental-wellness learning site`
      : `a ${noun(r)} for a mental-wellness learning site, rewritten in plain language from an original handout, worksheet or publication${r.adapted?.title ? ` ("${plain(r.adapted.title)}"${r.adapted.by ? `, ${plain(r.adapted.by)}` : ""})` : ""}. Its summary, explanations, steps and question prompts should match what the original says`;
  }

  /* ---------- guide as plain text with locations ---------- */
  function guideText(r) {
    const out = [`[title] ${r.title}`, `[summary] ${r.summary}`];
    r.sections.forEach((s, i) => out.push(`[s${i}] Heading: ${plain(s.h || "")}\n${plain(s.body)}`));
    r.sections.forEach(s => (s.qs || []).filter(q => q.prompt && !["sleeplog", "pacer"].includes(q.type)).forEach(q =>
      out.push(`[q:${q.id}] Question: ${plain(q.prompt)}` + (q.options ? `\nOptions: ${q.options.map(plain).join(" / ")}` : "") + (q.explain ? `\nExplanation: ${plain(q.explain)}` : ""))));
    r.sources.forEach((s, i) => out.push(`[src${i}] ${s.cite} | Where to find: ${s.find}`));
    return out.join("\n\n");
  }
  function locText(r, loc) {
    if (loc === "title" || loc === "summary") return r[loc];
    if (/^s\d+$/.test(loc)) { const s = r.sections[+loc.slice(1)]; return s ? plain(s.h || "") + " " + plain(s.body) : ""; }
    if (loc.startsWith("q:")) { for (const s of r.sections) for (const q of s.qs || []) if (q.id === loc.slice(2)) return [q.prompt, q.explain, ...(q.options || [])].map(x => plain(x || "")).join(" "); return ""; }
    if (/^src\d+$/.test(loc)) { const s = r.sources[+loc.slice(3)]; return s ? s.cite + " " + s.find : ""; }
    return "";
  }
  function locLabel(r, loc) {
    if (loc === "title") return "Title"; if (loc === "summary") return "Summary";
    if (/^s\d+$/.test(loc)) return `Part ${+loc.slice(1) + 1}`;
    if (loc.startsWith("q:")) return "A question";
    if (/^src\d+$/.test(loc)) return `Source ${+loc.slice(3) + 1}`;
    return "Guide";
  }

  function prompt(r, src, kinds, web) {
    const defs = {
      citation: "citation: an author, year, title, journal, volume, issue or page number that is wrong, or a cited work that may not exist or does not say what the guide attributes to it",
      data: "data: a number, sample size, effect size, percentage, count, date or study design detail that is wrong or not supported",
      claim: "claim: a statement that misrepresents the source's methods, findings or conclusions, or states them with more certainty than the source does",
      language: "language: tortured, unclear, jargon-heavy, run-on or awkward wording; suggest a plainer rewrite with exactly the same meaning"
    };
    return `You are fact-checking ${describe(r)}. Below it is called "the guide". Readers rely on it being accurate.

Look only for these kinds of problems:
${kinds.map(k => "- " + defs[k]).join("\n")}

Ground truth, in order of priority:
1. The SOURCE TEXT below, if any (supplied by the reader from the original work; may be partial).
2. ${web ? "What you find by searching the web for the cited works (publisher pages, PubMed, journal sites). Put the pages you relied on in \"sources\"." : "(Web search is off.)"}
3. Your own knowledge. When a finding rests only on this, set confidence to "low" or "medium" and say what a person should check.

Rules:
- Report only problems you can support. Do not nitpick British vs. American spelling or style choices.
- Never invent citation details. If you are not sure of the correct value, leave "suggestion" empty and explain in "problem" what to verify.
- "loc" is the bracketed location label where the problem appears.
- "quote" must be copied exactly, character for character, from the GUIDE text at that location: the shortest phrase or sentence that contains the problem, and unique within that location.
- "suggestion" is the exact replacement text for "quote", fitting the sentence grammatically, or "" if you can't give a reliable one.
- "evidence" is a short quote from the source text or search result, or your reason.
- In "checked", list the specific facts you verified and found correct (e.g. "Journal, volume and pages of Walley et al. 2013").

GUIDE:
${guideText(r)}

SOURCE TEXT:
${src ? '"""\n' + src + '\n"""' : "(none supplied)"}

Reply with JSON only, in this shape:
{"overall":"one or two sentences on how accurate and readable the guide is","items":[{"kind":"citation|data|claim|language","loc":"s0","quote":"","problem":"","suggestion":"","confidence":"high|medium|low","evidence":""}],"checked":[""],"sources":[{"title":"","url":""}]}`;
  }

  /* ---------- PDF / text file reading ---------- */
  const loaded = {};
  const loadScript = src => loaded[src] || (loaded[src] = new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => { delete loaded[src]; no(new Error("load")); }; document.head.appendChild(s); }));
  async function readFile(file, progress) {
    if (/\.pdf$/i.test(file.name) || file.type === "application/pdf") {
      progress("Loading the PDF reader…");
      await loadScript(PDFJS + "pdf.worker.min.js"); // defines globalThis.pdfjsWorker, so parsing runs on this thread (the page can't start a worker from another site)
      await loadScript(PDFJS + "pdf.min.js");
      const lib = window.pdfjsLib; lib.GlobalWorkerOptions.workerSrc = PDFJS + "pdf.worker.min.js";
      const pdf = await lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false }).promise;
      let text = "";
      for (let i = 1; i <= pdf.numPages && text.length < MAXSRC; i++) {
        progress(`Reading page ${i} of ${pdf.numPages}…`);
        const c = await (await pdf.getPage(i)).getTextContent();
        text += `\n\n— page ${i} —\n` + c.items.map(it => it.str + (it.hasEOL ? "\n" : " ")).join("") + "\n\n";
      }
      if (!text.replace(/— page \d+ —/g, "").trim()) throw new Error("This PDF has no selectable text (it may be a scan). Paste the text instead.");
      return text;
    }
    return await file.text();
  }

  /* ---------- panel ---------- */
  const mem = {}; // per resource: {src, findings, dismissed:Set, busy, ctrl}
  const st = id => mem[id] || (mem[id] = { src: "", findings: null, dismissed: new Set(), web: true, kinds: Object.keys(KINDS) });

  function panelHTML(r, ctx) {
    const m = st(r.id), last = ctx.fixDoc?.lastScan;
    return `<section class="scan" id="scan"><details class="scanbox" id="scanbox" ${m.open ? "open" : ""}>
      <summary><h2>Rescan and check this ${noun(r)}</h2></summary>
      <p>Summaries can drift from their sources. Upload or paste the original and Claude checks this ${noun(r)}'s citations, numbers, claims and wording against it, then suggests fixes. ${ctx.isEditor ? `Fixes you apply are highlighted in the ${noun(r)} and can be undone.` : "Only editors can apply fixes; you can still run a check."}</p>
      ${last ? `<p class="note small">Last checked ${esc(new Date(last.at).toLocaleString())} using ${esc(last.mode)}: ${esc(last.flagged)} issue${last.flagged === 1 ? "" : "s"} flagged. ${esc(last.overall || "")}</p>` : `<p class="note small">This guide hasn't been checked yet.</p>`}
      <div class="row"><label class="f" for="sc-src">Original text <span class="muted small">(abstract, results, or the whole paper)</span></label>
        <textarea id="sc-src" style="min-height:140px" placeholder="Paste the source text here, or load a file below.">${esc(m.src)}</textarea>
        <p class="small" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:8px"><label class="btn" for="sc-file" style="font-weight:600">Load a PDF or text file</label><input type="file" id="sc-file" accept=".pdf,.txt,.md,application/pdf,text/plain" style="position:absolute;opacity:0;width:1px;height:1px"><span id="sc-filemsg" class="muted" role="status">${m.src ? `${m.src.length.toLocaleString()} characters ready` : ""}</span></p></div>
      <fieldset><legend>Check for</legend><div class="tg">${Object.entries(KINDS).map(([k, v]) => `<label><input type="checkbox" id="sc-k-${k}" data-sck="${k}" ${m.kinds.includes(k) ? "checked" : ""}>${v}</label>`).join("")}
        <label id="sc-webwrap" ${ctx.webOK ? "" : "hidden"}><input type="checkbox" id="sc-web" ${m.web ? "checked" : ""}>Search the web for the cited works</label></div></fieldset>
      <p><button type="button" class="pri" id="sc-run" ${ctx.sampleOK ? "" : "disabled"}>${m.busy ? "Checking…" : "Run the check"}</button>
        <button type="button" id="sc-stop" ${m.busy ? "" : "hidden"}>Stop</button>
        <span class="small muted" id="sc-msg" role="status">${ctx.sampleOK ? esc(m.msg || "") : "Checking needs Claude, which isn't available in this view."}</span></p>
      <div id="sc-out" aria-live="polite">${findingsHTML(r, ctx)}</div>
      ${appliedHTML(r, ctx)}
    </details></section>`;
  }

  function findingsHTML(r, ctx) {
    const m = st(r.id), f = m.findings; if (!f) return "";
    const applied = new Set((ctx.fixDoc?.edits || []).map(e => e.loc + "\u0000" + e.find));
    const items = (f.items || []).map((it, i) => ({ it, i })).filter(({ i }) => !m.dismissed.has(i));
    const card = ({ it, i }) => {
      const loc = String(it.loc || ""), here = locText(ctx.raw, loc), found = !!it.quote && here.includes(it.quote);
      const done = applied.has(loc + "\u0000" + it.quote);
      const can = ctx.isEditor && it.suggestion && it.quote && !done;
      return `<div class="finding k-${esc(it.kind)}">
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center"><span class="chip">${esc(KINDS[it.kind] || it.kind)}</span><span class="chip conf-${esc(it.confidence)}">${esc(it.confidence || "?")} confidence</span><span class="small muted">${esc(locLabel(ctx.raw, loc))}</span></div>
        ${it.quote ? `<p class="diff"><del>${esc(it.quote)}</del>${it.suggestion ? ` <ins>${esc(it.suggestion)}</ins>` : ""}</p>` : ""}
        <p>${esc(it.problem)}</p>
        ${it.evidence ? `<p class="small muted">Evidence: ${esc(it.evidence)}</p>` : ""}
        ${it.quote && !found && !done ? `<p class="small" style="color:var(--bad)">That exact wording wasn't found on this page, so applying it adds a correction note instead of replacing text.</p>` : ""}
        <p style="display:flex;gap:8px;flex-wrap:wrap">${done ? `<span class="ok small" style="font-weight:700">Applied</span>` : ""}
          ${can ? `<button type="button" data-scapply="${i}">Apply fix</button>` : ""}<button type="button" data-scdismiss="${i}">Dismiss</button></p></div>`;
    };
    const srcs = (f.sources || []).filter(s => /^https?:\/\//.test(s.url || ""));
    return `<h3 style="margin-top:20px">Findings</h3><p>${esc(f.overall || "")}</p>
      ${items.length ? items.map(card).join("") : `<p class="muted">No open issues${m.dismissed.size ? " (some dismissed)" : ""}.</p>`}
      ${(f.checked || []).filter(Boolean).length ? `<details><summary>Verified as correct (${f.checked.filter(Boolean).length})</summary><ul>${f.checked.filter(Boolean).map(c => `<li>${esc(c)}</li>`).join("")}</ul></details>` : ""}
      ${srcs.length ? `<p class="small"><b>Pages consulted:</b> ${srcs.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title || s.url)}</a>`).join(" · ")}</p>` : ""}
      <p class="small muted">Checks are done by an AI and can be wrong too. Confirm high-stakes fixes against the original before applying them.</p>`;
  }

  function appliedHTML(r, ctx) {
    const ed = ctx.fixDoc?.edits || []; if (!ed.length) return "";
    return `<h3 style="margin-top:22px">Applied corrections (${ed.length})</h3><ul class="applied">${ed.map(e => `<li><span class="chip">${esc(KINDS[e.kind] || e.kind)}</span> ${esc(locLabel(ctx.raw, e.loc))}: <del>${esc(e.find)}</del> → <ins>${esc(e.replace)}</ins>
      <span class="small muted">${esc(new Date(e.at).toLocaleDateString())}</span> ${ctx.isEditor ? `<button type="button" data-scundo="${esc(e.id)}">Undo</button>` : ""}</li>`).join("")}</ul>`;
  }

  async function run(r, ctx, ui) {
    const m = st(r.id);
    if (!m.kinds.length) { ui.msg("Choose at least one kind of check."); return; }
    let src = m.src.trim(), cut = false;
    if (src.length > MAXSRC) { src = src.slice(0, MAXSRC); cut = true; }
    const web = ctx.webOK && m.web;
    if (!src && !web) ui.msg("No source text and no web search, so Claude will check from memory only; findings will be marked lower confidence.");
    m.busy = true; m.ctrl = new AbortController(); ui.busy(true);
    try {
      const res = await ctx.sample.json(prompt(ctx.raw, src, m.kinds, web), { modelTier: "complex", webSearch: web, signal: m.ctrl.signal });
      m.findings = res && typeof res === "object" ? res : { overall: "The check returned no readable result.", items: [] };
      if (!Array.isArray(m.findings.items)) m.findings.items = [];
      m.dismissed = new Set();
      const mode = [src ? "pasted or uploaded source" + (cut ? " (first 60,000 characters)" : "") : "", web ? "web search" : "", !src && !web ? "Claude's knowledge only" : ""].filter(Boolean).join(" + ");
      ui.msg(`${m.findings.items.length} issue${m.findings.items.length === 1 ? "" : "s"} flagged.`);
      if (ctx.isEditor) await ctx.save({ lastScan: { at: Date.now(), mode, overall: String(m.findings.overall || "").slice(0, 400), flagged: m.findings.items.length } });
    } catch (e) {
      ui.msg(e?.name === "AbortError" ? "Stopped." : e?.code === "rate_limited" ? "Too many checks right now. Try again in a few minutes." : e?.code === "not_granted" ? "Checking isn't allowed in this view." : "The check didn't finish. Try again, or paste a shorter excerpt.");
    } finally { m.busy = false; m.ctrl = null; ui.busy(false); ui.refresh(); }
  }

  function applyFinding(r, ctx, i) {
    const it = st(r.id).findings?.items?.[i]; if (!it) return;
    const e = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), loc: String(it.loc || ""), find: String(it.quote || ""), replace: String(it.suggestion || ""),
      kind: String(it.kind || ""), problem: String(it.problem || "").slice(0, 600), confidence: String(it.confidence || ""), at: Date.now() };
    return ctx.save({ edits: [...(ctx.fixDoc?.edits || []), e] });
  }
  function undo(ctx, id) { return ctx.save({ edits: (ctx.fixDoc?.edits || []).filter(e => e.id !== id) }); }

  return { noun, describe, apply, panelHTML, findingsHTML, run, applyFinding, undo, readFile, st, MAXSRC, guideText, plain };
})();
