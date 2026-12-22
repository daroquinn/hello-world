/* Library, part 20: theme I, household pests, German cockroaches and houseplants. Adapted from Oklahoma Cooperative
   Extension fact sheets EPP-7312 and HLA-6411 and two NC State Extension publications. Paraphrased and credited. */
window.LIB = window.LIB || [];
{
const src = (title, by, year, cite, find) => ({ adapted: { title, by, year, where: find.replace(/^https:\/\//, "").split("/")[0] }, sources: [{ cite, find }] });
const EPP = src("Household Pest Control (EPP-7312)", "B. Kard, R. Wright, K. Shelton & C. Luper, Oklahoma Cooperative Extension", 2014,
  "Kard, B., Wright, R., Shelton, K., & Luper, C. (2014). Household Pest Control (EPP-7312). Oklahoma Cooperative Extension Service.", "http://osufacts.okstate.edu");
const HLA = src("Houseplant Care (HLA-6411)", "D. Hillock & D. Needham, Oklahoma Cooperative Extension", 2006,
  "Hillock, D., & Needham, D. (2006). Houseplant Care (HLA-6411). Oklahoma Cooperative Extension Service.", "http://osufacts.okstate.edu");
const ROACHM = src("German Cockroach Surveillance and Management", "P. Alder & C. Hayes, NC State Extension", 2025,
  "Alder, P., & Hayes, C. (2025). German Cockroach Surveillance and Management. NC State Extension.", "https://content.ces.ncsu.edu/german-cockroach-surveillance-management");
const ROACHB = src("Biology and Behavior of the German Cockroach", "A. Wada-Katsumata & C. Hayes, NC State Extension", 2025,
  "Wada-Katsumata, A., & Hayes, C. (2025). Biology and Behavior of the German Cockroach. NC State Extension.", "https://content.ces.ncsu.edu/biology-behavior-of-the-german-cockroach");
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
const NPIC = sim(["National Pesticide Information Center", "https://npic.orst.edu"], ["Poison Control", "https://www.poison.org"]);
const PETS = sim(["ASPCA toxic and non-toxic plant list", "https://www.aspca.org/pet-care/animal-poison-control"]);

window.LIB.push(

/* ---- pests ---- */
res(EPP, { id: "i-pest-prevent", title: "Household pests: identify first, then deny food and shelter", summary: "Sanitation, decluttering and storage steps to take before reaching for any spray.", similar: NPIC,
  sections: [
    { h: "Identify", body: `<p>The first step is knowing which pest you have. A county Extension office or a pest dealer can identify a specimen. Light infestations can often be handled at home by following the label; widespread or severe ones call for a pest control company.</p>`,
      qs: [MC("pp1", "Before choosing a treatment you should…", ["Spray everything", "Identify the pest", "Buy the strongest product"], 1)] },
    { h: "Prevent", body: UL(["Clear clutter and unused boxes from rooms, garage and attic.", "Clean wherever grease, crumbs and spills collect.", "Remove grass cuttings, leaves and dead foliage from around the foundation.", "Inspect new dry foods; keep them in tight glass, plastic or metal containers. A week in the freezer first helps.", "If pantry insects appear, find the source, throw it out, and freeze what isn't infested."]) + `<p>Ultrasonic and electronic repellers have not been shown to work.</p>`,
      qs: [{ id: "prev", type: "checks", prompt: "Done in my home this month:", options: ["Cleared clutter or old boxes", "Cleaned behind or under an appliance", "Checked pantry packages", "Moved dry goods into sealed containers", "Cleared debris near outside walls", "Sealed a gap or repaired a screen"] },
        MC("pp2", "Ultrasonic pest devices are…", ["Proven effective", "Not scientifically proven", "Required by law"], 1)] }
  ], related: ["i-pest-spray", "i-pest-log", "i-store-pantry"] }),

res(EPP, { id: "i-pest-spray", title: "Using pesticides without hurting yourself", summary: "Label first, keep them off food and skin, store and dispose properly.", similar: NPIC,
  sections: [
    { h: "Safety rules", body: UL(["Read and follow the whole label, before buying as well as before using.", "Avoid skin contact and breathing mist; wear a respirator for dusts.", "Keep off food, dishes and preparation surfaces.", "Don't spray oil-based products near pilot lights or flames.", "Keep in original containers, dry and out of reach of children and pets.", "Wash hands, face and exposed skin afterwards.", "<b>Never pour pesticide down a drain, toilet, gutter or ditch.</b> Use a hazardous-waste drop-off."]),
      qs: [MC("ps1", "Leftover pesticide should go…", ["Down the toilet", "To a hazardous-waste collection", "In a storm drain"], 1)] },
    { h: "Formulations", body: T(["Type", "Note"], [["Ready-to-use (RTU)", "Pick the one made for your problem"], ["Oil solutions", "Can damage linoleum, plastics, asphalt tile, carpet backing; test a hidden spot"], ["Concentrates and wettable powders", "Mixed with water; many are for outdoor use only"], ["Dusts", "For cracks, voids, behind wall plates; leave residue and can become airborne"]]) +
      FLAG("the fact sheet dates from 2014 and names many brands and active ingredients. Registrations change, so go by the current label and EPA registration number, not the list. Triple-rinse directions are for liquid concentrate containers; never puncture or burn aerosol cans.") +
      MINE("permethrin products made for dogs are highly toxic to cats. Never put a dog flea or tick product on a cat, and keep cats away from a freshly treated dog."),
      qs: [MC("ps2", "A dog's permethrin spot-on on a cat is…", ["Fine at half dose", "Dangerous: can poison the cat"], 1)] }
  ], related: ["i-pest-prevent", "i-chem-dispose", "i-chem-mix"] }),

chart(EPP, { id: "i-pest-guide", title: "Pantry, fabric and wood pests: what they are and what to do", summary: "Ants, pantry insects, moths, carpet beetles, silverfish, carpenter insects, powderpost beetles and termites.", similar: NPIC,
  sections: [
    { h: "Food pests", body: T(["Pest", "Non-spray steps first"], [["Ants", "Remove food, wipe sills and counters, caulk entries, use baits. The sheet gives a boric acid and syrup bait (3 tsp to 10 oz), kept from children and pets"], ["Cockroaches", "Remove food, water and hiding places; caulk; sticky traps and baits"], ["Pantry beetles, moths, weevils", "Discard infested food, clean shelves, freeze new dry goods a week, or heat shallow trays at 130–150 °F for 30 minutes"]]) +
      FLAG("the sheet also suggests 45–60 seconds on a microwave's \"preheat\" setting to kill pantry insects. Microwaves heat dry goods unevenly, so it may miss insects or scorch the food. Freezing is the safer choice."),
      qs: [MC("pg1", "The most reliable gentle treatment for newly bought flour:", ["Freeze it for a week", "Spray it", "Leave it in the paper sack"], 0)] },
    { h: "Fabric pests", body: T(["Pest", "What helps"], [["Clothes moths", "Clean garments before storing; airtight containers"], ["Carpet beetles", "Vacuum rugs both sides where possible; dry-clean furs and woollens"], ["Silverfish, firebrats", "Reduce damp and stored paper; treat cracks and closet floors"]]) +
      FLAG("the sheet recommends naphthalene or paradichlorobenzene mothballs. Both are toxic to breathe or swallow. If used at all, only as labelled, sealed in airtight containers, never loose in closets or where children or pets can reach."),
      qs: [MC("pg2", "Mothballs should be…", ["Scattered around the closet", "Used only as labelled in airtight containers"], 1)] },
    { h: "Wood pests", body: T(["Pest", "Clue", "Response"], [["Carpenter ants", "Nest in damp or dead wood; don't eat it", "Find and treat the nest; keep branches off the house"], ["Carpenter bees", "Round entry holes; shiny abdomen", "Treat holes, plug after a few days"], ["Powderpost beetles", "Tiny \"shot\" holes and fine sawdust", "Heavy damage: hire a company"], ["Termites", "Swarmers indoors, mud tubes", "Licensed pest control company"]]) +
      `<p><b>Termite or flying ant?</b> Termites have straight bead-like antennae, two pairs of wings of about equal size, and no pinched waist. Ants have elbowed antennae, unequal wings and a narrow waist.</p>`,
      qs: [MC("pg3", "A winged insect with straight antennae, equal wings and a thick waist is probably…", ["A flying ant", "A termite"], 1), MC("pg4", "Mud tubes on the foundation suggest…", ["Termites", "Silverfish", "Moths"], 0)] }
  ], related: ["i-pest-bite", "i-pest-spray", "i-store-pantry"] }),

chart(EPP, { id: "i-pest-bite", title: "Biting, stinging and nuisance pests", summary: "Bed bugs, fleas, ticks, kissing bugs, mosquitoes, spiders, scorpions, wasps, flies and occasional invaders.", similar: sim(["CDC, insects and ticks", "https://www.cdc.gov"], ["Poison Control", "https://www.poison.org"]),
  sections: [
    { h: "Biting", body: T(["Pest", "Key steps"], [["Bed bugs", "Interceptors under bed legs, mattress encasements, steam on seams, hot wash and high-heat drying. Don't spray mattresses or surfaces you touch"], ["Fleas", "Treat pets with a vet's advice, vacuum first and seal the bag, wash bedding"], ["Ticks", "Treat pets as a vet advises; replace pet bedding"], ["Mosquitoes", "Empty standing water; Bti \"dunks\" for water you can't drain; screens"], ["Kissing (conenose) bugs", "Seal gaps and screens, remove animal nests; vacuum them up and destroy the bag. Some carry disease"]]) +
      MINE("kissing bugs can carry the Chagas parasite. Don't touch or crush one bare-handed; if one may have bitten you, save it in a container and ask a doctor or health department."),
      qs: [MC("pb1", "For bed bugs, you should NOT…", ["Use mattress encasements", "Spray the mattress surface with insecticide", "Dry bedding on high"], 1)] },
    { h: "Stinging and venomous", body: T(["Pest", "Key steps"], [["Spiders", "Clear clutter; sticky traps along walls. Widows and recluses are the dangerous ones; others are mostly helpful"], ["Scorpions", "Remove debris, fit door sweeps, seal gaps. See a doctor if stung"], ["Wasps and hornets", "Labelled wasp spray, ideally at night; remove inactive nests"]]) +
      FLAG("the sheet says Oklahoma's scorpions are not considered dangerously venomous; that applies to its region. A severe reaction to any sting (trouble breathing, swelling of face or throat) is a 911 emergency."),
      qs: [MC("pb2", "Which is most likely to be dangerous?", ["Brown recluse", "Common house spider"], 0)] },
    { h: "Nuisance", body: T(["Pest", "Key steps"], [["House flies", "Remove food waste daily, clean bins"], ["Drain flies", "Scrub the slime out of drains; remove garbage daily"], ["Boxelder bugs", "Vacuum; caulk around windows and doors"], ["Crickets", "Turn off porch lights, seal gaps"], ["Centipedes, millipedes", "Clear damp mulch and debris from walls"]]) +
      FLAG("the sheet says to flush drains with boiling water. Boiling water can soften PVC pipe and joints; hot tap water plus a brush is safer."),
      qs: [MC("pb3", "Drain flies breed in…", ["The film inside drains", "Carpet fibres", "Firewood"], 0)] }
  ], related: ["i-pest-guide", "i-pest-spray"] }),

sheet(EPP, { id: "i-pest-log", title: "Pest sighting log", summary: "Note what you saw, where, and what you did, so you can tell whether it is working.", similar: NPIC, mins: 5,
  sections: [{ h: "Log", body: `<p>Record sightings, droppings and trap catches. Photograph or save a specimen if you can't name it.</p>`,
    qs: [{ id: "plog", type: "log", prompt: "Add a sighting:", fields: [{ k: "d", label: "Date", type: "date" }, { k: "pest", label: "Pest or sign", type: "text" }, { k: "where", label: "Where", type: "text" }, { k: "n", label: "How many", type: "number" }, { k: "did", label: "What I did", type: "textarea" }] }] }],
  related: ["i-pest-prevent", "i-roach-plan"] }),

/* ---- German cockroaches ---- */
res(ROACHB, { id: "i-roach-biology", title: "German cockroaches: how they live and spread", summary: "Allergens, life cycle, clustering, hitchhiking, and why baits can spread through a colony.", similar: sim(["EPA, cockroaches and schools/homes", "https://www.epa.gov"]),
  sections: [
    { h: "Why it matters", body: `<p>Their saliva, droppings, eggs and shed skins carry allergens (the main ones are Bla g 1 and Bla g 2) and are a major cause of childhood asthma. They can carry germs such as <i>Salmonella</i>. Getting rid of an infestation greatly lowers allergen levels.</p>`,
      qs: [MC("rb1", "The biggest health concerns are…", ["Allergens and carried germs", "Venomous bites"], 0)] },
    { h: "Life cycle", body: UL(["Egg, nymph, adult: nymphs look like small wingless adults.", "Favour 77–86 °F; a generation takes about 70–100 days.", "The female carries an egg case of about 40 eggs until it is nearly ready to hatch.", "A female lives about 140–280 days and can produce 5–8 egg cases."]) +
      FLAG("the publication's figures don't quite agree: nymph development is given as 40–60 days and also as about 40, and 5–8 cases of about 40 eggs would be 200–320 eggs, not the 200–250 stated."),
      qs: [MC("rb2", "Roughly how many eggs are in one egg case?", ["4", "40", "400"], 1)] },
    { h: "Clusters, food and travel", body: `<p>Chemicals in their droppings draw them together near food, water and warmth. They eat almost anything, including droppings and dead roaches, which is why bait can kill second- and third-hand. They arrive by hitchhiking on furniture, groceries and parcels, or through shared walls. A clean home can still get them; blaming a neighbour or yourself doesn't help.</p>`,
      qs: [MC("rb3", "Bait spreads through a colony mainly because roaches…", ["Fly to each other", "Eat each other's droppings and dead", "Share nests with ants"], 1), { id: "rbx", type: "text", prompt: "What in my home could be offering them water or warmth?" }] }
  ], related: ["i-roach-manage", "i-roach-plan"] }),

res(ROACHM, { id: "i-roach-manage", title: "German cockroaches: finding and removing them", summary: "Signs, sanitation, glue boards, sealing, baits and dusts, and why sprays and foggers backfire.", similar: NPIC,
  sections: [
    { h: "Signs and sanitation", body: `<p>Look for clusters of tiny dark droppings, live or dead roaches, shed skins, egg cases and, with heavy infestations, an odour, especially in warm damp spots near food.</p>` + UL(["Wash dishes; wipe crumbs and spills, including around appliances.", "Use tight bin lids; empty sink strainers.", "Seal food and pet food; watch pet water bowls.", "Fix leaks; empty drip pans; reduce clutter."]),
      qs: [MC("rm1", "Sanitation helps baits because…", ["Roaches have less competing food", "Water makes bait stronger"], 0)] },
    { h: "Traps and sealing", body: `<p>Put glue boards along walls and in corners under sinks and stoves, out of reach of children and pets. To free something stuck, work cooking or mineral oil into the edge; don't rip. Sealing gaps matters mostly in multi-unit buildings.</p>`,
      qs: [MC("rm2", "Glue boards go best…", ["In the middle of the floor", "Along walls and in corners"], 1)] },
    { h: "Baits, dusts, sprays", body: T(["Method", "How"], [["Bait (gel or child-resistant station)", "Many pea-sized placements close to hiding places; top up after a week if needed"], ["Insect dust (boric acid, diatomaceous earth, silica)", "Very thin layer in dry, unreachable voids; never pool-grade silica"], ["Sprays", "Short-lived, scatter roaches and spoil baits; resistance is common. Cracks only if used"], ["Total-release foggers", "Don't: they miss hiding places and are a fire and exposure hazard"]]) +
      `<p>Using a product against its label is a federal violation. In an apartment, tell the landlord or manager.</p>`,
      qs: [MC("rm3", "Spraying near bait…", ["Boosts it", "Can keep roaches from eating it"], 1), MC("rm4", "\"Bug bombs\" are…", ["The best first step", "Ineffective and hazardous"], 1)] },
    { h: "When it isn't working", body: `<ol><li>Was it applied correctly and at the label rate?</li><li>Was it in date and undisturbed?</li><li>Are roaches actually reaching it?</li></ol><p>Rotate modes of action every 3–4 months. Some populations avoid glucose-sweetened bait; a protein-based bait may be needed. Professional help is advised.</p>`,
      qs: [MC("rm5", "Bait sits uneaten while roaches remain. One possible cause:", ["Glucose aversion", "Too little light"], 0)] }
  ], related: ["i-roach-biology", "i-roach-plan", "i-pest-spray"] }),

sheet(ROACHM, { id: "i-roach-plan", title: "Cockroach action plan and trap log", summary: "A checklist plus weekly trap counts to show whether numbers are falling.", similar: NPIC, mins: 5,
  sections: [
    { h: "Plan", body: `<p>Tick what is in place.</p>`, qs: [{ id: "rplan", type: "checks", prompt: "In place:", options: ["Dishes and counters cleared nightly", "Bin has a tight lid", "Food and pet food sealed", "Leaks fixed", "Clutter reduced near kitchen and bathroom", "Glue boards placed and dated", "Bait placed in many small spots, away from sprays", "Landlord or professional contacted if needed"] }] },
    { h: "Trap counts", body: `<p>Check each board weekly; keep locations the same.</p>`, qs: [{ id: "rlog", type: "log", prompt: "Add a check:", fields: [{ k: "d", label: "Date", type: "date" }, { k: "spot", label: "Trap location", type: "text" }, { k: "n", label: "Roaches caught", type: "number" }, { k: "note", label: "Notes", type: "text" }] }] }
  ], related: ["i-roach-manage", "i-pest-log"] }),

/* ---- houseplants ---- */
res(HLA, { id: "i-plant-setup", title: "Houseplants: light, temperature, humidity and choosing", summary: "Match the plant to the spot before worrying about anything else.", similar: PETS,
  sections: [
    { h: "Light", body: `<p>Most plants want the light found 4–8 feet from a bright south window; few tolerate dark corners. Too little gives leggy growth, too much scorches. A lamp about 3 feet overhead can supplement.</p>` + FLAG("the sheet (2006) suggests 100-watt and incandescent lamps. LED grow lights now do this better, with less heat and power."),
      qs: [MC("pl1", "Tall, lanky growth with small leaves usually means…", ["Too little light", "Too much light"], 0)] },
    { h: "Air", body: `<p>65–75 °F suits most; avoid vents and drafts. Plants like 50–60% humidity: use a humidifier or stand the pot on a tray of wet pebbles, with the pot's base above the water.</p>`,
      qs: [MC("pl2", "On a pebble tray, the pot should…", ["Sit in the water", "Sit above the water"], 1)] },
    { h: "Choosing", body: T(["Light", "Examples from the sheet"], [["Low to medium", "Cast-iron plant, Chinese evergreen, parlor palm, peperomia, pothos, snake plant, peace lily, heart-leaf philodendron"], ["Medium to high", "Cactus, jade, croton, rubber plant, English ivy, spider plant, wax plant"]]) +
      FLAG("the sheet says nothing about pets. True lilies such as the listed Easter lily can kill a cat (even pollen or vase water). Pothos, philodendron, peace lily and dumbcane cause painful mouth irritation. Check the ASPCA list before buying."),
      qs: [MC("pl3", "With a cat in the house, which should not come in?", ["Easter lily", "Spider plant"], 0), { id: "plx", type: "text", prompt: "My brightest and dimmest plant spots:" }] }
  ], related: ["i-plant-water", "i-plant-problems"] }),

res(HLA, { id: "i-plant-water", title: "Houseplants: watering, drainage, soil and feeding", summary: "Water thoroughly, let it nearly dry, never leave roots standing in water.", similar: PETS,
  sections: [
    { h: "Watering", body: UL(["Improper watering kills more houseplants than anything else.", "Water until it runs from the drain hole, then let the mix nearly dry. Use tepid water.", "African violets and rex begonias shouldn't dry completely; succulents stay dry a few days.", "Small pots may need water every 2–3 days; large ones every 7–14. Hanging pots dry faster."]),
      qs: [MC("pw1", "A saucer full of water under the pot should be…", ["Left as a reserve", "Emptied"], 1)] },
    { h: "Drainage and soil", body: `<p>Cover the drain hole loosely; don't add a gravel layer, which slows drainage. Without a hole, grow in an inner pot with holes, or water very sparingly. A general mix: about half peat, 35% bark, 15% perlite.</p>`,
      qs: [MC("pw2", "Gravel at the bottom of a pot…", ["Improves drainage", "Slows water moving through"], 1)] },
    { h: "Feeding", body: `<p>Use a fully soluble fertilizer, weak at every watering or a little stronger every third or fourth. Feed less in winter and low light. Water enough to flush salts; a white crust means buildup. Check roots every 6–12 months; repot only 1–2 inches larger.</p>`,
      qs: [MC("pw3", "In winter, fertilize…", ["More", "Less"], 1)] }
  ], related: ["i-plant-problems", "i-plant-setup", "i-plant-log"] }),

chart(HLA, { id: "i-plant-problems", title: "Houseplant troubleshooting", summary: "What yellow leaves, wilting and brown edges usually mean, and how to deal with small pests.", similar: PETS,
  sections: [
    { h: "Symptoms", body: T(["You see", "Likely causes"], [["Yellow, falling leaves", "Too much water, poor drainage, low humidity, temperature shock, or a recent move"], ["Wilting", "Too dry, or rotted roots if the mix is wet"], ["Brown leaf edges", "Too little water, too much fertilizer, sun or wind burn"], ["Pale, stunted", "Underfed or rootbound"]]),
      qs: [MC("pt1", "Wilted plant, wet soil. Check the…", ["Roots", "Window glass"], 0)] },
    { h: "Pests", body: UL(["Aphids, mealybugs, scale: wipe with an alcohol swab; isolate the plant.", "Spider mites (pale upper leaves, worse when hot and dry): shower once or twice a month.", "Or submerge the pot (bagged) for about 30 minutes and skim off insects.", "If you use insecticide, ventilate and follow the label; the sheet says not to if someone at home has breathing problems."]) +
      MINE("treated plants and systemic granules should stay out of reach of pets and children; ask before using a systemic on anything edible."),
      qs: [MC("pt2", "First step for a few mealybugs:", ["Alcohol swab", "Fogger"], 0)] }
  ], related: ["i-plant-water", "i-pest-spray"] }),

sheet(HLA, { id: "i-plant-log", title: "Plant care log", summary: "Track watering, feeding and symptoms for each plant.", similar: PETS, mins: 4,
  sections: [{ h: "Log", body: `<p>Feel the mix before watering; write down what you did.</p>`,
    qs: [{ id: "hlog", type: "log", prompt: "Add an entry:", fields: [{ k: "d", label: "Date", type: "date" }, { k: "plant", label: "Plant", type: "text" }, { k: "act", label: "Action", type: "choice", options: ["Watered", "Fertilized", "Repotted", "Showered or wiped", "Treated pests", "Checked only"] }, { k: "note", label: "How it looks", type: "textarea" }] }] }],
  related: ["i-plant-water", "i-plant-problems"] })
);
}
