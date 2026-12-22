/* Library, part 15: theme I, continued. Adapted from two New Mexico State University Cooperative Extension guides:
   In a Pinch Food Yields (E-132) and Archuleta, Bag It Up (E-214, revised September 1998). Explanations are
   paraphrased and credited; chart figures are kept as printed, with doubtful ones flagged. */
window.LIB = window.LIB || [];
{
const FY = { title: "In a Pinch Food Yields (Guide E-132)", by: "Barbara Willenberg and Karla Vollmar Hughes (University of Missouri), adapted by Alice Jane Hendley, revised by Martha Archuleta, reviewed by Cassandra Vanderpool", year: "", where: "New Mexico State University Cooperative Extension Service", note: "Figures are as printed in the guide." };
const BAG = { title: "Bag It Up (Guide E-214)", by: "Martha Archuleta, New Mexico State University, adapted from Barbara J. Brown, “Bag It Up” (T3133, Oklahoma State University), with contributions by Mae Martha Johnson", year: 1998, where: "New Mexico State University Cooperative Extension Service (may be freely reproduced for educational purposes)" };
const S_FY = { cite: "Willenberg, B., & Hughes, K. V. In a Pinch Food Yields (Guide E-132), adapted by A. J. Hendley, revised by M. Archuleta. New Mexico State University Cooperative Extension Service.", find: "https://pubs.nmsu.edu/ (search E-132)." };
const S_BAG = { cite: "Archuleta, M. (1998, September). Bag It Up (Guide E-214). New Mexico State University Cooperative Extension Service.", find: "https://pubs.nmsu.edu/ (search E-214)." };
const SIM_FY = [{ name: "NMSU E-131, In a Pinch Ingredient Substitution", where: "pubs.nmsu.edu (also in this library)" }, { name: "NMSU E-215, High-Altitude Cooking", where: "pubs.nmsu.edu" }];
const SIM_BAG = [{ name: "NMSU E-118, Storing Food Safely", where: "pubs.nmsu.edu" }, { name: "USDA food safety guidance on packed lunches", where: "fsis.usda.gov" }];
/* T(headings, rows): a table that stacks into cards on a phone */
const T = (heads, rows) => `<table class="stack"><thead><tr>${heads.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r =>
  `<tr>${r.map((c, i) => `<td data-l="${heads[i]}">${i ? c : `<b>${c}</b>`}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const Y = rows => T(["Food", "This much", "Gives about"], rows);
const UL = a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
const FLAG = t => `<p class="note small"><b>Check this:</b> ${t}</p>`;
const MC = (id, prompt, options, answer, explain) => ({ id, type: "mc", prompt, options, answer, ...(explain ? { explain } : {}) });
const res = o => ({ theme: "I", cat: "reference", level: 1, ev: "practice", format: "Reference chart", mins: 8, ...o });
const fy = o => res({ adapted: FY, sources: [S_FY], similar: SIM_FY, ...o });
const bag = o => res({ theme: "J", adapted: BAG, sources: [S_BAG], similar: SIM_BAG, ...o });

window.LIB.push(

fy({ id: "i-yield-produce", title: "Food yields: fruit and vegetables",
  summary: "How many cups you get from a pound or a piece of fresh and dried produce, for shopping lists and recipes.",
  sections: [
    { h: "Fruit", body: `<p>Yields are approximate: how you prepare food and what condition it's in change the result.</p>` + Y([
      ["Apples", "1 lb (3 medium)", "2¾–3 cups sliced"], ["Bananas", "1 lb (3 medium)", "2½ cups sliced, or 2 cups mashed"], ["Cranberries, fresh", "1 lb", "4 cups"],
      ["Coconut, flaked or shredded", "1 lb", "5 cups"], ["Candied fruit or peel", "½ lb", "1¼ cups cut up"], ["Dates, pitted and cut up", "1 lb", "2½ cups"],
      ["Figs, dried and cut fine", "1 lb", "2⅔ cups"], ["Prunes, pitted", "1 lb", "2¼ cups"], ["Raisins", "1 lb", "3¼ cups"]]), qs: [] },
    { h: "Vegetables", body: Y([
      ["Cabbage", "1 lb", "3½–4½ cups shredded"], ["Onion", "1 small", "¼ cup chopped"], ["Onion", "1 medium", "½ cup chopped"], ["Onion", "1 large", "1 cup chopped"],
      ["Potatoes, diced or sliced", "1 lb", "1½–2¼ cups cooked"], ["Potatoes, white", "3 medium", "1¾–2 cups mashed"],
      ["Tomatoes", "1 lb", "1½ cups chopped"], ["Tomatoes", "3 medium", "¾ cup sliced"], ["Zucchini", "1 medium (5–6 oz)", "1 cup grated, loosely packed"]]) +
      FLAG("the chart gives 1½ cups chopped for a pound of tomatoes but only ¾ cup sliced for three medium ones, which looks low. It's shown as printed."),
      qs: [MC("yp1", "A recipe needs 1 cup of chopped onion. What do you buy?", ["1 small onion", "1 medium onion", "1 large onion"], 2),
        { id: "yp2", type: "log", prompt: "Yields I've measured in my own kitchen", fields: [{ k: "f", label: "Food", type: "text" }, { k: "a", label: "Amount bought", type: "text" }, { k: "g", label: "What I got", type: "text" }] }] }
  ], related: ["i-yield-grains", "i-yield-basics", "i-veg-choose"] }),

