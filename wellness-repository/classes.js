/* Character classes: one CRPG-style class title per theme, levelled by that theme's XP (its points from
   resources and goals). Level 1 costs 100 XP and each level after costs 1.5x the one before.
   The title is "<epithet> <class>": the class comes from the theme's ladder for your level, and the epithet
   from the things you've actually finished in that theme (resources marked done, goals ticked off).
   Finish everything in a theme (all its resources and all your goals filed there), at level 1 or higher, for its capstone title.
   Original names, written in the spirit of tabletop homebrew and dialogue-heavy detective CRPGs. */
window.CLS = (() => {
  const BASE = 100, GROWTH = 1.5;
  /* XP needed to reach each level (cumulative): 100, 250, 475, 813, 1319, ... */
  function level(xp) {
    let lv = 0, need = BASE, floor = 0;
    while (xp >= Math.round(floor + need)) { floor += need; lv++; need *= GROWTH; }
    return { level: lv, floor: Math.round(floor), next: Math.round(floor + need), cost: Math.round(need) };
  }
  const LADDER = {
    A: ["Hesitant Listener", "Open-Question Squire", "Reflective Acolyte", "Change-Talk Diviner", "OARS Paladin", "Ambivalence Whisperer", "Sustain-Talk Exorcist", "Evocation Archmage", "Righting-Reflex Abjurer", "Grand Inquisitor of Readiness"],
    B: ["Second-Guesser", "Thought-Watcher", "Trap-Spotter", "Reframe Rogue", "Cartographer of the Inner Critic", "Metacognitive Monk", "Automatic-Thought Inquisitor", "Rumination Breaker", "Oracle of the Pause", "Thinker of Thoughts About Thoughts"],
    C: ["Self-Critic in Recovery", "Hand-on-Heart Novice", "Gentle Squire", "Cleric of Common Humanity", "Soothing Druid", "Fierce-and-Tender Ranger", "Bard of the Inner Ally", "Kindness Warlock", "Paladin of the Second Chance", "Saint of Small Mercies"],
    D: ["Cautious Imbiber", "Urge Tracker", "Harm-Reduction Scout", "Craving Surfer", "Stair-Step Strategist", "Withdrawal Cartographer", "Ranger of the Long Way Round", "Moderation Sorcerer", "Sage of Abstinence-Optional", "Warden of the Middle Path"],
    E: ["Sleep-Deprived Commoner", "Box-Breathing Novice", "Squire of Hygiene", "Nervous-System Mechanic", "Circadian Druid", "Self-Soothe Shaman", "Vagal-Tone Monk", "Night-Watch Ranger", "Archdruid of Routine", "Keeper of the Well-Rested Flame"],
    F: ["Accidental Existentialist", "Values Pilgrim", "Meaning Seeker", "Absurdist Squire", "Logotherapy Cleric", "Epitaph Poet", "Knight of Freedom and Dread", "Phenomenology Warlock", "Philosopher of the Lived World", "Sisyphus, Smiling"],
    G: ["Distracted Scholar", "Highlighter Apostate", "Flashcard Squire", "Retrieval Ranger", "Spacing Strategist", "Interleaving Illusionist", "Self-Testing Sorcerer", "Elaboration Archivist", "Attention Wizard", "Archmage of the Forgetting Curve"],
    H: ["Curious Grandchild", "Shoebox Archaeologist", "Story Gatherer", "Pedigree Scribe", "Oral-History Bard", "Heirloom Keeper", "Keeper of the Family Bible", "Genealogy Necromancer", "Lorekeeper of the Line", "Griot of the House"],
    I: ["Dish-Pile Survivor", "Pantry Squire", "Chore-Chart Fighter", "Meal-Prep Ranger", "Laundry Cleric", "Hearth Warden", "Household Artificer", "Domestic Battlemage", "Seneschal of the Home", "Lord Steward of the Hearth"],
    J: ["Vending-Machine Forager", "Label Squinter", "Produce-Aisle Scout", "Pantry Alchemist", "Fiber Ranger", "Lunchbox Artificer", "Micronutrient Cleric", "Cold-Chain Warden", "Dietetic Loremaster", "Archdruid of the Balanced Plate"],
    K: ["Couch-Cushion Prospector", "Receipt Keeper", "Budget Squire", "Fine-Print Rogue", "Ledger Cleric", "Credit-Report Ranger", "Emergency-Fund Warden", "Debt-Breaker Paladin", "Compound-Interest Conjurer", "Chancellor of the Exchequer"]
  };
  /* Capstones: everything in the theme finished. Named in homage to a figure associated with the field. */
  const CAPSTONE = { A: "William R. Miller", B: "Aaron T. Beck", C: "Kristin Neff", D: "G. Alan Marlatt", E: "Florence Nightingale", F: "Viktor Frankl", G: "Hermann Ebbinghaus", H: "Studs Terkel", I: "Martha Stewart", J: "Wilbur O. Atwater", K: "Sylvia Porter" };
  /* Epithets from what you've finished: the first matching rule for each completed item counts once. */
  const EPITHETS = [
    [/label|organic|nutrient|calorie|traceab|outbreak|recall|use-by|sell-by/i, "Label-Reading"],
    [/cookie|bak(e|ing)|recipe|meal|kitchen|dish|cook|treat|food/i, "Flour-Dusted"],
    [/fraud|experian|placid|scam|identity|skimm|phishing/i, "Fraud-Hunting"],
    [/debt|loan|lender|lending|borrow|collector|credit/i, "Debt-Wary"],
    [/record|filing|paperwork|document/i, "Well-Filed"],
    [/laundry|stain|bleach|upcycl|fabric|cleaning|clean|chemical/i, "Spotless"],
    [/bill|pay off|comenity|subscription|patreon|esusu|msrp|price|sav(e|ing)|spend|cost|money|budget|net worth|emergency fund/i, "Ledger-Keeping"],
    [/apartment|bedroom|transfer|leasing|locator|housing/i, "Lease-Wrangling"],
    [/photo/i, "Photo-Sorting"],
    [/family|grand|ancest|pedigree|genealog|heirloom|legacy|cultural marker/i, "Ancestral"],
    [/interview|oral hist|question pool|story|evidence/i, "Story-Gathering"],
    [/tombstone|epitaph|existential|absurd|freedom|lebenswelt|lived world/i, "Absurdist"],
    [/meaning|value|ethic|moral/i, "Principled"],
    [/strength|savour|savor|blessing|good things|pleasant|gratitude/i, "Savouring"],
    [/sleep|insomnia|night/i, "Night-Watch"],
    [/breath/i, "Lung-Tempered"],
    [/walk|inaturalist|nature|wild basin|trip|daydream/i, "Trail-Worn"],
    [/psychiatr|safety plan|crisis|suicide|warning sign/i, "Help-Seeking"],
    [/crav|urge|alcohol|etoh|cannabis|nicotine|withdrawal|detox|unplanned use|stair-step|cutting back/i, "Urge-Surfing"],
    [/anger|fierce/i, "Fierce"],
    [/letter|forgiv/i, "Letter-Writing"],
    [/imposter|humiliat|shame/i, "Unashamed"],
    [/friend|kind|compassion|sooth|soften/i, "Soft-Spoken"],
    [/distortion|automatic negative|thinking trap|backstory|opposite action/i, "Trap-Spotting"],
    [/communicat|conversation|assert|boundar|saying no|i-statement|managing up/i, "Plain-Speaking"],
    [/mentor|support/i, "Well-Mentored"],
    [/jason|framework|interest profiler|riasec/i, "Mentoring"],
    [/oars|reflect|summary|listening/i, "Reflective"],
    [/change talk|darn|motivat|ambivalen|readiness|stages of change/i, "Change-Talking"],
    [/study|learn|test|spacing|interleav|retriev|dunlosky|why and how/i, "Flashcard-Wielding"],
    [/adhd|attention|tab|focus/i, "Tab-Closing"],
    [/archive|link|media|sheet|index|database|internet/i, "Archival"],
    [/problem|plan|step|domain/i, "Methodical"],
    [/emotion|mood|feeling/i, "Mood-Reading"],
    [/resilien/i, "Weathered"]
  ];
  const CAT_EPITHET = { academic: "Bookish", worksheet: "Diligent", reference: "Well-Annotated", selfcare: "Self-Soothing", goal: "Dogged" };
  /* items: [{ title, kind: "resource"|"goal", cat, at }] of finished things in this theme */
  function epithet(items) {
    const tally = new Map();
    for (const it of items) {
      const hit = EPITHETS.find(([re]) => re.test(it.title));
      const name = hit ? hit[1] : CAT_EPITHET[it.kind === "goal" ? "goal" : it.cat] || "Diligent";
      const t = tally.get(name) || { n: 0, last: 0, from: [] };
      t.n += hit ? 2 : 1; t.last = Math.max(t.last, it.at || 0); t.from.push(it.title);
      tally.set(name, t);
    }
    let best = null;
    for (const [name, t] of tally) if (!best || t.n > best.t.n || (t.n === best.t.n && t.last > best.t.last)) best = { name, t };
    return best ? { word: best.name, from: best.t.from.slice(-3).reverse() } : { word: "", from: [] };
  }
  function className(k, lv) {
    const L = LADDER[k] || LADDER.A;
    if (lv <= 0) return "Unclassed Wanderer";
    return lv <= L.length ? L[lv - 1] : `${L[L.length - 1]} ${"+".repeat(Math.min(5, lv - L.length))}`;
  }
  /* -> { level, floor, next, cost, title, cls, epithet, from, capstone } */
  function compute(k, xp, finished, complete) {
    const lv = level(xp), ep = epithet(finished), cls = className(k, lv.level);
    const capstone = complete && lv.level >= 1 && CAPSTONE[k] ? CAPSTONE[k] : "";
    const title = capstone || (lv.level > 0 && ep.word ? `${ep.word} ${cls}` : cls);
    return { ...lv, cls, epithet: ep.word, from: ep.from, capstone, title };
  }
  return { level, compute, LADDER, CAPSTONE, BASE, GROWTH };
})();
