/* Library, part 13: five uploaded PDFs.
   Seligman, Rashid & Parks (2006) "Positive Psychotherapy"; USC Roybal Institute, "Session 2: Problem-Solving Therapy";
   TCU IBR "Ideas for Better Communication" (Bartholomew & Simpson, 2005); UC Davis MIND Institute, "Evidence Based Treatment of ADHD";
   Lindgren (2021) "CBT for Adult ADHD" (UW PACC slides). All paraphrased; page and slide references are the sources' own. */
window.LIB = window.LIB || [];
{
/* ---------- shared bits ---------- */
const PPT = { title: "Positive Psychotherapy", by: "Martin E. P. Seligman, Tayyab Rashid & Acacia C. Parks (University of Pennsylvania)", year: "2006", where: "American Psychologist, 61(8), 774–788" };
const SPPT = { cite: "Seligman, M. E. P., Rashid, T., & Parks, A. C. (2006). Positive psychotherapy. American Psychologist, 61(8), 774–788. https://doi.org/10.1037/0003-066X.61.8.774", find: "Library databases (APA PsycArticles); author copies circulate online. Your uploaded PDF." };
const SPPT05 = { cite: "Seligman, M. E. P., Steen, T. A., Park, N., & Peterson, C. (2005). Positive psychology progress: Empirical validation of interventions. American Psychologist, 60(5), 410–421. (The web study summarised in the 2006 article.)", find: "Library databases" };
const PPTBOOK = { name: "Rashid, T., & Seligman, M. E. P. (2018). Positive Psychotherapy: Clinician Manual (the manual that grew out of this protocol)", where: "Oxford University Press; libraries" };
const VIA = { name: "VIA Survey of Character Strengths (the free successor to the VIA-IS the article uses)", where: "viacharacter.org" };
const PPTNOTE = `<p class="note small">The evidence here is early: two small pilot trials (40 and 32 completers) and one web experiment. The authors call their results "highly preliminary". Later meta-analyses of positive-psychology interventions generally find small-to-moderate benefits, smaller in better-controlled studies (from memory; check before relying on it).</p>`;

const PST = { title: "Session 2: Problem-Solving Therapy (caregiver workbook)", by: "USC Edward R. Roybal Institute on Aging & USC Suzanne Dworak-Peck School of Social Work", year: "n.d.", where: "USC Roybal Institute on Aging" };
const SPST = { cite: "USC Edward R. Roybal Institute on Aging. (n.d.). Session 2: Problem-Solving Therapy [caregiver workbook]. USC Suzanne Dworak-Peck School of Social Work. Draws on Philips & Brekke's PST workbook and Wan (2017), Body-Mind-Spirit handbook (University of Hong Kong).", find: "roybal.usc.edu. Your uploaded PDF." };
const NEZU = { name: "Nezu, A. M., Nezu, C. M., & D'Zurilla, T. J. (2013). Problem-Solving Therapy: A Treatment Manual", where: "Springer; libraries" };

const TCU = { title: "Ideas for Better Communication (TCU Mapping-Enhanced Counseling Manuals for Adaptive Treatment)", by: "Norma G. Bartholomew & D. Dwayne Simpson, Texas Institute of Behavioral Research at TCU", year: "2005", where: "ibr.tcu.edu (free PDF)" };
const STCU = { cite: "Bartholomew, N. G., & Simpson, D. D. (2005). Ideas for Better Communication: A collection of materials for leading counseling sessions on ways to improve relationships through communication. Texas Institute of Behavioral Research at TCU. © 2005 TCU IBR.", find: "ibr.tcu.edu (search 'Better Communication'). Your uploaded PDF." };
const TCUNOTE = `<p class="note small">Written for counselling groups in substance-use treatment, so some examples mention drugs and recovery. The skills are general. TCU permits copies for nonprofit education with credit; this is a paraphrase for personal study.</p>`;
const TCUMORE = { name: "Other TCU Mapping-Enhanced Counseling manuals (e.g. Straight Ahead: Transition Skills for Recovery; TCU Guide Maps)", where: "ibr.tcu.edu" };

const UCD = { title: "Evidence Based Treatment of ADHD", by: "UC Davis MIND Institute", year: "n.d. (web page, printed Dec 2026)", where: "health.ucdavis.edu/mind-institute/resources/understanding-adhd/adhd-treatment" };
const SUCD = { cite: "UC Davis MIND Institute. (n.d.). Evidence based treatment of ADHD. Retrieved December 2026.", find: "health.ucdavis.edu/mind-institute (Resources › Understanding ADHD). Your uploaded PDF." };
const LIN = { title: "Cognitive Behavioral Therapy (CBT) for Adult ADHD: Does ADHD Need Therapy?", by: "Kristen Lindgren, PhD, ABPP, University of Washington", year: "2021", where: "UW Psychiatry and Addictions Case Conference (UW PACC), 16 Sept 2021; slides © University of Washington" };
const SLIN = { cite: "Lindgren, K. (2021, September 16). Cognitive behavioral therapy (CBT) for adult ADHD: Does ADHD need therapy? [Slides]. UW Psychiatry and Addictions Case Conference, University of Washington.", find: "UW PACC / UW Psychiatry & Behavioral Sciences. Your uploaded PDF." };
const SAFREN = { cite: "Safren, S. A., Perlman, C. A., Sprich, S., & Otto, M. W. (2005; 2nd ed. 2017). Mastering Your Adult ADHD: A Cognitive-Behavioral Treatment Program (therapist guide and client workbook). Oxford University Press.", find: "Libraries; Oxford University Press (Treatments That Work series)" };
const SKNOUSE = { cite: "Knouse, L. E., Teller, J., & Brooks, M. A. (2017). Meta-analysis of cognitive-behavioral treatments for adult ADHD. Journal of Consulting and Clinical Psychology, 85(7), 737–750. (Cited by Lindgren with Cherkasova et al., 2020.)", find: "Library databases" };
const CHADD = { name: "CHADD (Children and Adults with ADHD): adult CBT and finding help", where: "chadd.org" };
const NOTDX = `<p class="note small"><b>Not a diagnosis.</b> Many things look like ADHD from the inside: anxiety, depression, trauma, poor sleep, substance use, thyroid and other medical problems, or plain overload. Only a proper assessment (a psychiatrist, psychologist or neuropsychologist, using history and others' reports) can tell them apart.</p>`;

window.LIB.push(

/* ================= Positive psychotherapy ================= */
{
  id: "f-ppt-guide", theme: "F", cat: "academic", level: 2, ev: "emerging", mins: 25, format: "Interactive lecture",
  title: "Positive psychotherapy: building pleasure, engagement and meaning (Seligman, Rashid & Parks, 2006)",
  summary: "The case for treating depression by building positive emotion, engagement and meaning rather than only reducing symptoms; the web experiment that picked the exercises; two small trials; and how the authors think it works.",
  adapted: { ...PPT, note: "Paraphrased reading guide. The article is an APA award address; figures are the article's own." },
  sections: [
    { h: "The idea",
      body: `${PPTNOTE}<p>Most therapy aims to remove what is wrong. Positive psychotherapy (PPT) asks whether <b>building what is right</b> can also treat depression: not only less sadness and anxiety, but more positive emotion, more engagement and more meaning. The authors place it in a line of earlier attempts: Fordyce's happiness programme, Fava's well-being therapy (based on Ryff's model of psychological well-being) and Frisch's quality-of-life therapy.</p>
<p>The theory splits happiness into <b>three lives</b> (pp. 775–776):</p><dl class="defs">
<dt>The pleasant life</dt><dd>Positive emotion about the past (gratitude, forgiveness), present (savouring, mindfulness) and future (hope, optimism).</dd>
<dt>The engaged life</dt><dd>Absorption and flow (Csikszentmihalyi), reached by using your <b>signature strengths</b> (Peterson & Seligman, 2004).</dd>
<dt>The meaningful life</dt><dd>Using those strengths in the service of something larger than yourself.</dd></dl>
<p>In 327 Penn students, depressed people scored lower on all three. Across other samples, engagement and meaning predicted life satisfaction (about r = .39 each) much more than pleasure did (about .18).</p>`,
      qs: [{ id: "pg1", type: "mc", prompt: "Which of the three 'lives' predicted life satisfaction least strongly in the data the authors cite?", options: ["Pleasure", "Engagement", "Meaning"], answer: 0, explain: "Pleasure correlated only about .18 with life satisfaction; engagement and meaning about .39 each." },
        { id: "pg2", type: "grid", prompt: "Where do I stand right now? (1 very little, 5 a lot)", rows: ["Pleasure", "Engagement", "Meaning"], cols: ["1", "2", "3", "4", "5"] }] },
    { h: "The web experiment",
      body: `<p>Before building a therapy, the team tested single exercises online (Seligman et al., 2005). About 600 people were randomly given one of five exercises or a placebo (writing about early memories each night for a week):</p>
<div class="scroll"><table class="stack"><thead><tr><th>Exercise</th><th>Effect</th><th>Try it</th></tr></thead><tbody>
<tr><td>Gratitude visit</td><td>Large drop in depression and rise in happiness, faded by about a month</td><td><a href="#r-f-ppt-letters">Letters</a></td></tr>
<tr><td>Three good things, each night for a week</td><td>Less depression, more happiness, lasting 6 months</td><td><a href="#r-e-ppt-blessings">Journal</a></td></tr>
<tr><td>Using signature strengths in a new way</td><td>Lasting 6 months</td><td><a href="#r-f-ppt-strengths">Strengths</a></td></tr>
<tr><td>Identifying strengths only</td><td>Short-lived</td><td><a href="#r-f-ppt-strengths">Strengths</a></td></tr>
<tr><td>"You at your best" story</td><td>Short-lived</td><td><a href="#r-f-ppt-strengths">Strengths</a></td></tr></tbody></table></div>
<p>People who kept doing the exercise on their own after the week benefited most. In a separate, <b>uncontrolled</b> sample of 50 severely depressed website users who did three good things, average depression scores roughly halved in about two weeks; without a control group, that number shows little.</p>`,
      qs: [{ id: "pg3", type: "mc", prompt: "Which exercise gave the biggest short-term boost but faded within about a month?", options: ["Three good things", "Gratitude visit", "Using strengths in a new way"], answer: 1, explain: "The gratitude visit had the largest immediate effect; three good things and strengths-use lasted six months." },
        { id: "pg4", type: "text", prompt: "Why might the people who kept going on their own have done best? What does that suggest for me?" }] },
    { h: "Two small trials",
      body: `<p><b>Study 1, group PPT for mild-to-moderate depression.</b> 40 Penn students were randomised to six weekly 2-hour group sessions or no treatment. The PPT group's depression (BDI) fell by about a point a week and stayed down a year later (about 15 → 7.6, against 14 → 11 in controls); life satisfaction rose. The exercises were: using your strengths, three good things, writing your own positive obituary or biography, a gratitude visit, active-constructive responding, and savouring.</p>
<p><b>Study 2, individual PPT for major depression.</b> Clients at the university counselling centre: 11 completed up to 14 sessions of PPT, 9 got treatment as usual (TAU), and 12 got TAU plus antidepressants (not randomised; matched). By strict joint criteria, <b>7 of 11 (64%)</b> PPT clients remitted, against 1 of 9 (11%) and 1 of 12 (8%). PPT also beat the others on the authors' own happiness measure, but not on life satisfaction.</p>
<p class="note small">Cautions the authors raise: tiny samples, one therapist (Rashid, a co-author) delivering all individual PPT, the medication group not randomised, and the happiness measure their own.</p>`,
      qs: [{ id: "pg5", type: "checks", prompt: "Which are real limits of Study 2? (tick all that apply)", options: ["Small samples", "One therapist, who was also an author", "The medication group was not randomised", "No follow-up of any kind was planned"] },
        { id: "pg6", type: "mc", prompt: "In Study 1, how long did the drop in depression last?", options: ["Until the end of the 6 weeks", "About 3 months", "At least a year"], answer: 2, explain: "Gains held at the 3-month, 6-month and 1-year follow-ups." }] },
    { h: "The 14-session plan, and why it might work",
      body: `<p>The individual protocol (Table 4) runs roughly in this order. Each links to its exercise in this hub:</p><ol>
<li>Orientation: how a lack of positive resources keeps depression going. Write a <a href="#r-f-ppt-strengths">positive introduction</a>.</li>
<li>Identify signature strengths (VIA survey).</li><li>Plan concrete uses of them; start a <a href="#r-e-ppt-blessings">blessings journal</a>.</li>
<li>Good versus bad memories: name the bitterness you're holding.</li><li><a href="#r-f-ppt-letters">Forgiveness letter</a> (needn't be sent).</li>
<li><a href="#r-f-ppt-letters">Gratitude letter and visit</a>.</li><li>Mid-therapy check.</li>
<li><a href="#r-b-ppt-doors">Satisficing instead of maximising</a>.</li><li><a href="#r-b-ppt-doors">Optimism: doors that closed and opened</a>.</li>
<li><a href="#r-e-ppt-savor">Active-constructive responding</a>, and a strengths date.</li><li>A family tree of strengths.</li>
<li><a href="#r-e-ppt-savor">Savouring</a>.</li><li><a href="#r-f-ppt-strengths">The gift of time</a>.</li><li>The full life: review.</li></ol>
<p><b>Mechanism (the authors' view):</b> human attention and memory lean toward the negative ("bad is stronger than good"), and depression exaggerates this. Exercises like three good things and the gratitude visit <b>retrain attention, memory and expectation</b>. Others work more through behaviour: using strengths at work brings more flow; responding well to others' good news improves relationships. PPT doesn't ignore troubles, but keeps strengths in the foreground so clients make "end-runs" around faults they know too well. Compare the <a href="#r-b-distortions">thinking-errors</a> approach of CBT, which the authors say can feel like a list of one's deficits.</p>`,
      qs: [{ id: "pg7", type: "text", prompt: "In my own words: how is PPT's route to feeling better different from challenging negative thoughts? Could the two work together?" },
        { id: "pg8", type: "choice", prompt: "Which exercise will I start with?", options: ["Three good things", "Positive introduction and strengths", "Gratitude letter", "Forgiveness letter", "Savouring", "Doors closed and opened"] }] }
  ],
  related: ["e-ppt-blessings", "f-ppt-strengths", "f-ppt-letters", "e-ppt-savor", "b-ppt-doors", "f-tombstone", "e-pleasant"],
  sources: [SPPT, SPPT05, { cite: "Peterson, C., & Seligman, M. E. P. (2004). Character Strengths and Virtues: A Handbook and Classification. Oxford University Press / APA.", find: "Libraries" }],
  similar: [PPTBOOK, VIA, { name: "Seligman, M. E. P. (2002). Authentic Happiness", where: "Libraries; authentichappiness.org (free questionnaires)" }]
},
{
  id: "e-ppt-blessings", theme: "E", cat: "worksheet", level: 1, ev: "moderate", mins: 5, format: "Daily log",
  title: "Three good things (blessings journal)",
  summary: "Each night, write three things that went well today and why. A five-minute habit that counters the mind's pull toward what went wrong.",
  adapted: { ...PPT, note: "The 'three good things' exercise (p. 776, Table 1 and Table 4, session 3), paraphrased." },
  sections: [
    { h: "How to do it",
      body: `<p>Before sleep, write down <b>three things that went well today, and why they went well</b>. Big or small: a good coffee counts. The "why" matters: it points attention at causes you can repeat, including your own part. In the 2005 web experiment, a week of this reduced depression and raised happiness for six months, most in people who kept it up.</p>
<p>Why at night? Depressed thinking ends the day replaying what went wrong and what's unfinished. This ends it on what went right. It also makes a calm wind-down; see the <a href="#r-e-sleep-audit">sleep audit</a>.</p>`,
      qs: [{ id: "bl1", type: "log", prompt: "Tonight's three good things", fields: [{ k: "d", label: "Date", type: "date" }, { k: "a", label: "1. What went well, and why", type: "textarea" }, { k: "b", label: "2. What went well, and why", type: "textarea" }, { k: "c", label: "3. What went well, and why", type: "textarea" }] }] },
    { h: "After a week",
      body: `<p>Read your entries back.</p>`,
      qs: [{ id: "bl2", type: "text", prompt: "Patterns: which people, activities or strengths of mine keep showing up?" },
        { id: "bl3", type: "scale", prompt: "How has my mood been this week, compared with before?", min: 1, max: 7, lo: "Much worse", hi: "Much better" }] }
  ],
  related: ["f-ppt-guide", "e-ppt-savor", "f-ppt-letters", "e-pleasant", "e-sleep-audit"],
  sources: [SPPT, SPPT05],
  similar: [{ name: "Greater Good in Action: 'Three Good Things'", where: "ggia.berkeley.edu" }, PPTBOOK]
},
{
  id: "f-ppt-strengths", theme: "F", cat: "worksheet", level: 1, ev: "emerging", mins: 30, format: "Diary prompts",
  title: "Positive introduction, signature strengths and the gift of time",
  summary: "Tell a short story of yourself at your best, name the strengths in it, use one in a new way each day, and give time in a way that calls on them.",
  adapted: { ...PPT, note: "PPT sessions 1–3, 10–11 and 13 (Table 4), paraphrased; prompts are mine." },
  sections: [
    { h: "Positive introduction",
      body: `<p>PPT opens not with your problems but with <b>a one-page (about 300-word) story of a time you were at your best</b>: a concrete event with a beginning, middle and end. It builds rapport and gives you evidence of your strengths before looking at anything else.</p>`,
      qs: [{ id: "st1", type: "text", prompt: "Me at my best: the story" },
        { id: "st2", type: "line", prompt: "Strengths that story shows (e.g. kindness, curiosity, perseverance, humour):" }] },
    { h: "Signature strengths",
      body: `<p>The article uses the VIA Inventory of Strengths: 24 character strengths grouped under six virtues. Your <b>signature strengths</b> are the top few that feel most like the real you, that you're energised (not drained) by using, and that you'd defend as "this is me". The free VIA survey (viacharacter.org) gives a ranking; your story above is another source.</p>`,
      qs: [{ id: "st3", type: "line", prompt: "My top five (from the survey or my own reckoning):" },
        { id: "st4", type: "log", prompt: "Use one signature strength in a new way each day for a week (the web experiment's version)", fields: [{ k: "d", label: "Date", type: "date" }, { k: "s", label: "Strength", type: "text" }, { k: "h", label: "New way I used it", type: "textarea" }, { k: "f", label: "How it felt", type: "text" }] }] },
    { h: "Strengths in love, family and service",
      body: `<p>Later sessions widen the lens: notice the signature strengths of someone close and plan time together that uses both of yours (session 10); sketch a "family tree" of strengths (session 11); and give <b>the gift of time</b>: something that takes real time and calls on your strengths, in service of something bigger than you, such as mentoring or community work (session 13). That last step is the "meaningful life". Compare <a href="#r-f-tombstone">the tombstone exercise</a>.</p>`,
      qs: [{ id: "st5", type: "text", prompt: "Someone close to me: their signature strengths, and an outing or project that would use theirs and mine:" },
        { id: "st6", type: "text", prompt: "A gift of time I could give in the next month, and which strength it uses:" }] }
  ],
  related: ["f-ppt-guide", "f-tombstone", "f-rs1-collage", "b-growth"],
  sources: [SPPT, SPPT05],
  similar: [VIA, PPTBOOK]
},
{
  id: "f-ppt-letters", theme: "F", cat: "worksheet", level: 2, ev: "emerging", mins: 40, format: "Diary prompts",
  title: "Gratitude letter and visit; forgiveness letter",
  summary: "Write and deliver a letter to someone you never properly thanked; separately, write (but needn't send) a letter about a hurt you're ready to let go of.",
  adapted: { ...PPT, note: "Gratitude visit (p. 776; Table 4, session 6) and forgiveness letter (Table 4, sessions 4–5), paraphrased." },
  sections: [
    { h: "Gratitude letter and visit",
      body: `<p>Think of someone, still alive, who did something important for you and whom you never properly thanked. Write a letter of about a page saying specifically what they did and how it affected your life. Then arrange to see them and <b>read it aloud</b> without saying why you're visiting. In the web experiment this gave the biggest immediate lift of any exercise, though it faded within about a month. Compare the gratitude note in <a href="#r-e-rs1-support">your support group</a>.</p>`,
      qs: [{ id: "lt1", type: "line", prompt: "Who:" },
        { id: "lt2", type: "text", prompt: "The letter:" },
        { id: "lt3", type: "text", prompt: "After the visit: what happened, and how we both felt" }] },
    { h: "Bitter memories, then a forgiveness letter",
      body: `<p>PPT names the role of bad memories in keeping depression going. First, write about memories you still feel angry or bitter about and what holding on to them costs you. Then, if and when you're ready, write a <b>forgiveness letter</b>: describe what happened and how it felt, and pledge to forgive, if forgiving is appropriate. <b>You need not send it.</b> Forgiving is not excusing, forgetting or reconciling; it is choosing to put down the anger for your own sake. Don't force it, and skip anything that reopens trauma without support. For self-directed hurt, see <a href="#r-c-letter">a compassionate letter</a>.</p>`,
      qs: [{ id: "lt4", type: "text", prompt: "A memory I'm still bitter about, and what holding on costs me:" },
        { id: "lt5", type: "text", prompt: "Forgiveness letter (not for sending, unless I choose to):" },
        { id: "lt6", type: "scale", prompt: "How much of the anger do I still carry, after writing?", min: 0, max: 10, lo: "None", hi: "All of it" }] }
  ],
  related: ["f-ppt-guide", "e-rs1-support", "c-letter", "c-anger"],
  sources: [SPPT, SPPT05, { cite: "Worthington, E. L. Jr. (2006). Forgiveness and Reconciliation: Theory and Application. Routledge. (Background on forgiveness as distinct from reconciliation; not cited in the article.)", find: "Libraries" }],
  similar: [{ name: "Greater Good in Action: 'Gratitude Letter'", where: "ggia.berkeley.edu" }, { name: "Everett Worthington's REACH forgiveness workbooks (free)", where: "evworthington-forgiveness.com" }]
},
{
  id: "b-ppt-doors", theme: "B", cat: "worksheet", level: 1, ev: "emerging", mins: 20, format: "Diary prompts",
  title: "Good enough, and doors that opened",
  summary: "Two PPT exercises about how you judge outcomes: satisficing instead of maximising, and noticing that when one door closed another opened.",
  adapted: { ...PPT, note: "Table 4, sessions 8 and 9, paraphrased; prompts are mine." },
  sections: [
    { h: "Satisficing, not maximising",
      body: `<p><b>Maximisers</b> search for the best possible option; <b>satisficers</b> settle on one that meets their standards. Maximising tends to bring more regret and less satisfaction, partly because of the <b>hedonic treadmill</b>: we quickly get used to gains and want more. PPT asks clients to make a personal plan for satisficing in more areas, putting effort into engagement rather than the hunt for the best.</p>`,
      qs: [{ id: "dr1", type: "checks", prompt: "Where do I maximise?", options: ["Shopping", "Work or study output", "Choosing where to eat or what to watch", "Relationships", "Appearance", "Plans and travel"] },
        { id: "dr2", type: "text", prompt: "My satisficing plan: in each area, what is 'good enough', and how will I stop searching once I've met it?" }] },
    { h: "Doors closed, doors opened",
      body: `<p>Recall a time you lost out at something important, when a big plan collapsed, or when someone rejected you. Then look for what that loss made room for. The point is not that every loss is secretly good, but that depressed thinking stops the story at the closed door.</p>`,
      qs: [{ id: "dr3", type: "log", prompt: "Three doors", fields: [{ k: "c", label: "Door that closed", type: "textarea" }, { k: "o", label: "Door that then opened", type: "textarea" }] },
        { id: "dr4", type: "text", prompt: "What made it hard to see the open door at the time? What helped me find it?" }] }
  ],
  related: ["f-ppt-guide", "b-distortions", "b-growth", "f-rs5-decisions"],
  sources: [SPPT, { cite: "Schwartz, B., Ward, A., Monterosso, J., Lyubomirsky, S., White, K., & Lehman, D. R. (2002). Maximizing versus satisficing: Happiness is a matter of choice. Journal of Personality and Social Psychology, 83(5), 1178–1197.", find: "Library databases" }],
  similar: [{ name: "Schwartz, B. (2004). The Paradox of Choice", where: "Libraries" }, PPTBOOK]
},
{
  id: "e-ppt-savor", theme: "E", cat: "worksheet", level: 1, ev: "emerging", mins: 20, format: "Therapy worksheet",
  title: "Savouring and active-constructive responding",
  summary: "Two ways to get more from good moments: savour your own on purpose, and respond to other people's good news in the way that strengthens relationships.",
  adapted: { ...PPT, note: "Table 1 and Table 4, sessions 10 and 12, paraphrased; the four-way table follows Gable et al. (2004), whom the article cites." },
  sections: [
    { h: "Savouring",
      body: `<p>Savouring is <b>noticing pleasure and deliberately making it last</b>. Because of the hedonic treadmill, pleasures we rush through fade fast. PPT asks clients to plan pleasant activities and then carry them out with savouring techniques, for example: slow down; share it with someone; take a mental photo or keep a souvenir; sharpen the senses by focusing on one at a time; let yourself be absorbed instead of commenting on it. See also <a href="#r-e-pleasant">pleasant events</a> and <a href="#r-b-observe">observing</a>.</p>`,
      qs: [{ id: "sv1", type: "log", prompt: "Savouring plan", fields: [{ k: "d", label: "Date", type: "date" }, { k: "a", label: "Pleasant activity", type: "text" }, { k: "t", label: "How I'll savour it", type: "choice", options: ["Slow down", "Share it", "Mental photo or souvenir", "One sense at a time", "Absorption"] }, { k: "r", label: "What I noticed", type: "textarea" }] }] },
    { h: "Responding to good news",
      body: `<p>How we react when someone shares good news matters more to a relationship than how we react to bad news (Gable et al., 2004). There are four ways to answer "I got the job!":</p>
<div class="scroll"><table class="stack"><thead><tr><th>Style</th><th>Example</th></tr></thead><tbody>
<tr><td><b>Active-constructive</b> (enthusiastic, curious)</td><td>"That's brilliant! How did you hear? What are you most looking forward to?"</td></tr>
<tr><td>Passive-constructive (quiet support)</td><td>"Oh, nice."</td></tr>
<tr><td>Active-destructive (finds the downside)</td><td>"Won't the commute be awful?"</td></tr>
<tr><td>Passive-destructive (ignores or changes the subject)</td><td>"Did you see what's for dinner?"</td></tr></tbody></table></div>
<p>Only the first strengthens the bond. It also helps the other person savour their good news.</p>`,
      qs: [{ id: "sv2", type: "mc", prompt: "A friend says they finished a marathon. \"Are your knees OK? That can't be good for you.\" Which style?", options: ["Active-constructive", "Passive-constructive", "Active-destructive", "Passive-destructive"], answer: 2, explain: "It engages actively but focuses on the downside." },
        { id: "sv3", type: "log", prompt: "Good-news log: practise active-constructive responses this week", fields: [{ k: "w", label: "Who and their news", type: "text" }, { k: "s", label: "How I responded", type: "choice", options: ["Active-constructive", "Passive-constructive", "Active-destructive", "Passive-destructive"] }, { k: "n", label: "What I could say next time", type: "textarea" }] }] }
  ],
  related: ["f-ppt-guide", "e-ppt-blessings", "e-pleasant", "b-observe", "b-tcu-roadblocks"],
  sources: [SPPT, { cite: "Gable, S. L., Reis, H. T., Impett, E. A., & Asher, E. R. (2004). What do you do when things go right? The intrapersonal and interpersonal benefits of sharing positive events. Journal of Personality and Social Psychology, 87(2), 228–245.", find: "Library databases" }, { cite: "Bryant, F. B., & Veroff, J. (2007). Savoring: A New Model of Positive Experience. Erlbaum. (Background on savouring techniques; not cited in the article.)", find: "Libraries" }],
  similar: [PPTBOOK, { name: "Greater Good in Action: 'Savor the Moment' and 'Capitalizing on Positive Events'", where: "ggia.berkeley.edu" }]
},

/* ================= Problem-solving therapy ================= */
{
  id: "b-pst-steps", theme: "B", cat: "worksheet", level: 1, ev: "moderate", mins: 40, format: "Therapy worksheet",
  title: "Problem-solving therapy: orientation, style and the seven steps",
  summary: "Notice whether you meet problems as threats or challenges and whether you avoid, rush or reason; swap self-defeating thoughts for workable ones; then take one real problem through seven steps from definition to review.",
  adapted: { ...PST, note: "Pages 2–14, paraphrased. Written for family caregivers of older adults; the steps are general. The workbook's 'Ten Hand Exercises' are left out: its claims that they treat heart disease, diabetes and other illnesses aren't supported by evidence." },
  sections: [
    { h: "Orientation and style",
      body: `<p>Problem-solving therapy (PST) is a cognitive-behavioural skills approach. The workbook notes evidence for it with depressed older adults and for easing caregivers' anxiety.</p>
<p>Your <b>orientation</b> is how you view problems. Positive: it's a challenge, not a threat; it can be solved; solving it takes steady effort and action; I can act. Negative: it's a big threat; I doubt I can solve it; I get upset and avoid it; my emotions take over.</p>
<p>Your <b>style</b> is how you tackle them: <b>avoidant</b> (put it off), <b>impulsive</b> (grab the first fix), or <b>rational</b> (make a plan, gather facts, name obstacles, set a realistic goal, weigh options). Tip: break a broad issue into a series of small, solvable problems.</p>`,
      qs: [{ id: "ps1", type: "choice", prompt: "My usual orientation:", options: ["Mostly positive", "Mixed", "Mostly negative"] },
        { id: "ps2", type: "choice", prompt: "My usual style:", options: ["Avoidant", "Impulsive", "Rational", "Depends on the problem"] },
        { id: "ps3", type: "line", prompt: "Someone I deal with often (e.g. someone I care for): their orientation and style:" }] },
    { h: "Self-defeating vs self-enhancing thoughts",
      body: `<p>Self-defeating thoughts make it hard to think straight about a problem; self-enhancing ones make a positive orientation easier. The aim is a realistic, workable replacement, not forced cheer. Example: "However hard I try, they never appreciate it" → "I'm doing a lot, and it's hard. I can ask for what I need and notice the small thanks." See also <a href="#r-b-distortions">thinking errors</a>.</p>`,
      qs: [{ id: "ps4", type: "log", prompt: "Rewrite (practice items from the workbook: 'I'm unwell today, why do I still have to look after you?'; 'I wonder if my family thinks I'm neglecting them')", fields: [{ k: "d", label: "Self-defeating thought", type: "textarea" }, { k: "e", label: "Self-enhancing replacement", type: "textarea" }] }] },
    { h: "Steps 1–2: define the problem and set a goal",
      body: `<p><b>1. Identify the problem</b>: a single event, a recurring one, or a deep issue. Ask who is involved, what happens that tells you it's a problem, when and where it happens most, and how you've tried to solve it. Separate what you can and can't control. If the answer is obvious, skip to step 6, but ask whether it's part of a bigger problem.</p>
<p><b>2. Set a goal</b> that is yours and meaningful to you; specific and stated as behaviour; realistic; breakable into steps; achievable in a time frame you accept; achieved by <b>your</b> action, not others'; and, for problems between people, agreed with the other person where possible.</p>`,
      qs: [{ id: "ps5", type: "text", prompt: "My problem: who, what, when, where, what I've tried. What's in my control and what isn't?" },
        { id: "ps6", type: "line", prompt: "My goal (specific, behavioural, my own action):" }] },
    { h: "Steps 3–5: brainstorm, weigh, choose",
      body: `<p><b>3. Brainstorm.</b> Quantity first; don't judge yet; the ideas should be yours. Stuck? Ask "What option <i>wouldn't</i> work?" or "What would a particular friend do?"</p>
<p><b>4. Weigh pros and cons</b> of each: time, money, who else is involved, short- versus long-term effects, benefits to you and others, and what resources you'd need.</p>
<p><b>5. Choose.</b> Don't rush. Count the pros; if still stuck, rank the options. Ask a professional when you need more information.</p>`,
      qs: [{ id: "ps7", type: "log", prompt: "Options", fields: [{ k: "o", label: "Option", type: "text" }, { k: "p", label: "Pros", type: "textarea" }, { k: "c", label: "Cons and resources needed", type: "textarea" }] },
        { id: "ps8", type: "line", prompt: "The option(s) I'll go with:" }] },
    { h: "Steps 6–7: plan, act, review",
      body: `<p><b>6. Action plan:</b> what you'll do, when, who's involved, likely barriers and how you'll get round them. If the plan stalls, go back to your other options. Compare the <a href="#r-c-action-plan">action plan</a> and <a href="#r-a-action-plan">change plan</a> worksheets.</p>
<p><b>7. Evaluate:</b> first, give yourself credit for the effort, whatever the result. Then: what worked, what didn't, and what next?</p>`,
      qs: [{ id: "ps9", type: "log", prompt: "Action plan", fields: [{ k: "w", label: "What I'll do", type: "textarea" }, { k: "d", label: "When", type: "date" }, { k: "p", label: "Who's involved", type: "text" }, { k: "b", label: "Barriers and how I'll handle them", type: "textarea" }] },
        { id: "ps10", type: "text", prompt: "Review: credit for effort; what worked; what didn't; next step" }] }
  ],
  related: ["e-pst-checkin", "b-distortions", "c-action-plan", "a-action-plan", "b-tcu-maps"],
  sources: [SPST, { cite: "Cuijpers, P., de Wit, L., Kleiboer, A., Karyotaki, E., & Ebert, D. D. (2018). Problem-solving therapy for adult depression: An updated meta-analysis. European Psychiatry, 48, 27–37. (Background on the evidence; not cited in the workbook.)", find: "Library databases" }],
  similar: [NEZU, { name: "Arean, Raue et al.: PST for late-life depression (PROTECT and related trials)", where: "Library databases" }]
},
{
  id: "e-pst-checkin", theme: "E", cat: "worksheet", level: 1, ev: "practice", mins: 5, format: "Check-in",
  title: "Two-week check-in: sleep, interest, guilt, energy, focus, appetite, mood",
  summary: "Seven 1–10 ratings to track every couple of weeks while you work on problems, so you can see whether things are moving.",
  adapted: { ...PST, note: "Check-in, p. 7. Reworded so that 10 is always the worst (the original flips the direction for interest and energy)." },
  sections: [
    { h: "Over the past two weeks",
      body: `<p>Rate each from <b>1 (no problem) to 10 (a big problem)</b>. If problem-solving is helping, some of these should start to ease. This is a progress tracker, not a screening test. If several stay high, or you have thoughts of suicide, talk to a doctor or counsellor; in the US, call or text 988.</p>`,
      qs: [{ id: "ci0", type: "log", prompt: "Check-in", fields: [{ k: "d", label: "Date", type: "date" }, { k: "s", label: "Sleep difficulty (1–10)", type: "number" }, { k: "i", label: "Loss of interest (1–10)", type: "number" }, { k: "g", label: "Guilt (1–10)", type: "number" }, { k: "e", label: "Low energy (1–10)", type: "number" }, { k: "c", label: "Trouble concentrating (1–10)", type: "number" }, { k: "a", label: "Appetite problems (1–10)", type: "number" }, { k: "m", label: "Low, anxious or distressed mood (1–10)", type: "number" }, { k: "n", label: "Notes", type: "textarea" }] }] }
  ],
  related: ["b-pst-steps", "e-sleep-audit", "e-food-mood", "e-crisis-kit"],
  sources: [SPST],
  similar: [{ name: "PHQ-9 (a validated depression questionnaire covering similar ground)", where: "phqscreeners.com (free)" }]
},

/* ================= TCU: Ideas for Better Communication ================= */
{
  id: "b-tcu-roadblocks", theme: "B", cat: "worksheet", level: 1, ev: "practice", mins: 20, format: "Therapy worksheet",
  title: "Five communication roadblocks, and a listening drill",
  summary: "The assumptions and habits that break conversations down (assuming people know what you mean or feel, poor listening, overreacting, a fuzzy 'no') and a three-minute listening exercise.",
  adapted: { ...TCU, note: "Part 1, 'Communication Roadblocks' (pp. 1–8), from the TCU manual Straight Ahead: Transition Skills for Recovery. Paraphrased." },
  sections: [
    { h: "Why messages break down",
      body: `${TCUNOTE}<p>Every message has a verbal part (words, expression, tone) and a nonverbal part (gestures, eye contact, posture). Breakdowns happen when a message isn't sent clearly or isn't fully received. Things that make it worse: alcohol or drugs, illness, lack of sleep, boredom or lack of interest, low self-esteem, anger and other strong feelings, distractions, and how we feel about the other person.</p>`,
      qs: [{ id: "rb1", type: "line", prompt: "My communication pet peeve:" },
        { id: "rb2", type: "line", prompt: "A bad habit of my own I'd like to break:" }] },
    { h: "The five roadblocks",
      body: `<dl class="defs">
<dt>1. We assume people know what we're talking about</dt><dd>Our ideas are clear to us, so we skip steps or use words others don't share. <b>Try:</b> watch for signs you weren't understood; be patient; say it another way.</dd>
<dt>2. We assume people know what we're feeling (or should)</dt><dd>"If they cared, they'd have known." No one reads minds, even people who love us. <b>Try:</b> say what you feel and need with an <a href="#r-c-rs4-no">I-statement</a>.</dd>
<dt>3. We don't listen well</dt><dd>Distracted by the TV, or by planning our reply; interrupting. Probably the biggest roadblock. <b>Try:</b> focus on their words, not your next line; catch yourself before interrupting; if you can't listen now, say so and offer a later time.</dd>
<dt>4. We overreact</dt><dd>Sarcasm, anger, or switching to debate when we disagree. <b>Try:</b> remember that listening isn't agreeing; stay calm, hear them out, then give your view with an I-statement.</dd>
<dt>5. We're not clear about saying "no"</dt><dd>Saying yes when we mean no, then resenting it or cancelling. <b>Try:</b> remember you have the right to say no; ask for time to think; find a way of declining you're comfortable with.</dd></dl>`,
      qs: [{ id: "rb3", type: "grid", prompt: "How often does each trip me up? (1 rarely, 3 often)", rows: ["Assuming they know what I mean", "Assuming they know what I feel", "Not listening", "Overreacting", "Fuzzy 'no'"], cols: ["1", "2", "3"] },
        { id: "rb4", type: "mc", prompt: "Which roadblock does 'She should have known I was upset' show?", options: ["Assuming people know what we mean", "Assuming people know what we feel", "Overreacting", "Not saying no"], answer: 1, explain: "It expects the other person to read our feelings without being told." },
        { id: "rb5", type: "text", prompt: "A recent conversation that went wrong: which roadblock, and what I could do differently" }] },
    { h: "Three-minute listening drill",
      body: `<p>With a partner: one talks for three minutes while the other only listens; then swap. Topics: how you met someone important to you; a hobby or talent you're proud of; the funniest thing that ever happened to you; your goals. Afterwards, discuss what showed you were being listened to, and what was hard about only listening. For deeper listening skills, see <a href="#r-a-oars-reflect">reflective listening</a>.</p>`,
      qs: [{ id: "rb6", type: "text", prompt: "After the drill: what signs of listening did I notice? What pulled my attention away when I was the listener?" }] }
  ],
  related: ["c-tcu-styles", "b-tcu-maps", "c-rs4-no", "a-oars-reflect", "e-ppt-savor"],
  sources: [STCU],
  similar: [TCUMORE, { name: "DBT interpersonal effectiveness skills (DEAR MAN, GIVE, FAST)", where: "Linehan, DBT Skills Training Handouts and Worksheets (2nd ed.)" }]
},
{
  id: "c-tcu-styles", theme: "C", cat: "worksheet", level: 1, ev: "practice", mins: 30, format: "Therapy worksheet",
  title: "Passive, aggressive, assertive: communication styles and role-plays",
  summary: "The three styles (too soft, too hard, just right), what each says to the world and what it costs, and ten everyday situations to answer in all three ways.",
  adapted: { ...TCU, note: "Part 3, 'Communication Styles' (pp. 14–23), adapted from Straight Ahead. Paraphrased; role-play situations reworded." },
  sections: [
    { h: "Three styles",
      body: `${TCUNOTE}<p>Communication isn't innate: we learn our style growing up, often without noticing. The useful skills are expressing thoughts, feelings and needs without blaming; listening; handling anger and conflict without wrecking the relationship; and taking criticism and compliments without overreacting. Underneath is an attitude of fairness: respect for your rights and theirs.</p>
<div class="scroll"><table class="stack"><thead><tr><th></th><th>Aggressive ("too hard")</th><th>Assertive ("just right")</th><th>Passive ("too soft")</th></tr></thead><tbody>
<tr><td>What it does</td><td>Expresses needs at others' expense</td><td>Expresses needs while respecting others</td><td>Hides or doesn't state needs</td></tr>
<tr><td>Message sent</td><td>"I matter; you don't."</td><td>"We both matter."</td><td>"I don't matter."</td></tr>
<tr><td>Signs</td><td>Sarcastic or threatening tone, yelling, glaring, finger-pointing, interrupting, blaming, name-calling, put-downs</td><td>Level, polite tone; expression matching words; eye contact; listening; "I feel / I think / I'd like"; no blaming</td><td>Hesitant tone, looking away, self-silencing, covering real feelings, self-blame, mumbling</td></tr>
<tr><td>Likely outcome</td><td>Less respect, people avoid you, guilt after outbursts, lower self-esteem, goals reached by hurting others</td><td>More respect, closer relationships, higher self-esteem, goals more often reached</td><td>Less respect, being used, resentment, lower self-esteem, goals rarely reached</td></tr></tbody></table></div>
<p>The manual adds that in recovery, both extremes are risky: aggression pushes supporters away, and passivity leaves you open to others' pressure.</p>`,
      qs: [{ id: "cs1", type: "mc", prompt: "\"It's fine that you wrecked my car, really.\" Which style?", options: ["Aggressive", "Assertive", "Passive"], answer: 2, explain: "It covers up what the speaker really feels." },
        { id: "cs2", type: "choice", prompt: "The style that comes most easily to me:", options: ["Passive", "Aggressive", "Assertive", "Depends who I'm with"] }] },
    { h: "Role-plays: one situation, three answers",
      body: `<p>Pick a situation. Write a passive answer, then an aggressive one, then an assertive one that keeps your goals, your rights and theirs in view. Notice how each feels.</p><ul>
<li>Choosing where to eat: "Where do you want to go tonight?"</li>
<li>A friend wants to borrow money: "Come on, lend me $10, you owe me."</li>
<li>Someone furious with you, swearing that they never want to see you again.</li>
<li>Someone offering you drugs: "It's really good stuff. You know you want it."</li>
<li>A partner home late: "Give me a break, I was just having fun."</li>
<li>Someone cuts in at the checkout: "Excuse me, I'm in a hurry."</li>
<li>A partner's unkind remark about your eating or weight.</li>
<li>A date who stood you up: "Sorry about last night, I forgot."</li>
<li>Someone trying to start a fight: "We can settle this outside."</li>
<li>A partner ignoring the budget: "I needed these shoes. The electric bill can wait."</li></ul>`,
      qs: [{ id: "cs3", type: "log", prompt: "Three answers", fields: [{ k: "s", label: "Situation", type: "text" }, { k: "p", label: "Passive", type: "textarea" }, { k: "a", label: "Aggressive", type: "textarea" }, { k: "x", label: "Assertive", type: "textarea" }, { k: "f", label: "How each felt", type: "textarea" }] },
        { id: "cs4", type: "text", prompt: "Why is it hard for me to be assertive? Which style is most common in my family, friends or partner, and what does it cost us?" }] },
    { h: "Assertiveness is a choice",
      body: `<p>People and situations influence which style we use, but they don't make us use it. The goal is a relationship where both sides feel like winners. Expect some people to react badly at first when you change how you communicate. More techniques: <a href="#r-c-rs4-toolkit">assertiveness toolkit</a> and <a href="#r-c-rs4-boundaries">boundaries</a>.</p>`,
      qs: [{ id: "cs5", type: "line", prompt: "One relationship where I'll practise being assertive this week:" }] }
  ],
  related: ["c-rs4-toolkit", "c-rs4-no", "c-rs4-boundaries", "b-rs5-styles", "b-tcu-roadblocks"],
  sources: [STCU],
  similar: [TCUMORE, { name: "Alberti, R., & Emmons, M. Your Perfect Right (classic assertiveness guide)", where: "Libraries" }]
},
{
  id: "d-tcu-repairs", theme: "D", cat: "worksheet", level: 2, ev: "practice", mins: 25, format: "Diary prompts",
  title: "Repairing relationships: making amends",
  summary: "Healthy relationships aren't free of conflict; they have partners who repair after it. Reflect on what you want to make amends for, to whom, and what you've already done.",
  adapted: { ...TCU, note: "Part 2, 'Repairing Relationships' (pp. 9–13), from Matrix Institute (UCLA) materials adapted by NDRI. Paraphrased." },
  sections: [
    { h: "Why repair",
      body: `${TCUNOTE}<p>We tend to imagine happy couples and families never argue. What solid relationships actually share is <b>a commitment to restore harmony after differences</b>: making repairs, and owning our part. Almost every culture has words and rituals for apology and amends. Substance use often damages relationships, which is why 12-step programmes include steps 8–10: list the people you harmed and become willing to make amends; make direct amends where possible, <b>except when doing so would injure them or others</b>; and keep taking inventory, admitting promptly when you're wrong. The manual notes this is good advice for anyone.</p>`,
      qs: [{ id: "rp1", type: "mc", prompt: "What does the manual say healthy relationships have in common?", options: ["They have few conflicts", "Both people commit to repairing after conflicts", "One person usually gives way"], answer: 1, explain: "Not an absence of problems, but a shared commitment to restore harmony afterwards." }] },
    { h: "Thinking about repairs",
      body: `<p>Take your time; you can come back to these.</p>`,
      qs: [{ id: "rp2", type: "text", prompt: "Past behaviours I want to make amends for:" },
        { id: "rp3", type: "text", prompt: "Which relationships suffered most from them?" },
        { id: "rp4", type: "text", prompt: "How I've already started making amends, and the next steps I'll take:" },
        { id: "rp5", type: "text", prompt: "How have my relationships benefited so far?" },
        { id: "rp6", type: "text", prompt: "My most important relationship: what would this person say is different about me now?" }] },
    { h: "Reflect",
      body: `<p>Amends are more than asking forgiveness: they are changed behaviour, and the other person's point of view counts. Some amends would do more harm than good; then the repair may be living differently rather than reopening the wound. Compare <a href="#r-f-ppt-letters">the forgiveness letter</a> (the other direction) and <a href="#r-d-t45-story">your own story of substance use</a>.</p>`,
      qs: [{ id: "rp7", type: "text", prompt: "What's the difference between making amends and asking for forgiveness? Any drawbacks I see to a particular amend?" },
        { id: "rp8", type: "text", prompt: "What do I know about myself that tells me I can make a sincere effort to repair?" }] }
  ],
  related: ["d-t45-story", "f-ppt-letters", "c-tcu-styles", "f-exist-ethics"],
  sources: [STCU, { cite: "Alcoholics Anonymous. (2001). Alcoholics Anonymous (4th ed.), the Twelve Steps (steps 8–10, quoted in the manual).", find: "aa.org (free online)" }],
  similar: [{ name: "Matrix Model intensive outpatient materials (source of this session)", where: "Matrix Institute on Addictions; SAMHSA store (search 'Matrix Model')" }, TCUMORE]
},
{
  id: "b-tcu-maps", theme: "B", cat: "worksheet", level: 1, ev: "emerging", mins: 25, format: "Therapy worksheet",
  title: "Guide maps for problems with people",
  summary: "Fill-in node-link maps that put a relationship problem on paper: your view, their view, an outsider's view and what you can do; an important person's influence on you; and an important conversation scripted turn by turn.",
  adapted: { ...TCU, note: "Part 4, 'Mapping Worksheets' (pp. 24–35), from TCU Guide Maps: A Resource for Counselors. Map layouts turned into fields." },
  sections: [
    { h: "Why a map?",
      body: `${TCUNOTE}<p>A <b>node-link map</b> puts ideas, feelings and actions in boxes joined by labelled arrows. Unlike a sentence, it can show several lines of thought at once, and feedback loops. <b>Guide maps</b> are pre-drawn templates you fill in. TCU's research programme (from 1989, funded by NIDA, mostly in methadone, probation and residential treatment) reports that maps make sessions more memorable and focused, help people with attention problems stay on task, build rapport and confidence, and go with fewer missed sessions and positive drug tests. Most of that research is by the method's own developers. The idea of mapping to learn also appears in <a href="#r-b-dun-map">the study-techniques map</a>.</p>`,
      qs: [{ id: "mp1", type: "mc", prompt: "What can a map show that a written paragraph struggles to?", options: ["Correct spelling", "Several connected ideas and loops at once", "Exact quotations"], answer: 1, explain: "Text is a linear string; a map can cluster related ideas and show parallel lines of thought and feedback loops." }] },
    { h: "Map 1: a problem with another person",
      body: `<p>Fill in each box. Then read the map from top to bottom.</p>`,
      qs: [{ id: "mp2", type: "log", prompt: "Solving problems with others", fields: [{ k: "o", label: "How would someone NOT involved describe it?", type: "textarea" }, { k: "y", label: "How I see it, and why", type: "textarea" }, { k: "t", label: "How they see it, and why", type: "textarea" }, { k: "f", label: "My thoughts and feelings", type: "textarea" }, { k: "a", label: "My actions", type: "textarea" }, { k: "c", label: "What I can do about it", type: "textarea" }] }] },
    { h: "Map 2: an important person in your life",
      body: `<p>Think of someone who matters to you, for better or worse.</p>`,
      qs: [{ id: "mp3", type: "log", prompt: "An important person", fields: [{ k: "n", label: "Name and relationship", type: "text" }, { k: "q", label: "Their good and best qualities", type: "textarea" }, { k: "s", label: "What we do and talk about together", type: "textarea" }, { k: "i", label: "How they affect me (positive / negative)", type: "textarea" }, { k: "m", label: "How I affect them (positive / negative)", type: "textarea" }, { k: "b", label: "How we can both be better off", type: "textarea" }] }] },
    { h: "Map 3: an important conversation",
      body: `<p>Pick a current issue you want to resolve. Script it as a chain: what you'll say, what they might say, your reply, and so on. Write how you'll say it, not only what. Use <a href="#r-c-tcu-styles">assertive</a> phrasing and I-statements.</p>`,
      qs: [{ id: "mp4", type: "log", prompt: "Turn by turn", fields: [{ k: "w", label: "Who speaks", type: "choice", options: ["Me", "Them"] }, { k: "s", label: "What, and how", type: "textarea" }] }] }
  ],
  related: ["b-tcu-roadblocks", "c-tcu-styles", "b-pst-steps", "b-dun-map", "b-rs5-conversation"],
  sources: [STCU, { cite: "Dansereau, D. F., & Simpson, D. D. (2009). A picture is worth a thousand words: The case for graphic representations. Professional Psychology: Research and Practice, 40(1), 104–110. (Overview of the mapping research; not in the manual.)", find: "Library databases" }, { cite: "Czuchry, M., Dansereau, D. F., Dees, S. D., & Simpson, D. D. (1995). The use of node-link mapping in drug abuse counseling: The role of attentional factors. Journal of Psychoactive Drugs, 27(2), 161–166.", find: "Library databases" }],
  similar: [TCUMORE, { name: "Dansereau et al. (1993). Mapping New Roads to Recovery (free counsellor manual)", where: "ibr.tcu.edu" }]
},

/* ================= ADHD ================= */
{
  id: "g-adhd-treatments", theme: "G", cat: "reference", level: 1, ev: "strong", mins: 8, format: "Reference sheet",
  title: "ADHD treatments, sorted by the evidence",
  summary: "UC Davis MIND Institute's guide to non-medication treatments for ADHD in children and adults: which have solid evidence, which are promising, and which are untested.",
  adapted: { ...UCD, note: "Paraphrased; tiers are the page's own. The page covers behavioural treatments only, not medication." },
  sections: [
    { h: "How behavioural treatment works",
      body: `<p>The page's rule: <b>use only treatments with published studies showing they work</b>. Behavioural approaches teach a person to monitor behaviour and reward what's wanted, from praise to privileges. Planned ignoring or removing a reward can reduce unwanted behaviour, but <b>only if rewards for good behaviour are given reliably too</b>.</p>`,
      qs: [{ id: "at1", type: "mc", prompt: "When is taking away a reward appropriate, according to the page?", options: ["Always, as the first step", "Only alongside consistent rewards for positive behaviour", "Never"], answer: 1, explain: "Planned ignoring or removing rewards should only be used when good behaviour is reliably rewarded." }] },
    { h: "The tiers",
      body: `<div class="scroll"><table class="stack"><thead><tr><th>Tier</th><th>Children and teens</th><th>Adults</th></tr></thead><tbody>
<tr><td><b>Evidence-based</b></td><td>Parent training: first-line for preschoolers, helpful later too (Cochrane review). Programmes: PCIT (ages 2–7; 1–2 visits a week for 3–4 months), Triple P (0–8; online version), Incredible Years (0–12; groups)</td><td><b>CBT</b>: the most common; trains mindfulness, self-awareness, goal-setting and organisation; needs some maturity; ADHD-specific programmes exist. <b>Mindfulness</b>: studies show better mood, quality of life and attention. <b>Exercise</b>: several studies show symptom improvements, though most have design flaws</td></tr>
<tr><td><b>Promising, limited research</b></td><td>Mindfulness; physical activity, yoga, tai chi (few small studies, not harmful); CBT for adolescents (variable results)</td><td>None separately listed (mindfulness and exercise are above)</td></tr>
<tr><td><b>Possible benefit, no formal research</b></td><td>Social-skills training (Cochrane review); family counselling; support groups</td><td>Couples or family counselling; ADHD coaching; support groups; professional organisers</td></tr></tbody></table></div>
<p class="note small">Note the page says CBT "does not work" for children with ADHD; for children, parent training comes first. Medication isn't covered here: for most adults, medication plus skills does better than either alone (see the <a href="#r-g-adhd-cbt">CBT guide</a>).</p>`,
      qs: [{ id: "at2", type: "mc", prompt: "First-line treatment for a preschooler with ADHD, per the page:", options: ["CBT", "Parent training", "ADHD coaching", "Social-skills training"], answer: 1, explain: "Parent training is first-line for preschoolers and helpful for older children too." },
        { id: "at3", type: "checks", prompt: "Which have I tried, or would consider?", options: ["CBT", "Mindfulness", "Regular exercise", "Coaching", "Support group", "Professional organiser"] }] },
    { h: "Where to look next",
      body: `<p>The page points to CHADD's adult CBT pages, ADDitude and PsychCentral articles on mindfulness for ADHD, and UCLA's free guided meditations (UCLA Mindful Awareness Research Center). In this hub: <a href="#r-g-adhd-cbt">CBT for adult ADHD</a>, <a href="#r-g-adhd-skills">skills practice</a>, <a href="#r-b-observe">observing</a> and <a href="#r-b-stop">STOP</a>.</p>`,
      qs: [{ id: "at4", type: "line", prompt: "One option I'll look into:" }] }
  ],
  related: ["g-adhd-cbt", "g-adhd-check", "g-adhd-skills", "b-observe"],
  sources: [SUCD, { cite: "Zwi, M., et al. (2011). Parent training interventions for ADHD in children aged 5 to 18 years. Cochrane Database of Systematic Reviews, CD003018. (Linked from the page.)", find: "cochranelibrary.com" }, { cite: "Storebø, O. J., et al. (2019). Social skills training for ADHD in children aged 5 to 18 years. Cochrane Database of Systematic Reviews, CD008223. (Linked from the page.)", find: "cochranelibrary.com" }],
  similar: [CHADD, { name: "UCLA Mindful Awareness Research Center: free guided meditations", where: "uclahealth.org/marc" }, { name: "Triple P; PCIT International; The Incredible Years", where: "triplep-parenting.com; pcit.org; incredibleyears.com" }]
},
{
  id: "g-adhd-cbt", theme: "G", cat: "academic", level: 2, ev: "moderate", mins: 20, format: "Interactive lecture",
  title: "CBT for adult ADHD: why skills still matter with medication (Lindgren, 2021)",
  summary: "What ADHD is and how adults are diagnosed, why medication often isn't enough, the Safren model of how core symptoms snowball into low mood, and what CBT for ADHD teaches and achieves.",
  adapted: { ...LIN, note: "Paraphrased from a case-conference slide deck; DSM-5 criteria summarised, not quoted." },
  sections: [
    { h: "What ADHD is",
      body: `<p>A <b>neurodevelopmental</b> condition marked by inattention, impulsivity and hyperactivity. Roughly 5% of children and 4–5% of adults have it (Polanczyk et al., 2007; Kessler et al., 2006).</p>
<p>DSM-5 diagnosis, summarised: adults need <b>at least 5 symptoms</b> in a category (inattention, or hyperactivity-impulsivity), lasting <b>6 months or more</b>; several symptoms present <b>before age 12</b>; in <b>two or more settings</b> (home, work, school, friends); clearly interfering with life; and not better explained by another condition. Diagnosis draws on the person's own account and on reports from family and school.</p>
<p>A quick clinical screen (Katzman et al., 2017): long-standing trouble with attention and distractibility? Present for 10–20 years? What were you like in class as a child? If yes: a screening questionnaire, referral for proper assessment, and a check for anxiety, depression, trauma, sleep problems and substance use. ${NOTDX}</p>`,
      qs: [{ id: "ac1", type: "mc", prompt: "Which is NOT part of the DSM-5 requirements for adults, as the slides summarise them?", options: ["Symptoms before age 12", "Symptoms in two or more settings", "At least 5 symptoms in a category", "A positive brain scan"], answer: 3, explain: "There's no scan; diagnosis rests on history, symptoms, settings, impairment and ruling out other explanations." },
        { id: "ac2", type: "number", prompt: "Roughly what percentage of adults have ADHD?", unit: "%", min: 0, max: 100 }] },
    { h: "Why medication isn't the whole answer",
      body: `<p>Stimulants help many people, but some don't respond, can't tolerate them, don't want them, or can't take them. <b>Up to half of adults improve by less than 30%</b> on medication alone (Wilens 2001; Castells 2011; Hazell 2011). And pills don't teach skills: adults with ADHD have often spent years without the organising and planning strategies others picked up, and have built up a history of setbacks.</p>`,
      qs: [{ id: "ac3", type: "checks", prompt: "Reasons the slides give for CBT:", options: ["Some people don't respond to medication", "Some can't tolerate it", "Some don't want it", "Medication is always harmful"] }] },
    { h: "The Safren model",
      body: `<p>Safren and colleagues (2005) explain how ADHD becomes more than attention trouble:</p><ol>
<li><b>Core impairments</b>: attention, inhibition, self-regulation.</li>
<li>→ <b>Failure to learn or use compensatory strategies</b>: organising, planning, managing procrastination, avoidance and distractibility.</li>
<li>→ A <b>history</b> of failure, underachievement and relationship problems.</li>
<li>→ <b>Negative thoughts and beliefs</b> ("I'll mess it up anyway").</li>
<li>→ <b>Mood problems</b>: depression, guilt, anxiety, anger.</li>
<li>→ <b>Functional impairment</b>, which loops back and makes everything worse.</li></ol>
<p>CBT can break the loop at several points: teach the missing strategies, and change the thoughts that drive avoidance. Compare <a href="#r-b-distortions">thinking errors</a> and <a href="#r-c-imposter">imposter feelings</a>.</p>`,
      qs: [{ id: "ac4", type: "mc", prompt: "In the model, what comes between the history of setbacks and the mood problems?", options: ["Core impairments", "Negative thoughts and beliefs", "Medication", "Compensatory strategies"], answer: 1, explain: "Repeated setbacks breed negative beliefs, which feed depression, guilt, anxiety and anger." },
        { id: "ac5", type: "text", prompt: "Whether or not I have ADHD: where in my own life do I see a loop like this?" }] },
    { h: "What CBT for ADHD looks like, and whether it works",
      body: `<p>It is <b>manualised</b> (e.g. Safren et al., <i>Mastering Your Adult ADHD</i>): time-limited, measured, and focused on education, behaviour change and unhelpful thoughts. Sessions are weekly, group or individual, with skills practice, homework, monitoring, and sometimes partners or family.</p>
<p><b>Skills taught:</b> behavioural (time management, organisation, planning; reducing avoidance and procrastination; sticking to medication) and cognitive (spotting and changing thoughts that worsen symptoms or mood).</p>
<p><b>Evidence</b> (Knouse et al., 2017; Cherkasova et al., 2020): CBT reduces core symptoms and improves day-to-day functioning. <b>Doing the homework predicts better outcomes.</b> Most trials compare medication with medication plus CBT; early data suggest people respond more and faster with both than with CBT alone. Lindgren's take-home: many adults with ADHD need more than medication; screening and referral matter; CBT works, best alongside medication but also without it.</p>`,
      qs: [{ id: "ac6", type: "mc", prompt: "What predicted better outcomes in CBT for adult ADHD?", options: ["Number of sessions attended", "Homework adherence", "Age at diagnosis"], answer: 1, explain: "Doing the between-session practice predicted better results." },
        { id: "ac7", type: "line", prompt: "One skill area I'd most like to strengthen:" }] }
  ],
  related: ["g-adhd-treatments", "g-adhd-check", "g-adhd-skills", "b-distortions", "c-imposter"],
  sources: [SLIN, SAFREN, SKNOUSE, { cite: "Katzman, M. A., Bilkey, T. S., Chokka, P. R., Fallu, A., & Klassen, L. J. (2017). Adult ADHD and comorbid disorders: Clinical implications of a dimensional approach. BMC Psychiatry, 17, 302.", find: "bmcpsychiatry.biomedcentral.com (open access)" }],
  similar: [CHADD, { name: "Solanto, M. V. (2011). Cognitive-Behavioral Therapy for Adult ADHD: Targeting Executive Dysfunction", where: "Guilford; libraries" }]
},
{
  id: "g-adhd-check", theme: "G", cat: "worksheet", level: 1, ev: "practice", mins: 15, format: "Self-reflection",
  title: "Should I ask about an ADHD assessment? A reflection",
  summary: "The three screening questions from Lindgren's slides and a plain-language look at the two symptom groups, to help you decide whether to raise it with a professional. Not a test.",
  adapted: { ...LIN, note: "Screening questions (Katzman et al., 2017) and DSM-5 symptom areas as summarised on the slides; item wording is mine." },
  sections: [
    { h: "Three questions",
      body: `${NOTDX}`,
      qs: [{ id: "ak1", type: "choice", prompt: "Have I had long-standing problems with attention and distractibility?", options: ["Yes", "Somewhat", "No"] },
        { id: "ak2", type: "choice", prompt: "Have they been there for most of the last 10–20 years (not just lately)?", options: ["Yes", "Somewhat", "No"] },
        { id: "ak3", type: "text", prompt: "What was I like in class as a child? (School reports or family memories help.)" }] },
    { h: "The two symptom areas",
      body: `<p>Rate how often each has been true for you over the last six months, and whether it was also true in childhood. These are plain-language versions of the areas the criteria cover; everyone has some of them some of the time. What matters is how many, how long, how early, how widely, and how much they get in the way.</p>`,
      qs: [{ id: "ak4", type: "grid", prompt: "Inattention (1 rarely, 3 often)", rows: ["Careless mistakes; missing details", "Hard to keep attention on tasks or reading", "Seem not to listen when spoken to", "Don't finish what I start", "Trouble organising tasks and things", "Avoid tasks that need long mental effort", "Lose things I need", "Easily pulled off task by distractions", "Forget everyday tasks and appointments"], cols: ["1", "2", "3"] },
        { id: "ak5", type: "grid", prompt: "Hyperactivity and impulsivity (1 rarely, 3 often)", rows: ["Fidget or squirm", "Leave my seat when I'm expected to stay", "Feel restless", "Can't do leisure activities quietly", "Feel 'on the go', driven", "Talk a lot", "Blurt out answers", "Hard to wait my turn", "Interrupt or act without thinking"], cols: ["1", "2", "3"] },
        { id: "ak6", type: "checks", prompt: "Settings where this causes real problems:", options: ["Work", "Study", "Home", "Relationships", "Money", "Driving"] }] },
    { h: "Other things it could be",
      body: `<p>The slides stress checking for <b>anxiety, depression, trauma, sleep problems and substance use</b>, which can mimic ADHD or come with it. Poor sleep alone can produce most of the inattention list: see the <a href="#r-e-sleep-audit">sleep audit</a>.</p>`,
      qs: [{ id: "ak7", type: "checks", prompt: "Which of these might be playing a part for me?", options: ["Anxiety", "Low mood", "Past trauma", "Poor sleep", "Alcohol or other substances", "Stress or overload", "None that I know of"] },
        { id: "ak8", type: "choice", prompt: "My next step:", options: ["Raise it with my doctor", "Ask for a referral for assessment", "Try a validated self-report screener first (e.g. the WHO ASRS)", "Work on sleep or stress first, then revisit", "Nothing for now"] }] }
  ],
  related: ["g-adhd-cbt", "g-adhd-treatments", "g-adhd-skills", "e-sleep-audit"],
  sources: [SLIN, { cite: "Kessler, R. C., et al. (2005). The World Health Organization Adult ADHD Self-Report Scale (ASRS): A short screening scale for use in the general population. Psychological Medicine, 35(2), 245–256.", find: "Library databases; the ASRS v1.1 form is free online" }, { cite: "American Psychiatric Association. (2013). Diagnostic and Statistical Manual of Mental Disorders (5th ed.). (Criteria as summarised in the slides.)", find: "Libraries" }],
  similar: [CHADD, { name: "NICE guideline NG87: ADHD diagnosis and management (UK)", where: "nice.org.uk" }]
},
{
  id: "g-adhd-skills", theme: "G", cat: "worksheet", level: 1, ev: "practice", mins: 20, format: "Therapy worksheet",
  title: "ADHD skills practice: plan the day, break it down, catch the avoidance thought",
  summary: "Practice in the skill areas CBT for adult ADHD targets: one calendar and one task list, breaking big tasks into first steps, and catching the thoughts behind procrastination. Useful with or without a diagnosis.",
  adapted: { ...LIN, note: "My own exercise, built on the skill areas the slides list (time management, organisation, planning, avoidance and procrastination, unhelpful thoughts). The techniques are common to CBT programmes for adult ADHD such as Safren et al.'s; see that manual for the full programme." },
  sections: [
    { h: "One calendar, one list, every day",
      body: `<p>Adult ADHD programmes usually start with a single system: <b>one calendar</b> for appointments and <b>one task list</b>, checked at the same time every day. Give each task a priority (A must today, B soon, C someday) and do the As first, not the easy Cs. Doing this daily matters more than which app or notebook you use: in the trials, homework adherence predicted outcomes.</p>`,
      qs: [{ id: "as1", type: "line", prompt: "My one calendar and one list (where they live):" },
        { id: "as2", type: "line", prompt: "The daily time and cue for checking them (e.g. with morning coffee):" },
        { id: "as3", type: "log", prompt: "Daily check", fields: [{ k: "d", label: "Date", type: "date" }, { k: "a", label: "A tasks", type: "textarea" }, { k: "b", label: "B tasks", type: "textarea" }, { k: "x", label: "Done?", type: "choice", options: ["All As", "Some", "None"] }] }] },
    { h: "Break it down",
      body: `<p>A big, vague task ("sort out taxes") invites avoidance. Break it into steps until the first one is so small and concrete you could start in the next five minutes ("find last year's return"). If a step still feels overwhelming, it's too big. Spacing work out also helps memory (<a href="#r-b-dun-spacing">spaced practice</a>).</p>`,
      qs: [{ id: "as4", type: "log", prompt: "Breakdown", fields: [{ k: "t", label: "Big task", type: "text" }, { k: "s", label: "Steps, smallest first", type: "textarea" }, { k: "f", label: "First 5-minute step, and when", type: "text" }] }] },
    { h: "Catch the avoidance thought",
      body: `<p>Procrastination is often driven by thoughts: "I'll do it when I feel like it"; "I work better under pressure"; "It has to be perfect, so I can't start"; "It'll only take five minutes, I'll do it later". In the Safren model, years of setbacks make these thoughts stickier. Write the thought, how believable it feels, and a more balanced one. More on this: <a href="#r-b-distortions">thinking errors</a>.</p>`,
      qs: [{ id: "as5", type: "log", prompt: "Avoidance thoughts", fields: [{ k: "t", label: "Task I'm putting off", type: "text" }, { k: "a", label: "The thought", type: "textarea" }, { k: "b", label: "A more balanced thought", type: "textarea" }, { k: "n", label: "Next small step", type: "text" }] },
        { id: "as6", type: "scale", prompt: "How well did this week's system work?", min: 1, max: 7, lo: "Not at all", hi: "Very well" }] }
  ],
  related: ["g-adhd-cbt", "g-adhd-treatments", "b-distortions", "b-dun-spacing", "b-pst-steps"],
  sources: [SLIN, SAFREN, SKNOUSE],
  similar: [CHADD, { name: "Ramsay, J. R., & Rostain, A. L. The Adult ADHD Tool Kit", where: "Routledge; libraries" }]
}
);

/* Point existing resources at these. */
for (const [id, add] of [["f-tombstone", ["f-ppt-strengths"]], ["e-pleasant", ["e-ppt-savor", "e-ppt-blessings"]], ["c-letter", ["f-ppt-letters"]], ["c-rs4-toolkit", ["c-tcu-styles"]], ["c-rs4-no", ["b-tcu-roadblocks"]], ["a-oars-reflect", ["b-tcu-roadblocks"]], ["d-t45-story", ["d-tcu-repairs"]], ["c-action-plan", ["b-pst-steps"]], ["b-distortions", ["b-pst-steps", "g-adhd-skills"]], ["b-dun-map", ["b-tcu-maps"]], ["e-sleep-audit", ["e-ppt-blessings", "g-adhd-check"]], ["e-rs1-support", ["f-ppt-letters"]], ["b-growth", ["g-adhd-skills"]]]) { const r = window.LIB.find(x => x.id === id); if (r) r.related = [...new Set([...(r.related || []), ...add])]; }
}
