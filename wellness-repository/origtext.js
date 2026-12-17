/* "Original text, annotated" for every resource.
   - The reader supplies the original: pasted text, a .pdf/.txt/.md file, or photos of the pages, which Claude
     transcribes (figures described in brackets) and which stay viewable beside the text for their graphics.
     The copy is shared with the rescan panel and kept only in this browser (text in localStorage, photos in
     IndexedDB), never in the shared database. Nothing from the original works ships with the app.
   - Claude (sample capability) splits the guide into its ideas and maps each one to the paragraph and exact passage
     of the original it comes from, or marks it as the guide's own addition or as not found in the supplied text.
   - The viewer shows the original with numbered highlights; each idea links to its passage and back.
   Exposes window.Orig, used by app.js. */
window.Orig = (() => {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const TKEY = "mwd.v1.orig.", MKEY = "mwd.v1.origmap.";
  const HOW = {
    stated: ["From the original", "The original says this, in its own words or close to them."],
    inferred: ["Guide's reading", "The guide draws this out, simplifies it or generalises from what the original says."],
    added: ["Guide's own", "Framing, exercises or background the guide adds; not presented as coming from this work."],
    missing: ["Not found", "Presented as coming from this work, but not in the text supplied. It may be in a part you didn't supply, or it may be an error worth rescanning."]
  };
  const lsGet = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const lsSet = (k, v) => { try { v == null || v === "" ? localStorage.removeItem(k) : localStorage.setItem(k, v); return true; } catch { return false; } };
  const idb = (() => {
    let p;
    const open = () => p || (p = new Promise((ok, no) => { const r = indexedDB.open("mwd-orig", 1); r.onupgradeneeded = () => r.result.createObjectStore("photos"); r.onsuccess = () => ok(r.result); r.onerror = () => { p = null; no(r.error); }; }));
    const tx = async (mode, f) => { const d = await open(); return new Promise((ok, no) => { const t = d.transaction("photos", mode), r = f(t.objectStore("photos")); t.oncomplete = () => ok(r?.result); t.onerror = () => no(t.error); }); };
    return { get: id => tx("readonly", s => s.get(id)), set: (id, v) => tx("readwrite", s => s.put(v, id)), del: id => tx("readwrite", s => s.delete(id)) };
  })();
  const photos = {}; // per resource: {pageNumber: image Blob}
  async function loadPhotos(id) {
    if (photos[id]) return photos[id];
    try { const v = await idb.get(id); photos[id] = v && !Array.isArray(v) ? v : {}; } catch { photos[id] = {}; }
    return photos[id];
  }
  async function shrink(file) {
    try {
      const bm = await createImageBitmap(file, { imageOrientation: "from-image" });
      const k = Math.min(1, 1800 / Math.max(bm.width, bm.height)), c = document.createElement("canvas");
      c.width = Math.round(bm.width * k); c.height = Math.round(bm.height * k);
      c.getContext("2d").drawImage(bm, 0, 0, c.width, c.height);
      return await new Promise(ok => c.toBlob(b => ok(b || file), "image/jpeg", 0.85));
    } catch { return file; }
  }
  const TRANSCRIBE = `Transcribe all the text on this photographed page exactly as printed, in reading order.
- Put each paragraph on its own, with a blank line between paragraphs, and each heading on its own line.
- Join words hyphenated across line breaks; otherwise don't correct, modernise or summarise anything.
- For a table, write one row per line with the cells separated by " | ".
- For a figure, diagram, chart or picture, write [Figure: what it shows, including its title, labels and any text in it].
- Write [illegible] for words you can't read. Ignore anything that isn't part of the page (fingers, the desk, the facing page if it's cut off).
Reply with the transcription only.`;

  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return s.length + ":" + h.toString(36); };

  /* ---------- the reader's copy of the original ---------- */
  function text(id) {
    const m = window.Rescan.st(id);
    if (!m.origLoaded) { m.origLoaded = true; if (!m.src) m.src = lsGet(TKEY + id) || ""; }
    return m.src;
  }
  const timers = {};
  // Returns false if the browser refused to store it (e.g. storage full); the text still works for this visit.
  function remember(id, t, now) {
    const m = window.Rescan.st(id); m.src = t; m.origLoaded = true;
    clearTimeout(timers[id]);
    const save = () => lsSet(TKEY + id, t.slice(0, window.Rescan.MAXSRC));
    if (now) return save();
    timers[id] = setTimeout(save, 600); return true;
  }
  function forget(id) { const m = window.Rescan.st(id); m.src = ""; lsSet(TKEY + id, null); lsSet(MKEY + id, null); photos[id] = {}; idb.del(id).catch(() => {}); }

  async function fromPhotos(id, files, sample) {
    const s = run[id] || (run[id] = {});
    files = [...files].filter(f => /^image\//.test(f.type) || /\.(jpe?g|png|webp|gif|heic)$/i.test(f.name))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
    if (!files.length) { s.msg = "Those files aren't images."; refresh(); return; }
    const have = await loadPhotos(id), start = Math.max(0, ...[...text(id).matchAll(/— page (\d+) —/g)].map(m => +m[1]));
    let txt = text(id), done = 0, failed = 0;
    s.busy = true; s.kind = "photos"; s.ctrl = new AbortController(); s.msg = ""; refresh();
    try {
      for (const f of files) {
        const n = start + done + 1;
        s.msg = `Reading photo ${done + 1} of ${files.length} (page ${n})…`; refresh();
        const img = await shrink(f);
        let page = "";
        try { page = String((await sample(TRANSCRIBE, { images: [img], modelTier: "default", signal: s.ctrl.signal }))?.text || "").trim(); }
        catch (e) { if (e?.name === "AbortError" || e?.code === "rate_limited" || e?.code === "not_granted") throw e; failed++; page = "[This page couldn't be read. Try a sharper photo.]"; }
        have[n] = img; done++;
        txt = (txt ? txt.replace(/\s+$/, "") + "\n\n" : "") + `— page ${n} —\n` + page + "\n";
        remember(id, txt, true);
        try { await idb.set(id, have); } catch {}
        if (cur?.r.id === id) refresh();
      }
      s.msg = `${done} page${done === 1 ? "" : "s"} transcribed${failed ? `, ${failed} couldn't be read` : ""}. Check the transcription against your photos; then trace the guide's ideas.`;
    } catch (e) {
      s.msg = (e?.name === "AbortError" ? "Stopped" : e?.code === "rate_limited" ? "Too many requests right now; try the rest in a few minutes" : e?.code === "not_granted" ? "Reading photos isn't allowed in this view" : "Reading the photos didn't finish") + (done ? ` after ${done} page${done === 1 ? "" : "s"}.` : ".");
    } finally { s.busy = false; s.ctrl = null; refresh(); cur?.onChange?.(); }
  }
  function map(id) {
    const t = text(id); if (!t) return null;
    try { const mp = JSON.parse(lsGet(MKEY + id) || "null"); return mp && mp.h === hash(t.slice(0, window.Rescan.MAXSRC)) ? mp : null; } catch { return null; }
  }

  /* ---------- paragraphs, with PDF page markers ---------- */
  function paras(src) {
    const out = []; let page = null;
    for (let b of src.slice(0, window.Rescan.MAXSRC).replace(/\r/g, "").split(/\n\s*\n/)) {
      const pm = b.match(/^\s*— page (\d+) —\s*/);
      if (pm) { page = +pm[1]; b = b.slice(pm[0].length); }
      b = b.replace(/\s+/g, " ").trim(); if (!b) continue;
      while (b.length > 1400) {
        let cut = b.lastIndexOf(". ", 1000); if (cut < 400) cut = b.indexOf(" ", 1000); if (cut < 0) break;
        out.push({ t: b.slice(0, cut + 1).trim(), page }); b = b.slice(cut + 1).trim();
      }
      out.push({ t: b, page });
    }
    return out;
  }
  const pLabel = (P, n) => `¶${n}` + (P[n - 1]?.page ? ` · p. ${P[n - 1].page}` : "");

  // Find a quoted passage in a paragraph, tolerating case, punctuation, quotes and spacing.
  function locate(q, t) {
    const w = String(q || "").match(/[\p{L}\p{N}]+/gu); if (!w?.length) return null;
    const tryW = ws => { const m = new RegExp(ws.map(reEsc).join("[^\\p{L}\\p{N}]+"), "iu").exec(t); return m ? [m.index, m.index + m[0].length] : null; };
    return tryW(w) || (w.length > 8 ? tryW(w.slice(0, 8)) || tryW(w.slice(-8)) : null);
  }

  /* ---------- asking Claude ---------- */
  function prompt(r, P) {
    return `You are annotating ${window.Rescan.describe(r)} (below, "the guide") against the original work, so a reader can see where each idea in the guide comes from.

GUIDE (location labels in brackets):
${window.Rescan.guideText(r)}

ORIGINAL TEXT, in numbered paragraphs (may be partial):
${P.map((p, i) => `[${i + 1}]${p.page ? ` (page ${p.page})` : ""} ${p.t}`).join("\n")}

Task: break the guide's [summary] and each part [s0], [s1], … into its distinct ideas: claims, findings, definitions, numbers, recommendations, examples and attributions. ${r.cat === "academic" ? "Skip comprehension questions, exercise instructions, the [title] and the [src…] list unless they assert something about the work." : "Include each part's steps, instructions and examples, since these usually come from the original handout; trace a question prompt ([q:…]) under the part it belongs to. Skip the [title] and the [src…] list."} For each idea give:
- "loc": the guide location label ("summary", "s0", "s1", …)
- "guide": a phrase copied exactly from the guide at that location that expresses the idea (at most 15 words)
- "idea": the idea in at most 15 plain words
- "paras": the numbers of the original's paragraphs it comes from, most relevant first ([] if none)
- "quote": the shortest passage copied exactly, character for character, from the first of those paragraphs that supports it (at most 40 words; "" if none)
- "how": "stated" if the original says it, in its own words or close to them; "inferred" if the guide draws out, simplifies or generalises what the original says; "added" if it is the guide's own framing, exercise or background from elsewhere and isn't presented as coming from this work; "missing" if the guide presents it as coming from this work but the supplied text doesn't contain it
- "note": at most 25 words on any difference between the guide and the original, or ""

Rules: never invent paragraph numbers or quotes; only quote text that appears in the ORIGINAL TEXT. List ideas in guide order. At most 80 ideas.

Reply with JSON only, in this shape:
{"overview":"one or two sentences on how closely the guide follows the original","coverage":"one sentence on which parts of the original the guide covers or leaves out","ideas":[{"loc":"s0","guide":"","idea":"","paras":[1],"quote":"","how":"stated","note":""}]}`;
  }
  // A question location ("q:id") is filed under the part that holds the question.
  function qLoc(r, loc) {
    const id = loc.startsWith("q:") ? loc.slice(2) : null;
    const i = id ? r.sections.findIndex(s => (s.qs || []).some(q => q.id === id)) : -1;
    return i >= 0 ? "s" + i : "summary";
  }
  function clean(res, P, r) {
    const str = (v, n) => String(v ?? "").slice(0, n);
    const locs = new Set(["summary", "title", ...r.sections.map((_, i) => "s" + i)]);
    const ideas = (Array.isArray(res?.ideas) ? res.ideas : []).slice(0, 80).map(x => ({
      loc: locs.has(String(x?.loc)) ? String(x.loc) : qLoc(r, String(x?.loc || "")), guide: str(x?.guide, 200), idea: str(x?.idea, 200), quote: str(x?.quote, 400), note: str(x?.note, 300),
      how: HOW[x?.how] ? x.how : "inferred",
      paras: (Array.isArray(x?.paras) ? x.paras : []).map(Number).filter(n => Number.isInteger(n) && n >= 1 && n <= P.length).slice(0, 6)
    }));
    return { overview: str(res?.overview, 500), coverage: str(res?.coverage, 400), ideas };
  }
  const run = {}; // per resource: {busy, ctrl, msg}
  async function annotate(r, sample) {
    const t = text(r.id).slice(0, window.Rescan.MAXSRC), P = paras(t), s = run[r.id] || (run[r.id] = {});
    if (!P.length) { s.msg = "Add the original text first."; return; }
    s.busy = true; s.kind = "trace"; s.msg = ""; s.ctrl = new AbortController(); refresh();
    try {
      const res = await sample.json(prompt(r, P), { modelTier: "complex", signal: s.ctrl.signal });
      const mp = { ...clean(res, P, r), h: hash(t), at: Date.now() };
      if (!lsSet(MKEY + r.id, JSON.stringify(mp))) s.mem = mp;
      s.msg = `${mp.ideas.length} idea${mp.ideas.length === 1 ? "" : "s"} traced.`;
    } catch (e) {
      s.msg = e?.name === "AbortError" ? "Stopped." : e?.code === "rate_limited" ? "Too many requests right now. Try again in a few minutes." : e?.code === "not_granted" ? "Annotating isn't allowed in this view." : "Annotating didn't finish. Try again, or use a shorter excerpt.";
    } finally { s.busy = false; s.ctrl = null; refresh(); cur?.onChange?.(); }
  }
  const mapOf = id => map(id) || (run[id]?.mem && run[id].mem.h === hash(text(id).slice(0, window.Rescan.MAXSRC)) ? run[id].mem : null);

  /* ---------- trace line under each part of the guide ---------- */
  function traceHTML(r, loc) {
    const mp = mapOf(r.id); if (!mp) return "";
    const P = paras(text(r.id)), mine = mp.ideas.map((x, i) => ({ ...x, n: i + 1 })).filter(x => x.loc === loc);
    if (!mine.length) return "";
    const ps = [...new Set(mine.flatMap(x => x.how === "added" || x.how === "missing" ? [] : x.paras))].sort((a, b) => a - b);
    const added = mine.filter(x => x.how === "added").length, miss = mine.filter(x => x.how === "missing").length;
    return `<p class="og-trace small"><span class="muted">In the original:</span> ${ps.length ? ps.map(p => `<button type="button" class="og-pchip" data-ogopen="${p}" aria-label="Open the original at paragraph ${p}">${esc(pLabel(P, p))}</button>`).join(" ") : `<span class="muted">no passage</span>`}${added ? ` <span class="og-k h-added">${added} added by the guide</span>` : ""}${miss ? ` <button type="button" class="og-k h-missing" data-ogopen="i${mine.find(x => x.how === "missing").n}">${miss} not found</button>` : ""}</p>`;
  }

  /* ---------- the viewer ---------- */
  let cur = null; // {r, onChange, sample, imagesOK}
  const E = { sample: null, imagesOK: false };
  function env(o) { Object.assign(E, o); if (cur) { Object.assign(cur, E); refresh(); } }
  function dlg() {
    let d = document.getElementById("orig");
    if (!d) {
      d = document.createElement("dialog"); d.id = "orig"; d.className = "orig"; d.setAttribute("aria-labelledby", "og-h");
      document.body.appendChild(d);
      d.addEventListener("click", onClick); d.addEventListener("input", onInput); d.addEventListener("change", onFile);
      d.addEventListener("close", () => { document.body.style.overflow = ""; cur?.onChange?.(); });
    }
    return d;
  }
  function open(r, opts, target) {
    cur = { r, ...opts, ...E };
    const d = dlg(); d.className = `orig t${r.theme}`; refresh();
    if (!photos[r.id]) loadPhotos(r.id).then(() => { if (cur?.r.id === r.id) refresh(); });
    if (!d.open) { d.showModal(); document.body.style.overflow = "hidden"; }
    if (target) setTimeout(() => go(target), 30);
    else d.querySelector(".og-body")?.scrollTo?.(0, 0);
  }
  const sectionName = (r, loc) => loc === "summary" ? "Summary" : loc === "title" ? "Title" : `Part ${+loc.slice(1) + 1}${r.sections[+loc.slice(1)]?.h ? ": " + window.Rescan.plain(r.sections[+loc.slice(1)].h).replace(/^Part \d+ · /, "") : ""}`;

  function refresh() {
    const d = document.getElementById("orig"); if (!d || !cur) return;
    const { r, sample } = cur, t = text(r.id), P = paras(t), mp = mapOf(r.id), s = run[r.id] || {};
    const head = `<div class="og-head"><div><p class="small og-kicker">Original text, annotated</p><h2 id="og-h">${esc(r.adapted?.title || r.sources?.[0]?.cite || r.title)}</h2>
      <p class="small">Guide: ${esc(r.title)}</p></div><button type="button" class="og-x" data-ogclose aria-label="Close">Close</button></div>`;
    const setup = `<div class="og-setup">
      <p>${t ? "Replace or edit your copy of the original below." : "The app doesn't include the original works. Paste the text of the original, or load a PDF or text file, and it appears here with every idea in the guide traced to the passage it comes from."}</p>
      ${r.sources?.length ? `<p class="small muted">Where to find it: ${esc(r.sources[0].cite)} — ${esc(r.sources[0].find)}</p>` : ""}
      <label class="f" for="og-src">Original text</label>
      <textarea id="og-src" style="min-height:${t ? 120 : 220}px" placeholder="Paste the original here.">${esc(t)}</textarea>
      <p class="small" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:8px">${cur.imagesOK ? `<label class="btn pri" for="og-photos">Load photos of the pages</label><input type="file" id="og-photos" accept="image/*" multiple style="position:absolute;opacity:0;width:1px;height:1px" ${s.busy ? "disabled" : ""}>` : ""}<label class="btn" for="og-file">Load a PDF or text file</label><input type="file" id="og-file" accept=".pdf,.txt,.md,application/pdf,text/plain" style="position:absolute;opacity:0;width:1px;height:1px">
        <span id="og-filemsg" class="muted" role="status">${t ? `${t.length.toLocaleString()} characters${t.length > window.Rescan.MAXSRC ? " (the first 60,000 are used)" : ""}` : ""}</span></p>
      ${cur.imagesOK ? `<p class="small muted">Photos are read in file-name order, one page each, and added after any text already here${t ? ` (numbered on from the pages already here)` : ""}. Claude transcribes the text and describes figures in [brackets]; your photos stay viewable beside each page.</p>` : ""}
      ${s.busy && !t ? `<p><span class="small" role="status">${esc(s.msg || "")}</span> <button type="button" data-ogstop>Stop</button></p>` : !t && s.msg ? `<p class="small" role="status">${esc(s.msg)}</p>` : ""}
      <p class="small muted">Your copy stays in this browser only; it isn't added to the shared library. It's the same text the rescan check uses.</p>
      ${t ? `<p><button type="button" data-ogforget>Forget this copy</button></p>` : ""}</div>`;
    let body;
    if (!t) body = `<div class="og-one">${setup}</div>`;
    else {
      const ideas = (mp?.ideas || []).map((x, i) => ({ ...x, n: i + 1 }));
      // highlight ranges per paragraph
      const R = {}, atStart = {};
      for (const x of ideas) {
        if (!x.paras.length || x.how === "added") continue;
        let hit = null, at = x.paras[0];
        for (const p of x.paras) { const g = locate(x.quote, P[p - 1].t); if (g) { hit = g; at = p; break; } }
        if (!hit && x.quote) for (let p = 1; p <= P.length && !hit; p++) { const g = locate(x.quote, P[p - 1].t); if (g) { hit = g; at = p; } }
        x.at = at;
        if (hit) (R[at] ||= []).push({ a: hit[0], b: hit[1], ns: [x.n], how: x.how }); else (atStart[at] ||= []).push(x);
      }
      const badge = x => `<button type="button" class="og-b h-${x.how}" data-ogi="${x.n}" aria-label="Idea ${x.n} in the guide">${x.n}</button>`;
      const parasHTML = P.map((p, i) => {
        const n = i + 1, rs = (R[n] || []).sort((a, b) => a.a - b.a), merged = [];
        for (const g of rs) { const last = merged[merged.length - 1]; if (last && g.a < last.b) { last.b = Math.max(last.b, g.b); last.ns.push(...g.ns); } else merged.push({ ...g, ns: [...g.ns] }); }
        let h = "", pos = 0;
        for (const g of merged) h += esc(p.t.slice(pos, g.a)) + `<mark class="og-m h-${g.how}" data-ogm=" ${g.ns.join(" ")} ">${esc(p.t.slice(g.a, g.b))}</mark>` + g.ns.map(k => badge(ideas[k - 1])).join("") + (pos = g.b, "");
        h += esc(p.t.slice(pos));
        const pre = (atStart[n] || []);
        const newPage = p.page && p.page !== P[i - 1]?.page;
        const ph = newPage && (photos[r.id] || {})[p.page];
        return `${newPage ? `<p class="og-page">Page ${p.page}${ph ? ` <button type="button" class="og-pchip" data-ogphoto="${p.page}" aria-expanded="false">Show photo</button>` : ""}</p><div class="og-photo" id="og-ph${p.page}" hidden></div>` : ""}<p class="og-p${pre.length ? " og-near" : ""}" id="og-p${n}" ${pre.length ? `data-ogm=" ${pre.map(x => x.n).join(" ")} "` : ""}><span class="og-pn">${n}</span>${pre.map(badge).join("")}${h}</p>`;
      }).join("");
      const groups = []; for (const x of ideas) { const g = groups[groups.length - 1]; if (g?.loc === x.loc) g.items.push(x); else groups.push({ loc: x.loc, items: [x] }); }
      const counts = Object.keys(HOW).map(k => [k, ideas.filter(x => x.how === k).length]).filter(([, c]) => c);
      const list = !mp ? `<div class="og-cta"><p>${sample ? "Ask Claude to trace each idea in the guide to the passage of the original it comes from." : "Tracing ideas needs Claude, which isn't available in this view. You can still read the original here."}</p></div>`
        : `${mp.overview ? `<p>${esc(mp.overview)}</p>` : ""}${mp.coverage ? `<p class="small muted">${esc(mp.coverage)}</p>` : ""}
        <ul class="og-legend small">${counts.map(([k, c]) => `<li><span class="og-sw h-${k}"></span><b>${esc(HOW[k][0])}</b> (${c}): ${esc(HOW[k][1])}</li>`).join("")}</ul>
        ${groups.map(g => `<h3>${esc(sectionName(r, g.loc))}</h3><ol class="og-list">${g.items.map(x => `<li id="og-i${x.n}" class="h-${x.how}"><span class="og-n h-${x.how}">${x.n}</span><div>
          ${x.guide ? `<p class="og-g">“${esc(x.guide)}”</p>` : ""}${x.idea ? `<p class="small">${esc(x.idea)}</p>` : ""}
          <p class="small"><span class="og-k h-${x.how}">${esc(HOW[x.how][0])}</span>${x.how !== "added" && x.at ? ` <button type="button" class="og-pchip" data-ogp="${x.at}" data-ogfrom="${x.n}">${esc(pLabel(P, x.at))}</button>` : ""}${x.paras.filter(p => p !== x.at).map(p => ` <button type="button" class="og-pchip" data-ogp="${p}" data-ogfrom="${x.n}">${esc(pLabel(P, p))}</button>`).join("")}</p>
          ${x.note ? `<p class="small muted">${esc(x.note)}</p>` : ""}</div></li>`).join("")}</ol>`).join("")}
        <p class="small muted">Traced by an AI on ${esc(new Date(mp.at).toLocaleDateString())}; it can misplace an idea. "Not found" items are worth a rescan.</p>`;
      body = `<div class="og-cols">
        <section class="og-ideas" aria-label="Where each idea comes from"><h3 class="og-sub">Where each idea comes from</h3>
          <p style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><button type="button" class="pri" data-ogrun ${sample && !s.busy ? "" : "disabled"}>${s.busy ? (s.kind === "photos" ? "Reading your photos…" : "Tracing… this can take a minute") : mp ? "Trace again" : "Trace the guide's ideas"}</button>
            ${s.busy ? `<button type="button" data-ogstop>Stop</button>` : ""}<span class="small muted" role="status">${esc(s.msg || "")}</span></p>
          ${list}</section>
        <section class="og-text" aria-label="Original text"><h3 class="og-sub">Original text <span class="small muted">(${P.length} paragraphs)</span></h3>${parasHTML}
          <details class="og-edit"><summary>Change or forget this copy</summary>${setup}</details></section></div>`;
    }
    const sy = d.querySelector(".og-ideas")?.scrollTop, ty = d.querySelector(".og-text")?.scrollTop, by = d.querySelector(".og-body")?.scrollTop;
    const focusId = d.contains(document.activeElement) ? document.activeElement.id : null;
    d.innerHTML = head + `<div class="og-body">${body}</div>`;
    if (sy != null && d.querySelector(".og-ideas")) d.querySelector(".og-ideas").scrollTop = sy;
    if (ty != null && d.querySelector(".og-text")) d.querySelector(".og-text").scrollTop = ty;
    if (by != null) d.querySelector(".og-body").scrollTop = by;
    if (focusId && document.getElementById(focusId)) document.getElementById(focusId).focus();
  }

  function flash(el) { if (!el) return; el.classList.remove("og-flash"); void el.offsetWidth; el.classList.add("og-flash"); }
  function go(target) {
    const d = document.getElementById("orig"); if (!d) return;
    const smooth = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    let el;
    if (String(target).startsWith("i")) el = d.querySelector("#og-i" + String(target).slice(1));
    else el = d.querySelector("#og-p" + target);
    if (!el) return;
    el.scrollIntoView({ behavior: smooth, block: "center" }); flash(el);
  }
  function onClick(e) {
    const d = e.currentTarget;
    if (e.target === d) { d.close(); return; } // backdrop
    const b = e.target.closest("button"); if (!b || !cur) return;
    if (b.hasAttribute("data-ogclose")) { d.close(); return; }
    if (b.hasAttribute("data-ogrun")) { annotate(cur.r, cur.sample); return; }
    if (b.hasAttribute("data-ogstop")) { run[cur.r.id]?.ctrl?.abort(); return; }
    if (b.hasAttribute("data-ogforget")) {
      if (b.dataset.armed !== "1") { b.dataset.armed = "1"; b.textContent = "Click again to forget it on this device"; return; }
      forget(cur.r.id); refresh(); cur.onChange?.(); return;
    }
    if (b.dataset.ogi) { go("i" + b.dataset.ogi); return; }
    if (b.dataset.ogphoto) {
      const n = +b.dataset.ogphoto, box = d.querySelector("#og-ph" + n), blob = (photos[cur.r.id] || {})[n]; if (!box || !blob) return;
      const show = box.hidden; box.hidden = !show; b.setAttribute("aria-expanded", String(show)); b.textContent = show ? "Hide photo" : "Show photo";
      if (show && !box.firstChild) { const img = new Image(); img.alt = `Your photo of page ${n}`; img.src = URL.createObjectURL(blob); box.appendChild(img); }
      return;
    }
    if (b.dataset.ogp) {
      const n = b.dataset.ogfrom, p = d.querySelector("#og-p" + b.dataset.ogp);
      const m = n && p?.querySelector(`[data-ogm~="${n}"]`);
      const smooth = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
      const el = m || p; if (el) { el.scrollIntoView({ behavior: smooth, block: "center" }); flash(el); }
    }
  }
  function onInput(e) {
    if (e.target.id !== "og-src" || !cur) return;
    const ok = remember(cur.r.id, e.target.value);
    const msg = document.getElementById("og-filemsg"); if (msg) msg.textContent = ok ? `${e.target.value.length.toLocaleString()} characters` : "Couldn't store it in this browser; it will work until you leave.";
    clearTimeout(timers["r" + cur.r.id]); timers["r" + cur.r.id] = setTimeout(() => { if (document.activeElement?.id !== "og-src") refresh(); }, 50);
  }
  async function onFile(e) {
    const t = e.target;
    if (t.id === "og-photos" && t.files?.length && cur) { const files = [...t.files]; t.value = ""; fromPhotos(cur.r.id, files, cur.sample); return; }
    if (t.id !== "og-file" || !t.files?.[0] || !cur) return;
    const id = cur.r.id, say = x => { const m = document.getElementById("og-filemsg"); if (m) m.textContent = x; };
    try {
      const txt = await window.Rescan.readFile(t.files[0], say);
      if (!remember(id, txt, true)) say("Couldn't store it in this browser; it will work until you leave.");
      if (cur?.r.id === id) refresh();
    } catch (err) { say(err?.message && err.message !== "load" ? err.message : "Couldn't read that file. Paste the text instead."); }
    t.value = "";
  }
  // Text typed in the textarea is shown once the field loses focus.
  document.addEventListener("focusout", e => { if (e.target?.id === "og-src") setTimeout(refresh, 0); });

  return { open, env, refresh, traceHTML, text, remember, hasMap: id => !!mapOf(id) };
})();