fy({ id: "i-yield-grains", title: "Food yields: rice, pasta, beans and grains",
  summary: "What dry staples turn into once cooked, so you make the right amount.",
  sections: [
    { h: "Rice and grains", body: Y([
      ["Rice, regular", "1 cup uncooked", "3 cups cooked"], ["Rice, minute", "¾ cup uncooked", "1⅓ cups cooked"], ["Rice, brown", "1 cup uncooked", "3 cups cooked"],
      ["Barley, regular", "1 cup uncooked", "4 cups cooked"], ["Barley, quick", "1 cup uncooked", "3 cups cooked"], ["Beans, dry", "1 cup uncooked", "3 cups cooked"],
      ["Oats, rolled", "1 cup uncooked", "1¾ cups cooked"], ["Oats, rolled", "1 oz uncooked", "⅓ cup uncooked"], ["Cornmeal", "1 lb", "3 cups dry"], ["Cornmeal", "1 cup uncooked", "4 cups cooked mush"],
      ["Popcorn", "¼ cup kernels", "8 cups popped"], ["Popcorn", "⅓ cup kernels", "12 cups popped"]]), qs: [] },
    { h: "Pasta", body: Y([
      ["Macaroni", "1 lb", "4 cups uncooked"], ["Macaroni", "1 cup uncooked", "2–2¼ cups cooked"], ["Noodles", "1 cup uncooked", "1¾ cups cooked"],
      ["Spaghetti, 2-inch pieces", "1 lb", "4¾ cups uncooked, 9–10 cups cooked"]]),
      qs: [MC("yg1", "A recipe calls for 3 cups cooked regular rice. How much do you start with?", ["1 cup uncooked", "1½ cups uncooked", "3 cups uncooked"], 0),
        { id: "yg2", type: "line", prompt: "The amount of dry pasta or rice that's right for my household:" }] }
  ], related: ["i-yield-produce", "i-yield-flour"] }),

fy({ id: "i-yield-flour", title: "Food yields: how many cups in a bag of flour",
  summary: "Cups per bag for wheat, rye, soy, rice, corn and gluten flours, sifted or spooned.",
  sections: [
    { h: "Wheat flours", body: T(["Flour", "Weight", "Cups"], [
      ["All-purpose, sifted", "5 lb", "20"], ["All-purpose, sifted", "2 lb", "8"], ["All-purpose, unsifted and spooned", "2 lb", "7"], ["Bread, sifted", "2 lb", "8"],
      ["Cake, sifted", "2 lb", "9¼"], ["Cake, spooned", "2 lb", "8¼"], ["Pastry, sifted", "2 lb", "9"], ["Self-rising, sifted", "2 lb", "8"], ["Whole wheat, stirred", "2 lb", "6⅔"]]), qs: [] },
    { h: "Other flours", body: T(["Flour", "Weight", "Cups"], [
      ["Corn", "2 lb", "8"], ["Gluten, sifted", "2 lb", "6½"], ["Rice, sifted", "2 lb", "7"], ["Rice, stirred and spooned", "2 lb", "5¾"],
      ["Rye, light, sifted", "2 lb", "10"], ["Rye, dark, sifted", "2 lb", "7"], ["Soy, full-fat, sifted", "2 lb", "15"], ["Soy, low-fat", "2 lb", "11"]]),
      qs: [MC("yf1", "Why does a bag give more cups of sifted flour than spooned flour?", ["Sifting adds air, so each cup holds less flour", "Sifting removes some flour", "Spooned flour weighs less"], 0)] }
  ], related: ["i-yield-measure-well", "i-sub-baking"] }),

