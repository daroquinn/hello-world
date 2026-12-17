/* Extra question types for worksheet-style resources.
   checks: tick-all-that-apply → array of option indexes
   choice: pick one (not graded) → option index
   grid:   one choice per row (e.g. frequency, Yes/Maybe/No) → {rowIndex: colIndex}
           with `answers` (a column index per row) it becomes a graded matching quiz
   line:   one-line text; number: a number (with optional unit)
   spend:  weekly amount with month (×4) and year (×52) worked out
   log:    repeating entries with named fields → array of objects
   Prompts and options in curated resources are trusted HTML; values typed by people are always escaped. */
window.QT = (() => {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const plain = s => String(s ?? "").replace(/<[^>]+>/g, "");
  const money = n => "$" + (Math.round(n * 100) / 100).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  const TYPES = ["checks", "choice", "grid", "line", "number", "spend", "log"];

  function html(q, v) {
    const p = q.prompt, id = `a-${q.id}`;
    if (q.type === "checks") {
      const on = new Set(Array.isArray(v) ? v : []);
      return `<div class="q"><fieldset><legend>${p}</legend><div class="ck">${q.options.map((o, i) =>
        `<label><input type="checkbox" id="${id}-${i}" data-qc="${q.id}" value="${i}" ${on.has(i) ? "checked" : ""}><span>${o}</span></label>`).join("")}</div></fieldset><p class="saved" data-saved="${q.id}"></p></div>`;
    }
    if (q.type === "choice") {
      return `<div class="q"><fieldset><legend>${p}</legend><div class="tg">${q.options.map((o, i) =>
        `<label><input type="radio" name="${id}" id="${id}-${i}" data-qr="${q.id}" value="${i}" ${v === i ? "checked" : ""}>${o}</label>`).join("")}</div></fieldset><p class="saved" data-saved="${q.id}"></p></div>`;
    }
    if (q.type === "grid") {
      const val = v && typeof v === "object" ? v : {};
      return `<div class="q"><p>${p}</p><div class="scroll"><table class="grid"><thead><tr><th></th>${q.cols.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>${
        q.rows.map((r, ri) => `<tr><td>${r}</td>${q.cols.map((c, ci) => `<td><input type="radio" name="${id}-${ri}" id="${id}-${ri}-${ci}" data-qg="${q.id}" data-row="${ri}" value="${ci}" ${val[ri] === ci ? "checked" : ""} aria-label="${esc(plain(r))}: ${esc(plain(c))}"></td>`).join("")}</tr>`).join("")
      }</tbody></table></div>${q.answers ? `<p class="fb" id="gfb-${q.id}" aria-live="polite">${gridFb(q, val)}</p>` : ""}<p class="saved" data-saved="${q.id}"></p></div>`;
    }
    if (q.type === "line" || q.type === "number") {
      return `<div class="q"><p><label for="${id}">${p}</label></p><div style="display:flex;gap:8px;align-items:center"><input type="${q.type === "number" ? "number" : "text"}" id="${id}" data-q="${q.id}" value="${esc(v ?? "")}" ${q.type === "number" ? `min="${q.min ?? 0}" max="${q.max ?? 100000}" style="max-width:10em"` : ""}>${q.unit ? `<span>${q.unit}</span>` : ""}</div><p class="saved" data-saved="${q.id}"></p></div>`;
    }
    if (q.type === "spend") {
      const w = +v || 0;
      return `<div class="q"><p><label for="${id}">${p}</label></p><div style="display:flex;gap:8px;align-items:center"><span>$</span><input type="number" id="${id}" data-q="${q.id}" data-spend="1" min="0" step="any" value="${esc(v ?? "")}" style="max-width:10em"><span>per week</span></div>
        <p id="sp-${q.id}" class="spend">${spendText(w)}</p><p class="saved" data-saved="${q.id}"></p></div>`;
    }
    if (q.type === "log") return `<div class="q"><p>${p}</p><form data-logform="${q.id}" class="grid2">${q.fields.map(f => fieldHTML(q, f)).join("")}
        <p style="grid-column:1/-1;margin:4px 0 0"><button type="submit" class="pri">Add entry</button></p></form><div id="lgl-${q.id}">${logList(q, v)}</div></div>`;
    return "";
  }
  /* Graded grid: feedback once every row has an answer, naming the right column for each miss. */
  function gridFb(q, v) {
    const val = v && typeof v === "object" ? v : {};
    if (!q.answers || Object.keys(val).length < q.rows.length) return q.answers ? "Answer every row to check your matches." : "";
    const miss = q.rows.map((r, i) => +val[i] === q.answers[i] ? null : `<li>${r}: <b>${q.cols[q.answers[i]]}</b></li>`).filter(Boolean);
    const n = q.rows.length - miss.length;
    return `<b>${n} of ${q.rows.length} correct.</b>${miss.length ? ` The ones to revisit:<ul>${miss.join("")}</ul>` : " Nice work."}${q.explain ? " " + q.explain : ""}`;
  }
  function spendText(w) { return w > 0 ? `About <b>${money(w * 4)}</b> a month and <b>${money(w * 52)}</b> a year.` : "Enter a weekly amount to see the monthly and yearly totals."; }
  function fieldHTML(q, f) {
    const id = `lg-${q.id}-${f.k}`, wide = f.type === "textarea" ? ' style="grid-column:1/-1"' : "";
    if (f.type === "choice") return `<label for="${id}">${f.label}<select id="${id}"><option value=""></option>${f.options.map(o => `<option>${esc(o)}</option>`).join("")}</select></label>`;
    if (f.type === "textarea") return `<label for="${id}"${wide}>${f.label}<textarea id="${id}" style="min-height:64px"></textarea></label>`;
    const val = f.type === "date" ? today() : "";
    return `<label for="${id}">${f.label}<input type="${f.type || "text"}" id="${id}" value="${val}"></label>`;
  }
  function today() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
  function logList(q, v) {
    const list = Array.isArray(v) ? v : [];
    if (!list.length) return `<p class="small muted" style="margin-top:10px">No entries yet.</p>`;
    return `<div class="scroll" style="margin-top:12px"><table class="stack"><thead><tr>${q.fields.map(f => `<th>${f.label}</th>`).join("")}<th></th></tr></thead><tbody>${
      list.map((e, i) => `<tr>${q.fields.map(f => `<td>${esc(e[f.k])}</td>`).join("")}<td><button type="button" data-logdel="${q.id}" data-i="${i}" aria-label="Delete entry">Delete</button></td></tr>`).join("")}</tbody></table></div>`;
  }
  function readLog(q) {
    const e = {}; let any = false;
    for (const f of q.fields) { const el = document.getElementById(`lg-${q.id}-${f.k}`); e[f.k] = el ? el.value.trim() : ""; if (e[f.k] && f.type !== "date") any = true; }
    return any ? e : null;
  }
  function clearLog(q) { for (const f of q.fields) { const el = document.getElementById(`lg-${q.id}-${f.k}`); if (el && f.type !== "date") el.value = ""; } }
  function answered(q, v) {
    if (v === undefined || v === null || v === "") return false;
    if (Array.isArray(v)) return v.length > 0;
    if (typeof v === "object") return Object.keys(v).length > 0;
    return true;
  }
  function fmt(q, v) {
    if (q.type === "checks") return (v || []).map(i => plain(q.options[i])).join("; ");
    if (q.type === "choice") return plain(q.options[v] ?? "");
    if (q.type === "grid") return Object.entries(v || {}).map(([r, c]) => `${plain(q.rows[r])}: ${plain(q.cols[c])}${q.answers ? (q.answers[r] === c ? " (correct)" : " (should be " + plain(q.cols[q.answers[r]]) + ")") : ""}`).join("; ");
    if (q.type === "spend") return `$${v} a week (about ${money(v * 4)} a month, ${money(v * 52)} a year)`;
    if (q.type === "number") return `${v}${q.unit ? " " + plain(q.unit) : ""}`;
    if (q.type === "log") return (v || []).map(e => q.fields.map(f => e[f.k] ? `${plain(f.label)}: ${e[f.k]}` : "").filter(Boolean).join(", ")).join(" | ");
    return String(v);
  }
  return { TYPES, html, fmt, answered, readLog, clearLog, logList, spendText, gridFb };
})();
