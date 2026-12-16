/*
 * Shopping list, cost estimate, leftovers and "use it up" suggestions.
 */
(function (root) {
  const P = typeof module !== 'undefined' && module.exports ? require('./parse.js') : root.MP_PARSE;
  const CAT = typeof module !== 'undefined' && module.exports ? require('../data/catalog.js') : root.MP_CATALOG;
  const { unitInfo } = P;

  // How many base units of `item` is ONE of the given volume unit (ml)?
  function perMl(item) {
    const c = item.conv || {};
    if (c.ml) return c.ml;
    if (c.cup) return c.cup / 236.6;
    if (c.tbsp) return c.tbsp / 14.787;
    if (c.tsp) return c.tsp / 4.929;
    return null;
  }
  function perG(item) {
    const c = item.conv || {};
    if (c.g) return c.g;
    return null;
  }

  // Convert one amount {qty, unit} into item.base units. Returns {amount, approx} or null.
  function convertAmount(a, item, strict) {
    const c = item.conv || {};
    const info = unitInfo(a.unit) || { dim: 'count', unit: 'each' };
    const u = info.unit;
    if (info.dim === 'mass') {
      const g = a.qty * info.factor;
      if (item.base === 'g') return { amount: g };
      if (perG(item)) return { amount: g * perG(item) };
      if (item.base === 'ml' && !strict) return { amount: g, approx: true };
      return null;
    }
    if (info.dim === 'volume') {
      const ml = a.qty * info.factor;
      if (c[u] != null && u !== 'cup') return { amount: a.qty * c[u] };
      if (item.base === 'ml') return { amount: ml };
      if (perMl(item)) return { amount: ml * perMl(item) };
      if (item.base === 'g' && !strict) return { amount: ml, approx: true }; // assume water density
      return null;
    }
    // count units
    if (c[u] != null) return { amount: a.qty * c[u] };
    if (u === 'each' || u === 'egg') {
      if (item.base === 'each') return { amount: a.qty };
      if (c.each != null) return { amount: a.qty * c.each };
      if (!strict) return { amount: a.qty * item.pkg.size, approx: true };
      return null;
    }
    if (u === 'dozen') return convertAmount({ qty: a.qty * 12, unit: 'each' }, item, strict);
    if (['package', 'packet', 'can', 'block', 'jar', 'bag', 'box', 'bottle', 'carton', 'bunch', 'head'].includes(u)) {
      return { amount: a.qty * item.pkg.size, approx: !strict ? true : undefined };
    }
    if (u === 'pinch' && !strict) return { amount: item.base === 'g' ? 0.3 * a.qty : 0.1, approx: true };
    if (u === 'handful' && !strict) return { amount: item.base === 'g' ? 15 * a.qty : a.qty, approx: true };
    if (!strict && c.each != null) return { amount: a.qty * c.each, approx: true };
    if (!strict && item.base === 'each') return { amount: a.qty, approx: true };
    return null;
  }

  // Pick the best amount for this ingredient and convert to base units.
  function convertToBase(ing, item, scale = 1) {
    const list = (ing.amounts || []).map((a) => ({ ...a, qty: a.qty * scale }));
    if (!list.length) return { amount: (item.dflt || 0) * scale, unquantified: true };
    // 0) the recipe's main amount is a counted unit we know exactly ("1 block tofu", "2 heads")
    const main = list[0];
    const mi = unitInfo(main.unit) || { dim: 'count', unit: 'each' };
    if (mi.dim === 'count' && ((item.conv || {})[mi.unit] != null || (mi.unit === 'each' && item.base === 'each'))) return convertAmount(main, item, true);
    // 1) an amount already in the item's own dimension (e.g. "(200g)" for a gram-based item)
    for (const a of list) {
      const info = unitInfo(a.unit);
      if (!info) continue;
      if ((item.base === 'g' && info.dim === 'mass') || (item.base === 'ml' && info.dim === 'volume')) return convertAmount(a, item, true);
    }
    // 2) the first amount with an exact conversion
    for (const a of list) { const r = convertAmount(a, item, true); if (r) return r; }
    // 3) anything at all, flagged approximate
    for (const a of list) { const r = convertAmount(a, item, false); if (r) return { ...r, approx: true }; }
    return { amount: (item.dflt || 0) * scale, unquantified: true };
  }

  // Cheapest mix of whole packages that covers `need` (base units). Items can come in
  // several sizes (e.g. queso fresco 8 oz / 14.5 oz / 35 oz); this tries every mix.
  function bestBuy(need, pkgs) {
    const sorted = [...pkgs].sort((a, b) => b.size - a.size);
    const target = Math.max(need, 1e-6); // buy at least one package even when the amount is unknown
    let best = null;
    const go = (i, rem, parts, cost, units) => {
      if (rem <= 1e-6) {
        if (!best || cost < best.cost - 1e-9 || (Math.abs(cost - best.cost) < 1e-9 && units < best.units)) best = { parts: parts.filter((p) => p.n), cost, units };
        return;
      }
      if (i === sorted.length) return;
      const p = sorted[i];
      for (let n = Math.ceil(rem / p.size - 1e-6); n >= 0; n--) go(i + 1, rem - n * p.size, parts.concat([{ pkg: p, n }]), cost + n * p.price, units + n * p.size);
    };
    go(0, target, [], 0, 0);
    return best;
  }

  function perishOf(item) {
    if (item.perish != null) return item.perish;
    return CAT.SECTION_PERISH[item.cat] ?? 0.5;
  }

  /*
   * recipes:  [{ id, title, ingredients }]
   * plan:     [{ recipeId, scale }]
   * catalog:  merged catalog (defaults + overrides + custom items)
   * opts:     { pantry: Set(itemId), includeOptional: bool, match: fn }
   */
  function computeList(recipes, plan, catalog, opts) {
    const byId = Object.fromEntries(catalog.map((i) => [i.id, i]));
    const recipeById = Object.fromEntries(recipes.map((r) => [r.id, r]));
    const need = {}; // itemId -> { item, amount, uses: [] , approx, unquantified }
    const unmatched = [];
    for (const entry of plan) {
      const r = recipeById[entry.recipeId];
      if (!r) continue;
      for (const ing of r.ingredients) {
        if (ing.header || ing.removed || (ing.free && !ing.itemId)) continue;
        if (ing.optional && !opts.includeOptional) continue;
        const item = ing.itemId === '__none' ? null : ing.itemId ? byId[ing.itemId] : opts.match(ing);
        if (!item) { if (ing.itemId !== '__none') unmatched.push({ recipe: r.title, raw: ing.raw }); continue; }
        const conv = convertToBase(ing, item, entry.scale || 1);
        const n = (need[item.id] = need[item.id] || { item, amount: 0, uses: [], approx: false, unquantified: false });
        n.amount += conv.amount;
        n.approx = n.approx || !!conv.approx;
        n.unquantified = n.unquantified || !!conv.unquantified;
        n.uses.push({ recipe: r.title, recipeId: r.id, raw: ing.raw, amount: conv.amount });
      }
    }
    const lines = [];
    let total = 0;
    for (const n of Object.values(need)) {
      const item = n.item;
      const have = opts.pantry.has(item.id);
      const onHand = (opts.onHand && opts.onHand[item.id]) || 0;
      const toBuy = Math.max(0, n.amount - onHand);
      // Fully covered by what was already bought (an unquantified need counts as covered by any amount).
      const bought = !have && onHand > 0 && (toBuy <= 1e-9 || (n.unquantified && !n.amount));
      let buyUnits = 0, packages = 0, cost = 0, parts = [];
      if (!have && !bought) {
        if (item.sold === 'weight') {
          buyUnits = Math.max(toBuy, item.minBuy || 0, 1);
          cost = (buyUnits / item.pkg.size) * item.pkg.price;
        } else {
          const b = bestBuy(toBuy, item.pkgs && item.pkgs.length ? item.pkgs : [item.pkg]);
          parts = b.parts;
          packages = parts.reduce((t, p) => t + p.n, 0);
          buyUnits = b.units;
          cost = b.cost;
        }
      }
      const leftover = have ? 0 : Math.max(0, buyUnits + onHand - n.amount);
      total += cost;
      const unitPrice = buyUnits > 0 ? cost / buyUnits : item.pkg.price / item.pkg.size;
      lines.push({ ...n, have, bought, onHand: have ? 0 : onHand, packages, parts, buyUnits, cost, leftover, leftoverValue: leftover * unitPrice, perish: perishOf(item) });
    }
    const order = CAT.SECTION_ORDER;
    lines.sort((a, b) => (order.indexOf(a.item.cat) - order.indexOf(b.item.cat)) || a.item.name.localeCompare(b.item.name));
    return { lines, total, unmatched };
  }

  // Rank recipes NOT in the plan by how much leftover (perishable) food they would use.
  // soloFor(recipe) may return that recipe's own shopping list from a cache (the app keeps one).
  function suggest(recipes, plan, catalog, opts, limit = 6, soloFor) {
    const inPlan = new Set(plan.map((p) => p.recipeId));
    const base = computeList(recipes, plan, catalog, opts);
    const leftovers = Object.fromEntries(base.lines.filter((l) => l.leftover > 0).map((l) => [l.item.id, l]));
    // Food bought without a plan that the plan doesn't use (or use all of) counts as left over too.
    const byId = Object.fromEntries(catalog.map((i) => [i.id, i]));
    for (const [id, amt] of Object.entries(opts.onHand || {})) {
      if (leftovers[id] || !byId[id] || !(amt > 0)) continue;
      const line = base.lines.find((l) => l.item.id === id);
      const rem = amt - (line ? line.amount : 0);
      if (rem > 1e-9) leftovers[id] = { item: byId[id], leftover: rem, perish: perishOf(byId[id]) };
    }
    if (!Object.keys(leftovers).length) return [];
    const out = [];
    for (const r of recipes) {
      if (inPlan.has(r.id)) continue;
      const solo = soloFor ? soloFor(r) : computeList(recipes, [{ recipeId: r.id, scale: 1 }], catalog, { ...opts });
      let score = 0;
      const uses = [];
      for (const l of solo.lines) {
        const left = leftovers[l.item.id];
        if (!left || l.unquantified && !l.amount) continue;
        const used = Math.min(l.amount, left.leftover);
        if (used <= 0) continue;
        const value = (used / l.item.pkg.size) * l.item.pkg.price;
        score += value * left.perish;
        uses.push({ item: l.item, used, value, fraction: used / left.leftover });
      }
      if (score < 0.05) continue;
      out.push({ recipe: r, score, uses: uses.sort((a, b) => b.value * perishOf(b.item) - a.value * perishOf(a.item)) });
    }
    out.sort((a, b) => b.score - a.score);
    // What each would add to the list is only worked out for the suggestions actually shown.
    const top = out.slice(0, limit);
    const before = Object.fromEntries(base.lines.map((l) => [l.item.id, l.cost]));
    for (const s of top) {
      const withR = computeList(recipes, plan.concat([{ recipeId: s.recipe.id, scale: 1 }]), catalog, opts);
      let extraFresh = 0, extraPantry = 0;
      for (const l of withR.lines) {
        const d = l.cost - (before[l.item.id] || 0);
        if (d <= 0.001) continue;
        if (perishOf(l.item) >= 0.3) extraFresh += d; else extraPantry += d;
      }
      Object.assign(s, { extraCost: withR.total - base.total, extraFresh, extraPantry });
    }
    return top;
  }

  // Human-readable amounts
  function fmtAmount(amount, item) {
    const r = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toString();
    if (item.base === 'g') {
      if (amount >= 1000) return `${r(amount / 1000, 2)} kg (${r(amount / 453.6, 1)} lb)`;
      if (amount >= 100) return `${Math.round(amount)} g (${r(amount / 28.35, 1)} oz)`;
      return `${r(amount, amount < 10 ? 1 : 0)} g`;
    }
    if (item.base === 'ml') {
      if (amount >= 60) return `${r(amount / 236.6, 2)} cups`;
      if (amount >= 14) return `${r(amount / 14.787, 1)} tbsp`;
      return `${r(amount / 4.929, 1)} tsp`;
    }
    let label = item.unitLabel || '';
    if (label && amount <= 1.0001) label = label.replace(/ies$/, 'i').replace(/s$/, '');
    return `${r(amount, amount < 3 ? 2 : 1)}${label ? ' ' + label : ''}`;
  }

  const api = { bestBuy, convertToBase, convertAmount, computeList, suggest, fmtAmount, perishOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.MP_PLANNER = api;
})(typeof window !== 'undefined' ? window : globalThis);
