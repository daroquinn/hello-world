/* Family chart: an interactive pedigree (ancestor) chart plus a list of other relatives, stored as one answer.
   Value: { p: { "<n>": { n, b, bp, d, dp, s } }, rel: [ { n, r, b, d, s } ] }
   Slots use ahnentafel numbering: you are 1; the parents of person k are 2k and 2k+1. Up to 12 generations.
   Points (ongoing): 5 for each person named, 5 more once any date or place is filled in, 5 more for a story.
   Everything people type is escaped. */
window.FT = (() => {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const MAXN = 4096, NARROW = matchMedia("(max-width: 600px)"), PER = { name: 5, life: 5, story: 5 };
  const FIELDS = [["n", "Name (and nickname)"], ["b", "Born (date or year; 'about 1890' is fine)"], ["bp", "Birthplace"], ["d", "Died (leave blank if living)"], ["dp", "Place of death or burial"], ["s", "A story, memory or note"]];
  const RFIELDS = [["n", "Name"], ["r", "Relationship (sibling, child, partner, step-parent…)"], ["b", "Born"], ["d", "Died"], ["s", "A story or note"]];
  const st = {}; // per question: { root, sel }
  let api = null;
  const S = qid => st[qid] || (st[qid] = { root: 1, sel: 1 });
  const val = v => ({ p: v && typeof v.p === "object" && v.p ? v.p : {}, rel: Array.isArray(v?.rel) ? v.rel : [] });
  const has = x => typeof x === "string" && x.trim() !== "";
  const people = v => { const w = val(v); return [...Object.values(w.p), ...w.rel].filter(x => x && has(x.n)); };
  function points(v) {
    return people(v).reduce((n, x) => n + PER.name + (has(x.b) || has(x.bp) || has(x.d) || has(x.dp) ? PER.life : 0) + (has(x.s) ? PER.story : 0), 0);
  }
  const count = v => people(v).length;
  const answered = v => count(v) > 0;
  const gen = k => Math.floor(Math.log2(k));
  function role(k) {
    const g = gen(k);
    return g === 0 ? "You" : g === 1 ? "Parent" : g === 2 ? "Grandparent" : g === 3 ? "Great-grandparent" : `${g - 2}× great-grandparent`;
  }
  function label(w, k) {
    if (k === 1) return "You";
    const c = k >> 1, cn = w.p[c]?.n;
    return `${has(cn) ? cn.trim() : label(w, c)}'s parent ${k % 2 + 1}`;
  }
  const yrs = x => { const b = (x?.b || "").trim(), d = (x?.d || "").trim(); return b || d ? `${b || "?"}${d ? " – " + d : ""}` : ""; };
  function chart(q, v) {
    const w = val(v), s = S(q.id), cols = [], COLS = NARROW.matches ? 3 : 4;
    for (let c = 0; c < COLS; c++) {
      const first = s.root * 2 ** c; if (first >= MAXN) break;
      const boxes = [];
      for (let i = 0; i < 2 ** c; i++) {
        const k = first + i, x = w.p[k], named = has(x?.n);
        const more = c === COLS - 1 && k * 2 < MAXN;
        boxes.push(`<div class="ftb${named ? " on" : ""}${s.sel === k ? " sel" : ""}"><button type="button" data-ftsel="${q.id}" data-k="${k}" aria-pressed="${s.sel === k}">
          <span class="ftr">#${k} · ${esc(role(k))}</span><b>${named ? esc(x.n) : "+ Add"}</b><span class="fty">${esc(yrs(x))}</span></button>${more ? `<button type="button" class="ftmore" data-ftroot="${q.id}" data-k="${k}" aria-label="Show the parents of #${k}" title="Show their parents">→</button>` : ""}</div>`);
      }
      cols.push(`<div class="ftc">${boxes.join("")}</div>`);
    }
    const nav = s.root > 1 ? `<p class="ftnav"><button type="button" data-ftroot="${q.id}" data-k="${s.root >> 1}">← Back a generation</button> <button type="button" data-ftroot="${q.id}" data-k="1">Back to you</button> <span class="small muted">Showing from #${s.root}, ${esc(label(w, s.root))}</span></p>` : "";
    return `${nav}<div class="scroll ftwrap"><div class="ftg" style="--rows:${2 ** (COLS - 1)};--cols:${COLS}">${cols.join("")}</div></div>`;
  }
  function editor(q, v) {
    const w = val(v), k = S(q.id).sel, x = w.p[k] || {};
    return `<h4 style="margin:14px 0 6px">#${k}: ${esc(label(w, k))} <span class="small muted">(${esc(role(k))})</span></h4><div class="grid2">${FIELDS.map(([f, l]) => f === "s"
      ? `<label style="grid-column:1/-1">${l}<textarea data-ftf="${q.id}" data-f="${f}" style="min-height:70px">${esc(x[f])}</textarea></label>`
      : `<label>${l}<input type="text" data-ftf="${q.id}" data-f="${f}" value="${esc(x[f])}" autocomplete="off"></label>`).join("")}</div>
      <p class="ftnav" style="margin-top:8px">${k > 1 && k * 2 < MAXN && S(q.id).root !== k ? `<button type="button" data-ftroot="${q.id}" data-k="${k}">Show #${k}'s ancestors →</button>` : ""}${Object.values(x).some(has) ? `<button type="button" data-ftclear="${q.id}" data-k="${k}">Clear #${k}</button>` : ""}</p>`;
  }
  function relList(q, v) {
    const r = val(v).rel;
    if (!r.length) return `<p class="small muted">No other relatives yet.</p>`;
    return `<div class="scroll"><table class="stack"><thead><tr>${RFIELDS.map(([, l]) => `<th>${l.split(" (")[0]}</th>`).join("")}<th></th></tr></thead><tbody>${r.map((e, i) =>
      `<tr>${RFIELDS.map(([f]) => `<td>${esc(e[f])}</td>`).join("")}<td><button type="button" data-ftreldel="${q.id}" data-i="${i}">Delete</button></td></tr>`).join("")}</tbody></table></div>`;
  }
  const summary = v => { const n = count(v), p = points(v); return n ? `<b>${n}</b> ${n === 1 ? "person" : "people"} on your chart · <b>${p}</b> points so far` : "Add someone to start earning points: 5 for each name, 5 more for a date or place, 5 more for a story."; };
  function html(q, v) {
    return `<div class="q ftq" id="ft-${q.id}"><p>${q.prompt}</p><p class="small" id="ftp-${q.id}" aria-live="polite">${summary(v)}</p>
      <div id="ftc-${q.id}">${chart(q, v)}</div><div id="fte-${q.id}">${editor(q, v)}</div>
      <h4 style="margin:22px 0 6px">Other relatives</h4><p class="small muted" style="margin-top:0">Siblings, children, partners, aunts and uncles, step and adoptive family: anyone who isn't a direct ancestor.</p>
      <form data-ftrel="${q.id}" class="grid2">${RFIELDS.map(([f, l]) => f === "s" ? `<label style="grid-column:1/-1">${l}<textarea id="ftr-${q.id}-${f}" style="min-height:56px"></textarea></label>` : `<label>${l}<input type="text" id="ftr-${q.id}-${f}" autocomplete="off"></label>`).join("")}
        <p style="grid-column:1/-1;margin:4px 0 0"><button type="submit" class="pri">Add relative</button></p></form>
      <div id="ftl-${q.id}" style="margin-top:10px">${relList(q, v)}</div><p class="saved" data-saved="${q.id}"></p></div>`;
  }
  function fmt(q, v) {
    const w = val(v);
    const a = Object.entries(w.p).filter(([, x]) => has(x?.n)).sort((m, n) => m[0] - n[0]).map(([k, x]) => `#${k} ${x.n.trim()}${yrs(x) ? ` (${yrs(x)})` : ""}${has(x.bp) ? `, born ${x.bp.trim()}` : ""}${has(x.s) ? `: ${x.s.trim()}` : ""}`);
    const r = w.rel.filter(x => has(x?.n)).map(x => `${x.n.trim()}${has(x.r) ? ` (${x.r.trim()})` : ""}${yrs(x) ? ` ${yrs(x)}` : ""}${has(x.s) ? `: ${x.s.trim()}` : ""}`);
    return [a.length ? "Ancestors: " + a.join("; ") : "", r.length ? "Other relatives: " + r.join("; ") : ""].filter(Boolean).join(" | ");
  }
  /* api: { q(qid) -> question, get(qid) -> value, set(qid, value) } supplied by the app */
  function bind(a) {
    api = a;
    NARROW.addEventListener?.("change", () => document.querySelectorAll(".ftq").forEach(el => { const qid = el.id.slice(3), q = api.q(qid); if (q) document.getElementById("ftc-" + qid).innerHTML = chart(q, api.get(qid)); }));
    const redraw = (qid, part) => {
      const q = api.q(qid), v = api.get(qid); if (!q) return;
      const el = id => document.getElementById(id);
      if (el("ftp-" + qid)) el("ftp-" + qid).innerHTML = summary(v);
      if (part !== "editor-only" && el("ftc-" + qid)) el("ftc-" + qid).innerHTML = chart(q, v);
      if ((part === "all" || part === "editor-only") && el("fte-" + qid)) el("fte-" + qid).innerHTML = editor(q, v);
      if (part === "all" && el("ftl-" + qid)) el("ftl-" + qid).innerHTML = relList(q, v);
    };
    const copy = v => JSON.parse(JSON.stringify(val(v)));
    document.addEventListener("click", e => {
      const b = e.target.closest?.("[data-ftsel],[data-ftroot],[data-ftclear],[data-ftreldel]"); if (!b || !api) return;
      if (b.dataset.ftsel) { const qid = b.dataset.ftsel; S(qid).sel = +b.dataset.k; redraw(qid, "all");
        document.querySelector(`#fte-${qid} input`)?.focus({ preventScroll: true }); return; }
      if (b.dataset.ftroot) { const qid = b.dataset.ftroot, k = Math.max(1, +b.dataset.k); S(qid).root = k; S(qid).sel = k; redraw(qid, "all"); return; }
      if (b.dataset.ftclear) { const qid = b.dataset.ftclear, v = copy(api.get(qid)); delete v.p[b.dataset.k]; api.set(qid, v); redraw(qid, "all"); return; }
      if (b.dataset.ftreldel) { const qid = b.dataset.ftreldel, v = copy(api.get(qid)); v.rel.splice(+b.dataset.i, 1); api.set(qid, v); redraw(qid, "all"); }
    });
    document.addEventListener("input", e => {
      const t = e.target; if (!t.dataset?.ftf || !api) return;
      const qid = t.dataset.ftf, k = S(qid).sel, v = copy(api.get(qid));
      const x = { ...(v.p[k] || {}) }; x[t.dataset.f] = t.value.slice(0, t.dataset.f === "s" ? 4000 : 200);
      if (Object.values(x).some(has)) v.p[k] = x; else delete v.p[k];
      api.set(qid, v); redraw(qid, "chart");
    });
    document.addEventListener("submit", e => {
      const f = e.target.closest?.("[data-ftrel]"); if (!f || !api) return;
      e.preventDefault();
      const qid = f.dataset.ftrel, entry = {};
      for (const [k] of RFIELDS) { const el = document.getElementById(`ftr-${qid}-${k}`); entry[k] = el ? el.value.trim().slice(0, k === "s" ? 4000 : 200) : ""; }
      if (!has(entry.n)) { document.getElementById(`ftr-${qid}-n`)?.focus(); return; }
      const v = copy(api.get(qid)); v.rel = [...v.rel, entry].slice(0, 500); api.set(qid, v);
      for (const [k] of RFIELDS) { const el = document.getElementById(`ftr-${qid}-${k}`); if (el) el.value = ""; }
      redraw(qid, "all");
    });
  }
  return { html, fmt, answered, points, count, bind, label, role };
})();
