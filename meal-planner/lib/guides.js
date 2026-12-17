/*
 * Ingredient guides: how to choose, store, prep and serve a store item.
 *
 * A guide is { sections: [{ kind, label, text }], source, updatedAt }
 *   kind  : 'select' | 'store' | 'prep' | 'serve' | 'other'
 *   label : optional sub-heading within the kind, e.g. 'Mature' or 'Young' under Choose
 *   text  : plain text; a blank line starts a new paragraph
 * Built-in guides live in data/guides.js; your own (or edited) guides are saved by the app
 * and win over the built-in ones.
 */
(function (root) {
  const KINDS = [
    { key: 'select', name: 'Choose', words: /\b(select|selecting|selection|choos\w*|purchas\w*|buy\w*|look for|pick\w*|mature|young|ripe\w*|shop\w*)\b/i },
    { key: 'store', name: 'Store', words: /\b(stor\w*|keep\w*|freez\w*|refrigerat\w*|shelf life)\b/i },
    { key: 'prep', name: 'Prep', words: /\b(prep\w*|clean\w*|wash\w*|cut\w*|peel\w*|trim\w*)\b/i },
    { key: 'serve', name: 'Serve', words: /\b(serv\w*|cook\w*|eat\w*|uses?|pair\w*|recipes?|ideas?)\b/i },
    { key: 'other', name: 'Notes', words: /\b(notes?|safety|tips?|about)\b/i },
  ];
  const KIND_NAME = Object.fromEntries(KINDS.map((k) => [k.key, k.name]));
  const kindOf = (heading) => (KINDS.find((k) => k.words.test(heading)) || {}).key || null;

  // A line that looks like a heading: short, no sentence punctuation at the end.
  const isHeading = (line) => line.length <= 40 && !/[.,;:!?)]$/.test(line) && !/^[-•*\d]/.test(line) && /^[A-Z]/.test(line) && line.split(/\s+/).length <= 5;

  /*
   * Split pasted text (e.g. copied from a sheet like "Purchase and storage / Mature chayotes /
   * Look for... / Store / Store chayotes in...") into sections. Group headings that are
   * followed straight away by another heading ("Purchase and storage") are dropped, and so is
   * a title line ending in a colon phrase ("Chayotes: Resources").
   */
  function splitText(text) {
    const lines = String(text || '').replace(/\r/g, '').split('\n').map((l) => l.trim());
    const blocks = []; // { heading, paras: [] }
    let cur = null, para = [];
    const flush = () => { if (para.length && cur) cur.paras.push(para.join(' ').replace(/\s+/g, ' ')); para = []; };
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (!line) { flush(); continue; }
      // A sentence that wraps onto a line starting in lower case isn't a heading.
      const next = lines.slice(i + 1).find((l) => l) || '';
      if ((isHeading(line) && !/^[a-z]/.test(next)) || (/^[^.]{2,40}:\s*[A-Z][\w ]{0,25}$/.test(line) && i === 0)) {
        flush();
        cur = { heading: line, paras: [] };
        blocks.push(cur);
        continue;
      }
      if (!cur) { cur = { heading: '', paras: [] }; blocks.push(cur); }
      // Join hyphen-broken words from scans ("refrig-\nerated").
      if (para.length && /[a-z]-$/.test(para[para.length - 1])) para[para.length - 1] = para[para.length - 1].slice(0, -1) + line;
      else para.push(line);
    }
    flush();
    const out = [];
    let lastKind = 'other';
    for (const b of blocks) {
      if (!b.paras.length) continue; // a title or group heading
      const k = b.heading ? kindOf(b.heading) : null;
      const kind = k || lastKind;
      // The heading becomes a sub-label unless it just names the kind ("Store", "Prep").
      const plain = b.heading && k && new RegExp(`^(${KIND_NAME[k]}|${b.heading.split(/\s+/)[0]})$`, 'i').test(b.heading.trim()) && b.heading.trim().split(/\s+/).length === 1;
      out.push({ kind, label: b.heading && !plain ? b.heading : '', text: b.paras.join('\n\n') });
      lastKind = kind;
    }
    return out;
  }

  const isEmpty = (g) => !g || !(g.sections || []).some((s) => (s.text || '').trim());

  // Sections in the order Choose, Store, Prep, Serve, Notes (keeping your order within each).
  function grouped(g) {
    const by = {};
    for (const s of (g && g.sections) || []) if ((s.text || '').trim()) (by[s.kind] = by[s.kind] || []).push(s);
    return KINDS.filter((k) => by[k.key]).map((k) => ({ kind: k.key, name: k.name, sections: by[k.key] }));
  }

  function toHtml(g, esc) {
    const paras = (t) => t.split(/\n\s*\n/).map((p) => `<p>${esc(p.trim()).replace(/\n/g, '<br>')}</p>`).join('');
    return grouped(g).map((grp) => `<section class="guide-col guide-${grp.kind}"><h3>${esc(grp.name)}</h3>${grp.sections.map((s) => `${s.label ? `<h4>${esc(s.label)}</h4>` : ''}${paras(s.text)}`).join('')}</section>`).join('');
  }

  function toText(g, itemName) {
    const out = [itemName ? `${itemName}: guide` : 'Guide'];
    for (const grp of grouped(g)) {
      out.push('', grp.name.toUpperCase());
      for (const s of grp.sections) { if (s.label) out.push(s.label); out.push(s.text.trim()); }
    }
    if (g && g.source) out.push('', `Source: ${g.source}`);
    return out.join('\n');
  }

  const api = { KINDS, KIND_NAME, splitText, isEmpty, grouped, toHtml, toText };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.MP_GUIDE_LIB = api;
})(typeof self !== 'undefined' ? self : this);
