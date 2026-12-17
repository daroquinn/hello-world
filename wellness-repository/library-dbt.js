/* Library, part 7: DBT distress-tolerance and emotion-regulation handouts, plus three short
   self-compassion worksheets (photo batch 6). Most come from a university "Counseling and Psychological
   Services" packet adapted from Linehan (2015) and Rathus & Miller (2015); those manuals are copyrighted,
   so lists are condensed and reworded. */
window.LIB = window.LIB || [];
{
const CAPS = { by: "Counseling and Psychological Services (a university counselling centre; the institution isn't named on the handout)", where: "Printed handout" };
const capsSrc = (title, extra) => ({ cite: `Counseling and Psychological Services (n.d.). ${title} (handout)${extra ? ", " + extra : ""}. Original of this exercise.`, find: "Printed handout." });
const LINEHAN = { cite: "Linehan, M. M. (2015). DBT Skills Training Handouts and Worksheets (2nd ed.). Guilford Press.", find: "Guilford Press; libraries." };
const RATHUS = { cite: "Rathus, J. H., & Miller, A. L. (2015). DBT Skills Manual for Adolescents. Guilford Press.", find: "Guilford Press; libraries. Its handouts may be photocopied by purchasers for personal use." };
const DBTSH = { name: "DBT Self Help: distress tolerance and emotion regulation skills", where: "dbtselfhelp.com" };
const MWB = { name: "The Dialectical Behavior Therapy Skills Workbook (McKay, Wood & Brantley)", where: "Bookshops and libraries" };
const CRISIS = `<p class="note small">These skills help you get through a crisis without making it worse; they don't replace help. If you might hurt yourself, call or text 988 (US), or 911 in an emergency.</p>`;
const TRAPS = ["Jumping to conclusions", "Mind reading", "Thinking the worst", "All-or-nothing", "Overgeneralizing", "Emotional reasoning", "Should statements", "Labeling", "Personalizing", "Other / not sure"];

window.LIB.push(

/* ---------- Square breathing ---------- */
{
  id: "e-square", theme: "E", cat: "selfcare", level: 1, ev: "emerging", mins: 5, format: "Bioregulation exercise",
  title: "Square (box) breathing",
  summary: "Trace a square with your breath: in for 4, hold for 4, out for 4, hold for 4. Includes a pacer.",
  adapted: { title: "Square Breathing", ...CAPS },
  sections: [
    { h: "How it works",
      body: `<p>Picture a square, or trace one on paper or with a finger. Start at the bottom right corner:</p><ol>
<li>Breathe in for 4 counts as you trace the first side (up).</li>
<li>Hold for 4 counts along the top.</li>
<li>Breathe out for 4 counts down the far side.</li>
<li>Hold for 4 counts along the bottom.</li></ol>
<p>That's one deep breath. Repeat for a few minutes. If the holds feel uncomfortable, shorten them or skip them; stop if you feel light-headed.</p>
<p><b>Evidence.</b> Box breathing is widely taught but little studied on its own. In one month-long trial comparing daily 5-minute practices, box breathing helped mood, but less than cyclic sighing, which has a longer out-breath (Balban et al., 2023; from memory). If you want the strongest calming effect, try the exhale-focused patterns too.</p>`,
      qs: [{ id: "sq1", type: "mc", prompt: "Which order traces the square?", options: ["In, out, in, out", "In, hold, out, hold", "Hold, in, hold, out"], answer: 1, explain: "Four equal sides: in, hold, out, hold." }] },
    { h: "Practise",
      body: `<p>Choose \"Square breathing (4-4-4-4)\" in the pacer.</p>`,
      qs: [{ id: "pace", type: "pacer", prompt: "Breathing pacer" },
        { id: "sq2", type: "scale", prompt: "How calm do I feel now?", min: 0, max: 10, lo: "Not at all", hi: "Very" }] }
  ],
  related: ["e-breathing", "e-tipp", "c-yin-yang-breath", "e-crisis-kit"],
  sources: [capsSrc("Square Breathing"),
    { cite: "Balban, M. Y., Neri, E., Kogon, M. M., et al. (2023). Brief structured respiration practices enhance mood and reduce physiological arousal. Cell Reports Medicine, 4(1), 100895.", find: "Open access at cell.com/cell-reports-medicine." }],
  similar: [{ name: "Slow breathing and cyclic sighing", where: "This library: e-breathing" }, { name: "Breathing exercises for stress", where: "NHS: nhs.uk, \"breathing exercises for stress\"" }]
},

/* ---------- Self-soothe with six senses ---------- */
{
  id: "e-self-soothe", theme: "E", cat: "selfcare", level: 1, ev: "practice", mins: 10, format: "Self-care plan",
  title: "Self-soothe with six senses",
  summary: "A DBT crisis-survival skill: comfort yourself through sight, hearing, smell, taste, touch and movement. Pick your own options for each.",
  adapted: { title: "Crisis Survival Skills: Self-Soothe with Six Senses", ...CAPS, note: "The handout says it's adapted from Linehan (2015)." },
  sections: [
    { h: "Why soothe",
      body: `${CRISIS}<p>Self-soothing means deliberately being kind and gentle to yourself through the senses, to get through a painful moment without making it worse. Linehan's 2015 handouts list five senses; this version adds <b>movement</b> as a sixth, which we believe comes from DBT's adolescent materials (from memory).</p>`,
      qs: [] },
    { h: "Pick what works for you",
      body: `<p>Tick what you'd actually use, and add your own.</p>`,
      qs: [
        { id: "ss1", type: "checks", prompt: "Vision", options: ["Photos of people or places I love", "Watching clouds or stars", "A calming place: a garden, a quiet room"] },
        { id: "ss2", type: "checks", prompt: "Hearing", options: ["A favourite song on repeat", "Natural sounds: birds, rain, thunder", "Playing an instrument or singing", "A sound machine or calming audio app"] },
        { id: "ss3", type: "checks", prompt: "Smell", options: ["Favourite lotion, aftershave or body wash", "Baking cookies or making popcorn", "Fresh coffee", "A walk to smell flowers"] },
        { id: "ss4", type: "checks", prompt: "Taste", options: ["A favourite food", "A favourite non-alcoholic drink", "Ice cream", "Mindful eating: slowly savouring one thing"] },
        { id: "ss5", type: "checks", prompt: "Touch", options: ["A warm bath or shower", "Cuddling a pet or hugging someone", "A massage or brushing my hair", "A cool cloth or cosy clothes"] },
        { id: "ss6", type: "checks", prompt: "Movement", options: ["Rocking gently or swaying", "Stretching", "A run or walk", "Yoga", "Dancing"] },
        { id: "ss7", type: "text", prompt: "My own soothing options:" }] },
    { h: "A note on taste",
      body: `<p>The handout says to savour one thing and not overdo it. If food or drink is tangled up with how you cope, lean on the other senses instead; the handout already suggests non-alcoholic drinks.</p>`,
      qs: [{ id: "ss8", type: "log", prompt: "Soothing log", fields: [{ k: "d", label: "Date", type: "date" }, { k: "s", label: "What I did", type: "text" }, { k: "b", label: "Distress before (0–10)", type: "number" }, { k: "a", label: "Distress after (0–10)", type: "number" }] }] }
  ],
  related: ["e-crisis-kit", "b-accepts", "e-tipp", "c-soften"],
  sources: [capsSrc("Crisis Survival Skills: Self-Soothe with Six Senses", "adapted from Linehan (2015)"), LINEHAN, RATHUS],
  similar: [DBTSH, MWB]
},

/* ---------- Distraction: Wise Mind ACCEPTS ---------- */
{
  id: "b-accepts", theme: "E", cat: "selfcare", level: 1, ev: "practice", mins: 10, format: "Self-care plan",
  title: "Distraction with Wise Mind ACCEPTS",
  summary: "A DBT checklist of ways to step away from a painful emotion for a while: Activities, Contributing, Comparisons, Emotions, Pushing away, Thoughts, Sensations.",
  adapted: { title: "Distraction (Wise Mind ACCEPTS)", ...CAPS, note: "The handout's list has six headings; DBT's seventh, Comparisons, is added here." },
  sections: [
    { h: "What distraction is for",
      body: `${CRISIS}<p>In DBT, distraction is a short-term crisis skill: it buys time until the emotion eases and you can think clearly. It isn't meant to replace dealing with the problem later. Long-term avoidance tends to keep anxiety going.</p>
<p><b>Note:</b> the handout lists six categories. Linehan's acronym also has a C for <b>Comparisons</b> (comparing yourself with people coping less well, or with a time you were worse off). We've added it; skip it if it makes you feel worse.</p>`,
      qs: [{ id: "ac0", type: "mc", prompt: "Distraction skills are best used…", options: ["Instead of ever facing a problem", "To get through an intense moment, then return to the problem", "Only when bored"], answer: 1, explain: "They're for tolerating distress short-term, not for avoiding it for good." }] },
    { h: "A: Activities",
      body: ``,
      qs: [{ id: "ac1", type: "checks", prompt: "Activities I'd use:", options: ["Focus on a task I need to get done", "Watch a film or TV", "Clean a room", "Go to an event", "Play video or computer games", "Walk or exercise", "Browse the internet or write messages", "Play sport", "Go out for a meal or eat a favourite food", "Call or meet a friend", "Listen to music", "Build or make something", "Spend time with my children or family", "Play cards", "Read magazines, books or comics", "Crosswords or sudoku"] }] },
    { h: "C: Contributing",
      body: ``,
      qs: [{ id: "ac2", type: "checks", prompt: "Ways to contribute:", options: ["Volunteer", "Help a friend or family member", "Surprise someone with something nice", "Give away things I don't need", "Send an encouraging message, or just say hi", "Make something for someone", "Do something thoughtful"] }] },
    { h: "C: Comparisons (from DBT, not on the handout)",
      body: ``,
      qs: [{ id: "ac3", type: "text", prompt: "A time I coped with something harder than this, or others who've got through similar things:" }] },
    { h: "E: Emotions",
      body: `<p>Do something that creates a <b>different</b> emotion from the one you're stuck in.</p>`,
      qs: [{ id: "ac4", type: "checks", prompt: "Different-emotion ideas:", options: ["Emotional books, stories or old letters", "Emotional TV shows or films", "Emotional music", "Scary films", "Comedy, joke books, funny greeting cards", "Religious music", "Soothing music, or music that fires me up"] }] },
    { h: "P: Pushing away",
      body: `<p>Mentally set the situation aside for a while.</p>`,
      qs: [{ id: "ac5", type: "checks", prompt: "Pushing-away ideas:", options: ["Leave the situation for a while", "Leave it mentally", "Imagine a wall between me and it", "Block thoughts and images", "Notice rumination and say \"No!\"", "Box it up: refuse to think about it for now", "Deny the problem for the moment"] }] },
    { h: "T: Thoughts",
      body: ``,
      qs: [{ id: "ac6", type: "checks", prompt: "Thought-filling ideas:", options: ["Count to 10, count colours, count anything", "Repeat song lyrics in my head", "Puzzles", "Watch TV or read"] }] },
    { h: "S: Sensations",
      body: `<p>Strong, safe sensations can cut through intense emotion. Keep \"very loud music\" at a level that won't hurt your hearing.</p>`,
      qs: [{ id: "ac7", type: "checks", prompt: "Sensation ideas:", options: ["Squeeze a rubber ball hard", "Very loud music (safely)", "Hold ice in my hand or mouth", "Go out in rain or snow", "A hot or cold shower"] },
        { id: "ac8", type: "text", prompt: "My top three ACCEPTS skills, and when I'll use them:" }] }
  ],
  related: ["e-crisis-kit", "e-self-soothe", "b-stop", "b-worry-time"],
  sources: [capsSrc("Distraction (Wise Mind ACCEPTS)"), LINEHAN],
  similar: [DBTSH, MWB]
},

/* ---------- Crisis survival kit ---------- */
{
  id: "e-crisis-kit", theme: "E", cat: "worksheet", level: 1, ev: "practice", mins: 15, format: "Self-care plan",
  title: "Build your crisis survival kit",
  summary: "Put together a box of items for home, and a pocket-sized kit for school or work, drawn from your distraction, self-soothe and TIPP skills.",
  adapted: { title: "Distress Tolerance: Create Your Crisis Survival Kit for Home, School, or Work", ...CAPS },
  sections: [
    { h: "A kit for home",
      body: `${CRISIS}<p>Choose 10 tools from your <a href="#r-b-accepts">ACCEPTS</a>, <a href="#r-e-self-soothe">self-soothe</a> and <a href="#r-e-tipp">TIPP</a> skills (and IMPROVE the moment, another DBT skill set not covered here). Put the items in a shoebox, sturdy bag or basket. Ideas: a stress ball, a favourite scented lotion, a photo of a favourite place, a magazine, a puzzle book, herbal tea bags, a favourite sweet.</p>`,
      qs: [{ id: "kt1", type: "log", prompt: "Home kit (aim for 10)", fields: [{ k: "i", label: "Item", type: "text" }, { k: "s", label: "Skill it supports", type: "choice", options: ["Distraction (ACCEPTS)", "Self-soothe", "TIPP", "IMPROVE", "Other"] }] }] },
    { h: "A small kit for school or work",
      body: `<p>Make a mini version that fits in a pencil case or lunchbox and can be used at a desk: rubber bands to stretch, paper and pens for doodling, a small tub of playdough or putty, a squeeze ball, snacks, a list of things nearby that calm or distract you, and a list of people you can approach on a break.</p>`,
      qs: [{ id: "kt2", type: "log", prompt: "Portable kit (aim for 6)", fields: [{ k: "i", label: "Item", type: "text" }, { k: "w", label: "Where I'll keep it", type: "text" }] },
        { id: "kt3", type: "text", prompt: "People I can contact, and numbers (including 988):" }] }
  ],
  related: ["b-accepts", "e-self-soothe", "e-tipp", "b-stop"],
  sources: [capsSrc("Distress Tolerance: Create Your Crisis Survival Kit for Home, School, or Work"), LINEHAN, RATHUS],
  similar: [DBTSH, { name: "Stanley-Brown Safety Plan (a structured personal crisis plan)", where: "suicidesafetyplan.com" }]
},

/* ---------- PLEASE ---------- */
{
  id: "e-please", theme: "E", cat: "selfcare", level: 1, ev: "moderate", mins: 10, format: "Self-care plan",
  title: "PLEASE: care for your mind by caring for your body",
  summary: "DBT's five body basics that lower emotional vulnerability: treat PhysicaL illness, balance Eating, avoid mood-Altering substances, balance Sleep, get Exercise.",
  adapted: { title: "Emotional Regulation: Taking Care of Your Mind By Taking Care of Your Body", ...CAPS },
  sections: [
    { h: "The five basics",
      body: `<dl><dt>PL: Treat physical illness</dt><dd>Look after your body, see a doctor when needed, take prescribed medication.</dd>
<dt>E: Balance eating</dt><dd>Eat enough, regularly and mindfully through the day, with a wide variety and plenty of nutrient-dense food. See <a href="#r-e-food-mood">food and mood</a>.</dd>
<dt>A: Avoid mood-altering substances</dt><dd>The handout says avoid <i>or moderate</i>. For a harm-reduction approach, see <a href="#r-d-hr-plan">the harm-reduction plan</a>. The handout points students to their campus wellness service.</dd>
<dt>S: Balance sleep</dt><dd>Aim for 7–9 hours, or whatever amount leaves you feeling good, on a consistent schedule, especially if sleep is difficult. See <a href="#r-e-sleep-tips">sleep tips</a>.</dd>
<dt>E: Get exercise</dt><dd>Some exercise every day, building up to 20 minutes. (For comparison, US guidelines suggest at least 150 minutes a week of moderate activity for adults, roughly 20 minutes a day.)</dd></dl>
<p>DBT's idea is that when your body is run down, emotions hit harder. The individual links (sleep loss and mood, exercise and depression) have good evidence; PLEASE packages them as a checklist.</p>`,
      qs: [{ id: "pl1", type: "grid", prompt: "Which letter does each fit?", explain: "PL physical illness, E eating, A substances, S sleep, E exercise.",
          rows: ["Refilling a prescription on time", "Cutting back from four drinks to two on a night out", "A 20-minute walk at lunch", "Same wake time on weekends"],
          cols: ["PL", "E (eating)", "A", "S", "E (exercise)"], answers: [0, 2, 4, 3] }] },
    { h: "Check in",
      body: `<p>A quick daily check shows which basics slip when you feel worse.</p>`,
      qs: [{ id: "pl2", type: "log", prompt: "PLEASE check-in", fields: [{ k: "d", label: "Date", type: "date" }, { k: "p", label: "Physical health looked after?", type: "choice", options: ["Yes", "Partly", "No", "N/A"] }, { k: "e", label: "Ate enough, regularly?", type: "choice", options: ["Yes", "Partly", "No"] }, { k: "a", label: "Substances", type: "text" }, { k: "s", label: "Hours slept", type: "number" }, { k: "x", label: "Minutes of exercise", type: "number" }, { k: "m", label: "Mood (0–10)", type: "number" }] },
        { id: "pl3", type: "text", prompt: "The basic that slips most for me, and one small fix:" }] }
  ],
  related: ["e-sleep-tips", "e-food-mood", "e-move", "d-hr-plan"],
  sources: [capsSrc("Emotional Regulation: Taking Care of Your Mind By Taking Care of Your Body"), LINEHAN,
    { cite: "U.S. Department of Health and Human Services (2018). Physical Activity Guidelines for Americans (2nd ed.).", find: "health.gov/our-work/nutrition-physical-activity/physical-activity-guidelines" }],
  similar: [DBTSH, MWB]
},

/* ---------- Food and mood ---------- */
{
  id: "e-food-mood", theme: "E", cat: "worksheet", level: 1, ev: "emerging", mins: 10, format: "Daily log",
  title: "Food and your mood",
  summary: "Notice how what and when you eat affects your energy and mood, then make small, flexible changes. Includes a food–mood log.",
  adapted: { title: "FOOD and Your MOOD", ...CAPS },
  sections: [
    { h: "Five steps",
      body: `<ol><li><b>Observe</b> how foods affect your mood, both ways.</li>
<li><b>Notice</b> when you feel hungry and full.</li>
<li><b>Start thinking about changes</b>: how could you add more nutrient-dense foods? Tracking can show patterns.</li>
<li><b>Start small.</b> Dramatic changes can feel overwhelming. Eat enough; drop rigid food rules (\"all foods can fit\"); add fruit and vegetables to meals and snacks; eat a variety.</li>
<li><b>Notice</b> the effects of eating on your mood.</li></ol>
<p>The handout's examples: sugary drinks and snacks <i>might</i> leave you tired and irritable; heavy, greasy foods <i>might</i> leave you sluggish; caffeine <i>might</i> make you jittery and disturb sleep. Complex carbohydrates, fibre, protein, dairy, fruit and vegetables tend to give steadier energy. These are things to test on yourself, not rules; the handout itself says all foods can fit.</p>
<p><b>Evidence.</b> Diets rich in vegetables, fruit, whole grains and fish are linked with lower depression risk in observational studies, and a small trial (SMILES; Jacka et al., 2017) found a Mediterranean-style diet helped people with depression. The research is still developing. (From memory.) If eating feels out of control or full of rules and guilt, that's worth talking to a professional about.</p>`,
      qs: [{ id: "fm1", type: "mc", prompt: "The handout's step 4 recommends…", options: ["An overhaul of everything at once", "Small, gradual changes, without strict food rules", "Cutting out whole food groups"], answer: 1, explain: "Start small; all foods can fit." }] },
    { h: "Food–mood log",
      body: `<p>Log for a week, then look for patterns.</p>`,
      qs: [{ id: "fm2", type: "log", prompt: "Food–mood log", fields: [{ k: "d", label: "Date", type: "date" }, { k: "t", label: "Time", type: "text" }, { k: "h", label: "Hunger before (0–10)", type: "number" }, { k: "f", label: "What I ate or drank", type: "textarea" }, { k: "m", label: "Mood and energy 1–2 hours later", type: "text" }] },
        { id: "fm3", type: "text", prompt: "Patterns I noticed, and one small change to try:" }] }
  ],
  related: ["e-please", "e-sleep-tips", "e-move"],
  sources: [capsSrc("FOOD and Your MOOD"),
    { cite: "Jacka, F. N., et al. (2017). A randomised controlled trial of dietary improvement for adults with major depression (the 'SMILES' trial). BMC Medicine, 15, 23.", find: "Open access at bmcmedicine.biomedcentral.com. (Cited from memory.)" }],
  similar: [{ name: "Intuitive eating and gentle nutrition resources", where: "intuitiveeating.org" }, { name: "Eating disorder support", where: "ANAD helpline: anad.org; NEDA resources: nationaleatingdisorders.org" }]
},

/* ---------- 12 sleep tips, as a self-audit ---------- */
{
  id: "e-sleep-audit", theme: "E", cat: "worksheet", level: 1, ev: "moderate", mins: 10, format: "Therapy worksheet",
  title: "12 tips for better sleep: a self-audit",
  summary: "Rate yourself on a counselling centre's 12 sleep tips, then see which ones the evidence backs most strongly and where the handout's numbers differ from current advice.",
  adapted: { title: "Best Ways to Get Rest: 12 Tips for Better Sleep", ...CAPS },
  sections: [
    { h: "Audit yourself",
      body: `<p>For each tip, mark where you stand.</p>`,
      qs: [{ id: "sl1", type: "grid", prompt: "The 12 tips:",
          rows: ["1. Stick to a schedule, weekends included", "2. A bedtime routine (screens off, comfy clothes, herbal tea, dim lights, reading)", "3. No big meal within 2 hours of bed; go easy on fluids and spicy food", "4. Avoid caffeine (8 hours before bed) and nicotine", "5. Exercise, ideally morning or afternoon", "6. Keep the room cool", "7. Dark, quiet, and no screens for an hour before bed", "8. Sleep mainly at night; naps under 1 hour, before 3 p.m.", "9. Don't rely on sleeping pills; only under a doctor's supervision", "10. Use the bed only for sleep; get up if you can't sleep in 30 minutes", "11. A hot shower or bath before bed", "12. Don't catastrophize: \"It's OK, I'll fall asleep eventually\""],
          cols: ["Already do", "Could try", "Not for me"] }] },
    { h: "What the evidence says",
      body: `<ul>
<li><b>Strongest: tips 1 and 10.</b> A fixed wake time and stimulus control are core parts of CBT-I, the first-line treatment for insomnia. Current CBT-I guidance says to get up after about <b>20 minutes</b> (judged without clock-watching), a bit sooner than the handout's 30.</li>
<li><b>Tip 12</b> echoes the cognitive part of CBT-I: worrying about sleep keeps you awake. See <a href="#r-b-worry-time">worry postponement</a>.</li>
<li><b>Tip 4:</b> 400 mg of caffeine even 6 hours before bed cut sleep by over an hour (Drake et al., 2013), so the 8-hour cutoff is reasonable.</li>
<li><b>Tip 11:</b> a meta-analysis found a warm bath or shower about <b>1–2 hours before bed</b> helped people fall asleep faster (Haghayegh et al., 2019); right before bed may be less helpful. (From memory.)</li>
<li><b>Tip 8:</b> many sleep services suggest naps of 20–30 minutes, and none at all if you have insomnia; an hour is generous.</li>
<li><b>Tips 2, 3, 5, 6, 7:</b> sensible general sleep hygiene, which on its own has small effects for people with real insomnia (Irish et al., 2015).</li>
<li><b>Tip 9:</b> sound advice; also don't stop a prescribed sleep medication suddenly without medical advice.</li></ul>
<p>More detail is in <a href="#r-e-sleep-tips">sleep tips, graded by evidence</a>.</p>`,
      qs: [{ id: "sl2", type: "mc", prompt: "Which two tips are core parts of CBT-I?", options: ["Cool room and herbal tea", "Fixed schedule and using the bed only for sleep", "Hot bath and no spicy food"], answer: 1, explain: "Regular wake time and stimulus control are the behavioural core of CBT-I." },
        { id: "sl3", type: "text", prompt: "The one or two tips I'll focus on for the next two weeks:" }] }
  ],
  related: ["e-sleep-tips", "e-diary", "e-irish", "b-worry-time"],
  sources: [capsSrc("Best Ways to Get Rest: 12 Tips for Better Sleep"),
    { cite: "Drake, C., Roehrs, T., Shambroom, J., & Roth, T. (2013). Caffeine effects on sleep taken 0, 3, or 6 hours before going to bed. Journal of Clinical Sleep Medicine, 9(11), 1195–1200.", find: "Open access at jcsm.aasm.org." },
    { cite: "Haghayegh, S., Khoshnevis, S., Smolensky, M. H., Diller, K. R., & Castriotta, R. J. (2019). Before-bedtime passive body heating by warm shower or bath to improve sleep: A systematic review and meta-analysis. Sleep Medicine Reviews, 46, 124–135.", find: "ScienceDirect; PubMed. (Cited from memory.)" },
    { cite: "Irish, L. A., et al. (2015). The role of sleep hygiene in promoting public health: A review of empirical evidence. Sleep Medicine Reviews, 22, 23–36.", find: "See the reading guide in this library (e-irish)." }],
  similar: [{ name: "CBT-i Coach (free app from the US VA)", where: "mobile.va.gov/app/cbt-i-coach" }, { name: "Sleep education", where: "sleepeducation.org (American Academy of Sleep Medicine)" }]
},

/* ---------- Pleasant events ---------- */
{
  id: "e-pleasant", theme: "E", cat: "worksheet", level: 1, ev: "strong", mins: 15, format: "Therapy worksheet",
  title: "Pleasant events: building positive experiences",
  summary: "A condensed, grouped version of DBT's pleasant events list. Tick what appeals, then schedule one small pleasant thing every day.",
  adapted: { title: "Emotional Regulation: Pleasant Events List", ...CAPS, note: "The list is from Rathus & Miller (2015), DBT Skills Manual for Adolescents, which allows purchasers to photocopy it for personal use. Here it's condensed into groups, with dated items (CDs, iTunes) updated." },
  sections: [
    { h: "Why schedule pleasant events",
      body: `<p>When mood is low, people do less of what they enjoy, which lowers mood further. Deliberately adding pleasant, meaningful activities, called <b>behavioural activation</b>, is a well-supported treatment for depression (e.g. Ekers et al., 2014; from memory). In DBT it's part of \"accumulating positive emotions\". Small and daily beats big and occasional.</p>`,
      qs: [] },
    { h: "Pick from the list",
      body: `<p>Tick anything that appeals, even a little.</p>`,
      qs: [
        { id: "pe1", type: "checks", prompt: "Outdoors and active", options: ["Walking, jogging, hiking", "Going to the beach, mountains, woods or waterfront", "Camping", "Cycling", "Swimming", "Team or racket sports", "Skating, skiing or sledding", "Gardening or taking care of plants", "Looking at the moon or stars", "Listening to nature", "Yoga, martial arts or dance classes", "Weightlifting or exercise", "Fishing, boating, sailing", "Gathering natural objects (shells, driftwood)"] },
        { id: "pe2", type: "checks", prompt: "Creative and hands-on", options: ["Painting, drawing or doodling", "Photography", "Writing (diary, letters, poems, stories, blog)", "Playing or composing music, singing", "Cooking or baking", "Knitting, sewing, needlework", "Woodworking, building, repairing things", "Pottery or clay", "Arts and crafts, making a gift or card", "Rearranging or redecorating my room", "Working on a car or machinery"] },
        { id: "pe3", type: "checks", prompt: "With other people", options: ["An evening with good friends", "Lunch or dinner out with someone", "Family get-togethers", "Talking or texting with someone", "Meeting new people", "Board or card games", "Hosting or going to a party", "A book club or discussion group", "Volunteering", "Visiting someone who's sick or lonely", "Saying \"I love you\" or expressing love", "Surprising someone with a favour", "Playing with animals or caring for pets"] },
        { id: "pe4", type: "checks", prompt: "Quiet and restful", options: ["Reading fiction or non-fiction", "Listening to music", "Watching a film, TV or stand-up comedy", "Early morning coffee or tea", "A bath, sauna or steam", "Lighting candles", "A nap", "Meditation", "Puzzles, crosswords, riddles", "A quiet evening, or a day with nothing to do", "Daydreaming", "Being alone"] },
        { id: "pe5", type: "checks", prompt: "Out and about", options: ["Museums, plays or concerts", "The library", "A fair, zoo or amusement park", "A café", "Thrift shopping or browsing", "Going for a drive", "Sightseeing or travelling", "A spectator sport", "Field trips or exploring somewhere new"] },
        { id: "pe6", type: "checks", prompt: "Thoughts and reflections", options: ["Thinking \"I did that pretty well\"", "Thinking \"I'm a person who can cope\"", "Thinking about my good qualities", "Thinking about a friend's good qualities", "Remembering beautiful scenery", "Remembering kind words and deeds of people I love", "Reflecting on how I've improved", "Thinking about happy childhood moments", "Planning a career, school or a future goal", "Practising or thinking about my faith"] },
        { id: "pe7", type: "checks", prompt: "Purpose and accomplishment", options: ["Completing a task", "Making a to-do list", "Saving money or paying down debt", "Learning something new or a language", "Conducting experiments or tinkering", "Fighting for a cause or taking part in activism", "Teaching someone", "Doing something spontaneous or new"] },
        { id: "pe8", type: "text", prompt: "Other things I enjoy:" }] },
    { h: "Schedule it",
      body: `<p>Pick one small thing a day. Plan it like an appointment. Afterwards, notice any enjoyment, even slight; low mood tends to discount it.</p>`,
      qs: [{ id: "pe9", type: "log", prompt: "Pleasant events log", fields: [{ k: "d", label: "Date", type: "date" }, { k: "a", label: "Activity", type: "text" }, { k: "b", label: "Mood before (0–10)", type: "number" }, { k: "e", label: "Enjoyment (0–10)", type: "number" }, { k: "n", label: "Notes", type: "textarea" }] }] }
  ],
  related: ["e-please", "b-accepts", "a-values", "c-needs"],
  sources: [capsSrc("Emotional Regulation: Pleasant Events List", "reproduced from Rathus & Miller (2015)"), RATHUS, LINEHAN,
    { cite: "Ekers, D., et al. (2014). Behavioural activation for depression: An update of meta-analysis of effectiveness and sub group analysis. PLoS ONE, 9(6), e100100.", find: "Open access at journals.plos.org. (Cited from memory.)" }],
  similar: [{ name: "Behavioural activation self-help (\"Back from the Bluez\")", where: "Centre for Clinical Interventions: cci.health.wa.gov.au" }, DBTSH]
},

/* ---------- Opposite action, with automatic appraisals ---------- */
{
  id: "b-opposite", theme: "B", cat: "worksheet", level: 2, ev: "moderate", mins: 25, format: "Therapy worksheet",
  title: "Opposite action and checking automatic appraisals",
  summary: "When an emotion doesn't fit the facts, or acting on it won't help in the long run, act opposite to its urge. Includes the appraisal and practice logs from the handouts.",
  adapted: { title: "Opposite Action; Opposite Action Practice Sheet; Identifying and Evaluating Automatic Appraisals", ...CAPS, note: "Three handouts combined. References to the centre's workshops are left out." },
  sections: [
    { h: "Every emotion has an urge",
      body: `<p>Use opposite action when the emotion (or how strong it is) <b>doesn't fit the facts</b>, or when acting on its urge <b>won't help in the long run</b>. Acting opposite to the urge can change the emotion itself.</p>
<table class="ref"><thead><tr><th>Emotion</th><th>Action urge</th><th>Opposite action</th></tr></thead><tbody>
<tr><td>Fear / anxiety</td><td>Run away, avoid</td><td>Approach; don't avoid</td></tr>
<tr><td>Anger</td><td>Attack</td><td>Gently avoid; be a little nice</td></tr>
<tr><td>Sadness</td><td>Withdraw, isolate</td><td>Get active</td></tr></tbody></table>
<p>Linehan's full version also covers shame, guilt, disgust, envy and jealousy.</p>`,
      qs: [{ id: "oa1", type: "grid", prompt: "Pick the opposite action:", explain: "Fear → approach; anger → gently avoid, be a little nice; sadness → get active.",
          rows: ["Sad, wanting to stay in bed all weekend", "Anxious about a party, wanting to cancel", "Furious at a sibling, wanting to send a cutting text"],
          cols: ["Approach", "Gently avoid, be a little nice", "Get active"], answers: [2, 0, 1] }] },
    { h: "Steps 1–2: name it, then check the facts",
      body: `<p>The handout's running example: fear when seeing a dog.</p><ol>
<li><b>Name the emotion and the trigger</b> (fear; seeing a dog).</li>
<li><b>Identify the automatic appraisal</b> (\"it's going to bite me\") and re-evaluate it: pull out any thinking traps (see <a href="#r-b-distortions">the ten traps</a>), then ask whether the emotion and its intensity fit the facts, or whether it's a false alarm.
<ul><li>If it <b>does</b> fit (the dog is close, off-lead, and known to be aggressive), forget opposite action: act on the urge and get away.</li>
<li>If it <b>doesn't</b> (the dog is a block away, on a lead, known to be friendly), go on to step 3.</li></ul></li></ol>`,
      qs: [{ id: "oa2", type: "mc", prompt: "The dog is close, off-lead and known to bite. What does the handout say to do?", options: ["Opposite action: approach it", "Act on the urge and get away; the fear fits the facts", "Ignore the fear"], answer: 1, explain: "Opposite action is only for emotions that don't fit the facts, or urges that won't help." },
        { id: "oa3", type: "log", prompt: "Automatic appraisals log", fields: [{ k: "s", label: "Situation / trigger", type: "text" }, { k: "a", label: "Automatic appraisal(s)", type: "textarea" }, { k: "e", label: "Emotion(s)", type: "text" }, { k: "t", label: "Thinking trap", type: "choice", options: TRAPS }, { k: "g", label: "Alternative appraisal", type: "textarea" }] }] },
    { h: "Step 3: will acting on the urge help?",
      body: `<p>Name the urge (run away, avoid), then weigh its consequences, short-term (ST) and long-term (LT). Watch for <b>\"short-term gain, long-term pain\"</b>: immediate relief from the feeling, but bad long-run results. Avoidance is the classic case: it calms fear now and keeps it alive later. If acting on the urge won't help, go to step 4.</p>`,
      qs: [{ id: "oa4", type: "text", prompt: "An urge of mine with short-term gain but long-term pain:" }] },
    { h: "Steps 4–6: act opposite, and keep going",
      body: `<ol start="4"><li>List actions that are <b>opposite</b> to the urge (ways to approach dogs).</li>
<li>Next time you're in the situation, try one and see what happens.</li>
<li>Keep doing it until the emotional reaction changes (no more fear or urge to run when you see most dogs).</li></ol>
<p>For fear, this is close to <b>exposure</b>, one of the best-supported treatments for anxiety. DBT adds that you should act opposite <i>all the way</i>: posture, face and thoughts too, not just behaviour. For strong phobias or trauma, gradual exposure with a therapist is safer.</p>`,
      qs: [{ id: "oa5", type: "log", prompt: "Opposite action practice", fields: [{ k: "s", label: "Situation / trigger", type: "text" }, { k: "t", label: "Thoughts / appraisals", type: "textarea" }, { k: "e", label: "Emotions", type: "text" }, { k: "u", label: "Action urges", type: "text" }, { k: "c", label: "Consequences (short and long-term)", type: "textarea" }, { k: "o", label: "Opposite actions", type: "textarea" }] }] }
  ],
  related: ["b-distortions", "b-thought-record", "b-stop", "c-anger"],
  sources: [capsSrc("Opposite Action; Opposite Action Practice Sheet; Identifying and Evaluating Automatic Appraisals"), LINEHAN,
    { cite: "Rizvi, S. L., & Linehan, M. M. (2005). The treatment of maladaptive shame in borderline personality disorder: A pilot study of \"opposite action\". Cognitive and Behavioral Practice, 12(4), 437–447.", find: "ScienceDirect. (Cited from memory.)" }],
  similar: [DBTSH, MWB, { name: "Exposure for anxiety, self-help modules", where: "Centre for Clinical Interventions: cci.health.wa.gov.au" }]
},

/* ---------- Self-compassion action plan ---------- */
{
  id: "c-action-plan", theme: "C", cat: "worksheet", level: 1, ev: "practice", mins: 5, format: "Self-care plan",
  title: "Self-compassion action plan",
  summary: "A one-page plan: something kind to say to yourself next time you're hurting, and a caring action you can take.",
  adapted: { title: "Self-Compassion Action Plan", by: "Counseling & Psych Services (CAPS), Campus Health, University of Arizona", where: "caps.arizona.edu; more tools at caps.arizona.edu/on-demand (as printed)" },
  sections: [
    { h: "Three steps",
      body: `<p>The handout describes self-compassion as being present, understanding and kind to yourself when you're in emotional pain, in three steps:</p><ol>
<li>Recognise and name that you're hurting.</li>
<li>Remind yourself the feeling is a shared human experience.</li>
<li>Choose to do something caring or soothing for yourself.</li></ol>
<p>These map onto Neff's mindfulness, common humanity and self-kindness (see <a href="#r-c-neff-lecture">the three components</a>).</p>`,
      qs: [{ id: "ap1", type: "text", prompt: "At least one thing that would help to say to myself next time I'm in emotional pain:" },
        { id: "ap2", type: "text", prompt: "At least one caring action I can take:" },
        { id: "ap3", type: "text", prompt: "Where I'll keep this so I see it (the handout says to practise at least once in the next day):" }] }
  ],
  related: ["c-break", "c-friend", "e-self-soothe", "c-neff-lecture"],
  sources: [{ cite: "Counseling & Psych Services, Campus Health, University of Arizona (n.d.). Self-Compassion Action Plan (handout). Original of this exercise.", find: "caps.arizona.edu (as printed; not checked)." }],
  similar: [{ name: "University of Arizona CAPS on-demand tools", where: "caps.arizona.edu/on-demand (as printed)" }, { name: "Self-compassion exercises", where: "self-compassion.org" }]
},

/* ---------- How would you treat a friend ---------- */
{
  id: "c-friend", theme: "C", cat: "worksheet", level: 1, ev: "practice", mins: 10, format: "Diary prompts",
  title: "How would you treat a friend?",
  summary: "Compare how you respond to a struggling friend with how you respond to yourself, then ask what would change if you treated yourself the same way.",
  adapted: { title: "Self-Compassion: How You Treat a Friend", by: "Longhorn Wellness Center, The University of Texas at Austin (Counseling and Mental Health Center & University Health Services)", where: "Printed handout. It says it's taken from Kristin Neff's Exercise 1 at self-compassion.org", note: "Written as a classroom activity; the facilitator steps are adapted for doing it alone, with optional sharing with a friend." },
  sections: [
    { h: "How you treat a friend",
      body: `<p>Think of times a close friend felt really bad about themselves or was struggling. How do you respond, especially when you're at your best? Write what you do, what you say, and your tone.</p>`,
      qs: [{ id: "fr1", type: "text", prompt: "What I do, what I say, and my tone with a struggling friend:" }] },
    { h: "How you treat yourself",
      body: `<p>Now think of times you felt bad about yourself or were struggling. How do you usually respond to yourself?</p>`,
      qs: [{ id: "fr2", type: "text", prompt: "What I do, what I say, and my tone with myself:" }] },
    { h: "Notice the difference",
      body: `<p>Did you notice a difference? If so, why? What factors or fears lead you to treat yourself and others so differently?</p>`,
      qs: [{ id: "fr3", type: "text", prompt: "Why I treat myself differently:" },
        { id: "fr4", type: "text", prompt: "How things might change if I responded to myself the way I respond to a close friend:" },
        { id: "fr5", type: "text", prompt: "Optional: what came up when I talked this over with someone I trust:" }] }
  ],
  related: ["c-neff-lecture", "c-break", "c-action-plan", "c-letter"],
  sources: [{ cite: "Longhorn Wellness Center, The University of Texas at Austin (n.d.). Self-Compassion: How You Treat a Friend (handout). Original of this exercise.", find: "Printed handout." },
    { cite: "Neff, K. (n.d.). Exercise 1: How would you treat a friend?", find: "self-compassion.org/exercise-1-treat-friend/ (as printed on the handout)." }],
  similar: [{ name: "Self-compassion exercises 1–8 (Neff)", where: "self-compassion.org" }]
}
);

/* Add the letter handout's prompts to the existing compassionate-letter exercise. */
const letter = window.LIB.find(r => r.id === "c-letter");
if (letter) {
  const at = letter.sections.findIndex(s => s.h === "Read it later");
  letter.sections.splice(at < 0 ? letter.sections.length : at, 0, {
    h: "Prompts for the letter",
    body: `<p>A printed version of this exercise (\"Exercise 4: Self-Compassionate Letter\", source unknown) adds that the letter should offer <b>support, not advice</b>: no shoulds or shouldn'ts. Things the kind person might write:</p><ul>
<li>Understanding of your suffering, your struggle, your efforts to change, and the pain of judging yourself harshly.</li>
<li>Understanding of the factors beyond your control that led you here.</li>
<li>A reminder that you're only human, and that everyone has strengths and weaknesses.</li>
<li>Unconditional support, love and acceptance.</li>
<li>A nudge back toward what is actually helpful to you.</li>
<li>Words of kindness to keep in mind as you face your difficulties.</li></ul>
<p>If the words won't come, that's okay; it takes time. Try what you'd say to a dear friend with the same issue. The intention to be kinder is what matters; habits follow.</p>`,
    qs: [{ id: "c5", type: "checks", prompt: "Which of these did my letter include?", options: ["Understanding of my struggle", "Factors beyond my control", "Common humanity", "Unconditional acceptance", "Refocusing on what helps", "Words to keep in mind"] }]
  });
  letter.related = [...new Set([...(letter.related || []), "c-friend", "c-motivate"])];
  letter.sources = [...(letter.sources || []), { cite: "Exercise 4: Self-Compassionate Letter (printed handout, p. 18 of an unidentified workbook).", find: "Printed handout; similar to Neff's Exercise 3 at self-compassion.org." }];
}
for (const [id, add] of [["e-sleep-tips", ["e-sleep-audit"]], ["e-tipp", ["e-crisis-kit", "e-square"]], ["b-stop", ["b-accepts", "b-opposite"]], ["e-breathing", ["e-square"]], ["c-break", ["c-action-plan", "c-friend"]]]) {
  const r = window.LIB.find(x => x.id === id);
  if (r) r.related = [...new Set([...(r.related || []), ...add])];
}
}
