/* Library, part 17: theme J, nutrition and dietetics. Adapted from Mississippi State University Extension P3552 (Williams),
   and UConn Extension EXT112 and EXT191 (Gray) and EXT203 (Peracchio). Paraphrased and credited. */
window.LIB = window.LIB || [];
{
const MSU = { title: "Traceability Plans for Food Products (P3552)", by: "J. Byron Williams, Mississippi State University Extension", year: 2020, where: "extension.msstate.edu (the publisher and author aren't shown on the photographed pages; identified by publication number)" };
const L112 = { title: "What Do Labels Really Mean? Organic, Natural, Cage-Free, Grass-Fed, Pasture-Raised and Local (EXT112)", by: "Sharon Gray, reviewed by Umekia Taylor, UConn Extension", year: 2025, where: "UConn College of Agriculture, Health and Natural Resources" };
const L191 = { title: "Expiration, Use-By and Sell-By Dates: What Do They Really Mean? (EXT191)", by: "Sharon Gray, reviewed by Heather Peracchio and Erica Benvenuti, UConn Extension", year: 2026, where: "UConn College of Agriculture, Health and Natural Resources" };
const L203 = { title: "Nutrient-Dense Foods on a Budget: Eat Well, Spend Less (EXT203)", by: "Heather Peracchio, reviewed by Sharon Gray and Umekia Taylor, UConn Extension", year: 2026, where: "UConn College of Agriculture, Health and Natural Resources" };
const S_MSU = { cite: "Williams, J. B. (2020). Traceability Plans for Food Products (Publication P3552). Mississippi State University Extension.", find: "https://extension.msstate.edu/publications/traceability-plans-for-food-products" };
const S_112 = { cite: "Gray, S. (2025, March). What do labels really mean? (EXT112). UConn Extension.", find: "https://doi.org/10.61899/ucext.v2.112.2025" };
const S_191 = { cite: "Gray, S. (2026, January). Expiration, use-by and sell-by dates: What do they really mean? (EXT191). UConn Extension.", find: "https://doi.org/10.61899/ucext.v3.191.2026" };
const S_203 = { cite: "Peracchio, H. (2026, April). Nutrient-dense foods on a budget: Eat well, spend less (EXT203). UConn Extension.", find: "https://doi.org/10.61899/ucext.v3.203.2026" };
const UL = a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
const T = (heads, rows) => `<table class="stack"><thead><tr>${heads.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r =>
  `<tr>${r.map((c, i) => `<td data-l="${heads[i]}">${i ? c : `<b>${c}</b>`}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const FLAG = t => `<p class="note small"><b>Check this:</b> ${t}</p>`;
const MC = (id, prompt, options, answer) => ({ id, type: "mc", prompt, options, answer });
const res = o => ({ theme: "J", cat: "academic", level: 1, ev: "practice", format: "Reading guide", mins: 10, ...o });
const trace = o => res({ adapted: MSU, sources: [S_MSU], similar: [{ name: "FDA Food Traceability Rule (FSMA section 204)", where: "fda.gov" }, { name: "FoodSafety.gov, recalls and outbreaks", where: "foodsafety.gov" }], ...o });
const labels = o => res({ adapted: L112, sources: [S_112], similar: [{ name: "USDA National Organic Program", where: "ams.usda.gov" }, { name: "USDA FSIS, meat and poultry label claims", where: "fsis.usda.gov" }], ...o });
const dates = o => res({ adapted: L191, sources: [S_191], similar: [{ name: "FoodKeeper app", where: "https://www.foodsafety.gov/keep-food-safe/foodkeeper-app" }, { name: "USDA FSIS, food product dating", where: "fsis.usda.gov" }], ...o });
const budget = o => res({ adapted: L203, sources: [S_203], similar: [{ name: "MyPlate, healthy eating on a budget", where: "myplate.gov" }], ...o });

window.LIB.push(

/* ---- traceability and recalls ---- */
trace({ id: "j-trace-basics", title: "Traceability: following food from farm to fork", summary: "What traceability is, why it matters, the rules behind it, and tracing back and forward.",
  sections: [
    { h: "What it is", body: `<p>Traceability means having records that follow a food through every point of the supply chain: where ingredients came from, how it was processed, how it was shipped and where it was sold. It lets bad product be pulled quickly, which limits illness and losses and keeps consumers' trust.</p><p>Rules listed include the Bioterrorism Act (2002), the Food Safety Modernization Act (2011), a 2012 USDA amendment, the Produce Safety Rule (2015) and country-of-origin labeling. At minimum a business must trace <b>one step back and one step forward</b>; the push is toward end-to-end tracing.</p>` +
      FLAG("the handout points to a <i>proposed</i> FDA traceability rule. That rule was finalized in November 2022, and FDA has since proposed moving its compliance date to 2028. Check current status."),
      qs: [MC("tb1", "The minimum the rules described require is…", ["Farm-to-fork records for every food", "One step back and one step forward", "Records only at the shop"], 1)] },
    { h: "Back and forward", body: UL(["<b>Traceback</b> finds the source. It draws on lot numbers, farms and fields, invoices, trucks and drivers, receipt, processing and shipping dates, supplier lists and production records.",
      "<b>Traceforward</b> finds everywhere the product went so it can be removed, and may turn up unreported cases.",
      "Common snags: inaccurate or unreadable records, no shared system, staff turnover and slow response. Electronic records are usually faster than paper."]),
      qs: [MC("tb2", "Finding every shop that received a lot is…", ["Traceback", "Traceforward", "Product coding"], 1)] }
  ], related: ["j-trace-records", "j-trace-recall", "i-safe-spread"] }),

