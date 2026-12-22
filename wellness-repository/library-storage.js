/* Library, part 16: theme I, continued. Adapted from Ohio State University Extension AEX-260 (Kaletunç & Sastry, 2013),
   University of Kentucky FCS3-595 Recommended Food Storage Times (Bastin & Norris, revised 09-2026) and FCS3-334 Home Freezing
   Basics (Norris, revised 02-2025). Prose is paraphrased and credited; chart times are as printed. */
window.LIB = window.LIB || [];
{
const OSU = { title: "Analysis of Safety Issues for Fresh Produce (AEX-260)", by: "Gönül Kaletunç and Sudhir Sastry, Food, Agricultural and Biological Engineering, Ohio State University", year: 2013, where: "Ohioline, Ohio State University Extension (© 2013 The Ohio State University)" };
const KYS = { title: "Recommended Food Storage Times (FCS3-595)", by: "Sandra Bastin and Annhall Norris, University of Kentucky", year: 2026, where: "University of Kentucky Cooperative Extension Service", note: "Times are as printed. They are for best quality while keeping to food safety basics." };
const KYF = { title: "Home Freezing Basics (FCS3-334)", by: "Annhall Norris, University of Kentucky, revised from an original by Sandra Bastin", year: 2025, where: "University of Kentucky Cooperative Extension Service" };
const S_OSU = { cite: "Kaletunç, G., & Sastry, S. (2013, November 8). Analysis of Safety Issues for Fresh Produce (AEX-260). Ohio State University Extension.", find: "https://ohioline.osu.edu/ (search AEX-260)." };
const S_KYS = { cite: "Bastin, S., & Norris, A. (2026, September). Recommended Food Storage Times (FCS3-595). University of Kentucky Cooperative Extension Service.", find: "https://publications.ca.uky.edu/ (search FCS3-595)." };
const S_KYF = { cite: "Norris, A. (2025, February). Home Freezing Basics (FCS3-334). University of Kentucky Cooperative Extension Service.", find: "https://publications.ca.uky.edu/ (search FCS3-334)." };
const SIM = [{ name: "FoodSafety.gov, cold food storage charts", where: "https://www.foodsafety.gov/food-safety-charts" }, { name: "FDA, Are You Storing Food Safely?", where: "fda.gov consumer updates" }, { name: "USDA FSIS, food safety basics", where: "fsis.usda.gov" }];
const T = (heads, rows) => `<table class="stack"><thead><tr>${heads.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r =>
  `<tr>${r.map((c, i) => `<td data-l="${heads[i]}">${i ? c : `<b>${c}</b>`}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const ST = rows => T(["Food", "Refrigerator", "Freezer"], rows);
const UL = a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
const FLAG = t => `<p class="note small"><b>Check this:</b> ${t}</p>`;
const MINE = t => `<p class="note small"><b>My note, not the guide's:</b> ${t}</p>`;
const MC = (id, prompt, options, answer, explain) => ({ id, type: "mc", prompt, options, answer, ...(explain ? { explain } : {}) });
const res = o => ({ theme: "I", level: 1, ev: "practice", similar: SIM, mins: 8, ...o });
const read = o => res({ cat: "academic", format: "Reading guide", ...o });
const chart = (adapted, src, o) => res({ cat: "reference", format: "Reference chart", adapted, sources: [src], ...o });
const COLD = "Fridge at 40 °F or below; freezer at 0 °F or below.";

window.LIB.push(

/* ---- fresh produce safety (OSU) ---- */
read({ id: "i-safe-outbreaks", theme: "J", adapted: OSU, sources: [S_OSU], title: "Fresh produce and foodborne illness: how big is the problem?",
  summary: "Outbreak figures for fresh produce and leafy greens, and why greens are hard to clean.",
  sections: [
    { h: "The scale", body: `<p>The authors cite surveillance estimates of 9.4 million US foodborne illnesses a year, with 55,961 hospitalizations and 1,351 deaths, costing about $1,626 a case ($77.7 billion). From 2001 to 2010, seafood, produce, poultry and beef accounted for 51% of outbreaks. Produce led them: 696 outbreaks (17% of all) and 25,222 illnesses (24%).</p><p class="small muted">The data end in 2010–2011, so treat these as history, not current rates.</p>` +
      FLAG("the guide says \"pathogenic bacteria\" cause the 9.4 million illnesses. The study it cites counted 31 known pathogens, including viruses (norovirus most of all), not only bacteria."), qs: [] },
    { h: "Why leafy greens", body: `<p>Greens salads, lettuce and sprouts are often linked to outbreaks. Crevices and pores can shelter bacteria from ordinary sanitizers, and bruised produce lets microbes grow more easily. A 2009 consumer-group report ranked leafy greens the riskiest FDA-regulated food.</p>` +
      T(["Leafy greens, 1990–2010", "Outbreaks", "Illnesses"], [["Lettuce", "75", "2,772"], ["Spinach", "4", "300"], ["Basil", "5", "1,016"], ["Cilantro", "4", "76"], ["Green onion", "9", "1,221"], ["Parsley", "4", "558"], ["Salad", "306", "10,122"], ["Total", "407", "16,065"]]),
      qs: [MC("so1", "In the table, which row accounts for most outbreaks?", ["Lettuce", "Salad", "Green onion"], 1),
        MC("so2", "Why can leafy greens be hard to clean?", ["Bacteria hide in crevices and pores", "They're always grown indoors", "Water damages all of them"], 0)] }
  ], related: ["i-safe-spread", "i-store-basics", "i-store-veg"] }),

read({ id: "i-safe-spread", theme: "J", adapted: OSU, sources: [S_OSU], title: "Why produce outbreaks spread, and take weeks to trace",
  summary: "Eating more fresh produce, fast national distribution and a slow chain of diagnosis.",
  sections: [
    { h: "More produce, moving faster", body: UL([
      "<b>Consumption rose.</b> Ready-to-eat packs arrived in 1989. US lettuce went from 877 million lb (3.5 lb a person) in 1985 to 3,270 million lb in 2004, dipped, then recovered to 3,110 million lb in 2011.",
      "<b>Distribution is quick.</b> Bagged spinach lasts about two weeks cold, so it moves fast. That also spreads contamination widely.",
      "<b>2006 example:</b> <i>E. coli</i> O157:H7 in bagged spinach traced to California caused 205 illnesses and 3 deaths across 26 states, with cases also in Ontario."]), qs: [] },
    { h: "Why it takes so long", body: `<p>Scattered cases are hard to connect. In 2006 the first case was reported August 2; the FDA advisory came September 14 and the recall September 15, by which time daily cases had fallen to one or two.</p>` +
      T(["Step", "Time"], [["Eating it to symptoms", "3–4 days"], ["Seeking treatment", "1–5 days"], ["Diagnosis", "1–3 days"], ["Shipping the sample", "0–7 days"], ["Public health lab confirmation", "1–4 days"], ["Total", "6–23 days"]]) +
      `<p>The authors conclude identification takes about two weeks on average, so prevention matters at every step: processors, distributors, shops, government and consumers. Faster diagnosis may raise the count of official outbreaks while reducing illnesses.</p>` +
      FLAG("reference 8, cited for the timeline as the \"National Center for Infectious Diseases\", links to Singapore's National Centre for Infectious Diseases. The guide most likely meant the former US CDC centre of that name; verify the timeline before citing it."),
      qs: [MC("sp1", "Roughly how long can it be from eating contaminated food to confirming the source?", ["1–2 days", "6–23 days", "3 months"], 1),
        { id: "sp2", type: "text", prompt: "If a recall hit something in my kitchen, how would I find out, and what would I do?" }] }
  ], related: ["i-safe-outbreaks", "i-store-outage"] }),

/* ---- storage times (UK FCS3-595) ---- */
read({ id: "i-store-basics", adapted: KYS, sources: [S_KYS], title: "Food storage basics: dates, temperatures and containers",
  summary: "Start with good food, read date labels correctly, and keep it cold enough.",
  sections: [
    { h: "Quality and dates", body: `<p>Storage can't improve food, so start fresh: judge appearance, aroma, texture and flavour, and buy in season. Rinse produce under cool running water before freezing.</p>` + UL([
      "<b>Use by:</b> last date of best quality, set by the maker.", "<b>Best by:</b> when the food is at its peak.", "<b>Sell by:</b> last recommended day of sale.", "Label anything you freeze with its name and use-by date."]),
      qs: [MC("sb1", "What does a \"sell by\" date tell you?", ["The last recommended day of sale", "The day it becomes unsafe", "When it was made"], 0)] },
    { h: "Temperature and containers", body: `<p>The guide says refrigerate at 41 °F or below and freeze at 0 °F or below. Faster freezing means smaller ice crystals and less damage to texture, flavour and nutrients. Look for freezer-safe plastic or glass that is BPA free, stackable, airtight and easy to label.</p>` +
      MINE("FDA and USDA home guidance says to keep the fridge at <b>40 °F or below</b>. A cheap fridge thermometer is the way to know."),
      qs: [{ id: "sb2", type: "log", prompt: "Fridge and freezer temperature check", fields: [{ k: "d", label: "Date", type: "text" }, { k: "f", label: "Fridge °F", type: "number" }, { k: "z", label: "Freezer °F", type: "number" }] }] }
  ], related: ["i-store-dairy", "i-freeze-pack", "i-store-outage"] }),

read({ id: "i-store-outage", adapted: { ...KYF, title: "Power outages, from Home Freezing Basics (FCS3-334) and Recommended Food Storage Times (FCS3-595)" }, sources: [S_KYF, S_KYS], title: "Power outage: what to keep and what to throw out",
  summary: "How long a closed freezer or fridge stays cold, when to discard and when to refreeze.",
  sections: [
    { h: "While the power is off", body: UL([
      "Don't open the freezer. A <b>full</b> one keeps food frozen about <b>two days</b>; a <b>half-full</b> one about <b>one day</b>.",
      "The guide gives a fridge <b>four to six hours</b>. Use block or dry ice for longer; don't touch dry ice or breathe its fumes.",
      "Don't move food outdoors, even in freezing weather: sun and animals can reach it."]) +
      MINE("USDA says to count on only <b>about 4 hours</b> for a closed fridge. Plan on the shorter figure."),
      qs: [MC("so1", "About how long does a full freezer stay frozen with the door shut?", ["4 hours", "2 days", "1 week"], 1)] },
    { h: "When it comes back", body: UL([
      "<b>Discard</b> perishable food that has been <b>warmer than 40 °F for more than two hours</b>, anything meat juices have dripped on, and anything with an odd colour or smell.",
      "Food with ice crystals, or still below 40 °F, can be refrozen; fruit and vegetables lose some quality.",
      "Never taste to test. <b>If in doubt, throw it out.</b>"]) +
      FLAG("the storage-times sheet (FCS3-595) says to discard thawed food that rose above <b>room temperature</b> for two hours. That is far too lenient and contradicts the freezing guide. Use <b>above 40 °F</b>."),
      qs: [MC("so2", "Chicken in the dead fridge has been above 40 °F for three hours. What now?", ["Cook it well", "Throw it out", "Taste a little first"], 1),
        { id: "so3", type: "checks", prompt: "My outage kit:", options: ["Fridge thermometer", "Freezer thermometer", "Cooler", "Frozen water bottles or ice packs", "Know where to buy dry ice"] }] }
  ], related: ["i-store-basics", "i-freeze-thaw"] }),

chart(KYS, S_KYS, { id: "i-store-dairy", title: "How long it keeps: dairy and eggs", summary: "Fridge and freezer times for milk, cheese, cream, butter and eggs. " + COLD,
  sections: [
    { h: "Dairy", body: ST([["Butter or margarine", "1–3 months", "6–9 months"], ["Buttermilk", "1–2 weeks", "Freezes poorly"], ["Cheese spread, opened", "2 weeks", "Freezes poorly"], ["Condensed milk, opened", "3–5 days", "1 month"], ["Cottage or farmer's cheese", "1 week", "Freezes poorly"], ["Cream, half and half", "3–4 days", "4 months"], ["Cream cheese", "2 weeks", "Freezes poorly"], ["Evaporated milk, opened", "3–5 days", "Freezes poorly"], ["Fluid milk", "5–7 days after sell-by", "1–3 months"], ["Hard cheese", "6 months unopened; 3–4 weeks opened", "6 months"], ["Ice cream and sherbet", "Do not refrigerate", "2 months"], ["Nonfat dry milk", "5–6 months", "10–12 months"], ["Processed cheese", "3–4 weeks", "4 months"], ["Pudding", "2 days after opening", "Freezes poorly"], ["Reconstituted dry milk", "3–5 days", "Freezes poorly"], ["Sour cream", "7–21 days", "Freezes poorly"], ["Whipped cream", "2–3 hours", "1 month"], ["Whipping cream", "10 days", "2 months"], ["Yogurt", "1 week after sell-by", "1–2 months"]]), qs: [] },
    { h: "Eggs", body: ST([["Fresh in shell", "3–5 weeks", "Blend white and yolk first"], ["Raw whites", "2–4 days", "1 year"], ["Pasteurized liquid eggs and substitutes", "1 week unopened; 3 days opened", "Do not freeze"], ["Hard cooked", "1 week", "Do not freeze"], ["Eggnog, commercial", "3–5 days", "6 months"], ["Eggnog, homemade", "2–4 days", "Do not freeze"]]),
      qs: [MC("sd1", "How long do hard-cooked eggs keep in the fridge?", ["2 days", "1 week", "3 weeks"], 1)] }
  ], related: ["i-store-meat", "i-sub-dairy"] }),

chart(KYS, S_KYS, { id: "i-store-meat", title: "How long it keeps: meat and leftovers", summary: "Fresh and cured meats, ham, lunch meats, soups and salads. " + COLD,
  sections: [
    { h: "Fresh, ground and cured", body: ST([["Roasts and steaks", "3–5 days", "4–12 months"], ["Chops", "3–5 days", "4–6 months"], ["Ground and stew meats", "1–2 days", "3–4 months"], ["Organ meats", "1–2 days", "1–2 months"], ["Sausage, raw", "1–2 days", "1–2 months"], ["Smoked breakfast links and patties", "1 week", "1–2 months"], ["Bacon", "1 week", "1 month"], ["Corned beef in pouch", "5–7 days", "1 month, drained"], ["Prosciutto, Serrano and similar, sliced", "2–3 months", "1 month"]]), qs: [] },
    { h: "Ham, hot dogs and lunch meat", body: ST([["Canned ham", "6–9 months unopened; 5–14 days opened", "Do not freeze"], ["Ham, cooked slices", "3–4 days", "1–2 months"], ["Ham, cooked half", "3–5 days", "1–2 months"], ["Ham, cooked whole", "1 week", "1–2 months"], ["Hot dogs", "2 weeks unopened; 1 week opened", "1–2 months"], ["Lunch meats", "2 weeks unopened; 3–5 days opened", "1–2 months"]]), qs: [] },
    { h: "Cooked dishes", body: ST([["Vacuum-packed dinners with USDA seal", "2 weeks unopened", "Do not freeze"], ["Cooked meats, casseroles, soups, stews", "3–4 days", "2–3 months"], ["Gravy and meat broth", "1–2 days", "2–3 months"], ["Egg, macaroni, ham, chicken and tuna salads", "3–4 days", "Do not freeze"]]),
      qs: [MC("sm1", "Raw ground beef you bought three days ago and left in the fridge:", ["Fine for a week", "Past the 1–2 days on the chart", "Good if it smells fine"], 1),
        { id: "sm2", type: "log", prompt: "Leftovers in my fridge", fields: [{ k: "f", label: "Food", type: "text" }, { k: "d", label: "Made on", type: "text" }, { k: "u", label: "Use or freeze by", type: "text" }] }] }
  ], related: ["i-store-poultry", "i-store-outage"] }),

chart(KYS, S_KYS, { id: "i-store-poultry", title: "How long it keeps: poultry, fish and shellfish", summary: "Raw and cooked poultry, lean and fatty fish, and shellfish. " + COLD,
  sections: [
    { h: "Poultry", body: ST([["Chicken or turkey, whole", "1–2 days", "1 year"], ["Chicken or turkey, pieces", "1–2 days", "9 months"], ["Ground poultry and giblets", "1–2 days", "3–4 months"], ["Duck, goose, game birds", "1–2 days", "9 months"], ["Fried or boiled chicken", "3–4 days", "4 months"], ["Poultry casseroles", "3–4 days", "4–6 months"], ["Poultry in broth or gravy", "3–4 days", "6 months"], ["Nuggets or patties", "3–4 days", "1–3 months"], ["Stuffing, cooked", "3–4 days", "1 month"]]), qs: [] },
    { h: "Fish and shellfish", body: ST([["Lean fish (cod, flounder, haddock, halibut, sole and similar)", "1–2 days", "6 months"], ["Fatty fish (mackerel, salmon, swordfish, tuna and similar)", "1–2 days", "2–3 months"], ["Cooked fish", "3–4 days", "4–6 months"], ["Smoked fish, vacuum packed", "14 days or package date", "2 months"], ["Surimi", "2 weeks", "9 months"], ["Breaded fish", "Do not refrigerate", "3 months"], ["Shrimp, scallops, crayfish, squid", "1–2 days", "3–6 months"], ["Clams, mussels, oysters: shucked", "1–2 days", "3–6 months"], ["Clams, mussels, oysters: live", "2–3 days", "2–3 months"], ["Lobster, live", "1–2 days", "2–3 months"], ["Crab, in shell", "1–2 days", "2–3 months"], ["Cooked shellfish", "3–4 days", "3 months"]]),
      qs: [MC("sf1", "Raw chicken pieces and raw fish keep in the fridge about…", ["1–2 days", "5 days", "2 weeks"], 0)] }
  ], related: ["i-store-meat", "i-freeze-thaw"] }),

chart(KYS, S_KYS, { id: "i-store-fruit", title: "How long it keeps: fruit", summary: "Fridge and freezer times, and which fruit should ripen on the counter. " + COLD,
  sections: [
    { h: "Fresh fruit", body: ST([["Apples", "1 month", "8–12 months"], ["Apricots", "3–5 days", "8–12 months"], ["Avocados", "5 days", "8–12 months"], ["Bananas", "5 days at room temperature", "Freeze poorly"], ["Berries", "2–3 days", "8–12 months"], ["Cherries", "2–3 days", "8–12 months"], ["Cranberries", "1 week", "8–12 months"], ["Grapes", "5 days", "10–12 months"], ["Guavas", "1–2 days", "8–12 months"], ["Kiwis", "6–8 days", "4–6 months"], ["Lemons, limes, oranges, grapefruit", "2 weeks", "4–6 months"], ["Mangos, papayas, plantains", "Ripen at room temperature", "8–12 months"], ["Melons", "1 week", "8–12 months"], ["Nectarines, pears, plums", "5 days", "8–12 months"], ["Peaches", "2–3 days", "8–12 months"], ["Pineapples", "5–7 days", "4–6 months"], ["Rhubarb", "1 week", "8–12 months"]]), qs: [] },
    { h: "Canned and juice", body: ST([["Canned fruit, opened", "2–4 days", "2–3 months"], ["Frozen juice concentrate", "Do not refrigerate", "2 years"], ["Juice made from concentrate", "6 days", "6–12 months"]]) +
      FLAG("Home Freezing Basics says high-water fruit such as grapes, watermelon and citrus freezes badly (texture), while this chart gives them long freezer times. Both can be true: safe to keep, but soft when thawed. Bananas freeze fine for smoothies and baking, despite \"freeze poorly\"."),
      qs: [MC("sr1", "Which of these keeps longest in the fridge?", ["Berries", "Apples", "Peaches"], 1)] }
  ], related: ["i-store-veg", "i-yield-produce"] }),

chart(KYS, S_KYS, { id: "i-store-veg", title: "How long it keeps: vegetables", summary: "Fridge and freezer times for fresh, frozen and canned vegetables. " + COLD,
  sections: [
    { h: "Fresh vegetables", body: ST([["Artichokes", "2–3 days", "Freeze poorly"], ["Asparagus, eggplant", "2–3 days", "8–12 months"], ["Beets, carrots", "2 weeks", "8–12 months"], ["Broccoli, Brussels sprouts", "3–5 days", "8–12 months"], ["Cabbage, cauliflower, celery, cucumbers, kohlrabi, peppers", "1 week", "8–12 months"], ["Corn in husks, yuca", "1–2 days", "8–12 months"], ["Green beans", "1–2 weeks", "8–12 months"], ["Greens, lima beans, okra, peas, summer squash, zucchini", "3–5 days", "8–12 months"], ["Jicama", "2–3 weeks", "8–12 months"], ["Lettuce and salad greens", "3–5 days", "Freeze poorly"], ["Mushrooms", "1–2 days", "8–12 months"], ["Onions, green", "3–5 days", "Freeze poorly"], ["Parsley", "2–3 days", "3–4 months"], ["Radishes", "2 weeks", "Freeze poorly"], ["Squash, winter", "Store in a dry place", "8–12 months"], ["Tomatillos, tomatoes", "1 week", "8–12 months"]]), qs: [] },
    { h: "Frozen and canned", body: ST([["Frozen vegetables", "Do not refrigerate", "8 months"], ["Canned vegetables, opened", "1–4 days", "2–3 months"]]) +
      FLAG("this chart gives cabbage, celery and cucumbers 8–12 months in the freezer, but Home Freezing Basics says they <b>don't freeze well</b>. Expect them to be limp; use frozen ones only in cooked dishes, if at all."),
      qs: [MC("sv1", "Which would you not bother freezing for a salad?", ["Peas", "Cucumbers", "Corn"], 1)] }
  ], related: ["i-store-fruit", "i-veg-choose", "i-safe-outbreaks"] }),

chart(KYS, S_KYS, { id: "i-store-baked", title: "How long it keeps: bread, cakes and pies", summary: "Counter, fridge and freezer times for baked food. " + COLD,
  sections: [
    { h: "Bread", body: `<p>Refrigerating bread makes it stale faster. Keep it at room temperature for 3–7 days unless the pack says otherwise.</p>` + T(["Food", "Freezer"], [["Yeast bread", "4–6 months"], ["Biscuits, muffins, quick breads, yeast rolls", "2–3 months"], ["Pancakes and waffles", "1–2 months"], ["Refrigerated biscuit dough (fridge until use-by date)", "Do not freeze"]]),
      qs: [MC("bk1", "Where should bread go for this week?", ["The fridge", "The counter", "Either, it makes no difference"], 1)] },
    { h: "Cakes, cookies and pies", body: T(["Food", "Keep", "Freezer"], [["Angel, chiffon, sponge, iced layer cake", "1–3 days at room temperature", "2–6 months (angel, chiffon, sponge 2; iced 6)"], ["Pound cake", "3–5 days at room temperature", "6 months"], ["Cheesecake", "3–7 days, fridge", "2–3 months"], ["Fruitcake", "6–8 months", "1 year"], ["Baked cookies", "5–7 days at room temperature", "4–6 months"], ["Cookie dough", "Use-by date", "2 months"], ["Danish and doughnuts", "1–3 days at room temperature", "3 months"], ["Chiffon or pumpkin pie", "2–3 days, fridge", "1 month"], ["Fruit pie", "2–3 days, fridge", "1 year"], ["Mincemeat pie", "2–3 days, fridge", "4–8 months"], ["Unbaked fruit pie", "Do not refrigerate", "8 months"], ["Quiche", "3–5 days, fridge", "2–3 months after baking"]]), qs: [] }
  ], related: ["i-store-pantry", "i-freeze-pack"] }),

chart(KYS, S_KYS, { id: "i-store-pantry", title: "How long it keeps: cans, dry goods and condiments", summary: "Shelf life of canned and dry staples, and fridge times for sauces, nuts and the rest.",
  sections: [
    { h: "Canned goods", body: T(["Food", "Shelf life"], [["High-acid cans (tomatoes, fruit, sauerkraut, pickles, vinegar-based)", "1 year"], ["Low-acid cans (meat, poultry, non-tomato soups, vegetables)", "2–5 years"], ["Home-canned, all types", "1 year"]]), qs: [] },
    { h: "Dry goods", body: T(["Staple", "Shelf life"], [["Baking powder and soda, cornstarch, powdered sugar", "18 months"], ["Barley, plain pasta, white rice", "2 years"], ["Plain noodles", "1–2 years"], ["Granulated sugar", "2 years or more"], ["Honey and syrup", "1 year"], ["Bread crumbs, egg noodles, brown or wild rice, olive oil, cook-before-eating cereal", "6 months"], ["Ready-to-eat cereal", "6–12 months unopened; 2–3 months opened"], ["Baking chocolate", "6–12 months"], ["Flour, bleached or whole wheat", "6–8 months"], ["Bulgur", "5–6 months"], ["Brown sugar", "4 months"], ["Wheat germ", "8–12 months unopened"], ["Dry yeast", "Expiration date"]]),
      qs: [{ id: "pn1", type: "log", prompt: "Pantry audit", fields: [{ k: "f", label: "Item", type: "text" }, { k: "d", label: "Opened or bought", type: "text" }, { k: "u", label: "Use by", type: "text" }] }] },
    { h: "Condiments and other", body: ST([["Fresh pasta", "1 week", "1 month"], ["Mayonnaise", "2 months", "Freezes poorly"], ["Mustard", "6–8 months", "8–12 months"], ["Catsup, chili and cocktail sauce, opened", "6 months", "Freezes poorly"], ["Bottled salad dressing", "3 months", "Freezes poorly"], ["Honey, jam, jelly, syrup, opened", "6–8 months", "Freezes poorly"], ["Peanut butter", "6–8 months", "6–8 months"], ["Nuts", "6 months", "1 year"], ["Shredded coconut, opened", "8 months", "1 year"], ["Coffee and tea", "4–6 weeks", "1 year"], ["Vegetable shortening", "6–9 months", "Freezes poorly"], ["Tofu", "1 week", "1 month"], ["Sandwiches", "1–2 days", "1 week"]]) +
      FLAG("this chart gives frozen sandwiches <b>one week</b>; the New Mexico lunch guide (E-214) says <b>up to two</b>. Go with one for best quality."), qs: [] }
  ], related: ["i-store-baked", "i-sub-pantry", "i-kitchen-cans"] }),

chart(KYS, S_KYS, { id: "i-store-baby", title: "How long it keeps: breast milk, formula and baby food", summary: "Short storage times for infant food. " + COLD,
  sections: [
    { h: "Times", body: ST([["Expressed breast milk", "3–4 days", "3 months"], ["Formula mixed with water", "Discard", "Do not freeze; discard"], ["Strained fruit and vegetables", "2–3 days", "6–8 months"], ["Strained meat and eggs", "1 day", "1–2 months"], ["Strained meat and vegetable mix", "1–2 days", "1–2 months"], ["Homemade baby food", "1–2 days", "1–2 months"]]) +
      MINE("for anything going to an infant, follow the current CDC guidance and the formula label."),
      qs: [MC("by1", "How long does strained meat or egg baby food keep in the fridge?", ["1 day", "4 days", "1 week"], 0)] }
  ], related: ["i-store-dairy"] }),

/* ---- freezing (UK FCS3-334) ---- */
read({ id: "i-freeze-science", adapted: KYF, sources: [S_KYF], title: "How freezing works: microbes, enzymes and freezer burn",
  summary: "What cold does and doesn't do, why vegetables are blanched and what causes freezer burn.",
  sections: [
    { h: "Microbes and enzymes", body: `<p>At 0 °F or below, bacteria, yeasts and moulds stop growing, and the botulism bacterium can't grow or make toxin. Freezing <b>doesn't kill</b> microbes: they can wake after thawing, so treat thawed food as perishable.</p><p>Enzymes are slowed, not stopped. Most vegetables are <b>blanched</b> (briefly boiled, then iced) to keep colour, flavour and texture. Fruit is usually treated with vitamin C, sugar or lemon juice, or packed in liquid, to slow browning.</p>`,
      qs: [MC("fs1", "What does freezing do to most bacteria?", ["Kills them", "Stops them growing until thawed", "Speeds them up"], 1),
        MC("fs2", "Why blanch vegetables first?", ["To inactivate enzymes", "To add salt", "To speed thawing"], 0)] },
    { h: "Ice and air", body: `<p>Fast freezing makes small ice crystals; slow freezing makes large ones that rupture cells, so food drips and toughens. <b>Freezer burn</b> is moisture lost from food exposed to air: it greys or browns and dries. It harms quality, not safety; trim it off. Meat fat can also turn rancid with air, light and time, so freeze meat within a few days of buying it.</p>`,
      qs: [MC("fs3", "Freezer burn is mainly…", ["A safety hazard", "A quality problem from exposure to air", "Mould"], 1)] }
  ], related: ["i-freeze-pack", "i-store-basics"] }),

res({ id: "i-freeze-pack", cat: "worksheet", format: "Planning worksheet", adapted: KYF, sources: [S_KYF], mins: 10, title: "Pack, label and track your freezer",
  summary: "Containers, labels, first in first out, and the foods not worth freezing.",
  sections: [
    { h: "Pack well", body: UL([
      "Cool food first, and package it straight away.", "Press out air. In jars or press-on-lid tubs, leave headspace for expansion.",
      "Quick-freeze within two hours, with air space between packs; push them together once frozen.",
      "Containers should resist moisture, oil, odours and cold, seal without leaks and take a label. Look for \"made for freezer storage\" or the snowflake symbol."]) +
      `<p><b>Label</b> with name, date frozen and weight or servings. Keep a list and use the oldest first (<b>FIFO</b>).</p>`,
      qs: [{ id: "fp1", type: "log", prompt: "Freezer inventory", fields: [{ k: "f", label: "Food", type: "text" }, { k: "d", label: "Date frozen", type: "text" }, { k: "n", label: "Servings", type: "number" }] }] },
    { h: "Not worth freezing", body: UL([
      "Cabbage, celery, radishes, cucumbers, salad greens and herbs.", "Watery fruit such as watermelon, grapes and citrus (fine for smoothies if texture doesn't matter).",
      "Fresh tomatoes for eating raw (fine in chili or soup).", "Sauces made with eggs, milk or mayonnaise, which may separate.",
      "Some casseroles with rice or pasta, and fried food, though an air fryer can restore crispness."]),
      qs: [MC("fp2", "Which container habit helps food freeze well?", ["Trapping plenty of air", "Removing air but leaving headspace in jars", "Stacking warm packs tightly"], 1)] }
  ], related: ["i-freeze-science", "i-freeze-thaw", "i-lunch-ahead"] }),

read({ id: "i-freeze-thaw", adapted: KYF, sources: [S_KYF], title: "Thawing and cooking frozen food safely",
  summary: "Fridge, cold water or microwave, never the counter.",
  sections: [
    { h: "Three safe ways", body: `<p><b>Never thaw at room temperature or outdoors.</b></p>` + UL([
      "<b>Fridge</b> (best): food stays at or below 40 °F. Plan ahead: small items overnight, most a day or two, a 10 lb turkey about two days.",
      "<b>Cold water:</b> faster, for food that thaws in under four hours. Use a leakproof bag and change the water every 30 minutes.",
      "<b>Microwave:</b> only if you'll cook it at once. Use a microwave-safe dish and stir or rotate."]) +
      FLAG("the guide allows refrigerating food after cold-water thawing. USDA says to <b>cook it immediately</b> after cold-water or microwave thawing."),
      qs: [MC("ft1", "How often should cold thawing water be changed?", ["Every 30 minutes", "Every 2 hours", "Never"], 0),
        { id: "ft2", type: "checks", prompt: "I'll stop:", options: ["Thawing on the counter", "Thawing in warm water", "Leaving microwave-thawed food to cook later"] }] },
    { h: "Cooking from frozen", body: `<p>Raw or cooked meat, poultry, casseroles and leftovers can go straight from the freezer to the oven or stove. Allow about <b>50% longer</b>.</p>`,
      qs: [MC("ft3", "A dish normally takes 40 minutes. From frozen, plan about…", ["40 minutes", "60 minutes", "2 hours"], 1)] }
  ], related: ["i-freeze-pack", "i-store-outage", "i-store-poultry"] })
);
}