fy({ id: "i-yield-nuts", title: "Food yields: nuts, in the shell and shelled",
  summary: "Cups of nutmeats from a pound of almonds, walnuts, filberts, peanuts or pecans.",
  sections: [
    { h: "Per pound", body: T(["Nut", "1 lb in shell", "1 lb shelled"], [
      ["Almonds", "1–1¾ cups", "3 cups blanched whole"], ["English walnuts", "1⅔ cups", "4½ cups halves, or 3⅔ cups chopped"], ["Filberts (hazelnuts)", "1½ cups", "3¼–3½ cups"],
      ["Peanuts", "2–2¼ cups", "3–3¼ cups"], ["Pecans", "2¼ cups", "4–4½ cups halves, or 3–3¾ cups chopped"]]),
      qs: [MC("yn1", "For the most nutmeats from a pound bought in the shell, which of these wins?", ["Almonds", "Walnuts", "Pecans"], 2)] }
  ], related: ["i-yield-basics"] }),

fy({ id: "i-yield-basics", title: "Food yields: dairy, fats, sweets and other staples",
  summary: "Cheese, butter, sugar, chocolate, crumbs and the rest, converted from shop weights to cups.",
  sections: [
    { h: "Dairy, meat and fats", body: Y([
      ["Cheese, American", "1 lb", "4–5 cups shredded"], ["Cheese, cheddar", "1 lb", "4 cups shredded"], ["Cheese, mozzarella", "1 oz", "¼ cup shredded"],
      ["Heavy whipping cream", "1 cup (½ pint)", "2 cups whipped"], ["Butter or margarine", "1 lb (4 sticks)", "2 cups"], ["Solid fat", "¼ lb (1 stick)", "½ cup (8 Tbsp)"],
      ["Butter, whipped", "1 lb", "3 cups"], ["Oil", "1 quart", "4 cups"], ["Shortening", "1 lb", "2½ cups"], ["Bacon", "8 slices", "½ cup crumbled"],
      ["Shrimp", "¾ lb raw in shell, a 7 oz frozen peeled cooked pack, or a 4½–5 oz can", "1 cup cooked and cleaned"]]), qs: [] },
    { h: "Sweets and baking", body: Y([
      ["Sugar, granulated", "1 lb", "2¼ cups"], ["Sugar, granulated", "5 lb", "11¼ cups"], ["Sugar, brown", "1 lb", "2¼ cups firmly packed"], ["Sugar, confectioners'", "1 lb", "3–4 cups unsifted"],
      ["Chocolate chips", "6 oz package", "1 cup"], ["Cocoa", "1 lb", "4 cups"], ["Baking chocolate", "½ lb", "8 one-ounce squares"],
      ["Marshmallows, standard", "1 lb", "4 cups"], ["Marshmallows, miniature", "1 lb", "13½ cups"]]), qs: [] },
    { h: "Crumbs and drinks", body: Y([
      ["Bread", "1 slice, dry", "¼–⅓ cup crumbs"], ["Bread", "1 slice, soft", "½–¾ cup crumbs"], ["Graham crackers", "10", "1 cup fine crumbs"],
      ["Soda crackers", "16", "1 cup coarse crumbs"], ["Soda crackers", "22", "1 cup fine crumbs"], ["Coffee", "1 lb", "40–50 servings"], ["Tea, loose", "1 lb", "200 cups"]]),
      qs: [MC("yb1", "About how much grated cheddar is in a 1 lb block?", ["2 cups", "4 cups", "8 cups"], 1),
        MC("yb2", "One stick of butter is…", ["¼ cup", "½ cup", "1 cup"], 1)] }
  ], related: ["i-yield-produce", "i-sub-dairy"] }),