trace({ id: "j-trace-records", cat: "worksheet", format: "Recording sheet", title: "Records and lot codes that make tracing possible", summary: "Good recordkeeping and product coding, with a lot recording sheet to try.",
  sections: [
    { h: "Good records", body: UL(["Write it <b>where and when</b> it happens, initialed and dated.", "Capture each ingredient's lot code; more detail is better.", "Keep receipts, invoices and delivery tickets, organized for quick lookup.",
      "<b>Internal:</b> quality checks, production logs (fertilizer, chemicals, feed, vaccinations, ingredients) and inventory.",
      "<b>Outgoing:</b> lot numbers, manufacture and shipping dates, customer, driver, truck and door-seal number.",
      "<b>Product codes</b> identify the farm or plant, line or field, and a date and time, and link back to ingredient records."]),
      qs: [MC("tr1", "When should a record be written?", ["At the end of the week", "Where and when the action happens", "Only if something goes wrong"], 1)] },
    { h: "Lot and product sheet", body: `<p>The handout's example sheet has these columns. Try it on a home-canned or batch-cooked food.</p>`,
      qs: [{ id: "tr2", type: "log", prompt: "Lot and product record", fields: [{ k: "d", label: "Date and time", type: "text" }, { k: "i", label: "Ingredient", type: "text" }, { k: "il", label: "Ingredient lot #", type: "text" }, { k: "p", label: "Product", type: "text" }, { k: "pl", label: "Product lot #", type: "text" }, { k: "n", label: "Initials", type: "text" }] }] }
  ], related: ["j-trace-basics", "j-trace-recall", "i-freeze-pack"] }),

trace({ id: "j-trace-recall", title: "Outbreaks and recalls: what a food business does", summary: "Steps when illness or a recall hits, readiness questions, and where tracing is heading.",
  sections: [
    { h: "Suspected outbreak", body: `<ol><li>Watch for and report illnesses to authorities at once.</li><li>Hold suspect product.</li><li>Check controls; pull source and distribution records.</li><li>Prepare a recall: find lot numbers, judge likelihood, check staff illness and absences, review complaints, processing and test records, and test samples.</li><li>If the source is found, start the recall: notify authorities, suppliers, distributors and, if needed, consumers.</li></ol>`,
      qs: [MC("rc1", "What comes first with a suspect product?", ["Hold it", "Sell it quickly", "Wait for test results before doing anything"], 0)] },
    { h: "Would you be ready?", body: `<p>Could you tell what to do if a fertilizer, an ingredient such as a spice, or packaging was recalled, or a shipment never arrived? Which lots, how much, and which customers?</p><p>Looking ahead: unique product IDs, event locations and time stamps shared quickly. Blockchain was being piloted; the author calls bar codes and DNA sampling too costly or inefficient for every product.</p>`,
      qs: [{ id: "rc2", type: "text", prompt: "If something in my own kitchen were recalled, how would I hear, and how would I check my shelves?" }] }
  ], related: ["j-trace-basics", "i-safe-outbreaks"] }),

