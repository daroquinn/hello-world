/* Library, part 19: theme I, laundry, clothing, furnishings and household chemicals. Adapted from New Mexico State
   University Cooperative Extension guides C-313, C-502, C-503, G-304, G-312 and G-402. Paraphrased and credited. */
window.LIB = window.LIB || [];
{
const NMSU = "New Mexico State University Cooperative Extension";
const guide = (no, title, who, year) => ({
  adapted: { title: `${title} (Guide ${no})`, by: `${who}, ${NMSU}`, year, where: "pubs.nmsu.edu" },
  sources: [{ cite: `${who} (${year}). ${title} (Guide ${no}). ${NMSU}.`, find: `https://pubs.nmsu.edu/_${no[0].toLowerCase()}/${no.replace("-", "")}/` }]
});
const C313 = guide("C-313", "Rags to Riches: Recycling and Upcycling Old Clothes", "Revised by W. Hamilton", 2019);
const C502 = guide("C-502", "Removing Clothing Stains", "Revised by W. Hamilton", 2019);
const C503 = guide("C-503", "Getting Clothes Clean", "Revised by J. O'Loughlin", 2016);
const G304 = guide("G-304", "Selection and Use of Home Cleaning Products", "Revised by S. Koukel", 2012);
const G312 = guide("G-312", "Safe Use and Disposal of Household Chemicals", "S. Koukel & R. Griffiths", 2019);
const G402 = guide("G-402", "Care for Fabric Home Furnishings", "C. Kratzer", 2003);
const UL = a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
const T = (heads, rows) => `<table class="stack"><thead><tr>${heads.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r =>
  `<tr>${r.map((c, i) => `<td data-l="${heads[i]}">${i ? c : `<b>${c}</b>`}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const FLAG = t => `<p class="note small"><b>Check this:</b> ${t}</p>`;
const MINE = t => `<p class="note small"><b>My note, not the guide's:</b> ${t}</p>`;
const MC = (id, prompt, options, answer) => ({ id, type: "mc", prompt, options, answer });
const res = (g, o) => ({ theme: "I", cat: "academic", level: 1, ev: "practice", format: "Reading guide", mins: 8, ...g, ...o });
const chart = (g, o) => res(g, { cat: "reference", format: "Reference sheet", ...o });
const sheet = (g, o) => res(g, { cat: "worksheet", format: "Worksheet", ...o });
const sim = (...a) => a.map(([name, where]) => ({ name, where }));
const CLEAN = sim(["American Cleaning Institute, laundry and cleaning basics", "cleaninginstitute.org"]);
const POISON = sim(["Poison Control, online tool and first aid", "https://www.poison.org"], ["EPA Safer Choice", "epa.gov/saferchoice"]);

window.LIB.push(

/* ---- laundry ---- */
sheet(C503, { id: "i-laundry-sort", title: "Laundry: sort, inspect and pretreat", summary: "A pre-wash routine that keeps clothes looking good longer.", similar: CLEAN,
  sections: [
    { h: "Sort", body: UL(["Test coloured items for running; wash bleeders separately or with like colours.", "Keep whites apart from colours, heavily soiled from lightly soiled, lint-shedders from lint-catchers, delicates from sturdy things.", "Mix small and large items and don't overload: clothes need room to move."]),
      qs: [MC("ls1", "New red towels are best washed…", ["With white sheets", "Separately or with similar colours", "With delicates"], 1)] },
    { h: "Inspect and pretreat", body: `<p>Rub heavy soil such as collars and cuffs with liquid detergent, bar soap or a powder paste. On permanent-press, pretreat grease and leave at least two hours.</p>`,
      qs: [{ id: "insp", type: "checks", prompt: "Before this load:", options: ["Pockets and cuffs emptied and brushed", "Rips mended", "Pins and ornaments removed", "Zippers and hooks closed", "Stains found and treated", "Care labels checked"] }] }
  ], related: ["i-laundry-temp", "i-stain-how"] }),

res(C503, { id: "i-laundry-temp", title: "Washers, water and temperature", summary: "What each machine type does, when to use hot, warm or cold, and dealing with hard water.", similar: CLEAN,
  sections: [
    { h: "Machines", body: T(["Washer", "Trade-off"], [["Traditional top-loader (agitator)", "Cheapest and quickest; uses the most water"], ["High-efficiency top-loader", "No agitator; bigger loads, less water, shorter drying"], ["Front-loader", "Costs most; uses less water and detergent, spins fastest"]]) + `<p>Give clothes room and set the water level to the load.</p>` + MINE("machines marked HE need HE detergent; regular detergent over-suds."),
      qs: [MC("lt1", "Which spins fastest, shortening drying?", ["Traditional top-loader", "Front-loader"], 1)] },
    { h: "Temperature", body: T(["Water", "Good for", "Watch for"], [["Hot", "Heavy soil; kills more germs", "Fading, wrinkling"], ["Warm", "Light soil; most colours", "Doesn't kill germs"], ["Cold", "Some delicates", "Needs cold-water detergent (or pre-dissolve powder)"]]) +
      FLAG("the guide says cold water needs more detergent than warm and that warm and cold don't kill germs. Modern cold-water detergents work well at the labelled dose; hot tap water alone also doesn't reliably disinfect."),
      qs: [MC("lt2", "Powder in cold water is best…", ["Sprinkled on dry clothes", "Dissolved in hot water first", "Added at the rinse"], 1)] },
    { h: "Hard water", body: `<p>Minerals in hard water use up soap and leave scum, so prefer detergent. A packaged softener (added before detergent) or a softening machine helps; machine softening adds salt to household water, which matters on a low-sodium diet.</p>`,
      qs: [MC("lt3", "Grey film from soap is typical of…", ["Soft water", "Hard water"], 1)] }
  ], related: ["i-laundry-products", "i-laundry-sort"] }),

res(C503, { id: "i-laundry-products", title: "Detergent, bleach and fabric softener", summary: "Measuring, loading order, chlorine versus oxygen bleach, softener pitfalls, and whitening greys.", similar: CLEAN,
  sections: [
    { h: "Detergent", body: UL(["Measure by the package; too much wastes money and leaves suds and residue, too little leaves body oil and dirt.", "Use more for very large, very dirty or hard-water loads.", "In a traditional top-loader put detergent in first, add water, then clothes, so undiluted detergent doesn't sit on fabric.", "High-sudsing detergents don't suit front-loaders."]),
      qs: [MC("lp1", "Using far more detergent than directed…", ["Always cleans better", "Can leave suds and dirt behind", "Softens water"], 1)] },
    { h: "Bleach", body: T(["Type", "Use", "Avoid"], [["Chlorine", "White or colour-fast cottons, towels, sheets; disinfects", "Silk, wool, spandex and blends; dilute before it touches clothes"], ["Oxygen", "Safe for all fabrics and colours; best in hot water", "Follow the package"]]) +
      `<p>The guide's limits for liquid chlorine bleach: 1 cup in a top-loader (1¼ if extra large), ½ cup in a front-loader, 1 tablespoon per gallon by hand. Iron in water can turn bleach loads rusty.</p>` +
      FLAG("the guide says liquid bleaches are about 5% sodium hypochlorite. Many are now stronger (6-8%), so follow the bottle and your washer manual."),
      qs: [MC("lp2", "For a wool sweater with a stain, chlorine bleach is…", ["Fine diluted", "Not to be used"], 1)] },
    { h: "Softener and whitening", body: `<p>Fabric softener goes in the final rinse or its cup, diluted, never with detergent; sheets and softener can leave oily spots (rub with detergent paste and rewash). It isn't a water softener.</p><p>To whiten greyed items: rewash hot with about 1 cup water softener; if suds appear, repeat with softener only; if still grey, rewash with detergent.</p>` +
      MINE("softener reduces towel absorbency and is best skipped on children's flame-resistant sleepwear; check labels."),
      qs: [MC("lp3", "When is liquid softener added?", ["With the detergent", "In the final rinse"], 1)] }
  ], related: ["i-laundry-germs", "i-laundry-temp"] }),

res(C503, { id: "i-laundry-germs", title: "Laundry when someone is sick", summary: "When to disinfect a wash and what to use.", similar: sim(["CDC, laundry and hygiene", "cdc.gov/hygiene"]),
  sections: [{ h: "Disinfecting a wash", body: `<p>Add a disinfectant when someone has a cold, flu or other infection, and at laundromats (wipe the machine first). The guide lists liquid chlorine bleach, quaternary ("quat"), pine-oil (at least 80% pine oil) and phenolic disinfectants, used as the label directs.</p>` +
    FLAG("the brands named in the guide are dated, and some famous cleaners have been reformulated. Look for an <b>EPA registration number</b> and laundry directions on the label. Washing with detergent and drying fully on a warm setting already removes or kills much."),
    qs: [MC("lg1", "Best evidence a product disinfects laundry:", ["It smells like pine", "EPA number and laundry directions on the label", "It is expensive"], 1)] }],
  related: ["i-laundry-products", "i-clean-disinfect"] }),

/* ---- stains ---- */
res(C502, { id: "i-stain-how", title: "Stain removal: the principles and the kit", summary: "Act fast, identify, test first, go gentle, keep heat away, and stock a small kit.", similar: CLEAN,
  sections: [
    { h: "Principles", body: UL(["Work out what it is: location, smell, feel.", "Treat soon; blot or scrape off the excess.", "Check the care label and test on an inside seam. Use dry-cleaning agents, or a cleaner, for dry-clean-only items.", "Start with the gentlest method; rinse between products.", "<b>Never mix removers</b>, especially ammonia and chlorine bleach; ventilate.", "No dryer or iron until it's gone: heat sets stains.", "Tip: baste a thread X by the spot so you can find it when wet."]),
      qs: [MC("sp1", "After washing, a mark remains. Before the dryer you should…", ["Dry it anyway", "Treat it again; heat would set it", "Iron it"], 1)] },
    { h: "Kit", body: T(["Role", "Items"], [["Absorb", "White paper towels, soft white cloths, cornstarch, sponge"], ["Dissolve", "Dish liquid, shampoo, detergent, dry-cleaning spot agent, nail-polish remover (damages acetate)"], ["Bleach", "Lemon juice, hydrogen peroxide, chlorine bleach (white cotton and linen), all-fabric bleach"], ["Other", "Salt, vinegar, ammonia, pre-soak powder"], ["Tools", "Stainless spoon, old toothbrush, soaking containers (kept only for stains)"]]) + `<p>Lock it away from children.</p>`,
      qs: [MC("sp2", "Acetone-type polish remover can destroy…", ["Cotton", "Acetate", "Linen"], 1)] }
  ], related: ["i-stain-chart", "i-laundry-sort"] }),

chart(C502, { id: "i-stain-chart", title: "Stain chart, including mystery stains", summary: "What to try for common stains, and the order to work through when you don't know what it is.", similar: CLEAN,
  adapted: { title: "Removing Clothing Stains (C-502) with Getting Clothes Clean (C-503)", by: "Revised by W. Hamilton and J. O'Loughlin, " + NMSU, year: 2019, where: "pubs.nmsu.edu" },
  sources: [...C502.sources, ...C503.sources],
  sections: [
    { h: "Known stains", body: T(["Stain", "What to do (washables)"], [["Cosmetics, crayon, grease, oil, grass, milk, ice cream, light scorch", "Pretreat with detergent, wash; bleach if safe and still there"], ["Blood, egg, ketchup, soft drinks", "Soak in cool water 30 minutes or more, rub gently, then work in detergent"], ["Chocolate, soup, gravy", "As above; let dry, then sponge leftover grease with a non-flammable spot cleaner"], ["Coffee, tea, fruit juice", "Soak and rub; if the fabric can take it, pour boiling water through from about two feet"]]) +
      MINE("never use hot water on blood or egg, which cooks the protein in. Be careful pouring boiling water from height."),
      qs: [MC("sc-a", "Fresh blood gets…", ["Boiling water", "A cool soak", "A hot iron"], 1)] },
    { h: "Unknown stains, in order", body: `<ol><li>Soak in cold water about 30 minutes.</li><li>Work in liquid detergent, shampoo or dish liquid; wait 30 minutes; rinse.</li><li>Wash with a fabric-safe bleach.</li><li>Soak overnight in pre-soak or detergent.</li><li>Wash as hot as the fabric allows.</li><li>For leftover grease, dry and sponge with a grease solvent; air it.</li><li>Rust or colour remover (test first; harsh).</li><li>Last resort: equal parts bleach and water (very harsh).</li></ol>` +
      FLAG("steps 3 and 8 use bleach early and very strong. Chlorine bleach can weaken or discolour fabric and sets some yellow stains; only use it on bleach-safe items, and never after ammonia or vinegar without rinsing thoroughly."),
      qs: [MC("sc-b", "The first thing to try on a mystery stain is…", ["Bleach and water", "A cold soak", "Rust remover"], 1)] }
  ], related: ["i-stain-how", "i-furnish"] }),

/* ---- clothes and furnishings ---- */
sheet(C313, { id: "i-upcycle-sort", title: "Closet inventory: keep, fix, remake or donate", summary: "Sort your clothes into five piles and decide which are worth the effort.", similar: sim(["Local textile recycling or repair café", "search by town"]),
  sections: [
    { h: "Five piles", body: `<p>Empty the closet and drawers and divide into: wear as is; minor changes; major changes; usable fabric; donate.</p>`,
      qs: [{ id: "closet", type: "log", prompt: "Note the pieces that need a decision", fields: [{ k: "item", label: "Item" }, { k: "pile", label: "Pile", type: "choice", options: ["Wear as is", "Minor change", "Major change", "Use the fabric", "Donate"] }, { k: "next", label: "Next step" }] }] },
    { h: "Worth it?", body: `<p>Ask: does it need a small or large repair? Is the fabric sound? Do the colour and design suit the wearer? Will they actually wear it (ask them, especially teenagers and children)? Is it worth the time and money?</p>`,
      qs: [MC("uc1", "A coat nobody will wear, needing major work, is best…", ["Remade anyway", "Donated or reused as material"], 1)] }
  ], related: ["i-upcycle-ideas"] }),

res(C313, { id: "i-upcycle-ideas", title: "Upcycling old clothes", summary: "No-sew refreshes, sewing changes, preparing and cutting reused fabric, and what old garments can become.", similar: sim(["Library sewing and mending guides", "local library"]),
  sections: [
    { h: "No sewing, and simple sewing", body: UL(["Re-mix outfits, wear a scarf as a belt, dye undershirts, change accessories.", "Add elbow patches, embroidery or appliqué over worn spots, topstitching, braid or trim.", "Change a hem, hiding an old crease line with stitching or braid."]),
      qs: [MC("ui1", "A small worn spot on a sleeve could be hidden with…", ["A patch or embroidery", "Bleach", "Starch"], 0)] },
    { h: "Remaking", body: UL(["Stay close to the original shape; choose easy patterns with small pieces.", "Match added fabric for weight and care.", "Unpick, clean and press first; save buttons and zippers; reuse collars, pockets and buttonholes.", "Follow the grain; piece where it won't show or make it a feature."]),
      qs: [MC("ui2", "Added fabric should match in…", ["Price", "Weight and care needs", "Age"], 1)] },
    { h: "From this, make that", body: T(["Old item", "Ideas"], [["Man's shirt", "Child's shirt, dress, apron or play clothes"], ["Suit", "Jumper, skirt, jacket or child's coat"], ["Dress", "Top, jumper, child's clothes"], ["Coat or jacket", "Shorter coat, child's jacket, new collar or lapel trim"], ["Unwearable", "Dust cloths, rag rugs, plant ties, stuffing, quilts, textile recycling"]]),
      qs: [{ id: "ui3", type: "textarea", prompt: "Which garment will you try first, and how?" }] }
  ], related: ["i-upcycle-sort"] }),

res(G402, { id: "i-furnish", title: "Caring for curtains, linens and upholstery", summary: "Routine care, stain technique and solvent safety for fabric furnishings.", similar: CLEAN,
  sections: [
    { h: "Routine care", body: T(["Item", "Care"], [["Bedspreads and coverlets", "Wash by the label; take dry-clean-only ones off the bed at night"], ["Curtains", "Vacuum; air-fluff; gentle cycle if sun-weakened"], ["Fibreglass curtains", "Hand soak or hose only; no machine, bleach, wringing or ironing"], ["Table linens", "Wash often; treat stains promptly"], ["Upholstery", "Vacuum weekly, turn cushions; don't remove zipped covers to wash"]]) + `<p>Keep upholstery out of direct sun.</p>` +
      MINE("very old curtains may be fibreglass, which sheds irritating fibres; wear gloves."),
      qs: [MC("fu1", "Zippered cushion covers on upholstery should…", ["Be washed often", "Stay on"], 1)] },
    { h: "Stain technique", body: UL(["Decide if it's oil, water, both or unknown; lift off excess.", "Solvent for oily, water-based for watery; test first.", "Work from the back onto a white towel, outer edge inward (centre outward if it rings).", "Little moisture, no scrubbing, no pressing."]),
      qs: [MC("fu2", "On upholstery you should use…", ["Lots of water", "As little moisture as possible"], 1)] },
    { h: "Solvent safety", body: UL(["Small amounts, container closed, outdoors or well ventilated.", "No flames or outlets nearby; never pour solvent into a washer.", "Keep original containers, cool and out of children's reach.", "Never use carbon tetrachloride."]),
      qs: [MC("fu3", "Solvent-treated fabric goes in the washer…", ["Straight away, wet", "Only after the solvent has dried off"], 1)] }
  ], related: ["i-stain-chart", "i-chem-mix"] }),

/* ---- cleaning products and chemicals ---- */
res(G304, { id: "i-clean-disinfect", title: "Disinfectants, sanitizers and abrasives", summary: "What the words on the label mean, and how hard to scrub which surface.", similar: POISON,
  sections: [
    { h: "Disinfect or sanitize", body: `<p>A <b>sanitizer</b> lowers germs to levels judged safe (food-contact surfaces, dishes, toys). A <b>disinfectant</b> kills the organisms on its label, on hard non-porous surfaces. Only EPA-registered products (with a registration number) may claim to kill germs. Common ones: chlorine bleach, quats, pine-oil cleaners (flammable; dilute).</p>` +
      FLAG("the guide says a disinfectant destroys all disease-causing organisms. No household product does; each label lists what it kills and how long the surface must stay <b>wet</b> (often several minutes). Clean off dirt first."),
      qs: [MC("cd1", "For a disinfectant to work you must…", ["Wipe it dry at once", "Keep the surface wet for the label's contact time", "Mix it with another cleaner"], 1)] },
    { h: "Abrasives", body: `<p>Abrasives scrub by friction: scouring pads and steel wool, or powders such as baking soda, borax, salt, calcium carbonate and silica. Bigger particles are harsher. Use mild ones on laminate, tile, tubs and glass; harsh ones only on things like grills. All can scratch, and scratched surfaces soil faster.</p>`,
      qs: [MC("cd2", "Gentlest choice for a glossy sink:", ["Steel wool", "A mild cream cleanser or baking soda", "Sandpaper"], 1)] }
  ], related: ["i-clean-chem", "i-chem-mix"] }),

chart(G304, { id: "i-clean-chem", title: "Acids, alkalis, bleaches and solvents", summary: "What each family removes, which surfaces and products to keep them from.", similar: POISON,
  sections: [
    { h: "Acids: minerals and rust", body: T(["Strength", "Examples", "Notes"], [["Mild", "Vinegar, lemon juice (citric), cream of tartar", "Hard water film, soap scum, brass and copper tarnish"], ["Moderate", "Phosphoric, glycolic", "Bathroom stains"], ["Strong and hazardous", "Hydrochloric, hydrofluoric, sulfuric, oxalic, sodium bisulfate", "Burn skin and damage surfaces; read every label"]]) +
      MINE("skip hydrofluoric-acid rust removers at home: a small splash can cause serious, delayed injury."),
      qs: [MC("cc1", "Limescale on a shower door calls for…", ["A mild acid", "An alkali", "A solvent"], 0)] },
    { h: "Alkalis: grease and food", body: T(["Strength", "Examples", "Notes"], [["Mild", "Baking soda", "Glass, tile, tea and coffee marks"], ["Moderate", "Ammonia, borax", "Grease, windows; borax is toxic if swallowed"], ["Strong", "Lye (drain and oven cleaners), washing soda, sodium metasilicate, TSP", "Burns; gloves and goggles; darkens aluminium"]]) +
      FLAG("the guide files sodium hypochlorite (bleach) among very strong acids; it's an alkali, as the guide says later. Borax is described as a disinfectant, but don't count on plain borax to disinfect."),
      qs: [MC("cc2", "Oven cleaner with lye is…", ["Mildly acidic", "A strong, corrosive alkali"], 1)] },
    { h: "Bleach, detergents, solvents", body: `<p>Bleaches go by many names (sodium or calcium hypochlorite, hydrogen peroxide, sodium percarbonate, perborate). Chlorine bleach corrodes, dulls finishes and darkens aluminium. Detergents use surfactants to lift grease into water; "builders" make heavy-duty ones stronger. Solvents (spirits, paint thinner, kerosene) dissolve oil; most are flammable.</p>` +
      FLAG("the guide calls spirit-solvent floor-wax removers non-flammable while also saying most spirit solvents are flammable. Treat them as flammable unless the label clearly says otherwise."),
      qs: [MC("cc3", "A product listing sodium percarbonate is…", ["An oxygen bleach", "An acid", "A solvent"], 0)] }
  ], related: ["i-chem-mix", "i-clean-disinfect"] }),

sheet(G304, { id: "i-chem-mix", cat: "reference", format: "Safety sheet", title: "Never mix these, and what to do in an accident", summary: "Dangerous combinations, safe storage, first aid, and your emergency numbers.", similar: POISON,
  sections: [
    { h: "Never mix", body: T(["This", "With this", "Why"], [["Bleach", "Ammonia (including some glass cleaners)", "Toxic gas"], ["Bleach", "Acids: toilet cleaner, rust remover, vinegar", "Chlorine gas"], ["Toilet bowl cleaner", "Any other product", "Toxic gas"]]) + `<p>Simplest rule: don't mix cleaners at all; rinse between them and ventilate.</p>` +
      FLAG("the guide says bleach plus ammonia can cause a fire; the main danger is toxic gas. Vinegar is added to this table from general safety knowledge of acids."),
      qs: [MC("nm1", "Safe to pour together?", ["Bleach and toilet cleaner", "Bleach and ammonia", "Neither"], 2)] },
    { h: "Storage", body: UL(["Original containers with labels; never drink bottles.", "Up high or behind child latches, not loose under the sink, away from food.", "Flammables apart from corrosives; no aerosols near heat; never puncture or burn them."]),
      qs: [MC("nm2", "Decanting cleaner into a soda bottle is…", ["Handy", "Dangerous"], 1)] },
    { h: "Accidents", body: `<p><b>Unconscious, not breathing, seizing or struggling to breathe: call 911.</b> Otherwise call <b>Poison Help, 1-800-222-1222</b>, with the container in hand.</p>` +
      T(["What happened", "First"], [["In the eyes", "Rinse 15-20 minutes, then call"], ["On skin", "Remove wet clothing, rinse 15-20 minutes, then call"], ["Swallowed", "Call. Don't make the person vomit; give a drink only if they're alert and can swallow, as Poison Control advises"], ["Fumes", "Get to fresh air, open up, call"]]) +
      FLAG("the guide says to drink half a glass of water first. Poison.org advises a small amount of water or milk for burning or irritating products, but not if the person can't swallow safely; don't delay the call."),
      qs: [{ id: "doc", type: "line", prompt: "Your doctor's number" }, { id: "local", type: "line", prompt: "Other local emergency contact" }] }
  ], related: ["i-chem-dispose", "i-clean-chem"] }),

chart(G312, { id: "i-chem-dispose", title: "Getting rid of household chemicals and medicines", summary: "What can be used up or drained, what goes to hazardous waste, and safe medicine disposal.", similar: sim(["City or county household hazardous waste programme", "local government website"], ["DEA Drug Take Back Day and drop-off sites", "dea.gov/takebackday"], ["FDA, how to dispose of unused medicines", "fda.gov"]),
  sections: [
    { h: "General rules", body: UL(["Buy only what you need, use it up or give it away.", "Don't pour hazardous waste down drains, onto ground or into gutters; don't burn or bury it.", "Ask your city, county or fire department about collection days."]),
      qs: [MC("di1", "The best way to dispose of most cleaners is to…", ["Use them up as directed", "Pour them in the yard", "Burn the bottle"], 0)] },
    { h: "By product", body: T(["Product", "Disposal"], [["Acids, lye cleaners, solvent polishes, oil paint", "Hazardous waste collection"], ["Ordinary drain-bound cleaners, small amounts of bleach", "Slowly down the drain with plenty of water"], ["Latex paint", "Let harden, then trash if local rules allow"], ["Antifreeze", "Recycle at a garage or hazardous waste site"], ["Pesticides", "Use per label or take to collection; rinse empties three times and use the rinse water as pesticide"], ["Aerosols", "Empty before trash; hazardous ones to collection"], ["Old gasoline", "Under a year old can be strained and blended into fresh; otherwise disposal centre"], ["Solvents", "Let solids settle and reuse the clear part"]]) +
      MINE("never put lithium or rechargeable batteries in household trash or recycling; use a drop-off."),
      qs: [MC("di2", "Oil-based paint goes…", ["Down the sink", "To hazardous waste collection"], 1)] },
    { h: "Medicines", body: `<p>Best: a take-back site. Otherwise take pills out, mix with something unappealing (used coffee grounds, cat litter), seal, trash, and scratch out your details on the empty containers. Don't flush by habit.</p>` +
      MINE("a few high-risk medicines, including some opioids, are on FDA's flush list for when no take-back option is available. Check the label or fda.gov."),
      qs: [MC("di3", "First choice for leftover prescriptions:", ["Flush them", "A take-back programme", "Keep them indefinitely"], 1)] }
  ], related: ["i-chem-mix"] })

);
}