fy({ id: "i-kitchen-cans", title: "Can sizes: what's in a No. 303 or No. 10",
  summary: "Weights, cups and usual contents for common can sizes, for reading older recipes.",
  sections: [
    { h: "The sizes", body: T(["Can", "Weight", "Cups", "Usually holds"], [
      ["8 oz", "8 oz", "1", "Fruits, vegetables and specialties for small households"], ["Picnic", "10½–12 oz", "1¼", "Condensed soups; some fruit, vegetables, meat, fish"],
      ["12 oz vacuum", "12 oz", "1½", "Vacuum-packed corn"], ["No. 300", "14–16 oz", "1¾", "Pork and beans, meat products, cranberry sauce, blueberries"],
      ["No. 303", "16–17 oz", "2", "The main size for fruit and vegetables; some soups and meats"], ["No. 2", "20 oz, or 18 fl oz", "2½", "Juices, ready-to-serve soups, pineapple, apple slices. The guide says it is no longer common for most fruit and vegetables."],
      ["No. 2½", "27–29 oz", "3½", "Fruit; pumpkin, sauerkraut, spinach and other greens, tomatoes"], ["No. 3 cylinder", "51 oz, or 46 fl oz", "5¾", "Large juice, pork and beans, condensed soup"],
      ["No. 10", "6½ lb–7 lb 5 oz", "12–13", "Institutional size"]]),
      qs: [MC("kc1", "A recipe says \"one No. 303 can\". About how many cups is that?", ["1", "2", "3½"], 1),
        { id: "kc2", type: "line", prompt: "A recipe of mine with a can size to translate:" }] }
  ], related: ["i-kitchen-pans", "i-kitchen-measures"] }),

fy({ id: "i-kitchen-pans", title: "Pan capacities and oven temperatures",
  summary: "How much batter or filling each pan takes, and what \"a slow oven\" means in degrees.",
  sections: [
    { h: "Pan sizes", body: T(["Pan", "Holds"], [
      ["8 × 8 × 2 in.", "6 cups batter"], ["9 × 9 × 1½ in.", "8 cups batter"], ["9 × 9 × 2 in.", "10 cups batter"], ["13 × 9 × 2 in.", "14 cups batter"],
      ["Round, 8 × 1½ in.", "4 cups batter"], ["Round, 9 × 1½ in.", "6 cups batter"],
      ["Pie plate, 8 × 1¼ in.", "3 cups filling level; 4–4½ mounded"], ["Pie plate, 9 × ½ in. (as printed)", "4 cups filling level; 5–6 mounded"],
      ["Loaf, 8½ × 4½ × 2½ in.", "6 cups batter"], ["Loaf, 9 × 5 × 3 in.", "8 cups batter"]]) +
      FLAG("a 9-inch pie plate only ½ inch deep couldn't hold 4 cups; the depth is probably a misprint for 1½ inches. That correction is my inference, not the guide's."), qs: [] },
    { h: "Oven words", body: T(["Recipe says", "Set (°F)"], [
      ["Very slow", "250–275"], ["Slow", "300–325"], ["Moderate", "350–375"], ["Hot", "400–425"], ["Very hot", "450–475"], ["Extremely hot", "500–525"]]),
      qs: [MC("kp1", "An old family recipe says \"bake in a moderate oven\". What do you set?", ["275 °F", "350–375 °F", "450 °F"], 1)] }
  ], related: ["i-kitchen-cans", "i-sub-baking"] }),

fy({ id: "i-kitchen-measures", title: "Measure equivalents: cups, tablespoons, teaspoons",
  summary: "A quick conversion table for halving, doubling or measuring without the right cup.",
  sections: [
    { h: "Large measures", body: T(["This much", "Equals"], [["1 gallon", "4 quarts"], ["1 quart", "2 pints"], ["1 pint", "2 cups"], ["8 quarts", "1 peck"], ["4 pecks", "1 bushel"]]), qs: [] },
    { h: "Cups to spoons", body: T(["Cups", "Tablespoons"], [["1", "16"], ["⅞", "14"], ["¾", "12"], ["⅔", "10⅔"], ["⅝", "10"], ["½", "8"], ["⅜", "6"], ["⅓", "5⅓"], ["¼", "4"], ["⅛", "2"], ["1/16", "1"]]), qs: [] },
    { h: "Tablespoons to teaspoons", body: T(["Tablespoons", "Teaspoons"], [["1", "3"], ["⅞", "2½"], ["¾", "2¼"], ["⅔", "2"], ["⅝", "1⅞"], ["½", "1½"], ["⅜", "1⅛"], ["⅓", "1"], ["¼", "¾"]]) +
      FLAG("⅞ tablespoon works out to 2⅝ teaspoons; the chart's 2½ is a rounding."),
      qs: [{ id: "km1", type: "grid", prompt: "How many tablespoons?", rows: ["¼ cup", "⅓ cup", "½ cup", "1 cup"], cols: ["4", "5⅓", "8", "16"], answers: [0, 1, 2, 3] }] }
  ], related: ["i-yield-measure-well", "i-kitchen-cans"] }),