/* ---- label claims ---- */
labels({ id: "j-label-organic", title: "\"Natural\" and \"organic\" on the label", summary: "What each word promises and doesn't, the organic claim levels, and pesticide residues.",
  sections: [
    { h: "Natural", body: `<p>Broadly, minimally processed with nothing artificial or synthetic added that you wouldn't expect. It isn't certified. Such food can still contain high-fructose corn syrup or GMOs, and "natural" meat may come from animals given antibiotics or hormones.</p>`,
      qs: [MC("lo1", "\"Natural\" chicken guarantees…", ["No antibiotics were used", "Minimal processing and no artificial ingredients", "Outdoor access"], 1)] },
    { h: "Organic", body: T(["Claim", "Means"], [["100% organic", "All organic; may carry the USDA seal"], ["Organic", "At least 95% organic ingredients; may carry the seal"], ["Made with organic ingredients", "At least 70%; no seal"], ["Listed ingredients only", "Under 70%"]]) +
      `<p>Organic food is grown without most synthetic pesticides and fertilizers, sewage sludge, irradiation or genetic engineering; animals get no antibiotics or growth hormones. Nutrition is broadly similar to non-organic, and most is grown on large farms.</p>`,
      qs: [MC("lo2", "How much must be organic for the plain \"Organic\" claim?", ["70%", "95%", "100%"], 1)] },
    { h: "Residues", body: `<p>The Environmental Working Group, an advocacy group, ranked these highest for residue in 2024: strawberries, spinach, kale, grapes, peaches, pears, nectarines, apples, peppers, cherries, blueberries and green beans. Health risk from long-term low exposure is debated, but the sheet reports that 2022 FDA testing mostly found no detectable residue, or levels far below legal limits.</p><p class="small muted">A residue ranking isn't a reason to eat less produce, and newer lists may differ.</p>`,
      qs: [{ id: "lo3", type: "line", prompt: "Where I'd pay extra for organic, if anywhere:" }] }
  ], related: ["j-label-animal", "j-label-gmo", "i-veg-choose"] }),

labels({ id: "j-label-animal", title: "Grass-fed, cage-free, free-range, pasture-raised and local", summary: "What animal-raising and local claims really tell you.",
  sections: [
    { h: "Meat and eggs", body: T(["Claim", "What it tells you"], [["100% grass-fed", "Grass and greenery all its life, with pasture and no feedlot"], ["Cage-free", "No cages, but may be crowded and indoors"], ["Free-range", "A door to outside; not proof the animal used it"], ["Pasture-raised", "No USDA definition; usually mostly outdoors with shelter"]]) +
      `<p>The author rates pasture-raised the best label for chicken and eggs, but ask about antibiotics and hormones. Third-party certification makes any claim more trustworthy.</p>` +
      FLAG("the sheet says \"grass finished\" allows grain before a move to grass, which conflicts with its own definition of grass-fed and grass-finished. Usually the risk runs the other way: meat labeled only \"grass-fed\" may have been <b>grain-finished</b>. Look for \"grass-finished\" or \"100% grass-fed\"."),
      qs: [MC("la1", "Which claim only promises that a door to outside existed?", ["Cage-free", "Free-range", "Grass-fed"], 1)] },
    { h: "Local", body: `<p>There's no fixed definition: your garden, town, state or region. People choose it for freshness, less transport and the local economy. Small farms may use organic methods without paying for certification, so ask at the market.</p>`,
      qs: [{ id: "la2", type: "text", prompt: "A question I'd ask a farmer at the market:" }] }
  ], related: ["j-label-organic", "i-veg-season"] }),

labels({ id: "j-label-gmo", title: "GMO, non-GMO and what labels cost", summary: "Which foods have bioengineered versions, and the price of premium labels.",
  sections: [
    { h: "GMOs", body: `<p>GMOs have had their genes changed on purpose with DNA technology. The sheet reports broad scientific agreement that they're safe to eat. It lists 14 with bioengineered versions: alfalfa, Arctic apple, canola, corn, cotton, eggplant (some Bt varieties), virus-resistant papaya, pink pineapple, potato, AquAdvantage salmon, soybean, summer squash, sugarbeet and Bt sugarcane.</p><p>"Non-GMO" on anything else is misleading, since no GMO version exists. "Non-GMO Project Verified" is an annual third-party certification.</p>`,
      qs: [MC("lg1", "\"Non-GMO\" on a bag of carrots…", ["Sets it apart from GMO carrots", "Is misleading; there's no GMO carrot", "Means organic"], 1)] },
    { h: "Price", body: `<p>Organic premiums vary: about 15% for onions and carrots, up to about 100% for skim milk and 109% for eggs. Non-GMO products carried 10–62% premiums in 2018.</p>`,
      qs: [{ id: "lg2", type: "checks", prompt: "Labels actually worth money to me:", options: ["Organic", "Pasture-raised", "Grass-finished", "Local", "None of them"] }] }
  ], related: ["j-label-organic", "j-budget-plan"] }),

