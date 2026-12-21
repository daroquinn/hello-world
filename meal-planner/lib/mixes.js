/* Spice-mix suggestions.
 * When a recipe's title contains the name of one of your spice mixes (recipes tagged "spice mix"),
 * suggest the mix's spices and herbs that the recipe doesn't already use.
 * "Tomato sauce herb mix (no salt)" is named "tomato sauce", so a recipe called "Tomato Sauce"
 * or "Ricotta Polpette in Tomato Sauce" is matched. Mixes named for what they go with
 * ("Spice mix for black beans, tacos, and tofu") and the all-purpose mix match no titles.
 */
(function (root) {
  const fold = (s) => String(s || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’‘`]/g, "'");
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  // A mix's name, from its title: drop "(no salt)", "(without hyssop)", and the words
  // "spice mix", "herb mix", "seasoning", "spice", "powder" and "mix".
  function mixName(title) {
    let t = fold(title).replace(/\([^)]*\)/g, ' ');
    if (/^\s*(spice|herb) mix for\b/.test(t) || /^\s*all[- ]purpose\b/.test(t)) return null;
    t = t.replace(/\b(spice|herb) mix\b|\bseasoning\b|\bmix\b/g, ' ').replace(/\s+/g, ' ').trim();
    if (/^curry powder$/.test(t)) t = 'curry';
    if (/^pumpkin pie spice$/.test(t)) t = 'pumpkin pie';
    t = t.replace(/\s+spice$/, '');
    return t || null;
  }
  // Other ways a title says the same name.
  const ALSO = {
    'bbq & grilled veg': ['bbq', 'barbecue', 'barbecued', 'grilled veg', 'grilled vegetables'],
    'caribbean jerk': ['jerk'],
    'chile lime': ['chile lime', 'chili lime', 'chili-lime', 'chile-lime'],
    chili: ['chili', 'chilli'],
    'pumpkin pie': ['pumpkin pie', 'pumpkin spice'],
    "za'atar": ["za'atar", 'zaatar', 'zatar', 'za atar'],
    'asian-inspired': ['asian'],
    latino: ['latino', 'latin american'],
  };
  // Titles where the word means something else: "sweet chili sauce", "chili oil", Thai curry paste.
  const NOT = {
    chili: /\bsweet chil+i\b|\bchil+i[- ](oil|sauce|crisp|garlic|paste|flakes|lime|crunch)\b/,
    curry: /\bthai\b|\bmassaman\b|\bpanang\b|\b(green|red|yellow) curry\b|\blaksa\b/,
  };
  function namePattern(name) {
    const alts = ALSO[name] || [name];
    return new RegExp('(^|[^a-z])(' + alts.map((a) => esc(a).replace(/\\?[ -]/g, '[ -]?')).join('|') + ')(?![a-z])');
  }
  const SWEET = /\b(cookies?|cakes?|cupcakes?|muffins?|brownies?|blondies?|cobbler|crumble|pudding|custard|ice cream|sorbet|gelato|milkshake|smoothie|biscotti|tiramisu|fudge|candy|truffles?|macarons?|meringue|frosting|icing|jam|compote|sweet rolls?|cinnamon rolls?|scones?|doughnuts?|donuts?|pancakes|waffles|granola|dessert|panna cotta|cheesecake)\b/;
  // Names that are blends in their own right, so "garam masala recipe" is a recipe for the blend.
  const BLEND = new Set(['garam masala', "za'atar", 'cajun', 'creole', 'everything bagel', 'fines herbes', 'lemon pepper']);
  const cleanTitle = (t) => fold(String(t || '').replace(/\[[^\]]*\]?/g, ' '));

  // What counts as "already in the recipe" for each spice or herb, by its name in the mix.
  // Most are the word itself, ignoring words like dried, ground, flakes, zest or seed.
  const SKIP = /^(cornstarch|corn starch|sugar|citric acid|buttermilk powder|salt)$/;
  const PRESENT = {
    'black pepper': /(^|[^a-z])(black )?pepper(corns?)?\b(?<!(bell|red|green|yellow|orange|sweet|hot|chil+[ei]|cayenne|aleppo|white|sichuan|szechuan|jalapeno|poblano|banana|shishito) pepper(corns?)?)/,
    cloves: /\bcloves?\b(?![^,;(]*garlic)(?<!garlic cloves?)/,
    'chile powder': /\bchil+[ei]s?\b(?! (oil|sauce|crisp))|cayenne|red[- ]pepper flakes|gochugaru|chipotle|ancho|guajillo/,
    cayenne: /cayenne|\bchil+[ei] (powder|flakes)\b|red[- ]pepper flakes/,
    'crushed red chile flakes': /red[- ]pepper flakes|chil+[ei] flakes|crushed red|cayenne|gochugaru|aleppo/,
    'crushed red chile': /red[- ]pepper flakes|chil+[ei] flakes|crushed red|cayenne|gochugaru|aleppo/,
    'dried capsicum': /chil+[ei]|capsicum|cayenne|red[- ]pepper flakes|paprika/,
    'chile powder or crushed red chile flakes': /\bchil+[ei]s?\b|cayenne|red[- ]pepper flakes/,
    asafetida: /asaf(o)?etida|\bhing\b/,
    cacao: /cacao|cocoa|chocolate/,
    'celery leaf': /celery(?! seed)/,
    'celery seed': /celery seed|celery salt/,
    'bay leaf': /\bbay\b/,
    'fennel fronds': /fennel(?! seed)/,
    'fennel seed': /fennel seed/,
    cilantro: /cilantro|coriander (leaves|leaf|sprigs)|fresh coriander/,
    coriander: /coriander(?! (leaves|leaf|sprigs))/,
    mustard: /mustard(?! greens)/,
    savory: /\bsavou?ry\b(?! (pie|tart|filling))/,
    sage: /\bsage\b/,
    mace: /\bmace\b/,
    'mexican oregano': /oregano/,
  };
  const baseWord = (n) => n.replace(/\b(sweet|dried|ground|flakes?|powder|zest|seeds?|leaf|leaves|fronds|crushed|whole)\b/g, ' ').replace(/\s+/g, ' ').trim();
  function presentTest(name) {
    const n = fold(name).trim();
    if (PRESENT[n]) return PRESENT[n];
    const w = baseWord(n) || n;
    return new RegExp('(^|[^a-z])' + esc(w) + '(s|es)?(?![a-z])');
  }

  // mixes: recipes tagged "spice mix". Returns, for recipe r, a list of
  // { mix, name, missing: ["bay leaf", …] } for each mix its title names.
  function suggestionsFor(r, mixes) {
    if (!r || (r.tags || []).some((t) => fold(t) === 'spice mix')) return [];
    const title = cleanTitle(r.title);
    const lines = (r.ingredients || []).filter((g) => !g.removed && !g.header);
    let text = lines.map((g) => fold(g.raw)).join('\n');
    if (lines.length < 4) text += '\n' + fold(r.text || '').slice(0, 6000);
    const ids = new Set(lines.map((g) => g.itemId).filter(Boolean));
    const out = [];
    for (const m of mixes) {
      const name = mixName(m.title);
      if (!name || !namePattern(name).test(title) || (NOT[name] && NOT[name].test(title))) continue;
      if (name !== 'pumpkin pie' && SWEET.test(title)) continue; // savory herbs don't belong in cookies or cake
      if (new RegExp(esc(name).replace(/ /g, '[ -]?') + '[ -](' + (BLEND.has(name) ? 'recipe|' : '') + 'blend|mix|powder|seasoning|spice)\\b').test(title)) continue; // a recipe for the mix itself
      const missing = [];
      for (const g of m.ingredients || []) {
        if (g.removed || g.header) continue;
        const nm = fold(g.raw).replace(/^\s*[\d½¼¾⅓⅔/ .-]+\s*(tsp|tbsp|teaspoons?|tablespoons?|cups?)?\.?\s+/, '').trim();
        if (!nm || SKIP.test(nm)) continue;
        if (g.itemId && ids.has(g.itemId)) continue;
        if (text.split('\n').some((line) => presentTest(nm).test(line))) continue;
        missing.push(nm);
      }
      if (missing.length) out.push({ mix: m, name, missing });
    }
    return out;
  }
  const api = { mixName, suggestionsFor, namePattern };
  root.MP_MIXES = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