fy({ id: "i-yield-measure-well", cat: "academic", format: "Reading guide", title: "Measuring well: why recipes fail",
  summary: "Level cups, spooned flour, sticky honey and other habits that make measurements come out right.",
  sections: [
    { h: "Measure the same way every time", body: `<p>Household cups and spoons often hold more or less than standard ones, and the guide says recipe failures often come from that. Use standard measuring cups and spoons.</p>` + UL([
      "Level every measurement.", "For dry ingredients, spoon into the cup and level with a knife. Don't shake or tap it: that packs it down.",
      "Sift salt, leavening and spices with the flour to spread them evenly.", "Stir whole wheat flour before measuring; don't sift it."]), qs: [MC("mw1", "Best way to measure a cup of flour?", ["Scoop it and tap the cup down", "Spoon it in and level with a knife", "Heap it slightly"], 1)] },
    { h: "Handy tricks", body: UL([
      "Measure oil or shortening first, then honey in the same cup: it slides out.", "Press lumpy brown or powdered sugar through a sieve before adding it.",
      "1 Tbsp unflavoured gelatin sets about 2 cups of liquid.", "Fresh cranberries chop easily in a blender if frozen first."]),
      qs: [{ id: "mw2", type: "checks", prompt: "Habits I want to pick up:", options: ["Use standard measures", "Spoon and level dry ingredients", "Oil the cup before honey", "Stir whole wheat flour first"] }] }
  ], related: ["i-yield-flour", "i-kitchen-measures"] }),

bag({ id: "i-lunch-why", cat: "academic", format: "Reading guide", title: "Why pack a lunch, and what goes in it",
  summary: "Cost, nutrition, time and taste, and a four-part pattern for building a lunch.",
  sections: [
    { h: "Why bother", body: UL([
      "<b>Cost:</b> usually cheaper than eating out, especially using leftovers. Single-serve chips, cookies and puddings can make it dearer than a cafeteria meal.",
      "<b>Nutrition:</b> you control what's in it, including the sugar, salt and fat.", "<b>Time:</b> no lines or trips out, leaving room for errands.", "<b>Taste:</b> your favourites, with enough variety."]), qs: [] },
    { h: "Four parts", body: `<p>Include one or more from each: <b>bread or cereal</b>; <b>fruit and/or vegetables</b>; <b>protein</b> (meat, fish, cheese, eggs, nuts, beans, peanut butter); and a <b>drink</b> (the guide prefers milk for children; if not milk, include cheese or yogurt for calcium). Dessert is optional and can be fruit.</p>`,
      qs: [{ id: "lw1", type: "text", prompt: "My reasons for packing lunch (or not), honestly:" },
        { id: "lw2", type: "log", prompt: "Lunch builder", fields: [{ k: "b", label: "Bread or cereal", type: "text" }, { k: "f", label: "Fruit or vegetable", type: "text" }, { k: "p", label: "Protein", type: "text" }, { k: "d", label: "Drink", type: "text" }] }] }
  ], related: ["i-lunch-fillings", "i-lunch-sides", "i-lunch-safety"] }),