/* ---- date labels ---- */
dates({ id: "j-date-labels", title: "Expiration, use-by and sell-by dates", summary: "What the common date phrases mean, and which the law requires.",
  sections: [
    { h: "Mostly quality, not safety", body: `<p>There are about 50 phrasings in the US, and most mark best taste. Dating is mostly voluntary. A proposed Food Date Labeling Act would standardize on "BEST if Used By" (quality) and "USE By" (safety); it hadn't passed as of January 2026.</p>` +
      FLAG("the sheet says federal law requires dates on infant formula <b>and baby food</b>. USDA's guidance says the federal requirement is for <b>infant formula</b>."),
      qs: [MC("dl1", "Most food date labels tell you…", ["When the food turns unsafe", "When it tastes best", "When it was grown"], 1)] },
    { h: "The phrases", body: T(["Phrase", "The sheet's meaning"], [["Expiration date", "Throw it out after"], ["Use-by", "Don't eat after, for safety (perishables)"], ["Best if used by / best before", "Best quality; generally safe later"], ["Sell-by", "For the shop; usually fine a while after"], ["Guaranteed fresh", "Freshness no longer promised"], ["Pack date", "When packed, often coded (Julian day 001–365)"]]) +
      FLAG("the sources disagree on <b>use-by</b>: this sheet treats it as a safety cut-off, while the Kentucky storage sheet and USDA treat it as a best-quality date, infant formula aside. Never use a date to overrule spoilage, or time out of the fridge."),
      qs: [MC("dl2", "A can is a month past \"best if used by\", undented and sealed. Usually…", ["Safe, maybe lower quality", "Dangerous", "Must be returned"], 0)] }
  ], related: ["j-date-shelf", "i-store-basics"] }),

dates({ id: "j-date-shelf", cat: "reference", format: "Reference sheet", title: "After the date: how long food keeps, and storage habits", summary: "Time past sell-by for common foods, plus shopping and pantry habits.",
  sections: [
    { h: "Past the date", body: T(["Food", "Keeps"], [["Milk", "About a week past sell-by"], ["Cheese", "Weeks to months; hard up to 4 months past sell-by"], ["Eggs", "3–5 weeks past sell-by"], ["Fresh poultry and ground meat", "Cook or freeze within 2 days"], ["Fresh beef, pork, lamb", "Cook or freeze within 3–5 days"], ["High-acid cans", "12–18 months"], ["Low-acid cans", "2–5 years"], ["Dried beans and lentils", "Safe for years; cook longer as they age"], ["Vinegar, honey, sugar, salt, syrups, extracts", "Almost indefinitely"]]) +
      FLAG("USDA counts the 3–5 weeks for eggs from the day you bring them home, not from the sell-by date. And the long life given for mayonnaise applies unopened; opened, the Kentucky chart gives 2 months in the fridge."),
      qs: [MC("ds1", "Fresh ground meat should be cooked or frozen within…", ["2 days", "1 week", "2 weeks"], 0)] },
    { h: "Habits", body: UL(["Buy the latest date; rotate stock and write the purchase date on packages.", "Once opened, the printed date matters much less.", "Refrigerate leftovers in a covered container, not the can, and eat within 3–5 days (USDA says 3–4).",
      "Never use bulging, oozing or badly dented cans, and don't freeze cans.", "Store cans around 65 °F, glass jars in the dark; check seals on packages.", "Throw out rancid oil, butter or lard, and anything that looks or smells bad."]),
      qs: [{ id: "ds2", type: "checks", prompt: "I'll start:", options: ["Writing purchase dates", "Putting newest at the back", "Dating leftovers", "Checking cans for dents"] }] }
  ], related: ["j-date-labels", "i-store-pantry", "i-store-dairy"] }),

