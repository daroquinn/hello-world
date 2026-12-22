/* Wellness hub: app logic.
   Data: window.LIB (curated, static) + shared "resources" collection in the artifact db (community).
   Responses: db collection data/users/<uid>/<resourceId>, mirrored to localStorage as a cache. */
{
const THEMES = {
  A: { name: "Motivational interviewing", blurb: "Talking about change in a way that draws out your own reasons: OARS, change talk, rulers." },
  B: { name: "Metacognition", blurb: "Thinking about thinking: spotting thinking traps, reframing, and changing how you relate to worry." },
  C: { name: "Self-compassion", blurb: "Kristin Neff's model and practices for meeting difficulty with kindness, both tender and fierce." },
  D: { name: "Harm reduction", blurb: "Practical, evidence-based ways to reduce the risks of alcohol and drug use, ride out cravings and cut back at your own pace, whatever your goal." },
  E: { name: "Sleep & mental hygiene", blurb: "Evidence-graded habits for sleep, breathing, food and movement, plus body-based skills for getting through intense moments: the everyday care of a nervous system." },
  F: { name: "Values, ethics & meaning", blurb: "What matters to you and why: logotherapy and existential therapy, values clarification, and everyday ethics." },
  G: { name: "Learning & attention", blurb: "How learning works and how to work with your attention: study techniques rated by the evidence, mindset about ability, and strategies for learning and attention difficulties." },
  H: { name: "Family & legacy", blurb: "Gathering and keeping family stories: oral history interviewing, consent and preservation, family folklore, and what you want to pass on." },
  I: { name: "Home & domestic care", blurb: "Keeping a household running: kitchen stocking and food storage, cleaning and upkeep, laundry and clothing, safe use of household chemicals, housing, and the small admin that makes everyday life easier." },
  J: { name: "Nutrition & dietetics", blurb: "What you eat and what's in it: choosing and cooking food, packed lunches, label claims and date codes, food safety and traceability, and eating well on a budget." },
  K: { name: "Personal finance", blurb: "Looking after your money: spending and saving, net worth, credit, debt and borrowing, fraud and identity theft, and the records and filing that go with them." }
};
const CATS = { academic: "Academic resource", worksheet: "Therapy worksheet", reference: "Reference sheet / backgrounder", selfcare: "Self-care & bioregulation" };
const LEVELS = { 1: "Preparatory", 2: "Intro", 3: "Advanced" };
const EVS = { strong: "Strong", moderate: "Moderate", emerging: "Emerging", foundational: "Theory or practice" };
const LS = "mwd.v1.";

const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const lsGet = (k, d) => { try { const v = localStorage.getItem(LS + k); return v ? JSON.parse(v) : d; } catch { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(LS + k, JSON.stringify(v)); } catch {} };

const S = {
  resp: lsGet("resp", {}),       // { [rid]: {answers:{}, done:bool, updated:number} }
  community: [],                 // normalised community resources
  db: null, uid: null, cloud: false, canWrite: null,
  q: "",
  filters: lsGet("filters", { theme: [], cat: [], level: [], ev: [], skipDone: true, community: true }),
  weekShift: lsGet("weekShift", {}),
  fixes: {}, fixesReady: false, sample: null, webOK: false, isEditor: false,
  lastDraw: null
};

/* ---------- resources ---------- */
/* Curated entries may use ev: "practice" for skills worksheets; show those under "Theory or practice". */
window.LIB.forEach(r => { if (!EVS[r.ev]) r.ev = "foundational"; });
const rawAll = () => [...window.LIB, ...S.community];
let patchCache = new Map();
const all = () => rawAll().map(r => {
  const ed = S.fixes[r.id]?.edits; if (!ed?.length) return r;
  const k = r.id + JSON.stringify(ed).length + ":" + ed.map(e => e.id).join(",");
  if (!patchCache.has(k)) patchCache.set(k, window.Rescan.apply(r, ed));
  return patchCache.get(k);
});
const byId = id => all().find(r => r.id === id);
const qsOf = r => r.sections.flatMap(s => s.qs || []);
const answered = (r, a) => qsOf(r).filter(q => q.type !== "pacer").filter(q => q.type === "tree" ? window.FT.answered(a?.[q.id]) : window.QT.answered(q, a?.[q.id])).length;
/* Ongoing family chart: points per person entered (see familytree.js). */
const chartPts = (r, a) => qsOf(r).filter(q => q.type === "tree").reduce((n, q) => n + window.FT.points(a?.[q.id]), 0);
const chartPeople = (r, a) => qsOf(r).filter(q => q.type === "tree").reduce((n, q) => n + window.FT.count(a?.[q.id]), 0);
const isDone = id => !!S.resp[id]?.done;
const lvBars = n => `<span class="lv" aria-label="${LEVELS[n]}">${[1,2,3].map(i => `<i class="${i <= n ? "on" : ""}"></i>`).join("")}</span>`;

/* Community resource from db → same shape as curated, with every string escaped at render. */
function parseCommunity(id, d) {
  const sections = []; let cur = null;
  for (const raw of String(d.body || "").split("\n")) {
    const line = raw.trimEnd();
    if (line.startsWith("## ")) { cur = { h: line.slice(3), text: [], qs: [] }; sections.push(cur); continue; }
    if (!cur) { cur = { h: "", text: [], qs: [] }; sections.push(cur); }
    if (line.startsWith("?? ")) {
      const parts = line.slice(3).split("|").map(s => s.trim()).filter(Boolean);
      const opts = parts.slice(1); const ans = opts.findIndex(o => o.startsWith("*"));
      cur.qs.push({ id: "q" + sections.length + "_" + cur.qs.length, type: "mc", prompt: parts[0] || "Question", options: opts.map(o => o.replace(/^\*/, "")), answer: ans < 0 ? 0 : ans, explain: "" });
    } else if (line.startsWith("? ")) {
      cur.qs.push({ id: "q" + sections.length + "_" + cur.qs.length, type: "text", prompt: line.slice(2) });
    } else cur.text.push(line);
  }
  const lines = s => String(s || "").split("\n").map(l => l.split("|").map(x => x.trim())).filter(p => p[0]);
  return {
    id: "u-" + id, docId: id, community: true,
    theme: THEMES[d.theme] ? d.theme : "A", cat: CATS[d.cat] ? d.cat : "worksheet",
    level: [1,2,3].includes(+d.level) ? +d.level : 1, ev: EVS[d.ev] ? d.ev : "foundational",
    mins: +d.mins || 15, format: "Community resource", title: String(d.title || "Untitled"), summary: String(d.summary || ""),
    sections: sections.map(s => ({
      h: s.h,
      body: s.text.join("\n").split(/\n{2,}/).map(p => p.trim()).filter(Boolean).map(p => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`).join(""),
      qs: s.qs.map(q => ({ ...q, prompt: q.prompt, options: q.options })), plain: true
    })),
    related: [], sources: lines(d.sources).map(p => ({ cite: p[0], find: p[1] || "" })), similar: lines(d.similar).map(p => ({ name: p[0], where: p[1] || "" }))
  };
}

/* ---------- storage ---------- */
const pending = {}, timers = {};
function touch(rid) {
  const r = S.resp[rid] || (S.resp[rid] = { answers: {}, done: false });
  r.updated = Date.now();
  const day = new Date().toLocaleDateString("en-CA");
  tsCache = null;
  if (!(r.days || []).includes(day)) r.days = [...(r.days || []), day].slice(-400);
  queueMicrotask(() => lsSet("resp", S.resp)); // after the caller has changed the record
  clearTimeout(timers[rid]);
  timers[rid] = setTimeout(() => push(rid), 700);
  return r;
}
function push(rid) {
  if (!S.cloud) return;
  const body = JSON.parse(JSON.stringify(S.resp[rid]));
  pending[rid] = (pending[rid] || Promise.resolve())
    .then(() => S.db.collection("data/users/" + S.uid).doc(rid).set(body))
    .then(() => { setSync("Saved to your private cloud journal."); queueDigest(); })
    .catch(e => setSync(e?.code === "quota_exceeded" ? "Cloud storage is full; answers are kept on this device." : "Couldn't reach cloud storage; answers are kept on this device for now."));
}
function setSync(t) { $("sync").textContent = t; }

/* ---------- Claude check-ins: a private digest for the scheduled check-in, and the notes it leaves ----------
   data/users/<uid>/claude/digest/latest : recent answers with their questions, written by this page
   data/users/<uid>/claude/notes/<id>    : notes the check-in writes; this page shows them and marks them seen
   data/users/<uid>/claude/settings/prefs: { paused } — the check-in does nothing while paused */
const CL = uid => "data/users/" + uid + "/claude";
function fmtAns(q, v) {
  if (v == null || v === "") return "";
  if (q.type === "tree") return window.FT.fmt(q, v);
  const o = q.options || [];
  if ((q.type === "mc" || q.type === "choice") && typeof v === "number") return o[v] ?? String(v);
  if (q.type === "checks" && Array.isArray(v)) return v.map(i => o[i] ?? i).join("; ");
  if (q.type === "grid" && v && typeof v === "object") return Object.entries(v).map(([r, c]) => `${(q.rows || [])[r] ?? r}: ${(q.cols || [])[c] ?? c}`).join("; ");
  if (typeof v === "object") return JSON.stringify(v);
  return String(v);
}
function buildDigest() {
  const since = Date.now() - 45 * 864e5, items = [];
  for (const [rid, rec] of Object.entries(S.resp)) {
    if (!rec || (rec.updated || 0) < since) continue;
    const r = byId(rid); if (!r) continue;
    const qa = [];
    for (const sec of r.sections || []) for (const q of sec.qs || []) {
      const a = fmtAns(q, rec.answers?.[q.id]); if (!a) continue;
      qa.push({ q: String(q.prompt || "").slice(0, 300), type: q.type, a: a.slice(0, 800) });
    }
    items.push({ id: rid, title: r.title, theme: r.theme, level: r.level, done: !!rec.done, doneAt: rec.doneAt || null, updated: rec.updated || null, days: (rec.days || []).slice(-30), qa });
  }
  items.sort((a, b) => (b.updated || 0) - (a.updated || 0));
  let mix = []; try { mix = weekMix().items.map(r => ({ id: r.id, title: r.title, theme: r.theme, done: isDone(r.id) })); } catch {}
  const themes = Object.keys(THEMES).map(k => ({ theme: k, name: THEMES[k].name, points: themeScore(k), intro: levelOpen(k, 2), advanced: levelOpen(k, 3) }));
  const goals = goalList().filter(g => !g.done || (g.at || 0) > Date.now() - 14 * 864e5).map(g => ({ id: g.id, title: String(g.t || "").slice(0, 300), theme: g.th, due: g.due || null, timeSensitive: !!g.soon, done: !!g.done, doneAt: g.at || null,
    steps: (g.steps || []).map(x => ({ t: String(x.t || "").slice(0, 200), done: !!x.done })), note: String(g.note || "").slice(0, 500) }));
  return { written: new Date().toISOString(), tz: Intl.DateTimeFormat().resolvedOptions().timeZone, items: items.slice(0, 40), weekMix: mix, themes, goals: goals.slice(0, 80) };
}
let digestT = null;
function queueDigest() {
  if (!S.cloud || !S.uid) return;
  clearTimeout(digestT);
  digestT = setTimeout(() => { S.db.collection(CL(S.uid) + "/digest").doc("latest").set(JSON.parse(JSON.stringify(buildDigest()))).catch(() => {}); }, 4000);
}
S.notes = []; S.prefs = {};
function watchClaude() {
  S.db.collection(CL(S.uid) + "/notes").onSnapshot(snap => {
    S.notes = snap.docs.filter(d => d.exists).map(d => ({ id: d.id, ...JSON.parse(JSON.stringify(d.data())) }))
      .sort((a, b) => String(b.at || "").localeCompare(String(a.at || "")));
    renderNotes();
  }, () => {});
  S.db.collection(CL(S.uid) + "/settings").onSnapshot(snap => {
    const d = snap.docs.find(x => x.exists && x.id === "prefs"); S.prefs = d ? JSON.parse(JSON.stringify(d.data())) : {}; renderNotes();
  }, () => {});
}
const noteHref = h => { h = String(h || ""); if (/^#r-[a-z0-9-]+(~p\d+)?$/.test(h) && byId(h.slice(3).split("~")[0])) return h; if (/^#((theme|goals)-[A-K](-l[123])?|goals|character|week|random|library|achievements|journal)$/.test(h)) return h; return /^https:\/\//.test(h) ? h : ""; };
/* A note lasts through the day it was written (this device's clock), then leaves the panel.
   It stays in storage, because later check-ins read it to avoid repeating themselves. */
const dayOf = d => d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
function noteCurrent(n) {
  const d = new Date(n.at || "");
  return isNaN(d) || dayOf(d) >= dayOf(new Date());
}
let notesDay = dayOf(new Date());
function expireNotes() { const today = dayOf(new Date()); if (today !== notesDay) { notesDay = today; renderNotes(); } }
setInterval(expireNotes, 60000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) expireNotes(); });
function renderNotes() {
  const box = $("notes"); if (!box) return;
  $("notespause").hidden = !S.cloud;
  $("notespause").textContent = S.prefs.paused ? "Resume check-ins" : "Pause check-ins";
  $("notesstate").textContent = !S.cloud ? "Notes appear once cloud sync connects." : S.prefs.paused ? "Check-ins are paused. Nothing is read or sent until you resume." : "Claude checks in at 2 PM on weekdays and 10 AM on weekends (Central). You get a phone notification only when something you wrote has a date coming up or just past.";
  const notes = S.notes.filter(noteCurrent);
  const unseen = notes.filter(n => !n.seen).length;
  $("notescount").textContent = unseen ? `${unseen} new` : "";
  if (unseen && !S.notesOpened) { S.notesOpened = true; $("notesfold").open = true; }
  if (!notes.length) { box.innerHTML = `<p class="muted small">${S.notes.length ? "No notes today." : "No notes yet."}</p>`; return; }
  box.innerHTML = notes.slice(0, 8).map(n => {
    const items = Array.isArray(n.items) ? n.items.slice(0, 8) : [];
    const when = n.at ? new Date(n.at).toLocaleString(undefined, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) : "";
    return `<article class="note${n.seen ? "" : " new"}" data-note="${esc(n.id)}">
      <p class="small muted note-when">${esc(when)}${n.seen ? "" : ` · <b>new</b>`}</p>
      ${n.title ? `<h3>${esc(n.title)}</h3>` : ""}
      ${n.body ? String(n.body).split(/\n{2,}/).slice(0, 6).map(p => `<p>${esc(p)}</p>`).join("") : ""}
      ${items.length ? `<ul>${items.map(it => { const h = noteHref(it.href); const ext = h.startsWith("https:"); return `<li>${h ? `<a href="${esc(h)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${esc(it.text)}</a>` : esc(it.text)}</li>`; }).join("")}</ul>` : ""}
      ${n.seen ? "" : `<button type="button" class="notegot" data-seen="${esc(n.id)}">Got it</button>`}
    </article>`;
  }).join("");
}
function setAnswer(rid, qid, val) { const r = touch(rid); r.answers[qid] = val; lsSet("resp", S.resp); markSaved(qid); refreshProgress(rid); checkAch(true); }
function markSaved(qid) { const el = document.querySelector(`[data-saved="${qid}"]`); if (el) el.textContent = S.cloud ? "Saved" : "Saved on this device"; }

async function connect() {
  const t = setTimeout(() => { if (!S.cloud) setSync("Cloud storage isn't reachable yet; answers are saved on this device."); }, 10000);
  window.claude?.use?.("sample").then(async sm => {
    S.sample = sm || null;
    if (sm) { try { const lim = await sm.limits(); S.webOK = !!lim?.webSearch; S.imgOK = !!lim?.images; } catch {} }
    window.Orig.env({ sample: S.sample, imagesOK: S.imgOK });
    if (openId) rerenderReader();
  }, () => {});
  try {
    const [db, user] = await Promise.all([window.claude?.use?.("db"), window.claude?.use?.("user")]);
    if (!db) { clearTimeout(t); setSync("Sign in to sync your journal across devices. For now, answers are saved on this device."); return; }
    S.db = db;
    S.uid = user ? await user.id() : null;
    if (user?.can) { try { S.canWrite = await user.can("data.write"); } catch {} }
    if (user?.canEdit) { try { S.isEditor = !!(await user.canEdit()); } catch {} }
    db.collection("corrections").onSnapshot(snap => {
      const next = {};
      for (const d of snap.docs) if (d.exists) next[d.id] = JSON.parse(JSON.stringify(d.data()));
      const changed = openId && JSON.stringify(next[openId] || null) !== JSON.stringify(S.fixes[openId] || null);
      S.fixes = next; if (!snap.metadata.fromCache) S.fixesReady = true;
      if (changed) rerenderReader(); else route(true);
    }, () => {});
    $("addlock").hidden = S.canWrite !== false; $("f-save").disabled = S.canWrite === false;

    db.collection("resources").onSnapshot(snap => {
      S.community = snap.docs.filter(d => d.exists).map(d => parseCommunity(d.id, d.data()));
      route(true);
    }, () => {});

    if (!S.uid) { clearTimeout(t); setSync("Your journal is saved on this device (no private cloud space for this visit)."); return; }
    let first = true;
    db.collection("data/users/" + S.uid).onSnapshot(snap => {
      if (snap.metadata.fromCache) { mergeCloud(snap, false); return; }
      clearTimeout(t);
      mergeCloud(snap, first);
      if (first) { first = false; S.cloud = true; setSync("Synced: your journal is private to you and saved in the cloud."); watchClaude(); queueDigest(); renderNotes(); }
    }, () => { clearTimeout(t); setSync("Cloud sync stopped; answers are saved on this device."); });
  } catch { clearTimeout(t); setSync("Answers are saved on this device."); }
}
function mergeCloud(snap, uploadLocal) {
  const seen = new Set(), newer = [];
  for (const d of snap.docs) {
    if (!d.exists) continue;
    seen.add(d.id);
    const c = d.data(), l = S.resp[d.id];
    if (!l || (c.updated || 0) >= (l.updated || 0)) S.resp[d.id] = JSON.parse(JSON.stringify(c));
    else if (uploadLocal) newer.push(d.id);
  }
  lsSet("resp", S.resp); tsCache = null;
  if (uploadLocal) { S.cloud = true; for (const id of Object.keys(S.resp)) if (!seen.has(id) || newer.includes(id)) push(id); }
  route(true);
}


/* ---------- goals ----------
   Your own goals, each filed under a theme. Stored as one private record, data/users/<uid>/goals:
   { goals: [ { id, t, th, due, note, soon, done, at, created, steps: [ { t, done, at } ] } ], updated, days }
   Points: PTS.goal for a finished goal, PTS.step for each finished step. They count toward the theme's unlocks. */
const GPTS = { goal: 40, step: 10 };
const goalList = () => (Array.isArray(S.resp.goals?.goals) ? S.resp.goals.goals : []);
const goalPts = g => (g.done ? GPTS.goal : 0) + (g.steps || []).filter(s => s.done).length * GPTS.step;
const todayISO = () => new Date().toLocaleDateString("en-CA");
S.gEdit = null; S.gShowDone = false;
function saveGoals(list) {
  const rec = S.resp.goals || (S.resp.goals = {});
  rec.goals = list; rec.updated = Date.now(); tsCache = null;
  const day = todayISO(); if (!(rec.days || []).includes(day)) rec.days = [...(rec.days || []), day].slice(-400);
  lsSet("resp", S.resp);
  clearTimeout(timers.goals); timers.goals = setTimeout(() => push("goals"), 700);
  checkAch(true); renderGoals(); renderProgress(); renderLibrary(); renderAch(); renderChar();
}
const linkify = s => esc(s).replace(/https?:\/\/[^\s<>"']+[^\s<>"'.,;:!?)\]]/g, u => `<a href="${u}" target="_blank" rel="noopener noreferrer">${u}</a>`);
function dueChip(g) {
  if (!g.due || g.done) return "";
  const d = Math.round((Date.parse(g.due + "T12:00:00") - Date.parse(todayISO() + "T12:00:00")) / 864e5);
  const txt = d < 0 ? `Overdue (${g.due})` : d === 0 ? "Due today" : d === 1 ? "Due tomorrow" : `Due ${new Date(g.due + "T12:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}`;
  return `<span class="chip${d <= 1 ? " gdue" : ""}">${txt}</span>`;
}
function goalCard(g) {
  const steps = g.steps || [], sd = steps.filter(s => s.done).length;
  return `<li class="goal${g.done ? " gdone" : ""}" id="goal-${esc(g.id)}">
    <label class="gmain"><input type="checkbox" data-gdone="${esc(g.id)}" ${g.done ? "checked" : ""}><span><b>${esc(g.t)}</b></span></label>
    <div class="gmeta">${dueChip(g)}${g.soon && !g.done ? `<span class="chip" title="Time-sensitive"><span aria-hidden="true">⏱</span> Time-sensitive</span>` : ""}${steps.length ? `<span class="chip">${sd} of ${steps.length} steps</span>` : ""}<span class="chip">${goalPts(g)} / ${GPTS.goal + steps.length * GPTS.step} pts</span></div>
    ${steps.length ? `<ul class="gsteps">${steps.map((s, i) => `<li><label><input type="checkbox" data-gstep="${esc(g.id)}" data-i="${i}" ${s.done ? "checked" : ""}><span>${linkify(s.t)}</span></label></li>`).join("")}</ul>` : ""}
    ${g.note ? `<p class="small gnote">${linkify(g.note).replace(/\n/g, "<br>")}</p>` : ""}
    <p class="gbtns"><button type="button" data-gedit="${esc(g.id)}">Edit</button> <button type="button" data-gdel="${esc(g.id)}">Delete</button></p></li>`;
}
function goalForm() {
  const g = S.gEdit ? goalList().find(x => x.id === S.gEdit) : null;
  return `<form id="gform" class="grid2"><label style="grid-column:1/-1">Goal<input type="text" id="g-t" required maxlength="300" value="${esc(g?.t || "")}"></label>
    <label>Theme<select id="g-th">${Object.entries(THEMES).map(([k, t]) => `<option value="${k}" ${(g?.th || "I") === k ? "selected" : ""}>${k} · ${esc(t.name)}</option>`).join("")}</select></label>
    <label>Due date (optional)<input type="date" id="g-due" value="${esc(g?.due || "")}"></label>
    <label style="grid-column:1/-1">Steps (optional, one per line)<textarea id="g-steps" style="min-height:64px">${esc((g?.steps || []).map(s => s.t).join("\n"))}</textarea></label>
    <label style="grid-column:1/-1">Notes or links (optional)<textarea id="g-note" style="min-height:56px">${esc(g?.note || "")}</textarea></label>
    <label class="gchk"><input type="checkbox" id="g-soon" ${g?.soon ? "checked" : ""}> Time-sensitive</label>
    <p style="grid-column:1/-1;margin:4px 0 0"><button type="submit" class="pri">${g ? "Save changes" : "Add goal"}</button>${g ? ` <button type="button" id="gcancel">Cancel</button>` : ""}</p></form>`;
}
function renderGoals() {
  const box = $("goalsbox"); if (!box) return;
  const open = goalList().filter(g => !g.done).length;
  $("goalspeek").textContent = goalList().length ? `${open} open` : "";
  const list = goalList(), done = list.filter(g => g.done).length, pts = list.reduce((n, g) => n + goalPts(g), 0);
  const order = g => [g.done ? 1 : 0, g.due ? 0 : 1, g.due || "", g.soon ? 0 : 1, g.created || 0];
  const cmp = (a, b) => { const x = order(a), y = order(b); for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1; return 0; };
  const groups = Object.entries(THEMES).map(([k, t]) => {
    const gs = list.filter(g => g.th === k && (S.gShowDone || !g.done)).sort(cmp), all = list.filter(g => g.th === k);
    if (!all.length) return "";
    return `<div class="ggroup t${k}" id="goals-${k}"><h3><span class="tag">${k}</span>${esc(t.name)} <span class="small muted">${all.filter(g => g.done).length} of ${all.length} done</span></h3>${gs.length ? `<ul class="goals">${gs.map(goalCard).join("")}</ul>` : `<p class="small muted">All done here.</p>`}</div>`;
  }).join("");
  box.innerHTML = `<p class="gsum"><b>${done}</b> of <b>${list.length}</b> goals done · <b>${pts.toLocaleString()}</b> points from goals</p>
    <details class="gadd" id="gadd"${S.gEdit ? " open" : ""}><summary>${S.gEdit ? "Edit goal" : "Add a goal"}</summary>${goalForm()}</details>
    <p><label class="gchk"><input type="checkbox" id="g-showdone" ${S.gShowDone ? "checked" : ""}> Show finished goals</label></p>
    ${groups || `<p class="muted">No goals yet. Add one above and file it under the theme it belongs to.</p>`}`;
}
function goalsByTheme(k) { const gs = goalList().filter(g => g.th === k); return gs.length ? `<p class="small lanegoals"><a href="#goals-${k}">${gs.filter(g => !g.done).length} open goal${gs.filter(g => !g.done).length === 1 ? "" : "s"}</a> · ${gs.filter(g => g.done).length} done</p>` : ""; }
document.addEventListener("submit", e => {
  if (e.target.id !== "gform") return; e.preventDefault();
  const t = $("g-t").value.trim().slice(0, 300); if (!t) return;
  const list = goalList().map(g => ({ ...g })), old = S.gEdit ? list.find(g => g.id === S.gEdit) : null;
  const lines = $("g-steps").value.split("\n").map(s => s.trim().slice(0, 300)).filter(Boolean).slice(0, 30);
  const oldSteps = old?.steps || [];
  const steps = lines.map(s => { const p = oldSteps.find(x => x.t === s); return p ? { ...p } : { t: s, done: false }; });
  const g = { ...(old || { id: "g" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), created: Date.now(), done: false }), t, th: THEMES[$("g-th").value] ? $("g-th").value : "I", due: /^\d{4}-\d{2}-\d{2}$/.test($("g-due").value) ? $("g-due").value : "", note: $("g-note").value.trim().slice(0, 4000), soon: $("g-soon").checked, steps };
  if (old) list[list.indexOf(old)] = g; else list.push(g);
  S.gEdit = null; saveGoals(list.slice(0, 500));
});
document.addEventListener("change", e => {
  const t = e.target;
  if (t.id === "g-showdone") { S.gShowDone = t.checked; renderGoals(); return; }
  if (t.dataset?.gdone) { const list = goalList().map(g => g.id === t.dataset.gdone ? { ...g, done: t.checked, at: t.checked ? Date.now() : null } : g); saveGoals(list); return; }
  if (t.dataset?.gstep) { const list = goalList().map(g => g.id === t.dataset.gstep ? { ...g, steps: (g.steps || []).map((s, i) => i === +t.dataset.i ? { ...s, done: t.checked, at: t.checked ? Date.now() : null } : s) } : g); saveGoals(list); }
});
document.addEventListener("click", e => {
  const b = e.target.closest?.("button"); if (!b) return;
  if (b.dataset.gedit) { S.gEdit = b.dataset.gedit; renderGoals(); $("g-t")?.focus(); $("gadd")?.scrollIntoView({ block: "nearest" }); return; }
  if (b.id === "gcancel") { S.gEdit = null; renderGoals(); return; }
  if (b.dataset.gdel) { if (b.dataset.armed !== "1") { b.dataset.armed = "1"; b.textContent = "Click again to delete"; return; } saveGoals(goalList().filter(g => g.id !== b.dataset.gdel)); }
});

/* ---------- weekly mix ---------- */
function isoWeek(d) {
  const t = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const day = (t.getDay() + 6) % 7; t.setDate(t.getDate() - day + 3);
  const y = t.getFullYear(), first = new Date(y, 0, 4);
  return [y, 1 + Math.round(((t - first) / 864e5 - 3 + ((first.getDay() + 6) % 7)) / 7)];
}
function rng(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32; }
function weekMix() {
  const [y, w] = isoWeek(new Date()), key = y + "-" + w, shift = S.weekShift[key] || 0;
  const rand = rng(y * 100 + w + shift * 7919);
  const MIX = 4; // selections per generation: four themes, drawn at random each week or swap
  const ts = Object.keys(THEMES).map(t => [rand(), t]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const used = new Set(), out = [];
  for (const th of ts) {
    if (out.length >= MIX) break;
    const pool = all().filter(r => r.theme === th && !isLocked(r));
    const open = pool.filter(r => !isDone(r.id)); const src = open.length ? open : pool;
    const minL = Math.min(...src.map(r => r.level));
    let cands = src.filter(r => r.level === minL).map(r => [rand(), r]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    if (src.length > cands.length) cands = cands.concat(src.filter(r => r.level !== minL));
    const pick = cands.find(r => !used.has(r.cat)) || cands[0];
    if (pick) { used.add(pick.cat); out.push(pick); }
  }
  return { key, label: `Week ${w}, ${y}`, items: out };
}
function renderProgress() {
  $("prg").innerHTML = Object.entries(THEMES).map(([k, t]) => {
    const rs = all().filter(r => r.theme === k), d = rs.filter(r => isDone(r.id)).length;
    return `<a class="t${k}" href="#theme-${k}"><span class="tag">${k}</span><span><span class="small">${esc(t.name)}</span><span class="bar"><i style="width:${rs.length ? d / rs.length * 100 : 0}%"></i></span></span><span>${d}/${rs.length}</span></a>`;
  }).join("");
}
function renderWeek() {
  const m = weekMix();
  $("wklabel").textContent = m.label;
  $("wk").innerHTML = m.items.map(r => `<a href="#r-${esc(r.id)}" class="t${r.theme}">
    <span class="tag">${r.theme}</span>
    <span><b>${esc(r.title)}</b><span class="small muted">${esc(THEMES[r.theme].name)} · ${esc(CATS[r.cat])} · ${LEVELS[r.level]}</span></span>
    ${isDone(r.id) ? `<span class="done">Done</span>` : `<span class="small muted">${r.mins} min</span>`}</a>`).join("");
}

/* ---------- level locks ----------
   Within each theme, intro resources unlock at UNLOCK[2] points earned from that theme's resources and advanced
   ones at UNLOCK[3]. Unlocks are remembered, and anything you've already answered or finished stays open. */
const UNLOCK = { 2: 150, 3: 400 };
let tsCache = null;
function resPoints(r) {
  const v = S.resp[r.id]; if (!v) return 0;
  const a = v.answers || {};
  return answered(r, a) * PTS.answer + chartPts(r, a) + qsOf(r).filter(q => q.type === "mc" && a[q.id] === q.answer).length * PTS.right + (v.done ? PTS.done[r.level] : 0);
}
function themeScore(t) {
  if (!tsCache) { tsCache = {}; for (const r of all()) tsCache[r.theme] = (tsCache[r.theme] || 0) + resPoints(r); for (const g of goalList()) tsCache[g.th] = (tsCache[g.th] || 0) + goalPts(g); }
  return tsCache[t] || 0;
}
S.unl = lsGet("unl", {});
function levelOpen(t, l) {
  if (l < 2 || S.unl[t + l]) return true;
  if (themeScore(t) >= UNLOCK[l]) { S.unl[t + l] = Date.now(); lsSet("unl", S.unl); return true; }
  return false;
}
const touched = id => { const v = S.resp[id]; return !!v && (v.done || Object.keys(v.answers || {}).length > 0); };
const isLocked = r => r.level >= 2 && !levelOpen(r.theme, r.level) && !touched(r.id);
const lockNote = r => `${(UNLOCK[r.level] - themeScore(r.theme)).toLocaleString()} more points in ${THEMES[r.theme].name} to unlock`;
function newUnlocks() {
  const out = [];
  for (const t of Object.keys(THEMES)) for (const l of [2, 3]) if (!S.unl[t + l] && themeScore(t) >= UNLOCK[l]) { S.unl[t + l] = Date.now(); out.push({ name: `${t} · ${THEMES[t].name}: ${LEVELS[l]} level` }); }
  if (out.length) lsSet("unl", S.unl);
  return out;
}

/* ---------- character classes (classes.js): one title per theme, levelled by the theme's XP ---------- */
function charSheet() {
  return Object.entries(THEMES).map(([k, t]) => {
    const rs = all().filter(r => r.theme === k), gs = goalList().filter(g => g.th === k);
    const finished = [...rs.filter(r => isDone(r.id)).map(r => ({ title: r.title, kind: "resource", cat: r.cat, at: S.resp[r.id]?.doneAt || 0 })),
      ...gs.filter(g => g.done).map(g => ({ title: String(g.t || ""), kind: "goal", at: g.at || 0 }))];
    const complete = rs.length + gs.length > 0 && rs.every(r => isDone(r.id)) && gs.every(g => g.done);
    const xp = themeScore(k);
    return { k, name: t.name, xp, done: finished.length, total: rs.length + gs.length, ...window.CLS.compute(k, xp, finished, complete) };
  });
}
S.lvl = lsGet("lvl", null);
function newLevels() {
  const sheet = charSheet(), out = [], first = !S.lvl;
  S.lvl = S.lvl || {};
  for (const c of sheet) {
    const was = S.lvl[c.k] || { level: 0, capstone: "" };
    if (!first && (c.level > was.level || (c.capstone && c.capstone !== was.capstone))) out.push({ name: `${c.k} · ${c.capstone ? c.capstone : `Level ${c.level} ${c.title}`}` });
    if (c.level > was.level || c.capstone !== was.capstone) S.lvl[c.k] = { level: Math.max(c.level, was.level), capstone: c.capstone };
  }
  lsSet("lvl", S.lvl);
  return out;
}
function renderChar() {
  const box = $("charbox"); if (!box) return;
  const sheet = charSheet(), main = [...sheet].sort((a, b) => (b.capstone ? 1 : 0) - (a.capstone ? 1 : 0) || b.level - a.level || b.xp - a.xp)[0];
  const total = sheet.reduce((n, c) => n + c.level, 0);
  if ($("charpeek")) $("charpeek").textContent = main && main.level > 0 ? `Lv ${main.level} ${main.title}` : "Unclassed";
  box.innerHTML = `<p class="charmain">${main && (main.level > 0 || main.capstone) ? `Main class: <b>${esc(main.title)}</b> <span class="muted">(level ${main.level}, ${esc(main.name)})</span>` : `No class yet. Earn ${window.CLS.BASE} points in any theme to take your first.`} · Total level <b>${total}</b></p>
  <p class="small muted" style="max-width:52em">Each theme gives you one class. Its level comes from that theme's points (level 1 at ${window.CLS.BASE}, and each level costs ${window.CLS.GROWTH}× the last). The first word comes from what you've actually finished there. Finish every resource and goal in a theme (once you're at least level 1 there) for its capstone title.</p>
  <div class="chars">${sheet.map(c => `<div class="charrow t${c.k}"><span class="tag">${c.k}</span><div>
    <p class="small muted" style="margin:0">${esc(c.name)} · ${c.done} of ${c.total} finished</p>
    <p class="chartitle"><b>${esc(c.title)}</b>${c.capstone ? ` <span class="chip">Capstone</span>` : ""}</p>
    <p class="small" style="margin:0">Level <b>${c.level}</b> · ${c.xp.toLocaleString()} XP${c.capstone ? "" : ` · next level at ${c.next.toLocaleString()}`}</p>
    <span class="abar" aria-hidden="true"><i style="width:${Math.min(100, Math.max(0, (c.xp - c.floor) / (c.next - c.floor) * 100))}%"></i></span>
    ${c.from.length ? `<p class="small muted" style="margin:4px 0 0">Forged from: ${c.from.map(esc).join("; ")}</p>` : ""}</div></div>`).join("")}</div>`;
}

/* ---------- achievements ----------
   Worked out from your saved responses (which sync), so they follow you across devices.
   The date each was first earned is kept on this device; earned badges are never taken away. */
const dayNum = d => Math.round(Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / 864e5);
const wordsIn = v => typeof v === "string" ? (v.trim().match(/\S+/g) || []).length : v && typeof v === "object" ? Object.values(v).reduce((n, x) => n + wordsIn(x), 0) : 0;
function achStats() {
  const lib = all(), st = { chart: 0, chartPeople: 0, started: 0, done: 0, answers: 0, words: 0, mcRight: 0, perfect: 0, themes: new Set(), cats: {}, levels: {}, evs: {}, byTheme: {}, days: new Set(), weekThemes: 0 };
  const weeks = {};
  for (const r of lib) {
    const v = S.resp[r.id]; if (!v) continue;
    const a = v.answers || {}, k = answered(r, a);
    if (k) st.started++;
    st.answers += k; st.chart += chartPts(r, a); st.chartPeople += chartPeople(r, a);
    for (const q of qsOf(r)) if (q.type !== "mc" && q.type !== "pacer" && q.type !== "tree" && a[q.id] !== undefined) st.words += wordsIn(a[q.id]);
    const mcs = qsOf(r).filter(q => q.type === "mc"), right = mcs.filter(q => a[q.id] === q.answer).length;
    st.mcRight += right; if (mcs.length >= 3 && right === mcs.length) st.perfect++;
    (v.days || []).forEach(d => st.days.add(d));
    if (v.done) {
      st.done++; st.themes.add(r.theme);
      for (const [m, key] of [[st.cats, r.cat], [st.levels, r.level], [st.evs, r.ev], [st.byTheme, r.theme]]) m[key] = (m[key] || 0) + 1;
      if (v.doneAt) { const [y, w] = isoWeek(new Date(v.doneAt)); (weeks[y + "-" + w] ||= new Set()).add(r.theme); }
    }
  }
  const gl = goalList(); st.goalsDone = gl.filter(g => g.done).length; st.goalPts = gl.reduce((n, g) => n + goalPts(g), 0);
  for (const g of gl) if (g.done) st.themes.add(g.th);
  (S.resp.goals?.days || []).forEach(d => st.days.add(d));
  st.weekThemes = Math.max(0, ...Object.values(weeks).map(s => s.size));
  const ds = [...st.days].map(dayNum).sort((a, b) => a - b);
  st.streak = 0; for (let i = 0, run = 0; i < ds.length; i++) { run = i && ds[i] === ds[i - 1] + 1 ? run + 1 : 1; st.streak = Math.max(st.streak, run); }
  st.lib = lib;
  return st;
}
const ACH_GROUPS = { start: ["Getting started", "A"], steady: ["Finishing", "E"], breadth: ["Breadth", "C"], depth: ["Depth", "G"], reflect: ["Reflection", "F"], habit: ["Habit", "B"], themes: ["Theme mastery", "D"] };
function achList(st) {
  const L = (g, id, name, desc, cur, goal) => ({ g, id, name, desc, cur: Math.min(cur, goal), goal });
  const out = [
    L("start", "first-answer", "First words", "Answer your first question.", st.answers, 1),
    L("start", "first-done", "First finish", "Mark a resource as done.", st.done, 1),
    L("start", "sampler", "Sampler", "Start five different resources.", st.started, 5),
    L("steady", "done-5", "Steady", "Finish 5 resources.", st.done, 5),
    L("steady", "done-10", "Committed", "Finish 10 resources.", st.done, 10),
    L("steady", "done-25", "Dedicated", "Finish 25 resources.", st.done, 25),
    L("steady", "done-50", "Devoted", "Finish 50 resources.", st.done, 50),
    L("steady", "done-all", "Completionist", "Finish every resource in the library.", st.done, st.lib.length),
    L("breadth", "themes-4", "Explorer", "Finish something in 4 different themes.", st.themes.size, 4),
    L("start", "goal-1", "Goal getter", "Finish one of your own goals.", st.goalsDone, 1),
    L("steady", "goals-10", "Follow-through", "Finish 10 of your own goals.", st.goalsDone, 10),
    L("steady", "goals-25", "Closer", "Finish 25 of your own goals.", st.goalsDone, 25),
    L("breadth", "themes-all", "Well-rounded", "Finish something (a resource or a goal) in every theme.", st.themes.size, Object.keys(THEMES).length),
    L("breadth", "cats-all", "Mixed bag", "Finish a reading, a worksheet, a reference sheet and a self-care practice.", Object.keys(CATS).filter(c => st.cats[c]).length, 4),
    L("breadth", "week-4", "Week well spent", "Finish resources from 4 themes in the same week.", st.weekThemes, 4),
    L("depth", "roots-15", "Roots", "Put 15 people on your family chart.", st.chartPeople, 15),
    L("depth", "adv-1", "Deep end", "Finish an advanced resource.", st.levels[3] || 0, 1),
    L("depth", "adv-5", "Scholar", "Finish 5 advanced resources.", st.levels[3] || 0, 5),
    L("depth", "acad-5", "Bookworm", "Finish 5 academic readings.", st.cats.academic || 0, 5),
    L("depth", "work-10", "Hands on", "Finish 10 therapy worksheets.", st.cats.worksheet || 0, 10),
    L("depth", "care-5", "Self-carer", "Finish 5 self-care practices.", st.cats.selfcare || 0, 5),
    L("depth", "strong-5", "Evidence-minded", "Finish 5 resources rated strong evidence.", st.evs.strong || 0, 5),
    L("reflect", "q-50", "Reflective", "Answer 50 questions.", st.answers, 50),
    L("reflect", "q-250", "Introspective", "Answer 250 questions.", st.answers, 250),
    L("reflect", "w-1000", "Wordsmith", "Write 1,000 words in your answers.", st.words, 1000),
    L("reflect", "w-5000", "Memoirist", "Write 5,000 words in your answers.", st.words, 5000),
    L("reflect", "mc-10", "Sharp", "Get 10 comprehension questions right.", st.mcRight, 10),
    L("reflect", "mc-50", "Quiz whiz", "Get 50 comprehension questions right.", st.mcRight, 50),
    L("reflect", "perfect", "Flawless", "Get every comprehension question right in a reading with at least 3.", st.perfect, 1),
    L("habit", "days-3", "Regular", "Practise on 3 different days.", st.days.size, 3),
    L("habit", "streak-3", "On a roll", "Practise 3 days in a row.", st.streak, 3),
    L("habit", "streak-7", "Week-long streak", "Practise 7 days in a row.", st.streak, 7),
    L("habit", "days-30", "Month of practice", "Practise on 30 different days.", st.days.size, 30)
  ];
  for (const [k, t] of Object.entries(THEMES)) {
    const n = st.lib.filter(r => r.theme === k).length; if (!n) continue;
    out.push(L("themes", "theme-" + k, t.name, `Finish every resource in theme ${k}.`, st.byTheme[k] || 0, n));
  }
  return out;
}
S.ach = lsGet("ach", {});
/* Score: points for answering, getting comprehension questions right, finishing (more for higher levels) and earning badges. */
const PTS = { answer: 5, right: 10, done: [0, 25, 40, 60], badge: 50 };
function scoreOf(st, list) {
  const doneP = [1, 2, 3].reduce((n, l) => n + (st.levels[l] || 0) * PTS.done[l], 0);
  const parts = [["Questions answered", st.answers, st.answers * PTS.answer], ["Comprehension questions right", st.mcRight, st.mcRight * PTS.right],
    ["Resources finished", st.done, doneP], ["Family chart entries", st.chartPeople, st.chart], ["Your goals", st.goalsDone, st.goalPts], ["Achievements", list.filter(a => S.ach[a.id]).length, list.filter(a => S.ach[a.id]).length * PTS.badge]];
  return { total: parts.reduce((n, p) => n + p[2], 0), parts };
}
let lastScore = null;
function showScore(sc, animate) {
  const el = $("score"); if (!el) return;
  el.querySelector("b").textContent = sc.total.toLocaleString();
  el.hidden = !openId;
  if (animate && lastScore !== null && sc.total !== lastScore) {
    const d = sc.total - lastScore, f = document.createElement("span");
    f.className = "bump" + (d < 0 ? " neg" : ""); f.textContent = (d > 0 ? "+" : "−") + Math.abs(d); f.setAttribute("aria-hidden", "true");
    el.append(f); setTimeout(() => f.remove(), 1200);
  }
  lastScore = sc.total;
}
function checkAch(announce) {
  const st = achStats(), list = achList(st), fresh = [];
  for (const a of list) if (a.goal > 0 && a.cur >= a.goal && !S.ach[a.id]) { S.ach[a.id] = Date.now(); fresh.push(a); }
  if (fresh.length) lsSet("ach", S.ach);
  const opened = newUnlocks(), levels = newLevels();
  if (announce && (fresh.length || opened.length || levels.length)) toast(fresh, opened, levels);
  const sc = scoreOf(st, list); showScore(sc, announce);
  list.score = sc;
  return list;
}
let toastT;
function toast(list, opened = [], levels = []) {
  const t = $("toast"); if (!t) return;
  const line = (title, xs) => xs.length ? `<b>${title}${xs.length > 1 ? ` (${xs.length})` : ""}</b><span class="small">${xs.map(a => esc(a.name)).join(", ")}</span>` : "";
  t.innerHTML = `<span class="medal on" aria-hidden="true">${list.length ? "★" : levels.length ? "⚔" : "🔓"}</span><span>${line("Achievement unlocked", list)}${line("New level open", opened)}${line("Level up", levels)}</span><a href="${list.length ? "#achievements" : levels.length ? "#character" : "#library"}">See all</a><button type="button" id="toastx" aria-label="Dismiss">✕</button>`;
  t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 7000);
}
function renderAch() {
  const list = checkAch(false), got = list.filter(a => S.ach[a.id]).length;
  const sc = list.score;
  $("achline").innerHTML = `<a href="#achievements"><span aria-hidden="true">★</span> ${sc.total.toLocaleString()} points · ${got} of ${list.length} achievements</a>`;
  if ($("achpeek")) $("achpeek").textContent = `★ ${sc.total.toLocaleString()} points · ${got} of ${list.length} earned`;
  $("achsum").textContent = `${got} of ${list.length} earned. Badges come from your saved answers and the resources you mark as done, and once earned they stay.`;
  $("scorebox").innerHTML = `<p class="scoretotal"><span aria-hidden="true">★</span> <b>${sc.total.toLocaleString()}</b> points</p><table class="sct"><thead><tr><th>For</th><th>Count</th><th>Points</th></tr></thead><tbody>${sc.parts.map(([n, c, pt]) => `<tr><td>${esc(n)}</td><td>${c.toLocaleString()}</td><td>${pt.toLocaleString()}</td></tr>`).join("")}</tbody></table>
    <h3 style="margin-top:18px">Points by theme</h3><table class="sct"><thead><tr><th>Theme</th><th>Points</th><th>Intro</th><th>Advanced</th></tr></thead><tbody>${Object.entries(THEMES).map(([k, t]) => `<tr><td>${k} · ${esc(t.name)}</td><td>${themeScore(k).toLocaleString()}</td>${[2, 3].map(l => `<td>${levelOpen(k, l) ? `<span class="ok">Open</span>` : `${UNLOCK[l]}`}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <p class="small muted">Intro resources in a theme open at ${UNLOCK[2]} points from that theme, advanced at ${UNLOCK[3]}. Anything you've already answered or finished stays open.</p>
    <p class="small muted">${PTS.answer} per question answered; ${PTS.right} more for each comprehension question you get right; ${PTS.done[1]}, ${PTS.done[2]} or ${PTS.done[3]} for finishing a preparatory, intro or advanced resource; ${PTS.badge} per achievement. Clearing an answer or unmarking "done" takes its points back; achievement points stay.</p>`;
  $("ach").innerHTML = Object.entries(ACH_GROUPS).map(([g, [name, th]]) => `<div class="achg t${th}"><h3>${esc(name)}</h3><ul>${list.filter(a => a.g === g).map(a => {
    const on = !!S.ach[a.id];
    return `<li class="badge ${on ? "on" : "off"}"><span class="medal${on ? " on" : ""}" aria-hidden="true">${on ? "★" : "☆"}</span><span><b>${esc(a.name)}</b><span class="sr">${on ? " (earned)" : " (locked)"}</span><span class="small">${esc(a.desc)}</span>${on
      ? `<span class="small muted">Earned ${esc(new Date(S.ach[a.id]).toLocaleDateString())}</span>`
      : `<span class="abar" aria-hidden="true"><i style="width:${a.goal ? a.cur / a.goal * 100 : 0}%"></i></span><span class="small muted">${a.cur.toLocaleString()} / ${a.goal.toLocaleString()}</span>`}</span></li>`;
  }).join("")}</ul></div>`).join("");
}

/* ---------- random picker ---------- */
const FGROUPS = [
  ["theme", "Theme", Object.fromEntries(Object.entries(THEMES).map(([k, v]) => [k, k + " · " + v.name]))],
  ["cat", "Category", CATS], ["level", "Level", LEVELS], ["ev", "Evidence", EVS]
];
function renderFilters() {
  const f = S.filters;
  $("filters").innerHTML = FGROUPS.map(([g, label, opts]) => `<fieldset><legend>${label}</legend><div class="tg">${
    Object.entries(opts).map(([k, v]) => `<label class="${g === "theme" ? "tc t" + k : ""}"><input type="checkbox" id="f-${g}-${k}" data-g="${g}" value="${k}" ${f[g].map(String).includes(String(k)) ? "checked" : ""}>${esc(v)}</label>`).join("")
  }</div></fieldset>`).join("") + `<fieldset><legend>Options</legend><div class="tg">
    <label><input type="checkbox" id="f-skip" ${f.skipDone ? "checked" : ""}>Skip finished</label>
    <label><input type="checkbox" id="f-comm" ${f.community ? "checked" : ""}>Include community-added</label></div></fieldset>`;
}
/* Search: every word of the query must appear somewhere in the resource (case and accents ignored). */
const fold = s => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const searchCache = new WeakMap();
function searchText(r) {
  if (!searchCache.has(r)) searchCache.set(r, fold([r.title, r.summary, r.format, THEMES[r.theme]?.name, CATS[r.cat], LEVELS[r.level],
    r.adapted?.title, r.adapted?.by, ...(r.sections || []).map(s => String(s.h || "") + " " + String(s.body || "").replace(/<[^>]+>/g, " ")),
    ...(r.sources || []).map(s => s.cite), ...(r.similar || []).map(s => s.name)].join(" ")));
  return searchCache.get(r);
}
// Rank matches: title hits first, then summary/credit hits, then mentions in the body.
function rank(r, w) { const t = fold(r.title), h = fold([r.summary, r.adapted?.title, r.adapted?.by, r.format].join(" ")); return w.reduce((s, x) => s + (t.includes(x) ? 4 : h.includes(x) ? 2 : 0), 0); }
const qWords = () => fold(S.q).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
function poolList() {
  const f = S.filters, ok = (g, v) => !f[g].length || f[g].map(String).includes(String(v)), w = qWords();
  return all().filter(r => !isLocked(r) && ok("theme", r.theme) && ok("cat", r.cat) && ok("level", r.level) && ok("ev", r.ev)
    && !(f.skipDone && isDone(r.id)) && (f.community || !r.community) && (!w.length || w.every(x => searchText(r).includes(x))));
}
function renderPool() {
  const p = poolList(), n = p.length, f = S.filters, q = S.q.trim();
  $("pool").textContent = n ? `${n} resource${n === 1 ? "" : "s"} in the pool` : `No resources match ${q ? "this search and these filters" : "these filters"}. ${q ? "Change the search or turn a filter off" : "Turn one off"} to widen the pool.`;
  $("draw").disabled = !n;
  const active = ["theme", "cat", "level", "ev"].reduce((s, g) => s + f[g].length, 0);
  $("fsum").textContent = [q ? `"${q.length > 24 ? q.slice(0, 24) + "…" : q}"` : "", active ? `${active} filter${active === 1 ? "" : "s"} on` : "", `${n} in pool`].filter(Boolean).join(" · ");
  $("fres").innerHTML = !q ? "" : n ? `<p class="small"><b>${n} match${n === 1 ? "" : "es"}</b>${n > 8 ? " (first 8 shown; Draw picks from all of them)" : ""}</p><div class="cards">${(w => p.map((r, i) => [r, rank(r, w), i]).sort((x, y) => y[1] - x[1] || x[2] - y[2]).slice(0, 8).map(x => card(x[0])))(qWords()).join("")}</div>` : `<p class="small muted">Nothing matches.</p>`;
}
function draw() {
  const p = poolList(); if (!p.length) return;
  let r = p[Math.floor(Math.random() * p.length)];
  if (p.length > 1 && r.id === S.lastDraw) r = p[(p.indexOf(r) + 1) % p.length];
  S.lastDraw = r.id;
  $("drawn").className = "drawn t" + r.theme;
  $("drawn").innerHTML = `<div style="display:flex;flex-wrap:wrap;gap:6px"><span class="chip th">${r.theme} · ${esc(THEMES[r.theme].name)}</span><span class="chip">${esc(CATS[r.cat])}</span></div>
    <h3 style="font-size:24px;margin:6px 0 0">${esc(r.title)}</h3>
    <p class="small muted" style="margin:0">${lvBars(r.level)} ${LEVELS[r.level]} · <span class="ev ev-${r.ev}">${EVS[r.ev]}</span> evidence · ${r.mins} min</p>
    <p>${esc(r.summary)}</p><p style="margin-top:auto"><a class="btn pri" href="#r-${esc(r.id)}">Open it</a></p>`;
}

/* ---------- library ---------- */
function card(r) {
  const a = S.resp[r.id]?.answers, n = qsOf(r).length, k = answered(r, a);
  if (isLocked(r)) return `<a class="card locked t${r.theme}" href="#r-${esc(r.id)}">
    <span class="meta"><span>${esc(CATS[r.cat])}</span><span class="chip lockchip"><span aria-hidden="true">🔒</span> Locked</span></span>
    <b>${esc(r.title)}</b>
    <span class="meta">${esc(lockNote(r))}</span></a>`;
  return `<a class="card t${r.theme}" href="#r-${esc(r.id)}">
    <span class="meta"><span>${esc(CATS[r.cat])}</span>${r.community ? `<span class="chip">Community</span>` : ""}</span>
    <b>${esc(r.title)}</b>
    <span class="meta"><span class="ev ev-${r.ev}">${EVS[r.ev]}</span>· ${r.mins} min · ${esc(r.format)}
    ${isDone(r.id) ? `<span class="ok">· Done</span>` : k ? `<span>· ${k}/${n} answered</span>` : ""}</span></a>`;
}
function renderLibrary() {
  if ($("libtoc")) $("libtoc").innerHTML = `<h3>Contents</h3><ol>${Object.entries(THEMES).map(([k, t]) => {
    const rs = all().filter(r => r.theme === k);
    return `<li class="t${k}"><a class="tocth" href="#theme-${k}"><span class="tag">${k}</span>${esc(t.name)}</a><span class="toclv">${[1, 2, 3].map(l => {
      const n = rs.filter(r => r.level === l).length, open = l === 1 || levelOpen(k, l);
      return `<a href="#theme-${k}-l${l}">${open ? "" : `<span aria-hidden="true">🔒</span><span class="sr">locked: </span>`}${LEVELS[l]} <span class="muted">${n}</span></a>`;
    }).join("")}</span></li>`;
  }).join("")}</ol>`;
  $("themes").innerHTML = Object.entries(THEMES).map(([k, t]) => {
    const rs = all().filter(r => r.theme === k);
    return `<div class="theme t${k}" id="theme-${k}"><header><span class="tag">${k}</span><h2 style="margin:0">${esc(t.name)}</h2><p class="muted">${esc(t.blurb)}</p>${goalsByTheme(k)}</header>
    <div class="lanes">${[1,2,3].map(l => `<div class="lane" id="theme-${k}-l${l}"><h3>${lvBars(l)} ${LEVELS[l]}</h3>${l > 1 && !levelOpen(k, l) ? `<p class="lanelock small"><span aria-hidden="true">🔒</span> Unlocks at ${UNLOCK[l]} points in this theme: ${themeScore(k).toLocaleString()} so far<span class="abar" aria-hidden="true"><i style="width:${Math.min(100, themeScore(k) / UNLOCK[l] * 100)}%"></i></span></p>` : ""}<div class="cards">${
      rs.filter(r => r.level === l).map(card).join("") || `<p class="small muted">Nothing here yet.</p>`}</div></div>`).join("")}</div></div>`;
  }).join("");
}

/* ---------- reader ---------- */
function lockedHTML(r) {
  const have = themeScore(r.theme), need = UNLOCK[r.level];
  const next = all().filter(x => x.theme === r.theme && x.id !== r.id && !isLocked(x) && !isDone(x.id)).sort((a, b) => a.level - b.level).slice(0, 5);
  return `<header class="band rhead t${r.theme}"><div class="wrap reader">
      <p><a class="back" href="#library">Back to the library</a></p>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px"><span class="chip">${r.theme} · ${esc(THEMES[r.theme].name)}</span><span class="chip">${esc(CATS[r.cat])}</span><span class="chip">${LEVELS[r.level]}</span><span class="chip">${EVS[r.ev]} evidence</span><span class="chip">${r.mins} min</span></div>
      <h1>${esc(r.title)}</h1><p style="font-size:18px">${esc(r.summary)}</p></div></header>
    <article class="band t${r.theme}"><div class="wrap reader"><div class="lockpanel">
      <h2><span aria-hidden="true">🔒</span> Locked for now</h2>
      <p>${LEVELS[r.level]} resources in <b>${esc(THEMES[r.theme].name)}</b> open once you've earned <b>${need} points</b> from this theme's resources. You have <b>${have.toLocaleString()}</b>.</p>
      <div class="prog" aria-hidden="true"><i style="width:${Math.min(100, have / need * 100)}%"></i></div>
      <p class="small muted">Points: ${PTS.answer} per question answered, ${PTS.right} more for each comprehension question right, and ${PTS.done[1]}, ${PTS.done[2]} or ${PTS.done[3]} for finishing a preparatory, intro or advanced resource; goals you file under this theme count too (${GPTS.goal} per goal, ${GPTS.step} per step). Achievement points don't count toward unlocks.</p>
      ${next.length ? `<h3>Earn points here</h3><div class="cards">${next.map(card).join("")}</div>` : ""}
    </div></div></article>`;
}
let openId = null;
window.FT.bind({ q: qid => byId(openId) && qsOf(byId(openId)).find(x => x.id === qid), get: qid => S.resp[openId]?.answers?.[qid], set: (qid, v) => setAnswer(openId, qid, v) });
function qHTML(r, q) {
  const a = S.resp[r.id]?.answers || {}, v = a[q.id], fid = `a-${q.id}`;
  const p = r.community ? esc(q.prompt) : q.prompt;
  if (q.type === "mc") {
    const opts = q.options.map((o, i) => {
      const cls = v === undefined ? "" : i === q.answer ? "right" : i === v ? "wrong" : "";
      return `<button type="button" class="${cls}" data-q="${q.id}" data-i="${i}">${r.community ? esc(o) : o}</button>`;
    }).join("");
    const fb = v === undefined ? "" : (v === q.answer ? "Correct. " : "Not quite. ") + (r.community ? esc(q.explain) : q.explain);
    return `<div class="q"><p>${p}</p><div class="opts">${opts}</div><p class="fb" data-fb="${q.id}" aria-live="polite">${fb}</p></div>`;
  }
  if (q.type === "scale") {
    const val = v ?? Math.round((q.min + q.max) / 2);
    return `<div class="q"><p><label for="${fid}">${p}</label></p><div class="scale"><span>${esc(q.lo)}</span>
      <input type="range" id="${fid}" data-q="${q.id}" min="${q.min}" max="${q.max}" step="${q.step || 1}" value="${val}"><span>${esc(q.hi)}</span></div>
      <p style="text-align:center;margin:4px 0 0"><output id="o-${q.id}">${v === undefined ? "–" : v}</output></p><p class="saved" data-saved="${q.id}"></p></div>`;
  }
  if (q.type === "sleeplog") return sleepHTML(r, q);
  if (q.type === "tree") return window.FT.html(q, v);
  if (window.QT.TYPES.includes(q.type)) return window.QT.html(q, v);
  if (q.type === "pacer") return pacerHTML();
  return `<div class="q"><p><label for="${fid}">${p}</label></p><textarea id="${fid}" data-q="${q.id}">${esc(v || "")}</textarea><p class="saved" data-saved="${q.id}"></p></div>`;
}
function renderReader(id) {
  const r = byId(id), el = $("reader");
  if (!r) { el.innerHTML = `<section class="band"><div class="wrap reader"><h1>Not found</h1><p>This resource isn't in the library (it may still be loading). <a href="#library">Back to the library</a></p></div></section>`; return; }
  openId = id;
  if (isLocked(r)) { el.innerHTML = lockedHTML(r); return; }
  const h = s => r.community ? esc(s) : s;
  const parts = r.sections.length > 1, og = true;
  if (og) window.Orig.text(r.id);
  el.innerHTML = `<header class="band rhead t${r.theme}"><div class="wrap reader">
      <p><a class="back" href="#library">Back to the library</a></p>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px"><span class="chip">${r.theme} · ${esc(THEMES[r.theme].name)}</span><span class="chip">${esc(CATS[r.cat])}</span><span class="chip">${LEVELS[r.level]}</span><span class="chip">${EVS[r.ev]} evidence</span><span class="chip">${r.mins} min</span></div>
      <h1>${esc(r.title)}</h1><p style="font-size:18px">${esc(r.summary)}${r.summaryFixed ? ` <span class="chip">Corrected</span>` : ""}</p>
      ${r.adapted ? `<p class="adapted">Adapted from “${esc(r.adapted.title)}”, ${esc(r.adapted.by)}${r.adapted.year ? ` (${esc(r.adapted.year)})` : ""}. Rewritten as an interactive exercise; see the original at ${esc(r.adapted.where)}.${r.adapted.note ? " " + esc(r.adapted.note) : ""}</p>` : ""}
      ${og ? `<p class="og-row">${window.Orig.traceHTML(r, "summary").replace('class="og-trace small"', 'class="og-trace small" style="margin:0"')}<button type="button" class="og-open" data-ogopen="">Original text, annotated</button></p>` : ""}
      ${r.fixedCount ? `<p class="small"><a href="#r-${esc(r.id)}" data-jump="scan" style="color:#fff">${r.fixedCount} correction${r.fixedCount === 1 ? "" : "s"} applied after a rescan</a></p>` : ""}
      <div class="prog" aria-hidden="true"><i id="pbar"></i></div><p class="small" id="ptext" style="margin-top:6px"></p>
      ${parts ? `<nav class="parts scroll" aria-label="Parts">${r.sections.map((s, i) => `<a href="#r-${esc(r.id)}" data-jump="p${i}">${i + 1}${s.h ? ". " + esc(String(s.h).replace(/^Part \d+ · /, "").replace(/^\d+ · /, "")) : ""}</a>`).join("")}</nav>` : ""}
    </div></header>
    <article class="band t${r.theme}" style="padding-top:0"><div class="wrap reader">
      ${r.sections.map((s, i) => `<section class="part" id="p${i}">
        ${parts ? `<span class="n">Part ${i + 1} of ${r.sections.length}</span>` : ""}
        ${s.h ? `<h2>${h(s.h)}</h2>` : ""}${s.body}${og ? window.Orig.traceHTML(r, "s" + i) : ""}${errataHTML(s.errata)}${(s.qs || []).map(q => qHTML(r, q)).join("")}</section>`).join("")}
      ${errataHTML(r.errata)}
      ${window.Rescan.panelHTML(r, scanCtx(r))}
      <div class="donebar"><button type="button" class="pri" id="donebtn"></button><span class="small muted" id="donetxt"></span></div>
      <div class="bottom">
        ${r.related?.length ? `<h2>Connected resources</h2><div class="rel">${r.related.map(byId).filter(Boolean).map(x => `<a class="chip th t${x.theme}" href="#r-${esc(x.id)}">${isLocked(x) ? `<span aria-hidden="true">🔒</span><span class="sr">Locked: </span>` : ""}${x.theme} · ${esc(x.title)}</a>`).join("")}</div>` : ""}
        <h2>Sources mentioned</h2>
        ${r.sources.length ? `<div class="scroll"><table class="stack"><thead><tr><th>Source</th><th>Where to find it</th></tr></thead><tbody>${r.sources.map(s => `<tr><td>${boldOrig(s.cite)}${s.fixed ? ` <span class="chip">Corrected</span>` : ""}</td><td>${boldOrig(s.find)}</td></tr>`).join("")}</tbody></table></div>` : `<p class="muted">None listed.</p>`}
        <h2>Where to look for similar resources</h2>
        ${r.similar.length ? `<ul>${r.similar.map(s => `<li><b>${esc(s.name)}</b>${s.where ? ": " + esc(s.where) : ""}</li>`).join("")}</ul>` : `<p class="muted">None listed.</p>`}
        ${r.community && S.canWrite !== false ? `<p><button type="button" id="delres">Remove from shared library</button> <span id="delmsg" class="small"></span></p>` : ""}
      </div></div></article>`;
  refreshProgress(id); initSleep(r); initPacer();
  window.scrollTo(0, 0);
}
// In "Sources mentioned", the word "original" is bolded so the original work stands out.
const boldOrig = t => esc(t).replace(/\b(original)\b/gi, "<b>$1</b>");
function errataHTML(list) {
  if (!list?.length) return "";
  return list.map(e => `<p class="erratum"><b>Correction:</b> where this says “${esc(e.find)}”, ${e.replace ? `read “${esc(e.replace)}”` : "treat it with caution"}. <span class="muted">${esc(e.problem)}</span></p>`).join("");
}
function scanCtx(r) {
  return { raw: r, fixDoc: S.fixes[r.id], isEditor: S.isEditor, sampleOK: !!S.sample, webOK: S.webOK, sample: S.sample, save: p => saveFix(r.id, p) };
}
const fixQ = {};
function saveFix(rid, partial) {
  if (!S.db || !S.fixesReady) return Promise.reject(new Error("not ready"));
  const run = () => {
    const body = { ...(S.fixes[rid] || {}), ...partial, updated: Date.now() };
    S.fixes[rid] = body; patchCache = new Map();
    if (openId === rid) rerenderReader();
    return S.db.collection("corrections").doc(rid).set(body);
  };
  return (fixQ[rid] = (fixQ[rid] || Promise.resolve()).catch(() => {}).then(run));
}
function rerenderReader() {
  if (!openId || $("reader").hidden) return;
  const a = document.activeElement;
  if (a && a.closest?.("#reader") && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.id !== "sc-file") { pendingRerender = true; return; }
  const y = scrollY; renderReader(openId); scrollTo(0, y);
}
let pendingRerender = false;
document.addEventListener("focusout", () => setTimeout(() => { if (pendingRerender) { pendingRerender = false; rerenderReader(); } }, 0));
function scanUI(r) {
  return {
    msg: t => { window.Rescan.st(r.id).msg = t; const m = $("sc-msg"); if (m) m.textContent = t; },
    busy: b => { if ($("sc-run")) { $("sc-run").disabled = b; $("sc-run").textContent = b ? "Checking… this can take a minute" : "Run the check"; } if ($("sc-stop")) $("sc-stop").hidden = !b; },
    refresh: () => { const o = $("sc-out"); if (o && openId === r.id) o.innerHTML = window.Rescan.findingsHTML(byId(r.id), scanCtx(byId(r.id))); }
  };
}
function refreshProgress(id) {
  if (openId !== id || $("reader").hidden) return;
  const r = byId(id); if (!r) return;
  const n = qsOf(r).filter(q => q.type !== "pacer").length, k = answered(r, S.resp[id]?.answers);
  if ($("pbar")) $("pbar").style.width = (n ? (k / n) * 100 : isDone(id) ? 100 : 0) + "%";
  if ($("ptext")) $("ptext").textContent = n ? `${k} of ${n} questions answered` : "";
  $("donebtn").textContent = isDone(id) ? "Marked as done" : "Mark as done";
  $("donetxt").textContent = isDone(id) ? "Click again to mark it unfinished. Done items are skipped by the weekly mix and (optionally) the picker." : "";
}
function patchReaderFields() {
  if (!openId || $("reader").hidden) return;
  const a = S.resp[openId]?.answers || {};
  document.querySelectorAll("#reader [data-q]").forEach(el => {
    if (el === document.activeElement || el.tagName === "BUTTON" || /radio|checkbox/.test(el.type)) return;
    const v = a[el.dataset.q]; if (v === undefined) return;
    if (String(el.value) !== String(v)) { el.value = v; const o = $("o-" + el.dataset.q); if (o) o.textContent = v; }
  });
  document.querySelectorAll("#reader [data-qs]").forEach(el => {
    const v = a[el.dataset.qs]?.[el.dataset.key]; if (el !== document.activeElement && v !== undefined) el.value = v;
  });
  renderSleepList(); refreshProgress(openId);
}

/* sleep diary */
function sleepHTML() {
  const d = new Date(); d.setDate(d.getDate() - 1);
  const ymd = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const f = (id, label, type, extra = "") => `<label for="sl-${id}">${label}<input type="${type}" id="sl-${id}" ${extra}></label>`;
  return `<div class="q"><p>Log a night</p><form id="slform"><div class="grid2">
    ${f("date", "Night of", "date", `value="${ymd}"`)}${f("bed", "Got into bed", "time", 'value="23:00"')}${f("try", "Tried to sleep", "time", 'value="23:15"')}
    ${f("sol", "Minutes to fall asleep", "number", 'min="0" max="600" value="20"')}${f("waso", "Minutes awake in the night", "number", 'min="0" max="600" value="15"')}
    ${f("wake", "Final wake-up", "time", 'value="07:00"')}${f("up", "Got out of bed", "time", 'value="07:15"')}
    <label for="sl-q">Sleep quality<select id="sl-q"><option value="1">1 · Very poor</option><option value="2">2 · Poor</option><option value="3" selected>3 · Fair</option><option value="4">4 · Good</option><option value="5">5 · Very good</option></select></label>
    </div><p style="margin-top:10px"><label for="sl-note" class="small" style="font-weight:600">Notes (caffeine, alcohol, naps, stress)</label><input type="text" id="sl-note"></p>
    <p><button type="submit" class="pri">Add to diary</button></p></form><div id="sllist"></div></div>`;
}
const mins = t => { const [h, m] = String(t).split(":").map(Number); return h * 60 + m; };
const span = (a, b) => { let d = mins(b) - mins(a); if (d <= 0) d += 1440; return d; };
function calc(e) {
  const tib = span(e.bed, e.up), tst = Math.max(0, span(e.try, e.wake) - (+e.sol || 0) - (+e.waso || 0));
  return { tib, tst, se: tib ? Math.round((tst / tib) * 100) : 0 };
}
const hm = m => `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, "0")}m`;
function initSleep(r) {
  const form = $("slform"); if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const g = k => $("sl-" + k).value;
    if (!g("bed") || !g("try") || !g("wake") || !g("up")) return;
    const entry = { date: g("date"), bed: g("bed"), try: g("try"), sol: +g("sol") || 0, waso: +g("waso") || 0, wake: g("wake"), up: g("up"), q: +g("q"), note: g("note") };
    const rec = touch(r.id); const list = (rec.answers.log || []).filter(x => x.date !== entry.date);
    list.push(entry); list.sort((a, b) => a.date < b.date ? 1 : -1);
    rec.answers.log = list.slice(0, 120);
    $("sl-note").value = ""; renderSleepList(); refreshProgress(r.id);
  });
  renderSleepList();
}
function renderSleepList() {
  const el = $("sllist"); if (!el) return;
  const log = S.resp[openId]?.answers?.log || [];
  if (!log.length) { el.innerHTML = `<p class="small muted" style="margin-top:10px">No nights logged yet.</p>`; return; }
  const cs = log.map(calc), avg = Math.round(cs.reduce((s, c) => s + c.se, 0) / cs.length), avgT = Math.round(cs.reduce((s, c) => s + c.tst, 0) / cs.length);
  el.innerHTML = `<div style="display:flex;flex-wrap:wrap;gap:28px;margin:14px 0"><div><div class="se">${avg}%</div><div class="small muted">Average sleep efficiency (${log.length} night${log.length > 1 ? "s" : ""})</div></div><div><div class="se">${hm(avgT)}</div><div class="small muted">Average time asleep</div></div></div>
    <div class="scroll"><table class="stack"><thead><tr><th>Night</th><th>In bed</th><th>Asleep</th><th>Efficiency</th><th>Quality</th><th>Notes</th><th></th></tr></thead><tbody>${
    log.map((e, i) => `<tr><td>${esc(e.date)}</td><td>${hm(cs[i].tib)}</td><td>${hm(cs[i].tst)}</td><td><b>${cs[i].se}%</b></td><td>${esc(e.q)}/5</td><td>${esc(e.note)}</td><td><button type="button" data-delnight="${esc(e.date)}" aria-label="Delete ${esc(e.date)}">Delete</button></td></tr>`).join("")}</tbody></table></div>`;
}

/* breathing pacer */
const PATTERNS = {
  slow: { name: "Slow breathing (about 6 a minute)", steps: [["Breathe in", 5000, 1], ["Breathe out", 5000, .55]] },
  tipp: { name: "Paced breathing (4 in, 6 out)", steps: [["Breathe in", 4000, 1], ["Breathe out slowly", 6000, .55]] },
  box: { name: "Square breathing (4-4-4-4)", steps: [["Breathe in", 4000, 1], ["Hold", 4000, 1], ["Breathe out", 4000, .55], ["Hold", 4000, .55]] },
  sigh: { name: "Cyclic sighing", steps: [["Breathe in through the nose", 2500, .85], ["Top up with a second short inhale", 1000, 1], ["Long, slow exhale through the mouth", 6000, .55]] }
};
let pace = null;
function pacerHTML() {
  return `<div class="q"><div class="pacer">
    <div class="grid2" style="width:100%"><label for="pc-pat">Pattern<select id="pc-pat">${Object.entries(PATTERNS).map(([k, p]) => `<option value="${k}">${p.name}</option>`).join("")}</select></label>
    <label for="pc-min">Minutes<select id="pc-min"><option>1</option><option>3</option><option selected>5</option></select></label></div>
    <div class="orb" id="orb"></div><div class="cue" id="cue" aria-live="polite">Ready when you are</div><div class="small muted" id="pcleft"></div>
    <button type="button" class="pri" id="pcgo">Start</button><p class="saved" id="pcstat"></p></div></div>`;
}
function initPacer() {
  stopPace(false);
  const go = $("pcgo"); if (!go) return;
  const st = S.resp[openId]?.answers?.pace; if (st) $("pcstat").textContent = `${st.sessions} session${st.sessions > 1 ? "s" : ""}, ${st.minutes} min practised so far`;
}
function startPace() {
  const pat = PATTERNS[$("pc-pat").value], total = +$("pc-min").value * 60000, start = Date.now();
  let i = 0;
  const step = () => {
    if (!pace) return;
    const left = total - (Date.now() - start);
    if (left <= 0) return stopPace(true);
    const [cue, ms, sc] = pat.steps[i % pat.steps.length]; i++;
    const orb = $("orb"); if (!orb) return stopPace(false);
    orb.style.transitionDuration = ms + "ms"; orb.style.transform = `scale(${sc})`;
    $("cue").textContent = cue; $("pcleft").textContent = `${Math.ceil(left / 60000)} min left`;
    pace.t = setTimeout(step, ms);
  };
  pace = { start, t: 0 }; $("pcgo").textContent = "Stop"; step();
}
function stopPace(save) {
  if (!pace) return;
  clearTimeout(pace.t);
  const m = Math.round((Date.now() - pace.start) / 60000); pace = null;
  if ($("orb")) { $("orb").style.transform = ""; $("cue").textContent = save ? "Nicely done" : "Paused"; $("pcleft").textContent = ""; $("pcgo").textContent = "Start"; }
  if (save && m >= 1 && openId) {
    const rec = touch(openId), st = rec.answers.pace || { sessions: 0, minutes: 0 };
    rec.answers.pace = { sessions: st.sessions + 1, minutes: st.minutes + m };
    if ($("pcstat")) $("pcstat").textContent = `${rec.answers.pace.sessions} sessions, ${rec.answers.pace.minutes} min practised so far`;
  }
}

/* ---------- journal ---------- */
function journalRows() {
  return Object.entries(S.resp).map(([id, v]) => ({ id, v, r: byId(id) })).filter(x => x.r && Object.keys(x.v.answers || {}).length)
    .sort((a, b) => (b.v.updated || 0) - (a.v.updated || 0));
}
function fmtAns(q, v) {
  if (q.type === "mc") return (q.options[v] ?? "") + (v === q.answer ? " (correct)" : "");
  if (q.type === "tree") return window.FT.fmt(q, v);
  if (window.QT.TYPES.includes(q.type)) return window.QT.fmt(q, v);
  if (q.type === "sleeplog") return `${v.length} night(s) logged; average efficiency ${Math.round(v.map(calc).reduce((s, c) => s + c.se, 0) / v.length)}%`;
  if (q.type === "pacer") return `${v.sessions} session(s), ${v.minutes} min`;
  return String(v);
}
const plain = s => String(s).replace(/<[^>]+>/g, "");
function renderJournal() {
  const rows = journalRows();
  $("jlist").innerHTML = rows.length ? rows.map(({ id, v, r }) => `<div class="jr t${r.theme}">
    <span class="chip th">${r.theme} · ${esc(THEMES[r.theme].name)}</span>
    <h3 style="margin-top:8px"><a href="#r-${esc(id)}">${esc(r.title)}</a></h3>
    <p class="small muted" style="margin:0">${v.done ? "Done · " : ""}Last updated ${v.updated ? esc(new Date(v.updated).toLocaleString()) : "—"}</p>
    <dl>${qsOf(r).filter(q => v.answers[q.id] !== undefined && v.answers[q.id] !== "").map(q => `<dt>${esc(plain(q.prompt))}</dt><dd>${esc(fmtAns(q, v.answers[q.id]))}</dd>`).join("")}</dl></div>`).join("")
    : `<h2>Nothing here yet</h2><p class="muted">Answer a question in any resource and it shows up here. A good place to start is <a href="#week">this week's mix</a>.</p>`;
}
function journalText() {
  return journalRows().map(({ v, r }) => `# ${r.title}\n` + qsOf(r).filter(q => v.answers[q.id] !== undefined && v.answers[q.id] !== "")
    .map(q => `- ${plain(q.prompt)}\n  ${fmtAns(q, v.answers[q.id])}`).join("\n")).join("\n\n");
}

/* ---------- add resource ---------- */
function initAdd() {
  $("f-theme").innerHTML = Object.entries(THEMES).map(([k, t]) => `<option value="${k}">${k} · ${esc(t.name)}</option>`).join("");
  $("f-cat").innerHTML = Object.entries(CATS).map(([k, t]) => `<option value="${k}">${esc(t)}</option>`).join("");
  $("addf").addEventListener("submit", async e => {
    e.preventDefault();
    const msg = $("f-msg");
    if (!S.db) { msg.textContent = "The shared library isn't connected in this view, so this can't be saved yet."; return; }
    const doc = { title: $("f-title").value.trim(), theme: $("f-theme").value, cat: $("f-cat").value, level: +$("f-level").value, ev: $("f-ev").value,
      mins: +$("f-mins").value || 15, summary: $("f-sum").value.trim(), body: $("f-body").value, sources: $("f-src").value, similar: $("f-sim").value, created: Date.now() };
    if (!doc.title) { msg.textContent = "Add a title first."; return; }
    $("f-save").disabled = true; msg.textContent = "Saving…";
    try {
      const ref = await S.db.collection("resources").add(doc);
      e.target.reset(); msg.textContent = "Saved.";
      location.hash = "r-u-" + ref.id;
    } catch (err) {
      msg.textContent = err?.code === "invalid_argument" ? "Your access level doesn't allow adding to the shared library." : err?.code === "quota_exceeded" ? "The shared library is full." : "Couldn't save. Try again in a moment.";
    } finally { $("f-save").disabled = S.canWrite === false; }
  });
}

/* ---------- routing ---------- */
function route(soft) {
  tsCache = null;
  const h = location.hash.slice(1);
  const view = h.startsWith("r-") ? "reader" : h === "journal" ? "journal" : h === "add" ? "add" : "home";
  for (const v of ["home", "reader", "journal", "add"]) $(v).hidden = v !== view;
  if (view !== "reader") { stopPace(false); openId = null; if ($("score")) $("score").hidden = true; }
  document.querySelectorAll("#home nav a").forEach(a => a.toggleAttribute("aria-current", a.getAttribute("href") === "#" + h));
  if (view === "home") { renderWeek(); renderProgress(); renderAch(); renderChar(); renderNotes(); renderGoals(); renderPool(); renderLibrary(); if (h === "achievements" && $("achfold")) $("achfold").open = true; if (h === "claude-notes" && $("notesfold")) $("notesfold").open = true; if (!soft && /^goals(-|$)/.test(h)) $("goalsfold").open = true; if (h === "character" && $("charfold")) $("charfold").open = true; if (!soft && h && $(h)) $(h).scrollIntoView(); else if (!soft) scrollTo(0, 0); }
  else if (view === "reader") {
    const [id, part] = h.slice(2).split("~");
    if (soft && openId === id) patchReaderFields(); else renderReader(id);
    checkAch(false);
    if (!soft) { const el = part && /^p\d+$/.test(part) && $(part); if (el) requestAnimationFrame(() => el.scrollIntoView()); else scrollTo(0, 0); }
  }
  else if (view === "journal") { renderJournal(); if (!soft) scrollTo(0, 0); }
  else if (!soft) scrollTo(0, 0);
}

/* ---------- events ---------- */
const showToTop = () => { $("totop").hidden = scrollY < 600; };
addEventListener("scroll", showToTop, { passive: true });
document.addEventListener("click", e => {
  const b = e.target.closest("button,a"); if (!b) return;
  if (b.id === "toastx") { $("toast").hidden = true; return; }
  if (b.dataset.seen && S.cloud) { S.db.collection(CL(S.uid) + "/notes").doc(b.dataset.seen).update({ seen: true }).catch(() => {}); return; }
  if (b.id === "notespause" && S.cloud) { S.db.collection(CL(S.uid) + "/settings").doc("prefs").set({ paused: !S.prefs.paused, changed: new Date().toISOString() }).catch(() => {}); return; }
  if (b.getAttribute("href") === "#achievements" && $("achfold")) $("achfold").open = true;
  if (b.getAttribute("href") === "#claude-notes" && $("notesfold")) $("notesfold").open = true;
  if (b.getAttribute("href") === "#character" && $("charfold")) $("charfold").open = true;
  if (/^#goals(-|$)/.test(b.getAttribute("href") || "")) $("goalsfold").open = true;
  if (b.id === "totop") { scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); return; }
  if (b.closest("#toast") && b.tagName === "A") $("toast").hidden = true;
  if (b.dataset.jump) { e.preventDefault(); if (b.dataset.jump === "scan" && $("scanbox")) $("scanbox").open = true; $(b.dataset.jump)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); return; }
  if (b.matches(".opts button")) {
    const r = byId(openId), q = qsOf(r).find(x => x.id === b.dataset.q), i = +b.dataset.i;
    setAnswer(openId, q.id, i);
    b.parentElement.querySelectorAll("button").forEach((x, j) => x.className = j === q.answer ? "right" : j === i ? "wrong" : "");
    const fb = document.querySelector(`[data-fb="${q.id}"]`);
    fb.innerHTML = (i === q.answer ? "Correct. " : "Not quite. ") + (r.community ? esc(q.explain) : q.explain);
    return;
  }
  if (b.dataset.ogopen !== undefined && !b.closest("#orig")) { const r = byId(openId); if (r) window.Orig.open(r, { onChange: rerenderReader }, b.dataset.ogopen); return; }
  if (b.id === "sc-run") { const r = byId(openId); window.Rescan.run(r, scanCtx(r), scanUI(r)); return; }
  if (b.id === "sc-stop") { window.Rescan.st(openId).ctrl?.abort(); return; }
  if (b.dataset.scdismiss) { window.Rescan.st(openId).dismissed.add(+b.dataset.scdismiss); scanUI(byId(openId)).refresh(); return; }
  if (b.dataset.scapply) { const r = byId(openId); b.disabled = true; b.textContent = "Applying…"; window.Rescan.applyFinding(r, scanCtx(r), +b.dataset.scapply)?.catch(() => { b.disabled = false; b.textContent = "Couldn't save; try again"; }); return; }
  if (b.dataset.scundo) { b.disabled = true; window.Rescan.undo(scanCtx(byId(openId)), b.dataset.scundo).catch(() => { b.disabled = false; b.textContent = "Couldn't undo; try again"; }); return; }
  if (b.dataset.logdel) { const qid = b.dataset.logdel, q = qsOf(byId(openId)).find(x => x.id === qid), rec = touch(openId);
    rec.answers[qid] = (rec.answers[qid] || []).filter((_, i) => i !== +b.dataset.i); lsSet("resp", S.resp); $("lgl-" + qid).innerHTML = window.QT.logList(q, rec.answers[qid]); refreshProgress(openId); return; }
  if (b.id === "donebtn") { const rec = touch(openId); rec.done = !rec.done; if (rec.done) rec.doneAt = Date.now(); refreshProgress(openId); checkAch(true); return; }
  if (b.id === "pcgo") { pace ? stopPace(true) : startPace(); return; }
  if (b.dataset.delnight) { const rec = touch(openId); rec.answers.log = (rec.answers.log || []).filter(x => x.date !== b.dataset.delnight); renderSleepList(); refreshProgress(openId); return; }
  if (b.id === "draw") { draw(); return; }
  if (b.id === "reshuffle") { const k = weekMix().key; S.weekShift[k] = (S.weekShift[k] || 0) + 1; lsSet("weekShift", S.weekShift); renderWeek(); return; }
  if (b.id === "copyj") { navigator.clipboard?.writeText(journalText()).then(() => $("copied").textContent = "Copied.", () => $("copied").textContent = "Copy isn't allowed here; select the text below instead."); return; }
  if (b.id === "delres") {
    const r = byId(openId); if (!r?.docId) return;
    if (b.dataset.armed !== "1") { b.dataset.armed = "1"; b.textContent = "Click again to remove it for everyone"; return; }
    S.db.collection("resources").doc(r.docId).delete().then(() => location.hash = "library", () => $("delmsg").textContent = "Couldn't remove it (you may not have permission).");
  }
});
document.addEventListener("input", e => {
  const t = e.target;
  if (t.dataset?.g || t.id === "f-skip" || t.id === "f-comm") {
    if (t.dataset.g) { const g = t.dataset.g, val = g === "level" ? +t.value : t.value; S.filters[g] = t.checked ? [...new Set([...S.filters[g], val])] : S.filters[g].filter(x => String(x) !== String(val)); }
    if (t.id === "f-skip") S.filters.skipDone = t.checked;
    if (t.id === "f-comm") S.filters.community = t.checked;
    lsSet("filters", S.filters); renderPool(); return;
  }
  if (t.id === "f-q") { S.q = t.value; renderPool(); return; }
  if (t.id === "sc-src") { window.Orig.remember(openId, t.value); return; }
  if (t.dataset?.sck) { const m = window.Rescan.st(openId); m.kinds = t.checked ? [...new Set([...m.kinds, t.dataset.sck])] : m.kinds.filter(k => k !== t.dataset.sck); return; }
  if (t.id === "sc-web") { window.Rescan.st(openId).web = t.checked; return; }
  if (t.dataset?.qc) { setAnswer(openId, t.dataset.qc, [...document.querySelectorAll(`[data-qc="${t.dataset.qc}"]`)].filter(x => x.checked).map(x => +x.value));
    const q = qsOf(byId(openId)).find(x => x.id === t.dataset.qc), fb = $("ty-" + t.dataset.qc); if (q && fb) fb.innerHTML = window.QT.tallyText(q, S.resp[openId].answers[q.id]); return; }
  if (t.dataset?.qr) { setAnswer(openId, t.dataset.qr, +t.value); return; }
  if (t.dataset?.qg) { const cur = { ...(S.resp[openId]?.answers?.[t.dataset.qg] || {}) }; cur[t.dataset.row] = +t.value; setAnswer(openId, t.dataset.qg, cur);
    const q = qsOf(byId(openId)).find(x => x.id === t.dataset.qg), fb = $("gfb-" + t.dataset.qg); if (q && fb) fb.innerHTML = window.QT.gridFb(q, cur); return; }
  if (t.dataset?.qs) {
    const qid = t.dataset.qs, cur = { ...(S.resp[openId]?.answers?.[qid] || {}), [t.dataset.key]: t.value };
    setAnswer(openId, qid, cur);
    const q = qsOf(byId(openId)).find(x => x.id === qid), o = $("sm-" + qid); if (q && o) o.innerHTML = window.QT.sumText(q, cur); return;
  }
  if (t.dataset?.spend) { const o = $("sp-" + t.dataset.q); if (o) o.innerHTML = window.QT.spendText(+t.value || 0); }
  if (t.closest("#reader") && t.dataset.q) {
    const v = t.type === "range" ? +t.value : t.value;
    if (t.type === "range") $("o-" + t.dataset.q).textContent = v;
    setAnswer(openId, t.dataset.q, v);
  }
});
document.addEventListener("submit", e => {
  const f = e.target.closest?.("[data-logform]"); if (!f) return;
  e.preventDefault();
  const qid = f.dataset.logform, q = qsOf(byId(openId)).find(x => x.id === qid), entry = window.QT.readLog(q);
  if (!entry) return;
  const rec = touch(openId); rec.answers[qid] = [entry, ...(rec.answers[qid] || [])].slice(0, 200); lsSet("resp", S.resp);
  window.QT.clearLog(q); $("lgl-" + qid).innerHTML = window.QT.logList(q, rec.answers[qid]); refreshProgress(openId);
});
document.addEventListener("change", async e => {
  const t = e.target; if (t.id !== "sc-file" || !t.files?.[0]) return;
  const id = openId, msg = $("sc-filemsg"), say = x => { if (msg) msg.textContent = x; };
  try {
    const text = await window.Rescan.readFile(t.files[0], say);
    window.Orig.remember(id, text, true);
    if ($("sc-src") && openId === id) $("sc-src").value = text;
    say(`${text.length.toLocaleString()} characters read from ${t.files[0].name}` + (text.length > window.Rescan.MAXSRC ? " (the first 60,000 will be used)" : ""));
  } catch (err) { say(err?.message && err.message !== "load" ? err.message : "Couldn't read that file. Paste the text instead."); }
  t.value = "";
});
addEventListener("hashchange", () => route(false));
{ const nav = document.querySelector('#home nav');
  if (nav) nav.insertAdjacentHTML("beforeend", Object.entries(THEMES).map(([k, t]) => `<a class="navth t${k}" href="#theme-${k}" title="${esc(t.name)}"><span class="tag" aria-hidden="true">${k}</span><span class="sr">Theme ${k}: ${esc(t.name)}</span></a>`).join("")); }
addEventListener("claude:export", e => e.detail.setRows("#themes", all().map(r => ({
  Theme: THEMES[r.theme].name, Title: r.title, Category: CATS[r.cat], Level: LEVELS[r.level], Evidence: EVS[r.ev], Minutes: String(r.mins),
  Summary: r.summary, Done: isDone(r.id) ? "Yes" : "No", Sources: r.sources.map(s => s.cite + " (" + s.find + ")").join("; ")
}))));

renderFilters(); initAdd(); route(false); connect();
/* Remember whether the rescan panel is open for each resource (it starts collapsed). */
document.addEventListener("toggle", e => { if (e.target.id === "scanbox" && openId) window.Rescan.st(openId).open = e.target.open; }, true);
}