bag({ id: "i-lunch-fillings", format: "Idea list", title: "Sandwich fillings and no-sandwich lunches",
  summary: "Ideas for meat, fish, chicken, cheese, egg, nut and bean fillings, and lunches without bread.",
  sections: [
    { h: "Sandwich fillings", body: UL([
      "<b>Meat:</b> lean deli meat with carrot, tomato, chile, peppers, olives or mushrooms; chopped roast beef or pork with apple, celery, radish or cucumber and light mayonnaise; dried beef with cheese and horseradish; corned beef with mustard and mayonnaise.",
      "<b>Fish:</b> salmon or mackerel with grated carrot, egg and light mayonnaise; sardines.", "<b>Chicken:</b> sliced, with cranberry jelly; chicken spread with pecans.",
      "<b>Cheese:</b> sliced or grated with pickles, nuts, onion, green chile or pineapple; cottage cheese with green pepper and dried prunes or apricots.",
      "<b>Egg:</b> chopped hard-cooked egg with dressing, plus any of onion, celery, raisins, pepper, carrot, nuts, olives or cheese; cold scrambled egg.",
      "<b>Nuts and beans:</b> peanuts or pecans with cream cheese and raisins; beans with chile sauce, pickle and onion.", "<b>Peanut butter:</b> with apple or banana, dill pickle, or carrot and raisins."]), qs: [] },
    { h: "Without bread", body: UL(["Hard-cooked eggs with seasoned salt or chili powder", "Cold pork chop, fish or chicken", "Cheese cubes", "Chile con carne, soup or stew", "Leftover enchiladas, pizza, pasta or casserole",
      "Stuffed peppers or apple", "Yogurt with fruit or vegetables", "Fillings rolled in a lettuce leaf", "Sliced meat or cheese wrapped around pickle, celery or cucumber"]),
      qs: [{ id: "lf1", type: "text", prompt: "Three I'd actually eat this week:" }] }
  ], related: ["i-lunch-sides", "i-lunch-why"] }),

bag({ id: "i-lunch-sides", format: "Idea list", title: "Lunch sides: breads, produce, drinks and snacks",
  summary: "What to put around the main item.",
  sections: [
    { h: "Bread and cereal", body: `<p>Any bread works: whole wheat, rye, cracked wheat, pumpernickel, French, Italian, oatmeal or cheese bread, tortillas, biscuits, cornbread, muffins, bagels, pita. Whole grains give more fibre; choose enriched white. Macaroni and cheese, spaghetti, rice, potato or macaroni salad work hot or cold.</p>`, qs: [] },
    { h: "Fruit and vegetables", body: `<p>Aim for at least one fruit and one vegetable. Raw ones need little preparation: apples, oranges, bananas, melon, carrots, celery, broccoli, jicama. Pack cut apples, pears or peaches with dressing or juice so they don't brown, and salad dressing separately so greens stay crisp.</p>`, qs: [] },
    { h: "Drinks, snacks and dessert", body: UL(["Milk, kept cold in a vacuum bottle, or frozen in a small container to thaw by lunch.", "Water, or 100% fruit juice; frozen, either helps keep the meal cool. Tea, coffee or broth also work.",
      "Fruit drinks and soft drinks only now and then.", "Snacks: fruit, nuts and seeds. Repackaging from large bags saves money.", "A cookie is fine sometimes; oatmeal, nut or dried-fruit ones give a bit more."]),
      qs: [{ id: "ls1", type: "checks", prompt: "In my next lunch:", options: ["A fruit", "A vegetable", "A whole grain", "Water", "A snack repacked from a big bag"] }] }
  ], related: ["i-lunch-fillings", "i-lunch-why"] }),

bag({ id: "i-lunch-safety", cat: "academic", format: "Reading guide", title: "Keeping a packed lunch safe",
  summary: "Cold food cold, hot food hot, and what can sit at room temperature.",
  sections: [
    { h: "Packing and keeping", body: UL(["Wash your hands, surfaces and utensils first.", "Use only bags sold for food, and use paper bags once. Washable plastic bags can be reused.",
      "Refrigerate paper- or plastic-bagged lunches when you arrive. Food shouldn't be above fridge temperature for more than <b>two hours</b>.", "Without a fridge, use an insulated bag or box with ice or a frozen drink; a flask for hot food or cold."]) +
      `<p class="note small"><b>My note, not the guide's:</b> it dates from 1998, and current US guidance shortens the two hours to <b>one hour</b> when it's above 90 °F, which matters in a Texas summer or a parked car.</p>`,
      qs: [MC("lx1", "No fridge at work and a chicken sandwich. What does the guide suggest?", ["A paper bag in your desk", "An insulated bag with ice or a frozen drink", "Wrapping it tighter"], 1)] },
    { h: "Fine at room temperature", body: UL(["Bread, crackers, chips", "Fresh or dried fruit, small cans of fruit or vegetables, dried soups", "Canned pudding", "Single-serving cans of meat or fish, jerky, peanut butter and nuts"]) +
      `<p class="small muted">Once a can is opened, treat it like any perishable food.</p>`, qs: [{ id: "lx2", type: "line", prompt: "What I need to keep lunches cold:" }] }
  ], related: ["i-lunch-ahead", "i-lunch-why"] }),