/* ---- eating well on a budget ---- */
budget({ id: "j-budget-plan", cat: "worksheet", format: "Planning worksheet", title: "Eat well, spend less: inventory, plan, shop", summary: "Check what you have, plan meals, then shop sales and seasons.",
  sections: [
    { h: "Before the shop", body: UL(["Take stock of the fridge, freezer and cupboards first.", "Plan meals, then write the list.", "Use sales, coupons and loyalty programs.", "Buy produce in season; try farm stands and markets.", "Compare price per ounce or pound, and try store brands."]),
      qs: [{ id: "bp1", type: "text", prompt: "What I already have that needs using:" },
        { id: "bp2", type: "log", prompt: "This week's meals", fields: [{ k: "m", label: "Meal", type: "text" }, { k: "h", label: "Have", type: "text" }, { k: "b", label: "Buy", type: "text" }] }] }
  ], related: ["j-budget-protein", "j-budget-produce", "i-veg-season"] }),

budget({ id: "j-budget-protein", cat: "reference", format: "Reference sheet", title: "Budget protein and dairy", summary: "Nutrient-dense proteins and dairy, with a money-saving tip for each.",
  sections: [
    { h: "Protein", body: T(["Food", "Why", "Budget tip"], [["Beans and lentils", "Protein, fiber, iron", "Dry in bulk, or low-sodium cans on sale; rinse canned"], ["Eggs", "Protein, B12, choline", "Buy larger packs"], ["Canned tuna or salmon", "Protein, omega-3", "Store brand; compare per ounce"], ["Tofu", "Protein, calcium, iron", "Store-brand firm"], ["Peanut butter", "Protein, healthy fats", "Skip added hydrogenated fat and salt"]]), qs: [] },
    { h: "Dairy and alternatives", body: T(["Food", "Why", "Budget tip"], [["Cheese", "Protein, calcium", "Blocks are usually about 30% cheaper than shredded; freeze portions"], ["Fortified soy milk", "Protein, calcium", "Store brand or shelf-stable on sale"], ["Low-fat milk", "Calcium, vitamin D, protein", "By the gallon if you'll use it; freeze portions"], ["Nonfat dry milk", "Calcium, protein", "Keeps on the shelf; good in baking and soup"], ["Plain yogurt", "Protein, calcium, probiotics", "Large tubs; add fruit"]]),
      qs: [MC("bt1", "Which is usually cheaper per pound?", ["Pre-shredded cheese", "A block of cheese", "Sliced cheese"], 1)] }
  ], related: ["j-budget-produce", "j-budget-plan", "i-store-dairy"] }),

budget({ id: "j-budget-produce", cat: "reference", format: "Reference sheet", title: "Budget grains, fruit and vegetables", summary: "Affordable whole grains and produce, with buying tips.",
  sections: [
    { h: "Grains", body: T(["Food", "Why", "Budget tip"], [["Oats", "Fiber, B vitamins", "Big tubs, not packets"], ["Brown rice", "Fiber, magnesium", "Bulk; store airtight"], ["Whole wheat pasta", "Fiber, protein", "Look for 5 g fiber or more"], ["Whole grain bread", "Fiber", "Look for 2 g fiber or more a slice"]]), qs: [] },
    { h: "Fruit and vegetables", body: T(["Food", "Why", "Budget tip"], [["Apples", "Fiber; keep well", "By the bag"], ["Bananas", "Potassium, B6", "Buy greenish; freeze ripe ones"], ["Oranges", "Vitamin C, fiber", "In season, by the bag"], ["Frozen or canned fruit", "Packed at peak", "100% juice; no added sugar"], ["Carrots", "Vitamin A, fiber", "Whole, not baby-cut"], ["Cabbage", "Fiber, vitamin C", "Whole heads"], ["Frozen mixed vegetables", "As nutritious as fresh", "Large store-brand bags"], ["Sweet potatoes", "Vitamins A and C", "Roast a batch"], ["White potatoes", "Vitamin C, potassium", "5 or 10 lb bags; eat the skin"], ["Squash", "Beta-carotene, fiber", "In season"]]) +
      FLAG("the sheet calls oranges high in vitamin A; they're a modest source. It also says cabbage lasts two weeks in the fridge, while the Kentucky chart says one."),
      qs: [MC("bg1", "What fiber target does the sheet give for bread?", ["2 g or more a slice", "10 g a slice", "Any amount"], 0),
        { id: "bg2", type: "checks", prompt: "Adding to my list:", options: ["Oats", "Beans or lentils", "Frozen vegetables", "Cabbage", "Sweet potatoes"] }] }
  ], related: ["j-budget-protein", "i-veg-choose", "i-store-veg"] })
);
}
