/* Library, part 3: resources adapted from printed harm reduction handouts.
   Each is rewritten in our own words as an interactive exercise, credits its original in `adapted`,
   and notes where we corrected or localised the original. */
window.LIB = window.LIB || [];
{
const NHRC = { title: "My Harm Reduction Wellness Plan", by: "National Harm Reduction Coalition and Lighthouse Learning Collective", where: "harmreduction.org (search the title); the sheet also links to the Lighthouse Learning Collective toolkit" };
const DEEGAN = { title: "Harm Reduction Tips: Cannabis", by: "Pat Deegan PhD & Associates, LLC", year: 2021, where: "patdeegan.com. The sheet asks that you contact the author before reusing it" };
const INSIGHT = n => ({ title: `Check Tools ${n}`, by: "Insight: Centre for Alcohol and Other Drug Training and Workforce Development (Queensland Health)", year: 2024, where: "insight.qld.edu.au (free to download)" });
const MPC = { title: "Harm Reduction for Daily Weed Use: A DBT-Informed Stair-Step Approach", by: "Middle Path Counseling (blog post, July 30, 2025)", where: "Search the title to find the original post" };
const AUS = "The original is Australian: it lists triple zero (000) for emergencies and the National Alcohol and Other Drug Hotline, 1800 250 015. US equivalents are given here.";
const US_HELP = `<p class="note small"><b>Help in the US:</b> 911 for emergencies. SAMHSA National Helpline 1-800-662-4357 (free, confidential, 24/7). 988 Suicide &amp; Crisis Lifeline (call or text 988).</p>`;
const LRCUG = { cite: "Fischer, B., Russell, C., Sabioni, P., et al. (2017). Lower-Risk Cannabis Use Guidelines: A comprehensive update of evidence and recommendations. American Journal of Public Health, 107(8), e1–e12.", find: "Open access via PubMed Central; plain-language version from CAMH (camh.ca, search \"lower-risk cannabis use guidelines\")." };
const DSM = { cite: "American Psychiatric Association (2013). Diagnostic and Statistical Manual of Mental Disorders (5th ed.); text revision 2022 (DSM-5-TR). Criteria for substance use disorders and cannabis withdrawal.", find: "Libraries; psychiatry.org." };
const LINEHAN = { cite: "Linehan, M. M. (2015). DBT Skills Training Manual (2nd ed.) and DBT Skills Training Handouts and Worksheets. Guilford Press.", find: "Guilford Press; libraries." };
const MCKAY = { cite: "McKay, M., Wood, J. C., & Brantley, J. The Dialectical Behavior Therapy Skills Workbook (2nd ed., 2019). New Harbinger. (Recommended in the original post.)", find: "Bookshops and libraries." };

window.LIB.push(

/* ---------- National Harm Reduction Coalition + Lighthouse Learning Collective ---------- */
{
  id: "d-hr-plan", theme: "D", cat: "worksheet", level: 1, ev: "practice", mins: 20, format: "Therapy worksheet",
  title: "My harm reduction wellness plan",
  summary: "A one-page plan for your mental health, substance use and care needs: safer-use strategies, supports, safety contacts, warning signs and goals.",
  adapted: NHRC,
  sections: [
    { h: "What I use and how I stay safer",
      body: `<p>This plan is yours. It works whether you're using, cutting back or not using at all. Fill in only what's useful; everything stays in your private journal.</p>`,
      qs: [{ id: "u1", type: "text", prompt: "Substances I use (if any), how I use them, and what already helps lower the risks:" }] },
    { h: "Safer-use strategies",
      body: `<p>Tick what works for you and skip what doesn't. For overdose signs and naloxone steps, see <a href="#r-d-overdose">Opioid overdose: recognise and respond</a>.</p>`,
      qs: [{ id: "u2", type: "checks", prompt: "Safer use", options: [
        "I carry naloxone and know how to use it.",
        "I check my drugs with test strips or reagent kits.",
        "I start with a small amount.",
        "If I mix substances, I keep track of what I took and check for interactions.",
        "I use on a schedule so my use is more predictable.",
        "I make sure to drink water, rest and eat.",
        "I let someone know when I'm using, or use a never-use-alone hotline.",
        "I set a timer when I'm using.",
        "I use new supplies every time.",
        "I use sexual health tools such as PrEP, PEP, doxyPEP and condoms."] }] },
    { h: "Mental health and emotional support",
      body: `<p>Think about what helps you feel grounded or okay, and what you can reach for when things feel like too much. The <a href="#r-e-breathing">breathing pacer</a> and the <a href="#r-c-break">self-compassion break</a> are both quick options.</p>`,
      qs: [{ id: "u3", type: "checks", prompt: "Mental health supports I have", options: [
        "Grounding tools (deep breathing, music, etc.)", "Someone to talk to when I feel disconnected", "Journaling or tracking my mood",
        "Medication, therapy or other support, as I'm able", "A routine that keeps me on track"] },
        { id: "u4", type: "text", prompt: "Things that help me feel more grounded or emotionally okay:" },
        { id: "u5", type: "text", prompt: "When I feel overwhelmed or activated, I can try:" }] },
    { h: "Safety contacts",
      body: `<p>People you trust to reach out to if you need support or something goes wrong. These are saved privately; no one else using this page can see them.</p>`,
      qs: [{ id: "c1n", type: "line", prompt: "Contact 1: name" }, { id: "c1p", type: "line", prompt: "Contact 1: number" },
        { id: "c2n", type: "line", prompt: "Contact 2: name" }, { id: "c2p", type: "line", prompt: "Contact 2: number" }] },
    { h: "Warning signs and wellness goals",
      body: `<p>Knowing your early warning signs makes it easier to act before things get worse. Small, doable goals help balance them out.</p>`,
      qs: [{ id: "u6", type: "text", prompt: "Warning signs or triggers: how I know I might not be doing well:" },
        { id: "u7", type: "text", prompt: "Wellness goals: small things that help me feel balanced or joyful:" }] }
  ],
  related: ["d-overdose", "d-what-is", "e-breathing", "d-plan"],
  sources: [
    { cite: "National Harm Reduction Coalition & Lighthouse Learning Collective. My Harm Reduction Wellness Plan (worksheet). Original of this exercise.", find: "harmreduction.org (search the title)." },
    { cite: "Quick resources printed on the original sheet: SafeSpot overdose prevention hotline, 1-800-972-0590; LLC harm reduction toolkit (bit.ly/LLCToolkit2024); how to use naloxone, English/Spanish (bit.ly/LLCNaloxone); how to use fentanyl test strips, English/Spanish (bit.ly/LLCFTS); harm reduction resources near you (bit.ly/naloxonefinder).", find: "As printed on the worksheet; we haven't checked these short links." }
  ],
  similar: [
    { name: "National Harm Reduction Coalition resource library and trainings", where: "harmreduction.org" },
    { name: "Wellness Recovery Action Plan (WRAP), a widely used personal wellness planning approach", where: "wellnessrecoveryactionplan.com" }
  ]
},

/* ---------- Pat Deegan PhD & Associates ---------- */
{
  id: "d-cannabis-tips", theme: "D", cat: "worksheet", level: 1, ev: "moderate", mins: 15, format: "Checklist",
  title: "Cannabis: pick your harm reduction tips",
  summary: "Tips for lowering the risks of cannabis use, grouped by topic. Tick the ones you'd like to try, then write your own plan.",
  adapted: { ...DEEGAN, note: "Corrected a misprint in the original (\"TCH\" for THC). The tips are checked against Canada's Lower-Risk Cannabis Use Guidelines." },
  sections: [
    { h: "Why harm reduction for cannabis",
      body: `<p>Cannabis affects people differently, and like alcohol, use can become a problem. Risks differ from person to person: young people are more likely to have effects on thinking and memory because their brains are still developing, and for people taking psychiatric medications, cannabis can interact with those medications or make symptoms worse.</p>
<p>You don't have to want to quit for these tips to help. Using less, or using differently, can still prevent harm.</p>`,
      qs: [{ id: "t1", type: "mc", prompt: "Why might cannabis be riskier for young people?", options: ["Their brains are still developing", "They metabolise it faster", "It's more potent for them"], answer: 0, explain: "Brain development continues into the mid-20s; early, frequent use is linked to more harm." }] },
    { h: "Supply and strength",
      body: `<p>Where cannabis is legal, buying from a licensed dispensary lowers the risk of contamination compared with an unregulated source. Products differ a lot in their balance of <b>THC</b> (the part that makes you high) and <b>CBD</b> (which isn't intoxicating).</p>`,
      qs: [{ id: "t2", type: "checks", prompt: "Tips I'd like to try", options: [
        "Buy from a licensed dispensary rather than an unregulated seller, where that's legal for me.",
        "If I get paranoid or anxious, choose products with more CBD and less THC.",
        "Avoid synthetic cannabinoids (\"Spice\", \"K2\"): they're lab-made and can cause serious physical harm.",
        "Stick to products and sources I know, so I know how they affect me."] }] },
    { h: "How much and how often",
      body: `<p>Daily or near-daily use is linked to higher health and social risks than occasional use. Lower amounts and fewer use days are among the most effective ways to reduce harm.</p>`,
      qs: [{ id: "t3", type: "checks", prompt: "Tips I'd like to try", options: [
        "Pace myself: take smaller hits or use smaller amounts at a time.",
        "Learn the lowest dose that gives me the effect I want.",
        "Use occasionally rather than daily (for example once a week, socially, or only on weekends).",
        "Avoid combining cannabis with alcohol or other drugs."] }] },
    { h: "Protecting your lungs",
      body: `<p>THC is absorbed within seconds of inhaling. Holding smoke in doesn't make you much higher, but it does let more tar and cancer-causing substances into your lungs.</p>`,
      qs: [{ id: "t4", type: "mc", prompt: "What does holding in cannabis smoke mainly do?", options: ["Makes you much higher", "Increases exposure to tar and other harmful substances", "Reduces lung irritation"], answer: 1, explain: "THC is absorbed quickly, so breath-holding mostly adds exposure to harmful smoke." },
        { id: "t5", type: "checks", prompt: "Tips I'd like to try", options: [
          "Avoid deep inhaling and holding the smoke in.",
          "Choose edibles or other non-smoked forms instead of smoking (start small and wait: see the edible caution in the Yes/Maybe/No worksheet)."] }] },
    { h: "Higher-risk situations",
      body: `<p>Some people and situations carry more risk: starting young, a family history of psychosis or substance use disorders, and driving after use. Canada's Lower-Risk Cannabis Use Guidelines recommend waiting at least 6 hours after using before driving, and longer if you feel impaired.</p>`,
      qs: [{ id: "t6", type: "checks", prompt: "Tips I'd like to try", options: [
        "Delay use until early adulthood.",
        "If I have a family history of psychosis or substance use disorders, consider not using at all.",
        "Don't drive for at least 6 hours after using."] },
        { id: "t7", type: "text", prompt: "My plan for reducing risk:" }] }
  ],
  related: ["d-cannabis-safer", "d-cannabis-risks", "d-stair-step", "a-rulers"],
  sources: [
    { cite: "Deegan, P. (2021). Harm Reduction Tips: Cannabis (worksheet). Pat Deegan PhD & Associates, LLC. Original of this exercise.", find: "patdeegan.com. The worksheet asks that you contact the author before reusing it." },
    LRCUG
  ],
  similar: [
    { name: "Lower-Risk Cannabis Use Guidelines (plain-language brochure)", where: "CAMH: camh.ca" },
    { name: "CDC cannabis and public health pages", where: "cdc.gov/cannabis" }
  ]
},

/* ---------- Insight Check Tools 1–5 ---------- */
{
  id: "d-cannabis-checkin", theme: "D", cat: "worksheet", level: 1, ev: "practice", mins: 10, format: "Self-assessment",
  title: "Cannabis brief check-in",
  summary: "A short look at how, how often and when you use cannabis, and which way it's heading. It leads on to the other cannabis exercises.",
  adapted: { ...INSIGHT("1: Cannabis brief assessment") },
  sections: [
    { h: "Your use over the past 3 months",
      body: `<p>This isn't a full assessment. It's a way to get a clearer picture of your cannabis use, on your own or with a worker.</p>`,
      qs: [{ id: "k1", type: "number", prompt: "At what age did you first try cannabis?", unit: "years old", min: 5, max: 100 },
        { id: "k2", type: "grid", prompt: "Over the past 3 months, how often have you used…",
          rows: ["Dried plant (buds/head)", "Edibles (brownies, cookies, gummies)", "Cannabis oil (e.g. drops)", "Hash or hash oil", "Concentrates (shatter, wax) or other"],
          cols: ["Never", "Once or twice", "A few times a month", "Weekly", "Daily or almost daily"] },
        { id: "k3", type: "choice", prompt: "Is your cannabis prescribed by a doctor (medical cannabis)?", options: ["Yes", "Sometimes", "No"] },
        { id: "k4", type: "checks", prompt: "How do you use it? (tick all that apply)", options: ["Smoking (bongs, pipes, joints)", "Vaporising", "Eating or swallowing", "Some other way"] },
        { id: "k5", type: "line", prompt: "If you use in more than one way, which is most common?" }] },
    { h: "Your pattern",
      body: `<p>A bit more detail helps you spot patterns you might want to change.</p>`,
      qs: [{ id: "k6", type: "text", prompt: "Describe your pattern: roughly how much, when you first and last use in the day, whether it's spread through the day or one session, and (if prescribed) whether you use more or less than prescribed." },
        { id: "k7", type: "text", prompt: "Are there times, events, places or people that influence your use? (work vs. days off, certain people, caregiving, certain thoughts or feelings, special occasions)" }] },
    { h: "Which way is it heading?",
      body: `<p>Next steps, depending on what you want: explore your relationship with cannabis in <a href="#r-a-life-areas">How is substance use affecting your life?</a>; plan changes in <a href="#r-a-cutting-back">Thinking about cutting back or quitting</a>; or find safer ways to use in <a href="#r-d-cannabis-safer">Cannabis safer-use strategies</a>.</p>`,
      qs: [{ id: "k8", type: "choice", prompt: "Overall, would you say your cannabis use is…", options: ["Increasing", "Decreasing", "Staying roughly the same"] }] }
  ],
  related: ["a-life-areas", "a-cutting-back", "d-cannabis-safer", "d-unplanned-log"],
  sources: [
    { cite: "Insight (2024). Check Tool 1: Cannabis brief assessment. Queensland Health. Original of this exercise.", find: "insight.qld.edu.au, Check Tools (free)." },
    { cite: "WHO ASSIST Working Group (2002). The Alcohol, Smoking and Substance Involvement Screening Test (ASSIST). Addiction, 97(9), 1183–1194. (A validated screening tool that uses a similar 3-month frequency format.)", find: "Wiley Online Library; the ASSIST itself is free from who.int." }
  ],
  similar: [
    { name: "Cannabis Use Disorders Identification Test, Revised (CUDIT-R), a free 8-item validated screen", where: "Search \"CUDIT-R\"; Adamson et al. (2010), Drug and Alcohol Dependence" },
    { name: "Other Insight Check Tools (alcohol, stimulants and more)", where: "insight.qld.edu.au" }
  ]
},

{
  id: "a-life-areas", theme: "A", cat: "worksheet", level: 1, ev: "practice", mins: 15, format: "Exercise",
  title: "How is substance use affecting your life?",
  summary: "Go through the areas of your life one at a time (health, relationships, lifestyle, legal, community, place and culture) and note any concerns. A gentle way into change talk.",
  adapted: { ...INSIGHT("2: Understanding your substance use (part 1)") },
  sections: [
    { h: "Health, relationships, lifestyle, legal",
      body: `<p>This exercise explores your overall relationship with substances. In MI terms, noticing what matters to you, and what's getting in the way of it, is where motivation comes from. Leave any box blank that doesn't apply.</p>`,
      qs: [{ id: "l1", type: "text", prompt: "Physical, mental or emotional health? (illness, injury, poor sleep, eating, teeth and gums, feeling sad, worried, stressed, paranoid or ashamed)" },
        { id: "l2", type: "text", prompt: "Relationships or kinship? (loss of connection, worries with family, partners, friends or children, parenting)" },
        { id: "l3", type: "text", prompt: "Lifestyle? (work, school, money, housing, caregiving, chores, hobbies, goals)" },
        { id: "l4", type: "text", prompt: "Legal concerns? (police contact, debts or fines, court, driver's licence, custody arrangements, child protection or youth justice)" }] },
    { h: "Community, place and culture",
      body: `<p>The original was written in Australia, where connection to Country (the land a person and their people belong to) is central for Aboriginal and Torres Strait Islander peoples. For anyone, connection to place, community and culture can be affected by substance use.</p>`,
      qs: [{ id: "l5", type: "text", prompt: "Connection to your community, including religion or faith?" },
        { id: "l6", type: "text", prompt: "Connection to Country, or the place you're originally from?" },
        { id: "l7", type: "text", prompt: "Your culture, including cultural responsibilities?" },
        { id: "l8", type: "text", prompt: "Anything else? (embarrassing or harmful incidents: things you regret, fights, getting ripped off, passing out, losing your phone or wallet)" }] },
    { h: "Looking across your answers",
      body: `<p>Read back over what you wrote. Use the <a href="#r-a-rulers">importance ruler</a> if one area stands out.</p>`,
      qs: [{ id: "l9", type: "text", prompt: "Which area matters most to you right now, and why?" }] }
  ],
  related: ["d-cost-dependence", "a-where-at", "a-values", "a-rulers"],
  sources: [{ cite: "Insight (2024). Check Tool 2: Understanding your substance use. Queensland Health. Original of this exercise (questions 1–2).", find: "insight.qld.edu.au, Check Tools (free)." }],
  similar: [
    { name: "Drinker's Check-Up and other personalised-feedback tools from the MI tradition", where: "CASAA, University of New Mexico: casaa.unm.edu" },
    { name: "SAMHSA TIP 35, chapter on exploring the impact of use", where: "store.samhsa.gov" }
  ]
},

{
  id: "d-cost-dependence", theme: "D", cat: "worksheet", level: 1, ev: "practice", mins: 10, format: "Self-assessment",
  title: "Cost and dependence check",
  summary: "Work out what substances cost you over a year, then check for common signs of dependence. A screening prompt, not a diagnosis.",
  adapted: { ...INSIGHT("2: Understanding your substance use (part 2)") },
  sections: [
    { h: "What does it cost?",
      body: `<p>Average it out: include heavy sessions or big nights spread across the week, and times you pay for others.</p>`,
      qs: [{ id: "m1", type: "spend", prompt: "Roughly how much do you spend on substances in an average week?" },
        { id: "m2", type: "choice", prompt: "After buying substances, do you have enough left for daily expenses (food, rent, transport, bills)?", options: ["Always", "Mostly", "Sometimes", "Rarely", "Never"] },
        { id: "m3", type: "text", prompt: "Is there anything else you'd like to spend this money on?" }] },
    { h: "Signs of dependence",
      body: `<p>The questions below match several of the criteria clinicians use for substance use disorder (craving, tolerance, unsuccessful attempts to cut down, and falling behind on responsibilities). Ticking some of them, or using soon after waking, <i>can</i> be a sign of dependence. It isn't a diagnosis; a health professional can help you make sense of it.</p>`,
      qs: [{ id: "m4", type: "checks", prompt: "Over the past 3 months, have you… (tick all that apply)", options: [
        "Had cravings or urges to drink or use?", "Felt anxious or worried if you didn't have it?", "Needed more to get the same effect?",
        "Tried to cut back or stop but couldn't?", "Not managed to do what was expected of you at home, school or work because of your use?"] },
        { id: "m5", type: "line", prompt: "How soon after waking up do you first drink or use?" },
        { id: "m6", type: "mc", prompt: "\"Needing more to get the same effect\" is called…", options: ["Withdrawal", "Tolerance", "Craving"], answer: 1, explain: "Tolerance: the same amount has less effect over time." }] }
  ],
  related: ["a-life-areas", "a-where-at", "a-cutting-back"],
  sources: [
    { cite: "Insight (2024). Check Tool 2: Understanding your substance use. Queensland Health. Original of this exercise (questions 3–4).", find: "insight.qld.edu.au, Check Tools (free)." },
    DSM
  ],
  similar: [
    { name: "AUDIT (alcohol) and CUDIT-R (cannabis) validated screens", where: "who.int (AUDIT); search \"CUDIT-R\"" },
    { name: "NIAAA Rethinking Drinking: cost and drink calculators", where: "rethinkingdrinking.niaaa.nih.gov" }
  ]
},

{
  id: "a-where-at", theme: "A", cat: "worksheet", level: 1, ev: "practice", mins: 10, format: "Exercise",
  title: "Where are things at for you right now?",
  summary: "Rate how worried and how confident you feel, say what you'd like to do next, and name someone you could talk to.",
  adapted: { ...INSIGHT("2: Understanding your substance use (part 3)") },
  sections: [
    { h: "Worry and readiness",
      body: `<p>These two ratings work like MI's <a href="#r-a-rulers">importance and confidence rulers</a>: there's no right number, and the follow-up questions matter more than the score.</p>`,
      qs: [{ id: "w1", type: "scale", prompt: "How worried are you about your substance use?", min: 1, max: 5, lo: "Not worried at all", hi: "Very worried" },
        { id: "w2", type: "choice", prompt: "Would you like to cut back or quit one or more substances?", options: ["Yes", "Unsure", "No"] },
        { id: "w3", type: "line", prompt: "Which substance(s)?" },
        { id: "w4", type: "scale", prompt: "If you're thinking about cutting back or quitting, how confident are you that you can?", min: 1, max: 5, lo: "Not confident", hi: "Very confident" },
        { id: "w5", type: "text", prompt: "Do you have any worries about what would happen if you cut back or stopped?" }] },
    { h: "Where to from here?",
      body: `<p>Some options: <a href="#r-d-cannabis-safer">ways to stay safer</a>, <a href="#r-a-cutting-back">ways to cut back or quit</a>, or both.</p>`,
      qs: [{ id: "w6", type: "checks", prompt: "I'd like to… (tick any)", options: ["Look at ways to stay safer", "Look at ways to cut back or quit", "Both", "Think about another substance", "Leave it for now and check in again later"] },
        { id: "w7", type: "line", prompt: "Someone else I could talk to about my substance use (name or service):" }] }
  ],
  related: ["a-rulers", "a-cutting-back", "d-cannabis-safer"],
  sources: [{ cite: "Insight (2024). Check Tool 2: Understanding your substance use. Queensland Health. Original of this exercise (questions 5–7).", find: "insight.qld.edu.au, Check Tools (free)." }],
  similar: [{ name: "Readiness rulers and MI handouts", where: "casaa.unm.edu; motivationalinterviewing.org" }]
},

{
  id: "a-cutting-back", theme: "A", cat: "worksheet", level: 2, ev: "practice", mins: 15, format: "Therapy worksheet",
  title: "Thinking about cutting back or quitting",
  summary: "Name the change, your reasons, your supports, what might get in the way and what will help, plus the safety facts about withdrawal.",
  adapted: { ...INSIGHT("3: Thinking about cutting back or quitting?"), note: AUS },
  sections: [
    { h: "Your plan",
      body: `<p>Writing down your own reasons is a form of change talk (see <a href="#r-a-mi-basics">MI at a glance</a>), and it makes a plan easier to stick to.</p>`,
      qs: [{ id: "x1", type: "text", prompt: "What would you like to change about your substance use?" },
        { id: "x2", type: "text", prompt: "You're making this change because…" },
        { id: "x3", type: "text", prompt: "People who could support you (family, friends and professionals):" },
        { id: "x4", type: "text", prompt: "Things that might make it hard to reach your goal:" },
        { id: "x5", type: "text", prompt: "Strategies to help (e.g. avoiding people, places or things linked to using; putting money somewhere harder to reach; tracking cravings and unplanned use on your phone; reconnecting with people who don't use):" }] },
    { h: "Withdrawal: what to know",
      body: `<p>Cutting back is easy for some people and hard for others. Withdrawal symptoms can include trouble concentrating, irritability, anxiety, feeling sick, and cravings.</p>
<p><b>Stopping suddenly after daily or heavy use of some substances, especially alcohol and benzodiazepines, can cause seizures and other serious medical problems.</b> In those cases, reduce gradually with a medical professional, who may prescribe withdrawal medication. For opioids, effective long-term medications such as methadone and buprenorphine are available.</p>
<p>If you notice a sudden or big change in mood, or see, hear or feel things that aren't there while withdrawing, get help right away: call 911 or go to the nearest emergency department.</p>${US_HELP}`,
      qs: [{ id: "x6", type: "mc", prompt: "Stopping suddenly after heavy daily use of which substances can cause seizures?", options: ["Cannabis and caffeine", "Alcohol and benzodiazepines", "Nicotine and cannabis"], answer: 1, explain: "Alcohol and benzodiazepine withdrawal can be dangerous; reduce with medical help." }] }
  ],
  related: ["a-where-at", "e-cravings", "b-urge-surfing", "d-stair-step"],
  sources: [
    { cite: "Insight (2024). Check Tool 3: Thinking about cutting back or quitting? Queensland Health. Original of this exercise.", find: "insight.qld.edu.au, Check Tools (free)." },
    { cite: "SAMHSA (2015). TIP 45: Detoxification and Substance Abuse Treatment.", find: "store.samhsa.gov (free)." }
  ],
  similar: [
    { name: "FindTreatment.gov (US treatment locator)", where: "findtreatment.gov" },
    { name: "SMART Recovery tools (change plan, cost-benefit analysis)", where: "smartrecovery.org" }
  ]
},

{
  id: "e-cravings", theme: "E", cat: "selfcare", level: 1, ev: "practice", mins: 8, format: "Self-care plan",
  title: "Getting through cravings: the 3 Ds and HALTS",
  summary: "Cravings rise, peak and pass. Three quick moves (delay, distract, deep breathing), plus a HALTS check for what's behind the urge.",
  adapted: { ...INSIGHT("3: Looking after yourself during cravings"), note: AUS },
  sections: [
    { h: "Cravings pass",
      body: `<p>A craving is a strong urge to use. It can show up in the body (a taste in your mouth, a tight chest, a knot in your stomach) or as strong emotion or racing thoughts. Cravings are a normal part of changing substance use. They don't last forever, and they tend to weaken over time when they aren't acted on.</p>`,
      qs: [] },
    { h: "The 3 Ds",
      body: `<ul><li><b>Delay:</b> put off the decision for 5 minutes, then 30. Often the craving passes on its own.</li>
<li><b>Distract:</b> delaying is easier when you're busy. Play a game, eat something, go for a walk, put on music or a show.</li>
<li><b>Deep breathing:</b> slow breathing can help you stay calm. Try the <a href="#r-e-breathing">breathing pacer</a>.</li></ul>`,
      qs: [{ id: "h1", type: "text", prompt: "My go-to distractions (list a few you can do anywhere):" }] },
    { h: "HALTS: what's behind the urge?",
      body: `<p>Cravings are more likely when you're <b>H</b>ungry or thirsty, <b>A</b>ngry, <b>L</b>onely, <b>T</b>ired, or <b>S</b>ad, stressed or sick. Look after those needs where you can.</p>`,
      qs: [{ id: "h2", type: "checks", prompt: "Right now, am I…", options: ["Hungry or thirsty?", "Angry?", "Lonely?", "Tired?", "Sad, stressed or sick?"] },
        { id: "h3", type: "text", prompt: "One thing I can do about it:" }] },
    { h: "Keep your reasons close",
      body: `<p>Each time you get through a craving you build skill and confidence. Ask yourself: what did I learn from coping with that one? Keep reminders of why you're making a change (photos, a screensaver, a message to yourself), and celebrate wins of any size.</p>${US_HELP}`,
      qs: [{ id: "h4", type: "text", prompt: "A reminder of my reasons, in my own words:" },
        { id: "h5", type: "text", prompt: "Something I've done recently that's worth celebrating:" }] }
  ],
  related: ["b-urge-surfing", "e-breathing", "e-replace", "a-cutting-back"],
  sources: [{ cite: "Insight (2024). Check Tool 3: Looking after yourself during cravings. Queensland Health. Original of this exercise.", find: "insight.qld.edu.au, Check Tools (free)." }],
  similar: [{ name: "SAMHSA's National Helpline and recovery resources", where: "samhsa.gov/find-help" }, { name: "SMART Recovery's urge-coping tools (DEADS)", where: "smartrecovery.org" }]
},

{
  id: "b-urge-surfing", theme: "B", cat: "worksheet", level: 2, ev: "moderate", mins: 10, format: "Guided exercise",
  title: "Urge surfing",
  summary: "Instead of fighting a craving, watch it rise, peak and fall like a wave. A mindfulness skill from relapse prevention research.",
  adapted: { ...INSIGHT("3: Looking after yourself during cravings") },
  sections: [
    { h: "Where it comes from",
      body: `<p>Urge surfing was described by G. Alan Marlatt as part of relapse prevention, and is a core practice in mindfulness-based relapse prevention (MBRP). In a randomised trial, MBRP and standard relapse prevention both reduced relapse compared with usual treatment, and MBRP showed benefits on drug use and heavy drinking at 12 months (Bowen et al., 2014).</p>
<p>It's a metacognitive skill: you relate to the urge as a passing event rather than an order.</p>`,
      qs: [{ id: "s0", type: "mc", prompt: "In urge surfing, you…", options: ["Fight the craving until it goes", "Observe the craving without acting on it", "Give in a little to take the edge off"], answer: 1, explain: "You stay with the sensation and let it pass." }] },
    { h: "Surf the urge",
      body: `<ol><li>Notice where you feel the craving (mouth, chest, stomach). Name it: \"This is a craving, and it will pass.\"</li>
<li>Notice your breath going in and out. Eyes open or closed, whichever is comfortable.</li>
<li>Picture the craving as a wave: it starts small, builds to a peak, then breaks and flows away.</li>
<li>Imagine riding it the way a surfer rides a wave.</li>
<li>Keep going until the intensity passes.</li></ol>`,
      qs: [{ id: "s1", type: "scale", prompt: "Craving strength before", min: 0, max: 10, lo: "None", hi: "Overwhelming" },
        { id: "s2", type: "text", prompt: "Where did I feel it, and how did it change?" },
        { id: "s3", type: "scale", prompt: "Craving strength after", min: 0, max: 10, lo: "None", hi: "Overwhelming" },
        { id: "s4", type: "text", prompt: "What did I learn that will help next time?" }] }
  ],
  related: ["e-cravings", "b-journal", "b-worry-time", "b-observe"],
  sources: [
    { cite: "Insight (2024). Check Tool 3: Looking after yourself during cravings (urge surfing steps). Queensland Health.", find: "insight.qld.edu.au, Check Tools (free)." },
    { cite: "Bowen, S., Witkiewitz, K., Clifasefi, S. L., et al. (2014). Relative efficacy of mindfulness-based relapse prevention, standard relapse prevention, and treatment as usual for substance use disorders: A randomized clinical trial. JAMA Psychiatry, 71(5), 547–556.", find: "jamanetwork.com; PubMed Central." },
    { cite: "Bowen, S., Chawla, N., & Marlatt, G. A. (2011). Mindfulness-Based Relapse Prevention for Addictive Behaviors: A Clinician's Guide. Guilford Press.", find: "Guilford Press; libraries." }
  ],
  similar: [{ name: "MBRP guided practices, including urge surfing audio", where: "mindfulrp.com" }]
},

{
  id: "d-cannabis-safer", theme: "D", cat: "worksheet", level: 2, ev: "moderate", mins: 12, format: "Checklist",
  title: "Cannabis safer-use strategies: yes, maybe or no",
  summary: "Key facts about THC, CBD and synthetic cannabis, then two sets of strategies to sort into yes, maybe and no, including ones for people who smoke.",
  adapted: { ...INSIGHT("4: Cannabis: ways to reduce harms (part 1)"), note: "Adds a note on how long edibles can take to work." },
  sections: [
    { h: "Key things to know",
      body: `<ul><li><b>THC</b> is what makes you feel high. <b>CBD</b> isn't intoxicating and may ease anxiety for some people, though the evidence is still limited. If you can, find out the THC-to-CBD ratio of what you use.</li>
<li>Cannabis affects everyone differently, and the same person can react differently on different days. Some people feel relaxed or euphoric; others feel anxious or paranoid.</li>
<li>If you use cannabis for a health condition such as pain, a doctor can advise on the best product and how to get it legally where you live.</li>
<li><b>Synthetic cannabinoids</b> (\"K2\", \"Spice\") don't come from the cannabis plant. They're untested, their effects are unpredictable, and they have caused serious illness and deaths.</li></ul>
<p>The original tool states that \"there is no safe level of non-prescribed cannabis use\". The strategies below lower risk; they don't remove it.</p>`,
      qs: [{ id: "f0", type: "mc", prompt: "Which part of cannabis causes the high?", options: ["CBD", "THC", "Terpenes"], answer: 1, explain: "THC is intoxicating; CBD isn't." }] },
    { h: "General strategies",
      body: `<p>For non-prescribed use. Would you try these, or do you already?</p>`,
      qs: [{ id: "f1", type: "grid", prompt: "Would you try…", cols: ["Yes", "Maybe", "No"], rows: [
        "Setting limits on how much you use each day, week or month", "Delaying your first use until certain jobs or activities are done", "Delaying use until later in the afternoon or evening",
        "Keeping healthy snacks on hand for the munchies", "A few cannabis-free days each week", "A 3–4 week break from cannabis a few times a year",
        "Only using where you feel safe and comfortable", "Storing cannabis safely, out of reach of children and pets"] }] },
    { h: "If you smoke",
      body: `<p>Mixing cannabis with tobacco is considered the most harmful way to use it, and can lead to tobacco dependence. THC is absorbed quickly by the lungs, so holding smoke in doesn't make you much higher.</p>`,
      qs: [{ id: "f2", type: "grid", prompt: "Would you consider…", cols: ["Yes", "Maybe", "No"], rows: [
        "Not mixing your cannabis with tobacco", "Not holding the smoke in", "Avoiding plastic bongs and aluminium cans, which can release toxins when heated",
        "Cleaning bowls, pipes and bongs regularly", "Switching to vaporising, oral drops or edibles to protect your lungs"] }] },
    { h: "Careful with edibles and oils",
      body: `<p>Edibles and oils are easier on the lungs, but the dose is harder to judge, which raises the risk of taking too much. Effects can take from 30 minutes to 2 hours to begin. Start with a small amount, and wait at least an hour (the original's advice), ideally two, before taking more.</p>`,
      qs: [{ id: "f3", type: "mc", prompt: "Why is it easy to take too much with edibles?", options: ["They're always stronger", "Effects are delayed, so people take more before the first dose kicks in", "They're absorbed through the lungs"], answer: 1, explain: "The delay tempts people to re-dose too soon." }] }
  ],
  related: ["d-cannabis-tips", "d-cannabis-risks", "d-cannabis-checkin"],
  sources: [
    { cite: "Insight (2024). Check Tool 4: Cannabis: ways to reduce harms. Queensland Health. Original of this exercise.", find: "insight.qld.edu.au, Check Tools (free)." },
    LRCUG
  ],
  similar: [{ name: "Edibles safety information", where: "State health department cannabis pages; CDC cannabis pages (cdc.gov/cannabis)" }]
},

{
  id: "d-cannabis-risks", theme: "D", cat: "reference", level: 2, ev: "moderate", mins: 12, format: "Reference sheet",
  title: "Cannabis risks to know: mixing, mental health, driving and overconsumption",
  summary: "What happens when cannabis is mixed with other drugs, who is at higher mental health risk, driving, pregnancy and parenting, and what to do if someone has taken too much.",
  adapted: { ...INSIGHT("4: Cannabis: ways to reduce harms (part 2)"), note: AUS + " Roadside testing times are from Australia; US laws and tests vary by state." },
  sections: [
    { h: "Mixing and medications",
      body: `<p>Mixing cannabis with other drugs can have unpredictable effects. With alcohol it can cause nausea and vomiting. With stimulants (such as amphetamines or cocaine) or hallucinogens (such as LSD or mushrooms), it can cause anxiety, paranoia, confusion, or seeing and hearing things that aren't there.</p>
<p>Cannabis can also change how some medicines work. Check the packet information or ask a pharmacist or doctor.</p>`,
      qs: [{ id: "r1", type: "mc", prompt: "Mixing cannabis with alcohol commonly causes…", options: ["Nausea and vomiting", "Better sleep", "No added effects"], answer: 0, explain: "Often called \"greening out\"." }] },
    { h: "Mind your head",
      body: `<p>Using when you already feel worried, anxious or paranoid can make those feelings much worse. If you have a family history of mental health conditions such as bipolar disorder or schizophrenia, cannabis can raise the chance of developing them or worsen existing symptoms.</p>`,
      qs: [] },
    { h: "Driving",
      body: `<p>Cannabis affects driving skills, and it's illegal to drive impaired. It's hard to judge how affected you are or how long it lasts, and fatigue or a comedown can add to it. Lower-risk guidelines suggest waiting at least 6 hours after use before driving.</p>
<p>The original notes that in Australia, roadside saliva tests can detect cannabis for around 12 hours after occasional use, up to about 30 hours with regular use, and urine tests for much longer (up to about a month in frequent users). Laws and tests differ across US states.</p>`,
      qs: [{ id: "r2", type: "mc", prompt: "How long do lower-risk guidelines suggest waiting before driving after cannabis use?", options: ["30 minutes", "At least 6 hours", "Until you feel fine"], answer: 1, explain: "And longer if you still feel any effects." }] },
    { h: "Pregnancy, breastfeeding, parenting and sex",
      body: `<p>Any substance use while planning a pregnancy, pregnant or breastfeeding can affect a baby's development. Talk to a health professional, especially before stopping a substance while pregnant. Make sure children are safe and supervised; sleeping in the same bed as a child while under the influence is particularly dangerous.</p>
<p>Carry and use condoms, and get regular STI testing, especially with a new partner.</p>`,
      qs: [] },
    { h: "If someone has had too much",
      body: `<p>Signs of having taken too much cannabis can include chest pain, a racing heart, nausea and vomiting, trouble breathing, seeing or hearing things that aren't there, severe anxiety or panic, and feeling unreal or as if you might die.</p>
<p>There's no medicine that reverses it; the effects wear off with time. Stay with the person somewhere calm, and <b>call 911</b> for chest pain, trouble breathing or any serious symptoms. Poison control (US): 1-800-222-1222.</p>${US_HELP}`,
      qs: [{ id: "r3", type: "mc", prompt: "Is there an antidote for a cannabis overdose?", options: ["Yes, naloxone", "No; the effects wear off with time, and serious symptoms need emergency care", "Yes, caffeine"], answer: 1, explain: "Naloxone reverses opioids, not cannabis." },
        { id: "r4", type: "text", prompt: "What would be signs that your cannabis use is becoming more of a problem? When would you know it's time to take a break or get help?" }] }
  ],
  related: ["d-cannabis-safer", "d-cannabis-tips", "d-overdose"],
  sources: [
    { cite: "Insight (2024). Check Tool 4: Cannabis: ways to reduce harms. Queensland Health. Original of this exercise.", find: "insight.qld.edu.au, Check Tools (free)." },
    LRCUG,
    { cite: "America's Poison Centers. Poison Help line 1-800-222-1222.", find: "poisonhelp.hrsa.gov" }
  ],
  similar: [
    { name: "NIDA cannabis research and facts", where: "nida.nih.gov" },
    { name: "Cannabis and driving information", where: "NHTSA (nhtsa.gov), search \"drug-impaired driving\"" }
  ]
},

{
  id: "d-unplanned-log", theme: "D", cat: "worksheet", level: 2, ev: "practice", mins: 5, format: "Daily log",
  title: "Unplanned use log",
  summary: "Track any use you didn't plan, week to week, to see when, where and why it happens, and what you'd do differently.",
  adapted: { ...INSIGHT("5: Unplanned substance use recording tool") },
  sections: [
    { h: "My aim for this week",
      body: `<p>Self-monitoring is one of the most common parts of evidence-based treatments for substance use. Logging without judging yourself (see <a href="#r-b-observe">Observe without judging</a>) shows patterns you can act on.</p>`,
      qs: [{ id: "g1", type: "choice", prompt: "This week my aim is to…", options: ["Change or reduce my substance use", "Not use any substances at all"] },
        { id: "g2", type: "line", prompt: "Describe your aim:" }] },
    { h: "Log",
      body: `<p>Add an entry each time you use when you hadn't planned to.</p>`,
      qs: [{ id: "g3", type: "log", prompt: "Unplanned use", fields: [
        { k: "date", label: "Date", type: "date" }, { k: "crave", label: "Craving first?", type: "choice", options: ["Yes", "No"] },
        { k: "amt", label: "How much ($ or amount)" }, { k: "sit", label: "Situation (place, time, people)" },
        { k: "learn", label: "What happened? What did I learn, and what could I do differently?", type: "textarea" }] }] }
  ],
  related: ["b-observe", "d-stair-step", "e-cravings"],
  sources: [{ cite: "Insight (2024). Check Tool 5: Unplanned substance use recording tool. Queensland Health. Original of this exercise.", find: "insight.qld.edu.au, Check Tools (free)." }],
  similar: [{ name: "Drink and drug use trackers", where: "rethinkingdrinking.niaaa.nih.gov; SMART Recovery's tools (smartrecovery.org)" }]
},

/* ---------- Middle Path Counseling (DBT-informed stair-step) ---------- */
{
  id: "b-observe", theme: "B", cat: "worksheet", level: 1, ev: "practice", mins: 5, format: "Daily log",
  title: "Observe without judging: tracking your use",
  summary: "DBT's first step: notice when, how much and why you use, without calling yourself names. A few days of tracking shows the patterns.",
  adapted: { ...MPC },
  sections: [
    { h: "Describe, don't judge",
      body: `<p>Dialectical behaviour therapy (DBT) teaches <b>mindfulness</b>: observing and describing your experience without judging it. Labels like \"bad\" or \"lazy\" add shame and hide the pattern. \"I used at 3 pm after a stressful call\" is something you can work with.</p>`,
      qs: [{ id: "o1", type: "mc", prompt: "Which is a non-judgmental description?", options: ["I'm hopeless, I used again", "I used around 9 pm when I felt restless after work", "I always ruin everything"], answer: 1, explain: "It sticks to facts: time, amount, situation, feeling." },
        { id: "o2", type: "text", prompt: "Rewrite one judgment you've made about your use as a plain description:" }] },
    { h: "Track for a few days",
      body: `<p>Log each time you use: when, how much, what happened just before, and what you were feeling or trying to cope with.</p>`,
      qs: [{ id: "o3", type: "log", prompt: "Use log", fields: [
        { k: "date", label: "Date", type: "date" }, { k: "time", label: "Time", type: "time" }, { k: "amt", label: "How much" },
        { k: "before", label: "What was happening right before?" }, { k: "feel", label: "What was I feeling or coping with?" }] },
        { id: "o4", type: "text", prompt: "After a few days: what patterns do you see?" }] }
  ],
  related: ["d-stair-step", "d-unplanned-log", "b-journal"],
  sources: [
    { cite: "Middle Path Counseling (2025, July 30). Harm reduction for daily weed use: A DBT-informed stair-step approach (blog post), step 1. Original of this exercise.", find: "Search the title online." },
    LINEHAN
  ],
  similar: [{ name: "DBT mindfulness \"what\" and \"how\" skills worksheets", where: "Linehan's DBT Skills Training Handouts; dbtselfhelp.com" }]
},

{
  id: "d-stair-step", theme: "D", cat: "worksheet", level: 2, ev: "practice", mins: 20, format: "Therapy worksheet",
  title: "Build a stair-step reduction plan",
  summary: "Cut back one step at a time instead of all at once. Start from an example six-week schedule and make it your own, then look after the basics with DBT's PLEASE skill.",
  adapted: { ...MPC, note: "The first week of the example schedule was partly cut off in the copy provided; it's reconstructed here as \"delay morning use by 1–2 hours\"." },
  sections: [
    { h: "One link at a time",
      body: `<p>Instead of stopping all at once, DBT uses a <b>behaviour chain analysis</b>: map the chain of events, thoughts and feelings that leads to using, and pick one link you can change. Change one thing at a time, and give yourself a few days to adjust to each level.</p>
<p>This approach fits daily cannabis use. For alcohol, benzodiazepines or opioids, plan reductions with a medical professional (see <a href="#r-a-cutting-back">withdrawal safety</a>).</p>`,
      qs: [{ id: "p1", type: "text", prompt: "My current pattern (when, how much, how often):" }] },
    { h: "Example schedule",
      body: `<ol><li><b>Week 1:</b> delay morning use by 1–2 hours.</li><li><b>Week 2:</b> cut down or stop mid-day use.</li><li><b>Week 3:</b> use lower-THC options or smaller amounts.</li>
<li><b>Week 4:</b> evenings only.</li><li><b>Week 5:</b> every other night, or only for specific planned situations.</li><li><b>Week 6 (optional):</b> a clean break, such as a 30-day pause, to reassess.</li></ol>`,
      qs: [{ id: "p2", type: "line", prompt: "My week 1 step:" }, { id: "p3", type: "line", prompt: "My week 2 step:" }, { id: "p4", type: "line", prompt: "My week 3 step:" },
        { id: "p5", type: "line", prompt: "My week 4 step:" }, { id: "p6", type: "line", prompt: "My week 5 step:" }, { id: "p7", type: "line", prompt: "My week 6 step (optional):" },
        { id: "p8", type: "checks", prompt: "Steps completed", options: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6"] }] },
    { h: "Reduce vulnerability: PLEASE",
      body: `<p>Each step is easier when your body is looked after. DBT's <b>PLEASE</b> skill: treat <b>P</b>hysica<b>L</b> illness, balanced <b>E</b>ating, <b>A</b>void mood-altering substances, balanced <b>S</b>leep, and <b>E</b>xercise.</p>`,
      qs: [{ id: "p9", type: "checks", prompt: "This week I'll work on…", options: ["Treating physical illness or pain", "Eating regular, balanced meals", "Avoiding other mood-altering substances", "Regular sleep (see the sleep resources)", "Some exercise"] }] }
  ],
  related: ["b-observe", "e-replace", "c-wise-mind", "e-sleep-tips", "e-move"],
  sources: [
    { cite: "Middle Path Counseling (2025, July 30). Harm reduction for daily weed use: A DBT-informed stair-step approach (blog post), step 2. Original of this exercise.", find: "Search the title online." },
    LINEHAN
  ],
  similar: [{ name: "Behaviour chain analysis worksheets", where: "dbtselfhelp.com; Linehan's DBT Skills Training Handouts" }, { name: "The Dialectical Behavior Therapy Skills Workbook (McKay, Wood & Brantley)", where: "Bookshops and libraries" }]
},

{
  id: "e-replace", theme: "E", cat: "selfcare", level: 2, ev: "practice", mins: 15, format: "Self-care plan",
  title: "Replace, don't just remove: skills that do the same job",
  summary: "Using less leaves a gap. Work out what cannabis does for you, then match each job to a DBT skill that does it more safely.",
  adapted: { ...MPC, note: "Adds the standard safety caution for the cold-water TIP skill." },
  sections: [
    { h: "What does it do for you?",
      body: `<p>Every time you use less, you create space. That space needs filling with something that works and regulates you: what DBT calls a <b>skilful alternative</b>. Start with the function.</p>`,
      qs: [{ id: "e1", type: "checks", prompt: "Cannabis helps me…", options: ["Relax or fall asleep", "Get away from painful feelings", "Calm anxiety or restlessness", "Deal with boredom", "Feel social or creative", "Manage pain", "It's mostly habit or routine"] }] },
    { h: "Match the function to a skill",
      body: `<ul><li><b>Distress tolerance (getting through a crisis):</b> DBT's <b>TIP</b> skills: <b>T</b>emperature (cold water or an ice pack on your face), <b>I</b>ntense exercise, <b>P</b>aced breathing (and, in the newer version, <b>P</b>aired muscle relaxation). <i>Caution: cold water on the face slows your heart rate. Check with a doctor first if you have a heart condition, a low heart rate, or an eating disorder.</i></li>
<li><b>Emotion regulation:</b> <b>opposite action</b> (doing the opposite of what an emotion urges, when that urge doesn't fit the facts) and <b>check the facts</b>.</li>
<li><b>Anxiety or restlessness:</b> mindful breathing (<a href="#r-e-breathing">pacer</a>), a sensory kit, <a href="#r-b-urge-surfing">urge surfing</a>.</li>
<li><b>Boredom:</b> values-based activities (<a href="#r-a-values">values sort</a>) and DBT's <b>accumulating positives</b>: deliberately building pleasant events into each day.</li>
<li><b>Any time:</b> self-soothing with the five senses; noticing urges without acting (\"I notice I'm craving. I don't have to act on it.\").</li></ul>`,
      qs: [{ id: "e2", type: "mc", prompt: "The T in DBT's TIP skill stands for…", options: ["Talking", "Temperature", "Timing"], answer: 1, explain: "Changing body temperature, e.g. cold water on the face." },
        { id: "e3", type: "text", prompt: "For my top one or two functions, the skill I'll try instead:" },
        { id: "e4", type: "text", prompt: "What will go in my sensory or self-soothing kit?" }] }
  ],
  related: ["d-stair-step", "e-breathing", "b-urge-surfing", "e-cravings", "a-values"],
  sources: [
    { cite: "Middle Path Counseling (2025, July 30). Harm reduction for daily weed use: A DBT-informed stair-step approach (blog post), step 3. Original of this exercise.", find: "Search the title online." },
    LINEHAN, MCKAY
  ],
  similar: [{ name: "Free DBT skill summaries and worksheets", where: "dbtselfhelp.com" }]
},

{
  id: "c-wise-mind", theme: "C", cat: "reference", level: 2, ev: "moderate", mins: 15, format: "Interactive mini-lecture",
  title: "Withdrawal, Wise Mind and self-compassion while cutting back",
  summary: "What cannabis withdrawal feels like and how long it lasts, DBT's three states of mind around substance use, an optional 30-day pause, and how to treat yourself after a slip.",
  adapted: { ...MPC },
  sections: [
    { h: "Plan for withdrawal",
      body: `<p>Cutting back on daily cannabis can bring <b>withdrawal</b>, which is now a recognised condition: irritability, trouble sleeping, low mood or mood swings, appetite changes and restlessness. Symptoms typically begin within a day or two, peak within the first week, and ease over about one to two weeks (Budney et al., 2004). This is normal, and it passes.</p>
<p>Plan ahead: choose a lower-stress week, stack your <a href="#r-e-replace">replacement skills</a>, stay connected to people, and reduce cues around you.</p>`,
      qs: [{ id: "q1", type: "mc", prompt: "Cannabis withdrawal symptoms usually…", options: ["Last for many months", "Peak in the first week and ease over 1–2 weeks", "Don't exist"], answer: 1, explain: "Most symptoms resolve within about two weeks." },
        { id: "q2", type: "text", prompt: "My plan for the first week (when, supports, what I'll avoid):" }] },
    { h: "Addict mind, clear mind, Wise Mind",
      body: `<p>DBT for substance use describes three states. <b>Addict mind</b> is impulsive and driven by urges. <b>Clear mind</b> is when you've stopped or cut back but act as if you're immune to future problems, or hold the goal so rigidly that one slip feels like total failure. <b>Wise Mind</b> brings reason and emotion together: you go after your goal while planning for the possibility of a slip.</p>`,
      qs: [{ id: "q3", type: "mc", prompt: "\"I've cut down, so I can keep some at home, no problem\" is most like…", options: ["Addict mind", "Clear mind", "Wise Mind"], answer: 1, explain: "Clear mind underestimates risk once things are going well." },
        { id: "q4", type: "text", prompt: "What does my addict mind say? What does my clear mind say? What would Wise Mind say?" }] },
    { h: "A mindful milestone (optional)",
      body: `<p>Once you've cut down a lot, a short break, such as 30 days, lets you see how you feel without cannabis. It's an experiment, not a forever decision.</p>`,
      qs: [{ id: "q5", type: "choice", prompt: "Would you try a short break?", options: ["Yes", "Maybe later", "Not for me"] }] },
    { h: "You deserve compassion",
      body: `<p>DBT rests on the belief that people are doing the best they can <i>and</i> can learn to do better. There's no single right way to relate to cannabis; what matters is whether your use fits your goals, relationships and values. If you slip, treat it as information, not proof of failure. The <a href="#r-c-break">self-compassion break</a> is made for these moments.</p>`,
      qs: [{ id: "q6", type: "text", prompt: "What I'd say to a friend who slipped while cutting back (now say it to yourself):" }] }
  ],
  related: ["c-break", "c-neff-lecture", "d-stair-step", "e-replace"],
  sources: [
    { cite: "Middle Path Counseling (2025, July 30). Harm reduction for daily weed use: A DBT-informed stair-step approach (blog post), steps 4–6 and closing. Original of this exercise.", find: "Search the title online." },
    { cite: "Budney, A. J., Hughes, J. R., Moore, B. A., & Vandrey, R. (2004). Review of the validity and significance of cannabis withdrawal syndrome. American Journal of Psychiatry, 161(11), 1967–1977.", find: "psychiatryonline.org; PubMed." },
    { cite: "Dimeff, L. A., & Linehan, M. M. (2008). Dialectical behavior therapy for substance abusers. Addiction Science & Clinical Practice, 4(2), 39–47.", find: "Open access via PubMed Central." },
    LINEHAN
  ],
  similar: [
    { name: "Grounded: Quit Weed Smoking (app recommended in the original post)", where: "App stores" },
    { name: "The Dialectical Behavior Therapy Skills Workbook (McKay, Wood & Brantley)", where: "Bookshops and libraries" }
  ]
}
);
}