bag({ id: "i-lunch-ahead", cat: "worksheet", format: "Planning worksheet", mins: 10, title: "Make lunches ahead: freezing and time savers",
  summary: "Batch and freeze sandwiches, set up a lunch shelf and pack the night before.",
  sections: [
    { h: "Batch and freeze", body: `<p>Make a run of sandwiches and freeze them for up to <b>two weeks</b>. A thin layer of margarine or cream cheese to the edges stops soggy bread.</p>` +
      T(["Freezes well", "Freezes badly"], [["Meat and poultry", "Egg whites"], ["Cheese and cheese spreads", "Mayonnaise"], ["Peanut butter and nut spreads", "Fresh vegetables"]]),
      qs: [MC("la1", "Which would you leave out of a sandwich you're freezing?", ["Peanut butter", "Mayonnaise", "Sliced turkey"], 1)] },
    { h: "Set up the week", body: UL(["Buy fruit and veg that only need washing.", "Portion large packs into small containers.", "Keep a lunch section in the fridge, freezer and cupboard.", "Pack as you clear the evening meal, using leftovers, and refrigerate."]) +
      `<p><b>Small touches:</b> banana, carrot or zucchini bread for a change; two thin slices of meat taste better than one thick; trade lunch-making with a friend; a note in a child's box.</p>`,
      qs: [{ id: "la2", type: "checks", prompt: "I'll set up:", options: ["A lunch shelf in the fridge", "A cupboard box", "A freezer batch", "Packing after dinner"] }, { id: "la3", type: "date", prompt: "I'll do a first batch on:" }] }
  ], related: ["i-lunch-safety", "i-lunch-fillings"] }),

bag({ id: "i-lunch-calories", title: "Calories in common sandwich ingredients",
  summary: "The guide's approximate figures for vegetables, meats, cheeses, spreads and breads.",
  sections: [
    { h: "Vegetables and meats", body: `<p class="small muted">Approximate figures from 1998. Check the label for what you actually buy.</p>` + T(["Vegetable", "Calories"], [
      ["Lettuce, ½ cup", "10"], ["Tomato, 3 slices", "15"], ["Cucumber, ½ cup", "15"], ["Spinach, ½ cup", "20"], ["Celery, ½ cup", "10"], ["Green pepper, 3 rings", "5"], ["Onion, 1 Tbsp", "5"], ["Avocado, ½ cup", "130"], ["Carrot, ½ cup", "20"], ["Cauliflower, ½ cup", "20"]]) +
      T(["Meat (per oz)", "Calories"], [["Meat loaf", "56"], ["Roast beef", "59"], ["Tuna in water", "36"], ["Chicken", "47"], ["Bologna", "90"], ["Frankfurter (one, 8 per lb)", "180"], ["Cooked salami", "70"], ["Summer sausage", "100"], ["Bacon (one slice)", "33"], ["Braunschweiger", "100"]]), qs: [] },
    { h: "Cheese, spreads and breads", body: T(["Cheese (per oz)", "Calories"], [["Sharp cheddar", "115"], ["Swiss", "105"], ["Colby", "110"], ["Processed American", "105"], ["Mozzarella", "80"], ["Cottage cheese (½ cup)", "110"], ["Gouda", "100"], ["Cream cheese", "105"], ["Edam", "105"]]) +
      T(["Spread (1 Tbsp)", "Calories"], [["Ketchup", "20"], ["Dijon mustard", "10"], ["Butter or margarine", "100"], ["Salad dressing", "75"], ["Mayonnaise", "110"], ["Mayonnaise dressing", "75"], ["Peanut butter", "100"], ["Thousand Island", "75"], ["Italian dressing", "85"], ["Jelly", "55"]]) +
      T(["Bread (2 slices or 1 piece)", "Calories"], [["Hot dog bun", "130"], ["French", "120"], ["Pumpernickel", "160"], ["Bagel", "150"], ["Pita", "100"], ["Submarine roll", "400"], ["Italian", "110"], ["Croissant", "200"], ["English muffin", "140"], ["Cracked wheat", "130"], ["White", "125"], ["Rye", "120"], ["Whole wheat", "135"]]),
      qs: [] }
  ], related: ["i-lunch-fillings", "i-lunch-sides"] })
);
}
