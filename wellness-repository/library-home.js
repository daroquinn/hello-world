/* Library, part 14: theme I, home and domestic care. Adapted from two Cooperative Extension publications:
   Bastin, Vegetable Preparation for the Family (University of Kentucky FCS3-106, May 2022), and
   In a Pinch Ingredient Substitution (New Mexico State University Guide E-131). The explanations are
   paraphrased and credited; the chart amounts are kept exactly, with doubtful ones flagged. */
window.LIB = window.LIB || [];
{
const UK = { title: "Vegetable Preparation for the Family (FCS3-106)", by: "Sandra Bastin, University of Kentucky Cooperative Extension Service", year: 2022, where: "University of Kentucky College of Agriculture, Food and Environment (© 2022; may be reproduced for educational or nonprofit purposes with credit)" };
const NM = { title: "In a Pinch Ingredient Substitution (Guide E-131)", by: "Barbara Willenberg and Karla Vollmar Hughes (University of Missouri), adapted by Alice Jane Hendley and reviewed by Martha Archuleta and Cassandra Vanderpool", year: "", where: "New Mexico State University Cooperative Extension Service" };
const S_UK = { cite: "Bastin, S. (2022, May). Vegetable Preparation for the Family (FCS3-106). University of Kentucky Cooperative Extension Service.", find: "University of Kentucky Extension publications (search FCS3-106)." };
const S_NIH = { cite: "Doctrow, B. Fruit and vegetable consumption reduce risk of death. NIH Research Matters (cited by the fact sheet, accessed May 2022).", find: "https://www.nih.gov/news-events/nih-research-matters/fruit-vegetable-consumption-reduce-risk-death" };
const S_DGA = { cite: "USDA & HHS. Dietary Guidelines for Americans, 2020–2025, 9th ed. (cited by the fact sheet).", find: "https://www.dietaryguidelines.gov/" };
const S_NM = { cite: "Willenberg, B., & Hughes, K. V. In a Pinch Ingredient Substitution (Guide E-131), adapted by A. J. Hendley. New Mexico State University Cooperative Extension Service.", find: "https://pubs.nmsu.edu/ (search E-131; also E-132 food yields, E-118 storing food safely, E-215 high-altitude cooking)." };
const SIM_UK = [{ name: "Plate It Up! Kentucky Proud recipes", where: "University of Kentucky Family and Consumer Sciences Extension" }, { name: "America's Test Kitchen, The Complete Plant-Based Cookbook (2020)", where: "ISBN 978-1948703369" }];
const SIM_NM = [{ name: "NMSU E-132, In a Pinch Food Yields", where: "pubs.nmsu.edu" }, { name: "NMSU E-118, Storing Food Safely", where: "pubs.nmsu.edu" }, { name: "NMSU E-215, High-Altitude Cooking", where: "pubs.nmsu.edu" }];
/* Substitution table: rows of [ingredient, amount, substitute, substitute, ...] */
const T = rows => `<table class="stack"><thead><tr><th>Ingredient</th><th>Amount</th><th>Use instead (pick one line)</th></tr></thead><tbody>${rows.map(([n, a, ...subs]) =>
  `<tr><td data-l="Ingredient"><b>${n}</b></td><td data-l="Amount">${a}</td><td data-l="Use">${subs.join("<br><span class=\"muted\">or</span> ")}</td></tr>`).join("")}</tbody></table>`;
const FLAG = t => `<p class="note small"><b>Check this:</b> ${t}</p>`;
const LOG = (id) => ({ id, type: "log", prompt: "Substitutions I've tried", fields: [{ k: "w", label: "What I was missing", type: "text" }, { k: "u", label: "What I used", type: "text" }, { k: "h", label: "How it turned out", type: "textarea" }] });
const chart = (o) => ({ theme: "I", cat: "reference", level: 1, ev: "practice", format: "Reference chart", adapted: { ...NM, note: "Amounts are as printed in the guide's chart." }, sources: [S_NM], similar: SIM_NM, ...o });

window.LIB.push(

{
  id: "i-veg-choose", theme: "J", cat: "academic", level: 1, ev: "practice", mins: 15, format: "Reading guide",
  title: "Vegetables: choosing, storing and why to eat them",
  summary: "How to pick fresh vegetables, store them so they keep, and how much to aim for each day.",
  adapted: UK,
  sections: [
    { h: "How much, and why",
      body: `<p>The fact sheet's target is <b>3 to 5 servings of vegetables a day</b>. A serving is usually ½ cup cooked or 1 cup raw. Vegetables supply vitamins A and C, riboflavin, folic acid, iron and magnesium; most are good sources of fibre, low in fat and free of cholesterol. Butter and rich sauces can undo the "low in fat" part.</p>
<p>It also reports that eating five servings of fruit and vegetables a day, rather than two, goes with a <b>13% lower risk of death</b>.</p>
<p class="note small"><b>Reading note:</b> the fact sheet words this as if eating more <i>lowers</i> your risk by that much. Research of this kind mostly follows what people already eat, so it shows a link and can't by itself prove the cause. Follow the NIH source below to check.</p>`,
      qs: [{ id: "vc1", type: "mc", prompt: "Which counts as one serving of vegetables?", options: ["½ cup raw or 1 cup cooked", "½ cup cooked or 1 cup raw", "2 cups of anything"], answer: 1, explain: "Cooking shrinks vegetables, so the cooked serving is the smaller measure." },
        { id: "vc2", type: "number", prompt: "Servings of vegetables I ate yesterday:" }] },
    { h: "Choosing and washing",
      body: `<p>Produce is easiest to find at its best <b>in season</b>. Good vegetables look young, crisp and brightly coloured; as they ripen past that they go limp and lose flavour and nutrients. Wash them before preparing or eating, under <b>clean running water only</b>, rubbing with your hands. Some also need scraping, paring or chopping.</p>`,
      qs: [] },
    { h: "Storing",
      body: `<ul><li>Store for as short a time as you can. Peas and corn start losing sweetness as soon as they're picked.</li>
<li><b>Cool, dry and dark, unwashed:</b> potatoes, onions, winter squash.</li>
<li><b>Refrigerated, in a covered container:</b> lettuce, herbs, mushrooms and most others.</li>
<li>Cover peeled or cut vegetables tightly and get them into the fridge <b>within two hours</b>.</li></ul>`,
      qs: [{ id: "vc3", type: "grid", prompt: "Where does each one go?", rows: ["Potatoes", "Lettuce", "Onions", "Mushrooms", "Winter squash"], cols: ["Cool, dry, dark", "Fridge, covered"], answers: [0, 1, 0, 1, 0] },
        { id: "vc4", type: "text", prompt: "Something in my kitchen to move, use up or store differently:" }] }
  ],
  related: ["i-veg-cook", "i-veg-chemistry", "i-veg-season"],
  sources: [S_UK, S_NIH, S_DGA], similar: SIM_UK
},

{
  id: "i-veg-chemistry", theme: "J", cat: "academic", level: 2, ev: "practice", mins: 20, format: "Reading guide",
  title: "Why vegetables go mushy, bland or drab: texture, flavour and colour",
  summary: "What heat, water, acid and baking soda do to vegetables, and how to keep them crisp, tasty and bright.",
  adapted: UK,
  sections: [
    { h: "Texture",
      body: `<p>Most vegetables are best cooked briefly, to <b>crisp-tender</b>. Cellulose and pectin give them shape, and cooking softens both; how much fibre there is varies by vegetable and age.</p>
<ul><li><b>Baking soda</b> (an alkali): don't add it. It destroys vitamins and turns vegetables to mush.</li>
<li><b>Acids and sugar</b> (lemon juice, vinegar, tomato): firm the fibres, so allow more cooking time.</li>
<li><b>Starch:</b> dry foods such as beans, lentils, rice and pasta need enough water to swell and soften. Potatoes and yams already hold water and just need cooking.</li></ul>`,
      qs: [{ id: "vx1", type: "mc", prompt: "You're simmering vegetables in a tomato sauce. What should you expect?", options: ["They'll soften faster than usual", "They'll take longer to soften", "No difference"], answer: 1, explain: "Acids make vegetable fibres firmer." }] },
    { h: "Flavour",
      body: `<p>Flavour dissolves into the cooking water or evaporates, so cook <b>quickly, in little water</b>; steaming is ideal. The exception is <b>strong-flavoured</b> vegetables (onions, cabbage, Brussels sprouts, cauliflower, broccoli, turnips): cooking them uncovered in more water lets harsh flavours escape. Herbs need long enough to release their flavour, but not so long that it cooks away.</p>`,
      qs: [] },
    { h: "Colour",
      body: `<p>Colour can also tell you when a vegetable is done.</p>
<ul><li><b>Chlorophyll</b> (green: asparagus, green beans, broccoli, peas, spinach). Acid, baking soda and overcooking turn it drab olive. Steam it.</li>
<li><b>Carotenoids</b> (yellow and orange: carrots, corn, sweet potatoes, tomatoes, winter squash). Stable to heat and acid, but overcooking still costs colour, flavour and nutrients.</li>
<li><b>Anthocyanins</b> (red: beets, red cabbage). Acid brightens them; alkali turns them blue or blue-green. They dissolve in water, so use little, or save the water for soup. Tart apples with red cabbage keep it bright. In recipes with a lot of acid, add a little at the start and the rest once tender.</li>
<li><b>Flavones</b> (white: potatoes, onions, cauliflower, the pale parts of celery, cucumber and zucchini). Cook briefly; overcooking and hard water turn them yellow or grey.</li></ul>
<p>Rule of thumb from the sheet: use as little water as you can (except for strong-flavoured vegetables); <b>cover</b> yellow, orange and red ones, and leave green and white ones <b>uncovered</b>.</p>`,
      qs: [{ id: "vx2", type: "grid", prompt: "Match the vegetable to its pigment.", rows: ["Spinach", "Carrots", "Red cabbage", "Cauliflower"], cols: ["Chlorophyll", "Carotenoid", "Anthocyanin", "Flavone"], answers: [0, 1, 2, 3] },
        { id: "vx3", type: "mc", prompt: "Your red cabbage is turning bluish. What would bring back the red?", options: ["A pinch of baking soda", "Something acidic, such as apple or vinegar", "Much more water"], answer: 1 }] }
  ],
  related: ["i-veg-cook", "i-veg-choose"],
  sources: [S_UK], similar: SIM_UK
},

{
  id: "i-veg-cook", theme: "J", cat: "worksheet", level: 1, ev: "practice", mins: 20, format: "Kitchen practice",
  title: "Six ways to cook vegetables (and a log for trying them)",
  summary: "Grill, roast, steam or microwave, sauté, simmer and fry, with the fact sheet's example recipes and room to record what you made.",
  adapted: UK,
  sections: [
    { h: "Dry heat: grill, roast, sauté",
      body: `<ul><li><b>Grill:</b> caramelises vegetables so they're sweet and crisp. Try skewers of summer squash, red onion, bell pepper and mushrooms in a marinade, or grilled zucchini, beets or artichokes on a salad.</li>
<li><b>Roast:</b> drizzle with olive oil, add herbs, stir, and bake at <b>350 °F for about 30 minutes</b>. Good for potatoes, sweet potatoes, winter squash and tomatoes. With a marinade or sauce, use a rack so fat drips away.</li>
<li><b>Sauté or stir-fry:</b> small pieces, a little oil, tossed often. Example: sauté mushrooms in olive oil, then add handfuls of spinach near the end until wilted.</li></ul>`,
      qs: [] },
    { h: "Steam and microwave",
      body: `<p>No added fat, and more nutrients kept than by boiling. Use a perforated basket over boiling water, or microwave with a few tablespoons of water.</p>
<p class="note small"><b>Recipe to try:</b> steam 2 cups cauliflower florets, 1 cup sliced carrots and 1 sliced red onion for about 10 minutes. Add 1 cup sliced mushrooms and ¼ tsp each dried basil and marjoram; steam about 5 minutes more, until tender. Sprinkle with 1 Tbsp lemon juice.</p>`,
      qs: [] },
    { h: "Boil, simmer and fry",
      body: `<ul><li><b>Simmer rather than boil:</b> about 180 °F instead of 212 °F. A rolling boil breaks up delicate vegetables and destroys nutrients.</li>
<li><b>Fry:</b> deep oil (3 inches or more) at 325 to 350 °F, usually with batter or breading so the vegetables don't dry out. Heat the oil first and drain well.</li></ul>`,
      qs: [{ id: "vk1", type: "mc", prompt: "Which keeps more nutrients for most vegetables?", options: ["Steaming", "Hard boiling in lots of water"], answer: 0 }] },
    { h: "My turn",
      body: `<p>Pick a method you don't use much and one vegetable.</p>`,
      qs: [{ id: "vk2", type: "checks", prompt: "Methods I've tried:", options: ["Grilling", "Roasting", "Steaming", "Microwaving", "Sautéing or stir-frying", "Simmering"] },
        { id: "vk3", type: "log", prompt: "Vegetable dishes I made", fields: [{ k: "d", label: "Date", type: "date" }, { k: "v", label: "Vegetable and method", type: "text" }, { k: "r", label: "Keep, tweak or drop?", type: "textarea" }] }] }
  ],
  related: ["i-veg-season", "i-veg-chemistry", "i-veg-choose"],
  sources: [S_UK], similar: SIM_UK
},

{
  id: "i-veg-season", theme: "J", cat: "reference", level: 1, ev: "practice", mins: 10, format: "Reference chart",
  title: "Seasoning guide: herbs and spices by vegetable",
  summary: "Which herbs and spices suit which vegetable, and how much to start with.",
  adapted: UK,
  sections: [
    { h: "How much",
      body: `<ul><li><b>Mild</b> (basil, cinnamon, cumin, lemon pepper, oregano): start with 1 tsp per six servings.</li>
<li><b>Strong</b> (allspice, cloves, ginger, nutmeg, rosemary, tarragon): start with ¼ tsp per six servings.</li>
<li>Ground is stronger than dried, and dried stronger than fresh: ¼ tsp ground ≈ almost 1 tsp dried ≈ 2 tsp fresh.</li></ul>`,
      qs: [{ id: "vs1", type: "mc", prompt: "A recipe wants ¼ tsp ground herb and you only have fresh. About how much?", options: ["¼ tsp", "2 tsp", "2 Tbsp"], answer: 1 }] },
    { h: "By vegetable",
      body: `<table class="stack"><thead><tr><th>Vegetable</th><th>Try</th></tr></thead><tbody>${[
["Asparagus", "garlic, fresh lemon juice, onion, vinegar"], ["Beans", "caraway, cloves, cumin, mint, onion, green bell pepper, savory, tarragon, thyme"], ["Beets", "anise, caraway, fennel, ginger, savory"],
["Brussels sprouts", "turmeric, curry powder, garlic, nutmeg, thyme, Italian seasoning, celery salt, Dijon mustard"], ["Carrots", "anise, cinnamon, cloves, mint, sage, tarragon"], ["Corn", "allspice, chili powder, green bell pepper, pimiento, fresh tomato"],
["Cucumbers", "chives, dill, garlic, vinegar"], ["Green beans", "dill, fresh lemon juice, marjoram, nutmeg, pimiento"], ["Greens", "garlic, fresh lemon juice, onion, vinegar"],
["Peas", "allspice, green bell pepper, mint, fresh mushrooms, onion, fresh parsley, sage, savory"], ["Potatoes", "chives, dill, green bell pepper, onion, pimiento, saffron, sage"],
["Squash", "allspice, brown sugar, cinnamon, cloves, fennel, ginger, mace, nutmeg, onion, savory"], ["Tomatoes", "allspice, basil, garlic, marjoram, onion, oregano, sage, savory, tarragon, thyme"],
["Any vegetable", "basil, cayenne, chervil, dill, marjoram, mint, fresh mushrooms, nutmeg, oregano, parsley, black pepper, poppy seeds, rosemary, sage, sesame seeds, tarragon, thyme, turmeric, watercress"]
].map(([v, s]) => `<tr><td data-l="Vegetable"><b>${v}</b></td><td data-l="Try">${s}</td></tr>`).join("")}</tbody></table>`,
      qs: [{ id: "vs2", type: "log", prompt: "Pairings I've tried", fields: [{ k: "v", label: "Vegetable", type: "text" }, { k: "s", label: "Seasoning", type: "text" }, { k: "r", label: "Verdict", type: "text" }] }] }
  ],
  related: ["i-veg-cook", "i-sub-pantry"],
  sources: [S_UK], similar: SIM_UK
},

{
  id: "i-sub-basics", theme: "I", cat: "academic", level: 1, ev: "practice", mins: 10, format: "Reading guide",
  title: "Substituting ingredients: what works and what changes",
  summary: "The difference between an equivalent and a stand-in, and what to watch for before swapping something in a recipe.",
  adapted: NM,
  sections: [
    { h: "Two kinds of swap",
      body: `<ul><li><b>Equivalents</b> are another form of the same thing, such as ⅛ tsp garlic powder for a small clove. You'll notice little or no difference.</li>
<li><b>Look-alikes</b> have similar properties but aren't the same, such as plain yogurt for sour cream in a dressing. Each ingredient does a job, so flavour, colour or texture may change.</li></ul>`,
      qs: [{ id: "sb1", type: "mc", prompt: "Using plain yogurt for sour cream in a dressing is…", options: ["An equivalent: expect no change", "A look-alike: the result may differ"], answer: 1 }] },
    { h: "Before you swap",
      body: `<p>The point of the guide is to have the information to hand when you're mid-recipe and missing something, and to save a trip to the shop. Use the three charts: <a href="#r-i-sub-baking">baking</a>, <a href="#r-i-sub-dairy">dairy</a> and <a href="#r-i-sub-pantry">pantry and produce</a>.</p>
<p class="note small"><b>Reading note:</b> the copy this was taken from has a few lines that look like printing errors. They're marked "Check this" in the charts. When a swap matters (a cake, or food for guests), test it first or check a second source.</p>`,
      qs: [{ id: "sb2", type: "text", prompt: "An ingredient I often run out of, and my back-up:" }] }
  ],
  related: ["i-sub-baking", "i-sub-dairy", "i-sub-pantry"],
  sources: [S_NM], similar: SIM_NM
},

chart({
  id: "i-sub-baking", mins: 10, title: "Substitution chart: baking (flour, leavening, sweeteners, chocolate, eggs, fats)",
  summary: "Stand-ins for the things baking depends on.",
  sections: [
    { h: "Flour and thickeners", body: T([
      ["Flour, all-purpose", "1 cup sifted", "1 cup + 2 Tbsp cake flour", "1 cup minus 2 Tbsp unsifted all-purpose flour", "1½ cups bread crumbs", "1 cup rolled oats", "⅓ cup cornmeal or soybean flour + ⅔ cup all-purpose", "½ cup cornmeal, bran, rice, rye or whole wheat flour + ½ cup all-purpose", "¾ cup whole wheat or bran flour + ¼ cup all-purpose", "1 cup rye or rice flour", "¼ cup soybean flour + ¾ cup all-purpose"],
      ["Flour, cake", "1 cup sifted", "1 cup minus 2 Tbsp sifted all-purpose flour"],
      ["Flour, self-rising", "1 cup", "1 cup minus 2 tsp all-purpose flour + 1½ tsp baking powder + ½ tsp salt"],
      ["Flour, whole wheat", "—", "Can replace ¼ to ½ of the white flour in a recipe"],
      ["Flour, for thickening", "1 Tbsp", "1½ tsp cornstarch, arrowroot, potato or rice starch", "1 Tbsp granular tapioca", "1 Tbsp waxy rice or waxy corn flour", "2 Tbsp browned flour", "1½ Tbsp whole wheat flour", "½ Tbsp whole wheat + ½ Tbsp all-purpose"],
      ["Cornstarch, for thickening", "1 Tbsp", "2 Tbsp all-purpose flour", "2 Tbsp granular tapioca"],
      ["Arrowroot starch", "1½ tsp", "1 Tbsp flour", "1½ tsp cornstarch"],
      ["Tapioca, granular", "1 Tbsp", "2 Tbsp pearl tapioca"]]) + `<p class="small muted">Specialty flours in yeast bread give a smaller, heavier loaf.</p>`, qs: [] },
    { h: "Leavening", body: T([
      ["Baking powder", "1 tsp", "⅓ tsp baking soda + ½ tsp cream of tartar", "¼ tsp baking soda + ½ cup sour milk or buttermilk (cut other liquid by ½ cup)", "¼ tsp baking soda + ½ Tbsp vinegar or lemon juice made up to ½ cup with sweet milk (cut other liquid by ½ cup)"],
      ["Yeast, active dry", "1 Tbsp", "1 cake compressed yeast", "1 package (¼ oz) active dry yeast"]]), qs: [] },
    { h: "Sweeteners", body: T([
      ["Sugar, white", "1 cup", "1 cup corn syrup (cut liquid by ¼ cup)", "1⅓ cups molasses (cut liquid by ⅓ cup)", "1 cup powdered sugar", "1 cup firmly packed brown sugar", "1 cup honey (cut liquid by ¼ cup)", "1¾ cups packed confectioners' sugar"],
      ["Sugar, white", "1 tsp", "⅛ tsp noncaloric sweetener solution, or follow its directions"],
      ["Sugar, brown", "1 cup firmly packed", "1 cup granulated sugar"],
      ["Honey", "1 cup", "1¼ cups sugar + ¼ cup of the recipe's liquid"],
      ["Corn syrup", "1 cup", "1 cup sugar + ¼ cup of the recipe's liquid", "1 cup honey"],
      ["Maple sugar", "1 Tbsp", "1 Tbsp white granulated sugar"],
      ["Maple sugar", "½ cup", "1 cup maple syrup"],
      ["Marshmallows, miniature", "1 cup", "10 large marshmallows"]]), qs: [] },
    { h: "Chocolate", body: T([
      ["Chocolate chips", "1 oz", "1 oz sweet or semisweet cooking chocolate"],
      ["Chocolate, semisweet", "1⅔ oz", "1 oz unsweetened chocolate + 4 tsp sugar"],
      ["Semisweet chips, melted", "6 oz package", "2 squares unsweetened chocolate + 2 Tbsp shortening + ½ cup sugar"],
      ["Chocolate, unsweetened", "1 oz (1 square)", "3 Tbsp cocoa + 1 Tbsp fat"],
      ["Cocoa", "¼ cup", "1 oz (1 square) chocolate (for every 4 Tbsp fat in the recipe, use ½ Tbsp less)"]]), qs: [] },
    { h: "Eggs", body: T([
      ["Egg, whole", "1 (3 Tbsp)", "3 Tbsp + 1 tsp thawed frozen egg", "2½ Tbsp sifted dry whole egg powder + 2½ Tbsp lukewarm water", "2 yolks + 1 Tbsp water (cookies)", "2 yolks (custards, cream fillings)"],
      ["Egg white", "1 (2 Tbsp)", "2 Tbsp thawed frozen white", "2 tsp sifted dry white powder + 2 Tbsp lukewarm water"],
      ["Egg yolk", "1 (1½ Tbsp)", "2 Tbsp sifted dry yolk powder + 2 tsp water", "1⅓ Tbsp thawed frozen yolk"]]), qs: [] },
    { h: "Fats", body: T([
      ["Butter", "1 cup", "⅞ to 1 cup hydrogenated fat + ½ tsp salt", "⅞ cup lard + ½ tsp salt", "1 cup margarine"],
      ["Shortening, solid (baking)", "1 cup", "1 cup minus 2 Tbsp lard", "1⅛ cups butter or margarine (cut the recipe's salt by ½ tsp)"],
      ["Shortening, melted", "1 cup", "1 cup cooking oil (only if the recipe calls for melted shortening)"]]) + `<p>Test yourself, then log what you try.</p>`,
      qs: [{ id: "bk1", type: "mc", prompt: "No baking powder. What replaces 1 tsp?", options: ["1 tsp baking soda", "⅓ tsp baking soda + ½ tsp cream of tartar", "1 Tbsp cornstarch"], answer: 1 }, LOG("bk2")] }
  ],
  related: ["i-sub-basics", "i-sub-dairy", "i-sub-pantry"]
}),

chart({
  id: "i-sub-dairy", mins: 8, title: "Substitution chart: milk, cream and cultured dairy",
  summary: "Stand-ins for milks, creams, sour cream, yogurt and mayonnaise.",
  sections: [
    { h: "Milk", body: T([
      ["Milk, whole", "1 cup", "1 cup reconstituted nonfat dry milk + 2 tsp butter or margarine", "¾ cup evaporated milk + ¾ cup water (as printed)", "4 Tbsp whole dry milk + 1 cup water", "1 cup fruit juice or potato water (baking)", "¼ cup nonfat dry milk + 2 tsp butter or margarine + ⅞ cup water"],
      ["Milk, skim", "1 cup", "4–5 Tbsp nonfat dry milk + water to make 1 cup"],
      ["Milk, skim", "¼ cup", "4 tsp nonfat dry milk + water to make ¼ cup", "2 Tbsp evaporated skim milk + 2 Tbsp water"],
      ["Buttermilk", "1 cup", "1 cup plain yogurt", "1 cup minus 1 Tbsp milk + 1 Tbsp lemon juice or vinegar (stand 5–10 minutes)", "1 cup milk + 1¾ tsp cream of tartar"],
      ["Evaporated milk (whole or skim), diluted", "½ cup + ½ cup water", "1 cup whole milk"],
      ["Sweetened condensed milk", "1 can (about 1⅓ cups)", "Heat until dissolved: ⅓ cup + 2 Tbsp evaporated milk, 1 cup sugar, 3 Tbsp butter or margarine"],
      ["Sweetened condensed milk", "1 cup", "Heat until dissolved: ⅓ cup evaporated milk, ¾ cup sugar, 2 Tbsp butter or margarine", "1 cup + 2 Tbsp dry milk into ½ cup warm water; add ¾ cup sugar and stir smooth"],
      ["Coconut milk", "1 cup", "1 cup whole or 2% milk"]]) +
      FLAG("¾ cup evaporated milk plus ¾ cup water makes about 1½ cups, not the 1 cup asked for. The usual dilution is ½ cup of each; that's my note, not the guide's."), qs: [] },
    { h: "Cream", body: T([
      ["Half-and-half", "1 cup", "⅞ cup milk + ½ Tbsp butter or margarine", "1 cup undiluted evaporated milk"],
      ["Cream, light (18–20% fat)", "1 cup", "¾ cup milk + 3 Tbsp butter or margarine (cooking and baking)", "1 cup undiluted evaporated milk"],
      ["Cream, heavy (36–40% fat)", "1 cup", "¾ cup milk + ⅓ cup butter or margarine (cooking and baking)"],
      ["Cream, whipped", "—", "Chill a 13 oz can of evaporated milk 12 hours, add 1 tsp lemon juice, whip until stiff"],
      ["Coconut cream", "1 cup", "1 cup whipping cream"]]), qs: [] },
    { h: "Sour cream, yogurt, mayonnaise", body: T([
      ["Sour cream", "1 cup", "¾ cup sour milk or buttermilk + ⅓ cup butter or margarine", "Blend smooth: ⅓ cup buttermilk, 1 Tbsp lemon juice, cottage cheese (see below)", "1 cup plain yogurt", "¾ cup milk + ¾ tsp lemon juice + ⅓ cup butter or margarine"],
      ["Yogurt, plain", "1 cup", "1 cup buttermilk", "1 cup cottage cheese, blended smooth", "1 cup sour cream"],
      ["Mayonnaise (salads, dressings)", "1 cup", "½ cup yogurt + ½ cup mayonnaise", "1 cup sour cream", "1 cup cottage cheese puréed in a blender"]]) +
      FLAG("the blended sour cream line is printed as \"and cup cottage cheese\": the amount of cottage cheese is missing."),
      qs: [{ id: "dy1", type: "mc", prompt: "How do you make 1 cup of buttermilk stand-in?", options: ["Milk plus 1 Tbsp lemon juice or vinegar, left 5–10 minutes", "Milk plus 1 Tbsp sugar", "Cream plus water"], answer: 0 }, LOG("dy2")] }
  ],
  related: ["i-sub-basics", "i-sub-baking", "i-sub-pantry"]
}),

chart({
  id: "i-sub-pantry", mins: 10, title: "Substitution chart: seasonings, produce and pantry staples",
  summary: "Stand-ins for spices and herbs, aromatics, sauces, broths and grains.",
  sections: [
    { h: "Spices and herbs", body: T([
      ["Allspice", "1 tsp", "½ tsp cinnamon + ½ tsp ground cloves"],
      ["Apple pie spice", "1 tsp", "½ tsp cinnamon + ¼ tsp nutmeg + ⅛ tsp cardamom"],
      ["Pumpkin pie spice", "1 tsp", "½ tsp cinnamon + ¼ tsp ginger + ⅛ tsp allspice + ⅛ tsp nutmeg"],
      ["Bay leaf", "1 whole", "¼ tsp crushed"],
      ["Beau Monde seasoning", "1 tsp", "1 tsp seasoning or seasoned salt", "½ tsp table salt", "½ tsp Mei Yen seasoning"],
      ["Mei Yen seasoning", "1 tsp", "1 tsp Beau Monde seasoning", "½ tsp table salt"],
      ["Herbs, fresh, finely cut", "1 Tbsp", "1 tsp dried"],
      ["Parsley, dried", "1 tsp", "3 tsp fresh, chopped"],
      ["Peppermint or spearmint, dried", "1 Tbsp", "¼ cup fresh, chopped"],
      ["Dill plant, fresh or dried", "3 heads", "1 Tbsp dill seed"],
      ["Chives", "2 tsp", "2 tsp finely chopped green onion tops"],
      ["Mustard, dry", "1 tsp", "1 Tbsp prepared mustard"],
      ["Ginger, powdered", "⅛ tsp", "1 Tbsp candied ginger, sugar rinsed off, finely cut", "1 Tbsp raw ginger"]]), qs: [] },
    { h: "Aromatics, vegetables and fruit", body: T([
      ["Garlic", "1 small clove", "⅛ tsp garlic powder"],
      ["Onion, fresh", "1 small", "1 Tbsp instant minced onion, rehydrated"],
      ["Onion, instant minced", "1 Tbsp", "2 Tbsp fresh onion, chopped"],
      ["Onion powder", "1 Tbsp", "1 medium onion, chopped", "4 Tbsp fresh chopped onion"],
      ["Green bell pepper, dried", "1 Tbsp", "3 Tbsp fresh, chopped"],
      ["Red bell pepper, dried", "1 Tbsp", "3 Tbsp fresh, chopped", "2 Tbsp chopped pimento"],
      ["Pimento", "2 Tbsp", "1 Tbsp dried red bell pepper, rehydrated", "3 Tbsp fresh red bell pepper, chopped"],
      ["Mushrooms, fresh", "1 lb", "3 oz dried", "One 10 oz can (8 oz drained)"],
      ["Mushrooms, powdered", "1 Tbsp", "3 Tbsp whole dried", "4 oz fresh", "2 oz canned"],
      ["Horseradish, fresh", "1 Tbsp", "2 Tbsp bottled"],
      ["Tomatoes, fresh", "2 cups", "One 16 oz can (may need draining)"],
      ["Lemon juice", "1 tsp", "½ tsp vinegar"],
      ["Lemon", "1 medium", "2–3 Tbsp juice + 1–2 tsp rind"],
      ["Lemon peel, dried", "1 tsp", "1–2 tsp grated fresh peel", "Grated peel of 1 medium lemon", "½ tsp lemon extract"],
      ["Orange", "1 medium", "6–8 Tbsp juice"],
      ["Orange peel, dried", "1 Tbsp", "2–3 Tbsp grated fresh peel", "Grated peel of 1 medium orange"],
      ["Orange peel, dried", "2 tsp", "1 tsp orange extract"],
      ["Coconut, dry grated", "1 Tbsp", "1½ Tbsp fresh, grated"]]), qs: [] },
    { h: "Sauces, broths and grains", body: T([
      ["Broth", "1 cup", "1 beef or chicken bouillon cube in 1 cup boiling water", "1 envelope powdered broth base in 1 cup boiling water", "1 tsp powdered broth base in 1 cup boiling water"],
      ["Chicken stock base", "1½ tsp", "1 cube instant chicken bouillon"],
      ["Chicken stock", "1 cup (see below)", "1 cup canned or homemade chicken broth or stock"],
      ["Catsup", "1 cup", "1 cup tomato sauce (for cooking, add ½ cup sugar + 2 Tbsp vinegar)"],
      ["Chili sauce", "1 cup", "1 cup tomato sauce + ¼ cup brown sugar + 2 Tbsp vinegar + ¼ tsp cinnamon + a dash each of ground cloves and allspice"],
      ["Tomato juice", "1 cup", "½ cup tomato sauce + ½ cup water"],
      ["Worcestershire sauce", "1 tsp", "1 tsp bottled steak sauce"],
      ["Gelatin, flavoured", "3 oz package", "1 Tbsp plain gelatin + 2 cups flavoured fruit juice"],
      ["Cracker crumbs", "¾ cup", "1 cup dry bread crumbs"],
      ["Rice, regular (3 cups cooked)", "1 cup uncooked", "1 cup uncooked converted, brown or wild rice"],
      ["Macaroni (4 cups cooked)", "2 cups uncooked", "2 cups spaghetti, uncooked", "4 cups noodles, uncooked"],
      ["Rennet", "1 tablet", "1 Tbsp liquid rennet"]]) +
      FLAG("two lines are garbled in print. The second \"chicken stock\" row's amount reads \"1 Tbsp dissolved in 1 cup water and the second part\"; it's shown here as 1 cup. The catsup row prints tomato sauce and \"½ cup sugar and 2 Tbsp vinegar\" as separate bullets; I've read the sugar and vinegar as additions to the sauce."),
      qs: [{ id: "pn1", type: "mc", prompt: "What replaces 1 tsp of allspice?", options: ["½ tsp cinnamon + ½ tsp ground cloves", "1 tsp nutmeg", "1 tsp ginger"], answer: 0 }, LOG("pn2")] }
  ],
  related: ["i-sub-basics", "i-sub-baking", "i-veg-season"]
})
);
}
