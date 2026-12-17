/* Library, part 4: motivational interviewing and motivation handouts (photo batch 2).
   Rewritten for self-study, not clinical practice. Each credits its original in `adapted`.
   The UW guide is CC BY-NC, so its examples are kept closer to the original, with attribution. */
window.LIB = window.LIB || [];
{
const WSU = n => ({ title: `Motivational Interviewing: ${n}`, by: "Boonshoft School of Medicine, Wright State University", where: "Printed handout; search the title at medicine.wright.edu", note: "Written for clinicians talking with patients. Rewritten here as questions to ask yourself." });
const OARS = { title: "Motivational Interviewing: The Basics, OARS", by: "Adapted by the handout from David Rosengren's handouts and Miller & Rollnick (2002); published 2007, Rockville, MD", where: "homelesshub.ca/resource/motivational-interviewing-open-questions-affirmation-reflective-listening-and-summary" };
const UW = { title: "Meta-Competency 7-a: Motivational Interviewing (BHSS Educator's Guide, Version 1)", by: "Susan Collins, PhD; University of Washington Psychiatry & Behavioral Sciences", year: 2025, where: "University of Washington. Licensed CC BY-NC, so it can be reused non-commercially with credit" };
const LASSI = { title: "LASSI Worksheet: Motivation (MOT)", by: "Commit to Study", where: "Printed worksheet. LASSI (the Learning and Study Strategies Inventory) itself is published by H&H Publishing" };
const MR23 = { cite: "Miller, W. R., & Rollnick, S. (2023). Motivational Interviewing: Helping People Change and Grow (4th ed.). Guilford Press.", find: "Guilford Press; libraries." };
const MR02 = { cite: "Miller, W. R., & Rollnick, S. (2002). Motivational Interviewing: Preparing People for Change (2nd ed.). Guilford Press.", find: "Libraries; superseded by the 3rd (2013) and 4th (2023) editions." };
const RMB = { cite: "Rollnick, S., Miller, W. R., & Butler, C. C. (2022). Motivational Interviewing in Health Care: Helping Patients Change Behavior (2nd ed.). Guilford Press.", find: "Guilford Press; libraries." };
const ROS = { cite: "Rosengren, D. B. (2017). Building Motivational Interviewing Skills: A Practitioner Workbook (2nd ed.). Guilford Press.", find: "Guilford Press; libraries. Full of practice exercises like these." };
const MINT = { name: "Motivational Interviewing Network of Trainers (MINT): articles, guides and training listings", where: "motivationalinterviewing.org" };
const SELF = `<p class="note small">These skills were written for helpers talking with clients. Here you practise them on yourself, and in everyday conversations with friends or family. Nothing here is a substitute for a trained professional.</p>`;

window.LIB.push(

/* ---------- Wright State: Practical strategies ---------- */
{
  id: "a-ask-yourself", theme: "A", cat: "worksheet", level: 1, ev: "practice", mins: 15, format: "Therapy worksheet",
  title: "MI questions to ask yourself",
  summary: "Seven motivational interviewing strategies, turned around so you can use them on a change you're unsure about.",
  adapted: WSU("Practical Strategies"),
  sections: [
    { h: "Pick a change",
      body: `${SELF}<p>Choose one habit or situation you feel two ways about. MI works best when you don't yet know whether you want to change. Answer honestly; there's no right answer.</p>`,
      qs: [{ id: "y0", type: "line", prompt: "The habit or situation I'm thinking about:" }] },
    { h: "Look ahead, including at not changing",
      body: `<p>Two strategies explore the future. First, the consequences of carrying on as you are. Second, the option of <b>not changing at all</b>, which may be what you're already choosing. Saying it out loud often loosens the pressure, because nobody is pushing you.</p>`,
      qs: [{ id: "y1", type: "text", prompt: "If this continues the way it is, what do I see happening in a year?" },
        { id: "y2", type: "text", prompt: "Suppose I make no change at all. What happens, honestly, good and bad?" }] },
    { h: "Notice where you already succeed",
      body: `<p>Look for times you've already changed, partly or for a while. They show what works for you. For example: \"I don't drink on weeknights. What made me decide that?\" or \"What made me want to quit smoking last time?\"</p>`,
      qs: [{ id: "y3", type: "text", prompt: "A time I already did part of this change, and what made it work:" }] },
    { h: "Connect it to what you care about",
      body: `<p>Link the change to people and things that matter to you, rather than to rules. The handout's example: \"How could high blood pressure affect my time with my grandchildren?\" See also the <a href="#r-a-values">values sort</a>.</p>`,
      qs: [{ id: "y4", type: "text", prompt: "How does this habit affect something or someone I care about?" }] },
    { h: "Make your own plan, and keep the choice",
      body: `<p>When you feel ready, design the plan yourself instead of borrowing someone else's. Notice if you start \"solving\" too fast: a plan you didn't choose rarely sticks. And remember that the decision is yours. That isn't a loophole; it's what makes change last.</p>`,
      qs: [{ id: "y5", type: "text", prompt: "What would change look like for me? How would it affect my health or my days?" },
        { id: "y6", type: "text", prompt: "Not ready yet? What would have to happen for me to be ready?" },
        { id: "y7", type: "text", prompt: "What would someone who cares about me (a friend, a doctor) be concerned about? How important do I think they think it is, and how important is it to me?" }] }
  ],
  related: ["a-mi-basics", "a-rulers", "a-values", "a-change-sustain"],
  sources: [
    { cite: "Boonshoft School of Medicine, Wright State University. Motivational Interviewing: Practical Strategies (handout). Original of this exercise.", find: "Search the title at medicine.wright.edu." },
    MR23
  ],
  similar: [{ name: "Motivational Interviewing in Health Care (Rollnick, Miller & Butler), with many sample questions", where: "Guilford Press; libraries" }, MINT]
},

/* ---------- Wright State: MI skills ---------- */
{
  id: "a-change-sustain", theme: "A", cat: "worksheet", level: 2, ev: "moderate", mins: 15, format: "Therapy worksheet",
  title: "Spot change talk and sustain talk",
  summary: "Learn to hear the two voices of ambivalence in your own words, and what to do with each: reflect sustain talk, then strengthen change talk.",
  adapted: WSU("MI Skills"),
  sections: [
    { h: "Two kinds of talk",
      body: `<p><b>Sustain talk</b> is about barriers, reasons change is hard, and keeping things as they are. <b>Change talk</b> is about desires, abilities, reasons change matters, and need. Both are normal; ambivalence means having both.</p>
<p>What to do with each: answer sustain talk by <b>summarising or reflecting</b> it, then asking an open question that invites change talk. Answer change talk by <b>reflecting and affirming</b> it, and exploring what the change would mean.</p>`,
      qs: [{ id: "s1", type: "grid", prompt: "Sort these statements:", explain: "Sustain talk isn't bad; it just tells you what's in the way.",
          rows: ["\"I'd sleep so much better if I stopped scrolling at night.\"", "\"Everyone at work smokes; it's the only break I get.\"", "\"I think I could manage two alcohol-free days a week.\"", "\"It's not worth the hassle right now.\"", "\"I need to do something about my spending.\""],
          cols: ["Change talk", "Sustain talk"], answers: [0, 1, 0, 1, 0] }] },
    { h: "Your own voices",
      body: `<p>Researchers coding MI sessions have found that more change talk, especially commitment language, tends to predict change, and more sustain talk predicts staying the same (Amrhein et al., 2003; Magill et al., 2018).</p>`,
      qs: [{ id: "s2", type: "line", prompt: "The change I'm thinking about:" },
        { id: "s3", type: "text", prompt: "My sustain talk (barriers, why it's hard):" },
        { id: "s4", type: "text", prompt: "Reflect it back without arguing (\"It makes sense that… because…\"):" },
        { id: "s5", type: "text", prompt: "My change talk (desires, abilities, reasons, need):" },
        { id: "s6", type: "text", prompt: "Affirm it and explore: what would it mean if I did this?" }] },
    { h: "Advice only with permission",
      body: `<p>The handout says informing and advising should happen only when someone asks or gives permission. If you catch yourself lecturing on autopilot, pause and get curious instead. MI's usual pattern is <b>ask, offer, ask</b> (also called elicit, provide, elicit): ask what someone knows, offer information if they want it, then ask what they make of it.</p>
<p>It also splits the work. A helper's work: information, options, respecting autonomy, guiding. <i>Your</i> work: decisions about treatment, following through, health habits and plans for change.</p>`,
      qs: [{ id: "s7", type: "mc", prompt: "A friend says they want to cut back on drinking. In the ask-offer-ask pattern, what comes first?", options: ["Tell them the safe-drinking limits", "Ask what they already know or have tried", "Share your own story"], answer: 1, explain: "Start by asking; offer information only if it's wanted." },
        { id: "s8", type: "text", prompt: "Which decisions in my own change are mine to make, whatever others advise?" }] }
  ],
  related: ["a-mi-basics", "a-ask-yourself", "a-oars-reflect", "a-rulers"],
  sources: [
    { cite: "Boonshoft School of Medicine, Wright State University. Motivational Interviewing: MI Skills (handout). Original of this exercise.", find: "Search the title at medicine.wright.edu." },
    { cite: "Amrhein, P. C., Miller, W. R., Yahne, C. E., Palmer, M., & Fulcher, L. (2003). Client commitment language during motivational interviewing predicts drug use outcomes. Journal of Consulting and Clinical Psychology, 71(5), 862–878.", find: "APA PsycNet; PubMed." },
    { cite: "Magill, M., Apodaca, T. R., Borsari, B., et al. (2018). A meta-analysis of motivational interviewing process: Technical, relational, and conditional process models of change. Journal of Consulting and Clinical Psychology, 86(2), 140–157.", find: "APA PsycNet; open access via PubMed Central." },
    MR23
  ],
  similar: [{ name: "MITI (Motivational Interviewing Treatment Integrity) coding manual: how researchers code change and sustain talk", where: "casaa.unm.edu" }, MINT]
},

/* ---------- Homeless Hub: The Basics, OARS ---------- */
{
  id: "a-oars-open", theme: "A", cat: "worksheet", level: 1, ev: "practice", mins: 15, format: "Skills practice",
  title: "OARS 1: open questions and affirmations",
  summary: "Turn closed questions into open ones and write affirmations that are specific and genuine. Practise on yourself and in everyday talk.",
  adapted: OARS,
  sections: [
    { h: "Open and closed questions",
      body: `${SELF}<p>MI has been described as an \"empathic, person-centered counseling approach that prepares people for change by helping them resolve ambivalence, enhance intrinsic motivation, and build confidence to change\" (Kraybill & Morrison, 2007, as quoted in the handout). Its basic skills, used \"early and often\", are <b>OARS</b>: Open questions, Affirmations, Reflective listening and Summaries.</p>
<p><b>Open questions</b> invite someone to tell their story in their own words. <b>Closed questions</b> invite yes or no. Same topic, very different answers: \"Did you get on with your parents?\" versus \"What can you tell me about your relationship with your parents?\" Use open questions often but not only, and be ready to listen to the answer.</p>
<p>Some open starters: How can I help with…? Help me understand… How would you like things to be different? What are the good things about…, and the less good things? What have you tried before? What do you want to do next?</p>`,
      qs: [{ id: "o1", type: "mc", prompt: "Which is an open question?", options: ["Are you stressed about work?", "What's been on your mind about work lately?", "Is it your boss again?"], answer: 1, explain: "It invites a story rather than a yes or no." },
        { id: "o2", type: "text", prompt: "Rewrite these as open questions: \"Did you sleep okay?\" / \"Are you going to quit?\" / \"Do you like your job?\"" },
        { id: "o3", type: "text", prompt: "Ask yourself one open question about something you're stuck on, and answer it:" }] },
    { h: "Affirmations",
      body: `<p>Affirmations recognise strengths and any step toward positive change, however small. They build confidence that change is possible. To work, they must be <b>genuine and congruent</b>: specific and true, not flattery. Examples from the handout include \"You handled yourself really well in that situation\" and \"You are clearly a very resourceful person.\"</p>`,
      qs: [{ id: "o4", type: "mc", prompt: "Which affirmation is most likely to land?", options: ["\"You're amazing!\"", "\"You kept going to appointments even after a rough week. That took persistence.\"", "\"Good job.\""], answer: 1, explain: "It names a specific, real behaviour and the strength behind it." },
        { id: "o5", type: "text", prompt: "Three genuine affirmations for yourself about this week (name the behaviour and the strength):" },
        { id: "o6", type: "text", prompt: "One affirmation I could offer someone else this week:" }] }
  ],
  related: ["a-oars-reflect", "a-oars-summary", "a-mi-basics", "c-break"],
  sources: [
    { cite: "Motivational Interviewing: The Basics, OARS: Open questions, affirmation, reflective listening and summary (handout, 2007, Rockville, MD). Adapted by its authors from David Rosengren's handouts and Miller & Rollnick (2002). Original of this exercise.", find: "homelesshub.ca (URL as printed on the handout)." },
    { cite: "Kraybill, K., & Morrison, S. (2007), quoted in the handout for its definition of MI.", find: "The full reference isn't given on the pages provided; we haven't verified it." },
    MR02, ROS
  ],
  similar: [{ name: "Building Motivational Interviewing Skills (Rosengren), practice exercises for each OARS skill", where: "Guilford Press; libraries" }, MINT]
},

{
  id: "a-oars-reflect", theme: "A", cat: "worksheet", level: 2, ev: "practice", mins: 20, format: "Skills practice",
  title: "OARS 2: reflective listening at three depths",
  summary: "Practise repeating, paraphrasing and reflecting feeling, plus when to overstate or understate a reflection.",
  adapted: OARS,
  sections: [
    { h: "Why reflect",
      body: `<p>Reflective listening is how trust and motivation get built. It looks easy and takes real practice. Communication can break down in three places: the speaker doesn't say what they mean, the listener doesn't hear it correctly, or the listener gives the words a different meaning. A reflection closes that loop so breakdowns get caught.</p>
<p>A reflection is a statement, not a question: your voice goes <i>down</i> at the end. It can feel presumptuous, but it invites the person to clarify and go further, while questions tend to interrupt them. Some useful openers: \"So you feel…\", \"It sounds like you…\", \"You're wondering if…\"</p>`,
      qs: [{ id: "f1", type: "mc", prompt: "What makes something a reflection rather than a question?", options: ["It starts with \"Why\"", "It's a statement, with the voice going down at the end", "It gives advice"], answer: 1, explain: "Reflections are statements; that's what keeps the person talking." }] },
    { h: "Three depths",
      body: `<ul><li><b>Repeating or rephrasing:</b> stay close to what was said, swapping in a synonym or two.</li>
<li><b>Paraphrasing:</b> restate it, inferring what the speaker means.</li>
<li><b>Reflection of feeling:</b> name the emotion underneath. This is the deepest form.</li></ul>
<p>Match the depth to the situation, and vary it.</p>`,
      qs: [{ id: "f2", type: "grid", prompt: "The statement: \"I keep saying I'll go to bed earlier and then it's 2 a.m. again.\" Which depth is each reflection?",
          rows: ["\"You keep ending up awake until 2.\"", "\"Your plans for bedtime aren't matching what actually happens.\"", "\"You sound frustrated with yourself.\""],
          cols: ["Repeating", "Paraphrasing", "Feeling"], answers: [0, 1, 2] },
        { id: "f3", type: "text", prompt: "Write something you've said to yourself recently, then reflect it at all three depths:" }] },
    { h: "Overstating and understating",
      body: `<p>An <b>overstated</b> reflection can lead someone to back away from a position (\"So there's absolutely nothing about this that bothers you\"). An <b>understated</b> one can help them explore a deeper commitment (\"It's a little bit important to you\"). Use overstatement gently; with sarcasm it becomes an argument.</p>`,
      qs: [{ id: "f4", type: "mc", prompt: "Someone says, \"My drinking is fine.\" Which is an overstated reflection?", options: ["\"Your drinking is fine.\"", "\"There's nothing at all about your drinking that concerns you.\"", "\"You don't see a problem.\""], answer: 1, explain: "It amplifies the position, which often prompts \"Well, maybe not nothing…\"" },
        { id: "f5", type: "text", prompt: "Overstate one of your own sustain-talk thoughts. What do you notice?" }] }
  ],
  related: ["a-oars-open", "a-oars-summary", "a-change-sustain", "a-uw-oars"],
  sources: [
    { cite: "Motivational Interviewing: The Basics, OARS (handout, 2007, Rockville, MD), section on reflective listening. Original of this exercise.", find: "homelesshub.ca (URL as printed on the handout)." },
    MR02, ROS
  ],
  similar: [{ name: "Thomas Gordon's \"roadblocks to communication\" and active listening (the roots of MI reflections)", where: "gordontraining.com" }, MINT]
},

{
  id: "a-oars-summary", theme: "A", cat: "worksheet", level: 2, ev: "practice", mins: 20, format: "Skills practice",
  title: "OARS 3: build a summary",
  summary: "Seven steps for a summary that collects what's been said and points toward change, plus the four kinds of change statement.",
  adapted: { ...OARS, note: "The handout's four types of change statement come from the 2002 (2nd) edition of Miller & Rollnick. Later editions replaced them with DARN-CAT; both are shown." },
  sections: [
    { h: "Why summarise",
      body: `<p>Summaries are a special kind of reflection. They're especially useful at transitions: after someone finishes a topic or a story, or as a conversation ends. They check you've understood, and they can be a stepping stone toward change.</p>`,
      qs: [{ id: "m1", type: "mc", prompt: "When is a summary especially useful?", options: ["At the very start of a conversation", "At transition points, such as the end of a topic", "Only when the person is upset"], answer: 1, explain: "Summaries gather things up when a topic or conversation is closing." }] },
    { h: "Change statements",
      body: `<p>Summaries give special attention to <b>change statements</b>. The 2002 edition named four overlapping types:</p>
<ul><li><b>Problem recognition:</b> \"My use has gotten a little out of hand at times.\"</li><li><b>Concern:</b> \"If I don't stop, something bad is going to happen.\"</li>
<li><b>Intent to change:</b> \"I'm going to do something, I'm just not sure what yet.\"</li><li><b>Optimism:</b> \"I know I can get a handle on this.\"</li></ul>
<p>The 3rd (2013) and 4th (2023) editions use <b>DARN-CAT</b> instead (desire, ability, reasons, need, commitment, activation, taking steps); see <a href="#r-a-mi-basics">MI at a glance</a>.</p>`,
      qs: [{ id: "m2", type: "grid", prompt: "Match each statement to its 2002 type:",
          rows: ["\"I'm worried what this is doing to my sleep.\"", "\"I've been late to work three times this month because of it.\"", "\"I've done hard things before. I can do this.\"", "\"Something's got to change, I just don't know what yet.\""],
          cols: ["Problem recognition", "Concern", "Intent to change", "Optimism"], answers: [1, 0, 3, 2] }] },
    { h: "Seven steps",
      body: `<ol><li><b>Signal it:</b> \"Let me see if I understand so far…\" or \"Here's what I've heard. Tell me if I missed anything.\"</li>
<li><b>Highlight change statements.</b></li><li><b>Include both sides</b> if there's ambivalence: \"On the one hand…, on the other hand…\"</li>
<li><b>Add outside information</b> where useful (research, what family or a doctor said).</li><li><b>Be concise.</b></li>
<li><b>End with an invitation:</b> \"Did I miss anything?\" \"Is there anything you want to add or correct?\"</li>
<li>Depending on the response, it may lead naturally to <b>planning</b> or concrete steps.</li></ol>`,
      qs: [{ id: "m3", type: "text", prompt: "Look back at your answers in another MI exercise (or a journal entry). Write yourself a summary using the seven steps:" },
        { id: "m4", type: "text", prompt: "Reading it back: did I miss anything? What's one next step, if any?" }] }
  ],
  related: ["a-oars-reflect", "a-oars-open", "a-mi-basics", "a-uw-oars"],
  sources: [
    { cite: "Motivational Interviewing: The Basics, OARS (handout, 2007, Rockville, MD), sections on summaries. Original of this exercise.", find: "homelesshub.ca (URL as printed on the handout)." },
    MR02, MR23
  ],
  similar: [{ name: "Rosengren's workbook chapters on summaries and evoking change talk", where: "Guilford Press; libraries" }, MINT]
},

/* ---------- University of Washington educator's guide (CC BY-NC) ---------- */
{
  id: "a-uw-guide", theme: "A", cat: "academic", level: 2, ev: "strong", mins: 30, format: "Reading guide",
  title: "Reading guide: the spirit and four processes of MI (UW MC7-a, LO-1 and LO-2)",
  summary: "A chunked guide to the University of Washington's MI unit for behavioral health support specialists: what MI is, whether it works, the guiding spirit, and engaging, focusing, evoking and planning.",
  adapted: { ...UW, note: "This guide covers the opening pages, LO-1, LO-2, the unit summary and the reading lists; the later objectives each have their own guide or worksheet (see the first table). The printed version was marked valid until 12/31/2025, so check for a newer one. Activities written for classrooms are adapted for one person." },
  sections: [
    { h: "Where this fits",
      body: `<p>The unit teaches MI to behavioral health support specialists (BHSSs) in three tiers, which line up with this site's levels:</p>
<div class="scroll"><table class="ref"><thead><tr><th>Tier</th><th>Learning objectives</th><th>Here</th></tr></thead><tbody>
<tr><td>Foundations</td><td>LO-1 describe the guiding spirit; LO-2 recognise the four processes</td><td>This guide; <a href="#r-a-mi-quiz">vocabulary quiz</a></td></tr>
<tr><td>Advanced</td><td>LO-3 OARS; LO-4 focusing on a goal; LO-5 change vs sustain talk; LO-6 co-creating a plan</td><td><a href="#r-a-uw-oars">LO-3 guide</a>; <a href="#r-a-uw-focus">LO-4 guide</a> and <a href="#r-a-bubble">bubble sheet</a>; <a href="#r-a-uw-evoke">LO-5 guide</a>; <a href="#r-a-action-plan">brief action plan</a></td></tr>
<tr><td>Practicum</td><td>LO-7 to LO-9: using OARS, eliciting goals, and evoking change talk or making a plan with real patients</td><td><a href="#r-a-oars-selfcheck">OARS self-check</a> for everyday conversations; LO-8 and LO-9 are folded into the LO-4 and LO-5 guides. Real practicum work needs supervision.</td></tr></tbody></table></div>`,
      qs: [{ id: "g0", type: "mc", prompt: "Which tier of the unit is built around real patient encounters?", options: ["Foundations", "Advanced", "Practicum"], answer: 2, explain: "Practicum objectives (LO-7 to LO-9) involve actual patients." }] },
    { h: "What MI is, and does it work?",
      body: `<p>The guide calls MI a brief, person-centered, evidence-based \"way of being\" with patients, usable across health care, forensic and community settings. It helps people consider current behaviours (such as substance use), notice any <b>discrepancy</b> between current and desired behaviour, and resolve it toward positive change.</p>
<p>On evidence, it cites a review of reviews (Frost et al., 2018) for MI improving outcomes, particularly for substance use, and points to MINT's database of meta-analyses. The guide's own annotated bibliography adds detail: the review covered 104 reviews, including 39 meta-analyses, and found significantly positive outcomes for the behaviours MI was created for (such as smoking and alcohol use), especially in studies with greater fidelity to MI, while calling for more high-quality studies of other health behaviours. <i>Reading note:</i> as we recall it, the review also rated much of the underlying evidence as low to moderate quality. Use the rescan below to check this against the paper. For a second view, see the <a href="#r-a-lundahl">Lundahl meta-analysis guide</a>.</p>`,
      qs: [{ id: "g1", type: "mc", prompt: "According to the guide, MI helps people resolve a discrepancy between…", options: ["What they say and what they do in sessions", "Their current and their desired behaviour", "Their goals and their clinician's goals"], answer: 1, explain: "Noticing that gap, and resolving it toward change, is central." }] },
    { h: "Directing, following, guiding",
      body: `<p>The <b>guiding</b> spirit is a middle way between <b>directing</b> (advising or telling someone how to feel or act) and <b>following</b> (listening while letting the conversation go wherever the person takes it). Guiding is open, calm and compassionate, and believes the person can change in a certain direction (Miller & Rollnick, 2023).</p>
<p><i>Solo role play</i> (adapted from the guide's group activity): imagine a friend says, \"I know I should exercise but I never have time.\"</p>`,
      qs: [{ id: "g2", type: "text", prompt: "Write one reply in each style. Directing: … Following: … Guiding: …" },
        { id: "g3", type: "text", prompt: "Which style do you usually use with yourself? How does each feel from the receiving end?" }] },
    { h: "The four parts of the spirit",
      body: `<ul><li><b>Partnership:</b> respect and collaboration; the person is the expert on their own experience. Like dancing together rather than pushing, dragging or fighting.</li>
<li><b>Acceptance:</b> nonjudgment and unconditional positive regard, which helps avoid the pull into judgment, disapproval, criticism, arguing and similar traps.</li>
<li><b>Compassion:</b> stepping into someone's pain wanting to relieve it and help them grow. MI has been called \"compassion in action\". Unlike <b>sympathy</b>, which looks on from a distance and pulls toward wanting to \"fix\" the person.</li>
<li><b>Empowerment:</b> supporting people to use their own strengths, so change happens in a way they control.</li></ul>`,
      qs: [{ id: "g4", type: "mc", prompt: "How does the guide distinguish compassion from sympathy?", options: ["Sympathy is warmer", "Sympathy looks on from a distance and pulls toward fixing; compassion steps into the pain", "They're the same thing"], answer: 1, explain: "Sympathy keeps distance and drives the urge to fix." },
        { id: "g5", type: "text", prompt: "Pick one of the four and describe how you could show it to yourself this week:" }] },
    { h: "Change, ambivalence and the righting reflex",
      body: `<p>Key terms for LO-2. <b>Change</b> originates in the person, emerges over time, and can be influenced but (outside extreme situations like incarceration) not forced. <b>Ambivalence</b>, holding reasons both for and against change, is a normal part of the process. The <b>fixing</b> or <b>righting reflex</b> is the well-meant urge to fix things for someone; paradoxically, the more you tell someone what to do, the more they may resist.</p>`,
      qs: [{ id: "g6", type: "mc", prompt: "What tends to happen when a helper pushes hard with the righting reflex?", options: ["Change speeds up", "The person may resist change more", "Ambivalence disappears"], answer: 1, explain: "Pushing one side tends to draw out the other." },
        { id: "g7", type: "text", prompt: "Where do you use the righting reflex on yourself (\"I just need to…\")? What happens?" }] },
    { h: "Engaging, focusing, evoking, planning",
      body: `<p>Miller and Rollnick (2023) describe four processes as steps on a staircase, while noting change isn't strictly linear: people can work on two at once or move back and forth.</p>
<ol><li><b>Engaging:</b> building a trusting relationship, including a welcoming setting and warm, culturally appropriate nonverbal cues, plus the OARS.</li>
<li><b>Focusing:</b> agreeing what to work on. Even where an institution sets goals (housing, job placement), invite the person's goals and look for overlap rather than telling them what to do.</li>
<li><b>Evoking:</b> drawing out, reflecting and highlighting change talk (desire, ability, reasons, need), then commitment and steps taken. Sustain talk signals ambivalence; the balance of change to sustain talk predicts actual change.</li>
<li><b>Planning:</b> once motivation is enough, drawing out the person's own plan. If they hesitate, shift back to earlier processes.</li></ol>`,
      qs: [{ id: "g8", type: "mc", prompt: "If someone becomes hesitant during planning, the guide suggests…", options: ["Pushing on with the plan", "Shifting back to earlier processes such as engaging", "Ending the session"], answer: 1, explain: "The processes aren't a one-way ladder." },
        { id: "g9", type: "text", prompt: "For a change you're considering, which process are you in right now? What would the next step look like?" }] },
    { h: "Unit summary and what to read next",
      body: `<p>The unit closes by tying it together: grounding care in the guiding spirit shows openness, compassion and belief that the person can change; it builds a working alliance in which people are active participants in their own care; and OARS helps people identify their own goals while the helper navigates the natural resistance to change.</p>
<p>Its annotated bibliography recommends, in order: Miller &amp; Rollnick's 4th edition (the foundational text, with key changes toward a more person-led approach); Rollnick, Miller &amp; Butler for brief medical settings; Hohman (2023) for social work and connecting people to services, including racial, social and environmental justice work; Rosengren's skills workbook (exercises still useful, though it follows the 3rd edition); and Tahan &amp; Sminkey (2012) on MI in case management. The reference list also points to research on MI across cultures (Bahafzallah et al., 2020; Oh &amp; Lee, 2016; Self et al., 2023) and on culturally adapting treatments (Bernal et al., 2009; Hwang, 2020).</p>
<p class="note small"><b>Inconsistencies in the guide's own citations:</b> Rosengren's book appears as a 2017 \"Practitioner Workbook\" and as a 2018 \"Practitioner's Guide\" (the published title is <i>Building Motivational Interviewing Skills: A Practitioner Workbook</i>, 2nd ed.); Rollnick et al.'s subtitle appears as both \"Helping Patients\" and \"Helping Clients Change Behavior\". Check before citing.</p>`,
      qs: [{ id: "g10", type: "mc", prompt: "Which book does the guide recommend for applying MI in brief medical appointments?", options: ["Hohman (2023)", "Rollnick, Miller & Butler (2022)", "Tahan & Sminkey (2012)"], answer: 1, explain: "It's organised around the four processes in busy medical settings." },
        { id: "g11", type: "text", prompt: "Which reading would you pick next, and why?" }] }
  ],
  related: ["a-uw-oars", "a-mi-quiz", "a-mi-basics", "b-backstory", "a-lundahl"],
  sources: [
    { cite: "Collins, S. (2025). Meta-Competency 7-a: Motivational Interviewing. BHSS Educator's Guide, Version 1. University of Washington Psychiatry & Behavioral Sciences. CC BY-NC. Original of this guide.", find: "University of Washington Psychiatry & Behavioral Sciences (search the title)." },
    { cite: "Frost, H., Campbell, P., Maxwell, M., et al. (2018). Effectiveness of motivational interviewing on adult behaviour change in health and social care settings: A systematic review of reviews. PLoS ONE, 13(10), e0204890.", find: "Open access at journals.plos.org." },
    MR23, RMB,
    { cite: "Frey, J., & Hall, A. (2021). Motivational Interviewing for Mental Health Clinicians: A Toolkit for Skills Enhancement. PESI. (Sample reading listed in the guide.)", find: "PESI; bookshops." },
    { cite: "Levounis, P., Arnaout, B., & Marienfeld, C. (2017). Motivational Interviewing for Clinical Practice. American Psychiatric Association Publishing. https://doi.org/10.1176/appi.books.9781615371860 (sample reading listed in the guide).", find: "APA Publishing; libraries." },
    { cite: "Naar-King, S., & Suarez, M. (2021). Motivational Interviewing with Adolescents and Young Adults (2nd ed.). Guilford Press. (Sample reading listed in the guide.)", find: "Guilford Press; libraries." },
    { cite: "Hohman, M. (2023). Motivational Interviewing in Social Work Practice (2nd ed.). Guilford Press. (Annotated bibliography.)", find: "Guilford Press; libraries." },
    { cite: "Tahan, H. A., & Sminkey, P. V. (2012). Motivational interviewing: Building rapport with clients to encourage desirable behavioral and lifestyle changes. Professional Case Management, 17(4), 164–172. https://doi.org/10.1097/NCM.0b013e318253f029", find: "Journal site; libraries." },
    { cite: "Hettema, J., Steele, J., & Miller, W. R. (2005). Motivational interviewing. Annual Review of Clinical Psychology, 1, 91–111. https://doi.org/10.1146/annurev.clinpsy.1.102803.143833", find: "annualreviews.org; libraries." },
    { cite: "Lundahl, B., & Burke, B. L. (2009). The effectiveness and applicability of motivational interviewing: A practice-friendly review of four meta-analyses. Journal of Clinical Psychology, 65(11), 1232–1245. https://doi.org/10.1002/jclp.20638", find: "Wiley Online Library; libraries." },
    { cite: "Bahafzallah, L., Hayden, K. A., Raffin Bouchal, S., Singh, P., & King-Shier, K. M. (2020). Motivational interviewing in ethnic populations. Journal of Immigrant and Minority Health, 22(4), 816–851. https://doi.org/10.1007/s10903-019-00940-3", find: "Springer; libraries." },
    { cite: "Oh, H., & Lee, C. (2016). Culture and motivational interviewing. Patient Education and Counseling, 99(11), 1914–1919. https://doi.org/10.1016/j.pec.2016.06.010", find: "ScienceDirect; libraries." },
    { cite: "Self, K. J., Borsari, B., Ladd, B. O., Nicolas, G., Gibson, C. J., Jackson, K., & Manuel, J. K. (2023). Cultural adaptations of motivational interviewing: A systematic review. Psychological Services, 20(Suppl. 1), 7–.", find: "APA PsycNet. Page range as printed in the guide (incomplete)." },
    { cite: "Bernal, G., Jiménez-Chafey, M. I., & Domenech Rodríguez, M. M. (2009). Cultural adaptation of treatments: A resource for considering culture in evidence-based practice. Professional Psychology: Research and Practice, 40(4), 361–368. https://doi.org/10.1037/a0016401", find: "APA PsycNet." },
    { cite: "Hwang, W. C. (2020). Culturally adapted psychotherapy. In B. J. Carducci et al. (Eds.), The Wiley Encyclopedia of Personality and Individual Differences (pp. 263–267). Wiley.", find: "Wiley; libraries." },
    { cite: "Sue, D. W. (2003). Cultural competence in the treatment of ethnic minority populations. In Psychological Treatment of Ethnic Minority Populations. Council of National Psychological Associations for the Advancement of Ethnic Minority Interests.", find: "apa.org/pi/oema/resources/brochures/treatment-minority.pdf (as printed)." },
    { cite: "Motivational Interviewing Network of Trainers (2017, July 12). Systematic and meta-analyses of research on motivational interviewing.", find: "motivationalinterviewing.org/sites/default/files/mi_research_reviews_2017.pdf (as printed)." },
    ROS
  ],
  similar: [
    { name: "Psychwire's motivational interviewing videos with William Miller, Theresa Moyers and Stephen Rollnick (YouTube playlist PLffBXI4nwQ4gdfX3L2nloziobaRdwCWSy, as printed)", where: "youtube.com (search \"Psychwire motivational interviewing\")" },
    { name: "Psychwire (2019). The four processes of motivational interviewing, with Theresa Moyers (video, youtu.be/4Hrz9tLUlUw as printed)", where: "YouTube" },
    MINT
  ]
},

{
  id: "a-uw-oars", theme: "A", cat: "academic", level: 3, ev: "strong", mins: 25, format: "Reading guide",
  title: "Reading guide: engagement and OARS in practice (UW MC7-a, LO-3)",
  summary: "The 'Advanced' tier of the UW unit: building engagement with setting and nonverbal cues, then open questions, affirmations, simple and complex reflections, and summaries, with worked examples.",
  adapted: { ...UW, note: "Covers the LO-3 pages in the photos. A list formatting slip in the original (one closed-question example shown as a main bullet) is tidied here." },
  sections: [
    { h: "Engagement and the setting",
      body: `<p>Key terms: <b>engagement</b> is the first step in building a respectful, trusting relationship, so the person can decide whether to work together. <b>Active listening</b> uses verbal and nonverbal cues to stay curious about someone's lived experience; the <b>OARS</b> are its tools. Engagement starts before a word is said: with a calming, inviting space that welcomes everyone.</p>`,
      qs: [{ id: "u1", type: "mc", prompt: "In the guide, what is the first step in building engagement?", options: ["Asking about goals", "Setting up a calm, welcoming space", "Giving information"], answer: 1, explain: "The environment comes first, then nonverbal and verbal skills." }] },
    { h: "Nonverbal cues",
      body: `<p>Nonverbal cues signal openness, acceptance, compassion and engagement. The guide lists an open body stance (arms and legs uncrossed), full attention (no texting; loose rather than fixed eye contact), respecting cultural norms around greetings, language and eye contact, angling your body or chair so you don't cross a boundary of psychological safety, nodding, and mirroring gestures and expressions, <i>except anger</i>.</p>`,
      qs: [{ id: "u2", type: "mc", prompt: "Which expression does the guide say NOT to mirror?", options: ["Sadness", "Anger", "Smiling"], answer: 1, explain: "Mirroring anger can escalate the interaction." },
        { id: "u3", type: "text", prompt: "Next time you're listening to someone, which one cue will you practise? Afterwards, note what you noticed:" }] },
    { h: "Open and closed questions across the processes",
      body: `<p>Open questions (the \"hows, whats and tell-me-abouts\") invite a narrative and build investment, rapport and trust. They serve every process: \"What has your day been like?\" (engaging); \"Tell me more about your goals\" (focusing); \"What makes you want to apply for housing?\" (evoking); \"How will you get to your appointment this week?\" (planning).</p>
<p>Closed questions (often starting with when, who, where, do you, are you) get short answers. They're efficient for intake forms, but they can stall rapport, especially when someone is nervous or less motivated.</p>`,
      qs: [{ id: "u4", type: "grid", prompt: "Which process does each open question mainly serve?",
          rows: ["\"What's important to you about getting your licence back?\"", "\"What would you like us to work on first?\"", "\"How's your week been?\"", "\"What's your first step, and when?\""],
          cols: ["Engaging", "Focusing", "Evoking", "Planning"], answers: [2, 1, 0, 3] }] },
    { h: "Affirmations and reflections",
      body: `<p>In this guide, affirmations express compassion and acceptance and should be the first thing people encounter. For marginalised people they can be a corrective experience. They can be as simple as \"Good morning!\" or \"Nice work making the changes you planned this week.\"</p>
<p><b>Simple reflections</b> stay close to the person's words and help early on or when discord arises. Patient: \"I wish people would get off my case. I don't think my drinking is that big of a deal.\" Simple: \"Your drinking's not a big deal.\" <b>Complex reflections</b>, used as the relationship deepens, continue the thought, hypothesise about feelings, pressures or motives, or clarify conflicting ideas: \"It's frustrating that other people are trying to tell you how to be.\"</p>`,
      qs: [{ id: "u5", type: "mc", prompt: "\"It's frustrating that other people are trying to tell you how to be\" is a complex reflection because it…", options: ["Repeats the exact words", "Guesses at a feeling and pressure underneath", "Asks a question"], answer: 1, explain: "It goes beyond the words to a hypothesis about what's underneath." },
        { id: "u6", type: "text", prompt: "Take a recent complaint of your own. Write a simple reflection and a complex reflection of it:" }] },
    { h: "Summaries, and a quick drill",
      body: `<p>Summaries gather what someone has said into a compact, organised form and let the listener check they're following. The guide's example: \"From everything you just told me, you're really working hard on getting housing. You're frustrated with people trying to tell you what to do about your drinking. You've also had some setbacks with missing an appointment, but you keep coming in to get the paperwork done. You're proud of the progress you have made. Did I get all that right?\"</p>
<p>The guide's \"popcorn\" activity has students call out quick examples of each skill. Do it solo below.</p>`,
      qs: [{ id: "u7", type: "text", prompt: "Popcorn: one open question, one affirmation, one reflection and one summary sentence, as fast as you can:" }] },
    { h: "Label the OARS in a script",
      body: `<p>The guide suggests finding or writing a short helper–client script and labelling each helper line. Here's one, written for this site.</p>
<p>Client: \"I'm here because my sister made me come. I don't really have a drinking problem.\"</p>`,
      qs: [{ id: "u8", type: "grid", prompt: "Which skill is each helper line?",
          rows: ["\"Thanks for coming in, even though it wasn't your idea.\"", "\"What has your sister noticed that worries her?\"", "\"You're not convinced it's a problem.\"", "\"So you came for your sister, you don't see drinking as a big issue, and the hangovers on workdays are getting old. Did I get that right?\""],
          cols: ["Open question", "Affirmation", "Reflection", "Summary"], answers: [1, 0, 2, 3] }] },
    { h: "Closed versus open: a script to try",
      body: `<p>The guide's paired role play uses the same topic twice. First, read only these closed prompts, with nothing added: \"How long have you been unhoused?\" \"Have you tried to get housing before?\" \"Are you ready to get housing now?\" Then switch roles and use only these: \"Tell me a little bit about your housing situation over the past year.\" \"What are your goals for housing?\" \"What would be good next steps for us to work on towards your housing goals?\"</p>
<p>Solo version: answer the closed set about a topic of your own (sleep, money, a habit), then the open set, and compare.</p>`,
      qs: [{ id: "u9", type: "text", prompt: "My topic, and my answers to three closed questions about it:" },
        { id: "u10", type: "text", prompt: "My answers to three open questions on the same topic:" },
        { id: "u11", type: "text", prompt: "What changed between the two sets: length, feeling, ideas that came up?" }] }
  ],
  related: ["a-uw-guide", "a-oars-open", "a-oars-reflect", "a-oars-summary"],
  sources: [
    { cite: "Collins, S. (2025). Meta-Competency 7-a: Motivational Interviewing (LO-3). BHSS Educator's Guide, Version 1. University of Washington Psychiatry & Behavioral Sciences. CC BY-NC. Original of this guide.", find: "University of Washington Psychiatry & Behavioral Sciences (search the title)." },
    MR23, RMB,
    { cite: "Motivational Interviewing Network of Trainers (2020). Practice exercise guidelines for participant trainers (listed in the guide, for LO-2).", find: "motivationalinterviewing.org/sites/default/files/training_exercise_handouts.pdf (as printed)." }
  ],
  similar: [MINT, { name: "Building Motivational Interviewing Skills (Rosengren)", where: "Guilford Press; libraries" },
    { name: "MI Center for Change, \"OARS skills!\" video playlist (listed in the guide; playlist PL2_hw3L0x5vxz87I9NSQak4P_0BMOVdsI as printed, final character unclear in the photo)", where: "YouTube (search \"MI Center for Change OARS\")" }]
},

{
  id: "a-mi-quiz", theme: "A", cat: "worksheet", level: 1, ev: "foundational", mins: 10, format: "Quiz",
  title: "MI vocabulary and processes quiz",
  summary: "Two matching drills from the UW guide's activities: match MI terms to definitions, then name the process in short exchanges.",
  adapted: { ...UW, note: "Built from the guide's \"Vocabulary practice\" and \"Polling to identify MI processes\" activities; the example exchanges are written for this site." },
  sections: [
    { h: "Vocabulary",
      body: `<p>Match each definition to its term. Feedback appears once every row is answered. Review in the <a href="#r-a-uw-guide">reading guide</a>.</p>`,
      qs: [{ id: "z1", type: "grid", prompt: "Which term fits?",
          rows: ["The urge to fix things for someone, which can increase their resistance", "Holding reasons both for and against change", "A middle way between directing and following", "Treating the person as the expert on their own experience", "Stepping into someone's pain wanting to relieve it"],
          cols: ["Ambivalence", "Righting reflex", "Guiding", "Partnership", "Compassion"], answers: [1, 0, 2, 3, 4] }] },
    { h: "Name the process",
      body: `<p>Engaging builds the relationship; focusing agrees on a direction; evoking draws out reasons for change; planning works out how.</p>`,
      qs: [{ id: "z2", type: "grid", prompt: "Which process is the helper mainly in?",
          rows: ["\"Thanks for coming in. How has your week been?\"", "\"Of everything we've talked about, what feels most important to work on?\"", "\"You said you want to be there for your kids. How does drinking fit with that?\"", "\"What's your first step, and what might get in the way?\"", "\"It sounds like you're not sure you want to be here, and that's okay.\""],
          cols: ["Engaging", "Focusing", "Evoking", "Planning"], answers: [0, 1, 2, 3, 0] }] }
  ],
  related: ["a-uw-guide", "a-mi-basics", "a-uw-oars"],
  sources: [
    { cite: "Collins, S. (2025). Meta-Competency 7-a: Motivational Interviewing, sample activities for LO-1 and LO-2. University of Washington. CC BY-NC.", find: "University of Washington Psychiatry & Behavioral Sciences." },
    MR23
  ],
  similar: [MINT]
},

/* ---------- UW: Alternative backstory (metacognition / compassion) ---------- */
{
  id: "b-backstory", theme: "B", cat: "worksheet", level: 1, ev: "moderate", mins: 10, format: "Therapy worksheet",
  title: "The alternative backstory",
  summary: "When someone frustrates you, notice the story you told about them, then write a different one. It loosens a common thinking bias and builds compassion.",
  adapted: { ...UW, note: "Adapted from the guide's \"Alternative Backstory\" classroom activity for LO-1 (acceptance and compassion). The link to attribution bias is added here." },
  sections: [
    { h: "The first story",
      body: `<p>Think of a recent frustrating moment with someone you don't know well: being cut off in traffic, a curt reply, someone pushing in. What did you assume about them? (\"They must be a real jerk to drive like that!\")</p>
<p>That snap judgment is a well-known bias: we tend to explain other people's behaviour by their character and our own by our circumstances. Psychologists call it the <b>fundamental attribution error</b> (Ross, 1977); see the <a href="#r-b-biases">cognitive biases sheet</a>.</p>`,
      qs: [{ id: "k1", type: "text", prompt: "What happened, and what did I assume about the person?" },
        { id: "k2", type: "mc", prompt: "The fundamental attribution error is the tendency to explain others' behaviour by…", options: ["Their situation", "Their character", "Luck"], answer: 1, explain: "We over-weight character for others and situation for ourselves." }] },
    { h: "A different story",
      body: `<p>Now write a plausible alternative that challenges your first assumption. The guide's example: the driver just heard their child was seriously hurt at school and is rushing there. That might bring up: \"Gosh, I hope their kid is okay. I wish they'd been safer, but I might drive like that too if I were worried about family.\"</p>
<p>You don't have to believe the new story. The point is to notice that the first one was a guess too.</p>`,
      qs: [{ id: "k3", type: "text", prompt: "My alternative backstory:" },
        { id: "k4", type: "scale", prompt: "How annoyed do I feel now?", min: 0, max: 10, lo: "Not at all", hi: "Very" },
        { id: "k5", type: "text", prompt: "Turn it around: what backstory would I want someone to imagine for me on a bad day?" }] }
  ],
  related: ["b-biases", "b-thought-record", "c-break", "a-uw-guide"],
  sources: [
    { cite: "Collins, S. (2025). Meta-Competency 7-a: Motivational Interviewing, LO-1 activity \"Alternative Backstory Exercise\". University of Washington. CC BY-NC. Original of this exercise.", find: "University of Washington Psychiatry & Behavioral Sciences." },
    { cite: "Ross, L. (1977). The intuitive psychologist and his shortcomings: Distortions in the attribution process. Advances in Experimental Social Psychology, 10, 173–220.", find: "ScienceDirect; libraries." }
  ],
  similar: [{ name: "Kristin Neff's common humanity practices", where: "self-compassion.org" }, { name: "Cognitive reframing worksheets", where: "therapistaid.com" }]
},

/* ---------- Commit to Study: LASSI Motivation ---------- */
{
  id: "b-motivation", theme: "B", cat: "worksheet", level: 1, ev: "moderate", mins: 20, format: "Therapy worksheet",
  title: "Motivation check: what drives you and what drains you",
  summary: "Name what affects your motivation, reconnect with your goals, try one or two tips for a week, and reflect on what changed.",
  adapted: { ...LASSI, note: "Written for students; the tips work for any long project. The study-spacing tip is linked to the research behind it." },
  sections: [
    { h: "Identify",
      body: `<p>Motivation keeps you going through rough patches, and perseverance comes from effort and motivation together. Sharing goals with peers can keep you on track (and lead to friendships), and motivated people tend to take on challenges to reach their goals.</p>`,
      qs: [{ id: "v1", type: "text", prompt: "Up to five things that affect my motivation, for better or worse:" }] },
    { h: "Inspiration",
      body: `<p>Your own goals, drive and passion can carry you when things get hard. Connecting tasks to <i>why</i> they matter to you tends to sustain effort better than pressure from outside. The <a href="#r-a-values">values sort</a> can help.</p>`,
      qs: [{ id: "v2", type: "text", prompt: "What keeps me going when things get difficult? What are my goals, and why do they matter to me?" }] },
    { h: "Tips to try",
      body: `<p>One tip, \"a little every day instead of cramming\", has strong research behind it: spreading practice over time (spacing) beats massed study for long-term memory (Cepeda et al., 2006; Dunlosky et al., 2013). The handout's specific comparison (a 15–30 minute review after class can beat a 3-hour session before a test) is an illustration rather than a tested figure.</p>
<p>Another: treating mistakes as a chance to regroup. Self-compassion after a failure has been found to increase motivation to improve (Breines & Chen, 2012); see the <a href="#r-c-break">self-compassion break</a>.</p>`,
      qs: [{ id: "v3", type: "checks", prompt: "Pick one or two to try this week", options: [
        "Remind myself this challenge is one small step toward a bigger goal, and it won't last forever.",
        "Notice the small steps adding up, and give myself credit for how far I've come.",
        "Treat a mistake as a chance to reassess, regroup and improve.",
        "Find people or programmes who'll support me and share my goals.",
        "Step back and reframe the situation.",
        "Write a to-do list for the day and check what's coming up.",
        "Work a little every day instead of cramming (15–30 minutes of review).",
        "Schedule breaks and time for self-care."] }] },
    { h: "Reflect",
      body: `<p>Come back after a few days of trying. Log each try so you can see patterns.</p>`,
      qs: [{ id: "v4", type: "log", prompt: "Try log", fields: [{ k: "d", label: "Date", type: "date" }, { k: "t", label: "What I tried", type: "text" }, { k: "m", label: "Motivation after (0–10)", type: "number" }, { k: "n", label: "Notes", type: "textarea" }] },
        { id: "v5", type: "text", prompt: "How have the tips affected my motivation?" },
        { id: "v6", type: "text", prompt: "Explore and reflect: I checked out these resources (from the handout's list or elsewhere). Which helped most, and why or why not?" }] }
  ],
  related: ["a-values", "c-break", "b-journal", "a-ask-yourself"],
  sources: [
    { cite: "Commit to Study. LASSI Worksheet: Motivation (MOT). Original of this exercise.", find: "Printed worksheet." },
    { cite: "Helpful resources printed on the worksheet: a blog post on getting motivated to study, with motivational songs (tinyurl.com/jm2s56p); motivational GIFs for finals (tinyurl.com/h7ees9z); how failures are a chance to learn (tinyurl.com/hl886pm).", find: "As printed; we haven't checked these short links." },
    { cite: "Weinstein, C. E., Palmer, D. R., & Acee, T. W. (2016). LASSI: Learning and Study Strategies Inventory, User's Manual (3rd ed.). H&H Publishing.", find: "H&H Publishing (hhpublishing.com); many college learning centres offer the inventory." },
    { cite: "Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. Psychological Bulletin, 132(3), 354–380.", find: "APA PsycNet; libraries." },
    { cite: "Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013). Improving students' learning with effective learning techniques. Psychological Science in the Public Interest, 14(1), 4–58.", find: "Free via SAGE Journals." },
    { cite: "Breines, J. G., & Chen, S. (2012). Self-compassion increases self-improvement motivation. Personality and Social Psychology Bulletin, 38(9), 1133–1143.", find: "SAGE Journals; libraries." }
  ],
  similar: [{ name: "The Learning Scientists: free guides to six evidence-based study strategies", where: "learningscientists.org" }, { name: "Your college learning or academic success centre (often runs LASSI)", where: "Campus website" }]
}
);


/* ---------- UW guide, remaining pages: LO-4 to LO-9 ---------- */
const UWS = { cite: "Collins, S. (2025). Meta-Competency 7-a: Motivational Interviewing. BHSS Educator's Guide, Version 1. University of Washington Psychiatry & Behavioral Sciences. CC BY-NC.", find: "University of Washington Psychiatry & Behavioral Sciences (search the title)." };
const MARTINO = { cite: "Martino, S., Ball, S. A., Gallon, S. L., Hall, D., Garcia, M., Ceperich, S., Farentions, C., Hamilton, J., & Haussotter, W. (2006). Motivational Interviewing Assessment: Supervisory Tools for Enhancing Proficiency. Northwest Frontier Addiction Technology Transfer Center. (Pages 82–85 on evocation, page 86 on planning, per the guide; author names as printed.)", find: "motivationalinterviewing.org/sites/default/files/mia-step.pdf (as printed)." };
window.LIB.push(

{
  id: "a-uw-focus", theme: "A", cat: "academic", level: 3, ev: "moderate", mins: 25, format: "Reading guide",
  title: "Reading guide: focusing on a goal (UW MC7-a, LO-4 and LO-8)",
  summary: "How MI agrees on a direction: broad exploration versus predefined goals, bubble sheets for agenda mapping, clarifying conversations when someone doesn't know what they want, and how focusing skill is rated.",
  adapted: { ...UW, note: "Combines LO-4 (Advanced) with LO-8 (Practicum), which builds on it. Classroom role plays are adapted for one person." },
  sections: [
    { h: "Focusing, by setting",
      body: `<p><b>Focusing</b> is the second process: mutually deciding on a direction, centred on the person's own goals. Think of it as the goal setting that underpins every later conversation.</p>
<p>In <b>case management or counselling</b>, focusing starts broad. The helper helps the person explore different parts of their life and find what they're most ready, willing and able to work on (\"What brings you here today?\" \"What goals do you have for our sessions?\"). In <b>structured settings</b> such as a vocational training programme, a goal is already set (finish the programme), so focusing narrows to choices within it, such as which track to sign up for.</p>`,
      qs: [{ id: "f1", type: "mc", prompt: "In a vocational programme with a predefined goal, focusing mainly involves…", options: ["Exploring every area of life", "Choices within the set goal, such as which track to take", "Skipping straight to planning"], answer: 1, explain: "The overall goal is given; the person still chooses how." }] },
    { h: "Two ways to hone focus without telling people what to do",
      body: `<p>Even with well-defined tasks, telling people what to do creates resistance. Two alternatives:</p>
<ol><li><b>Start broad, then connect.</b> Ask open questions about the person's goals, then point out where they overlap with what the setting offers: \"It's great that you're interested in feeling more confident asking for what you want. We cover being more assertive in our public speaking class. What do you think about that?\"</li>
<li><b>Open questions about what's available.</b> Still open-ended, but steered from the start: \"Thanks for coming into the vocational counseling program today. What brought you here?\" \"What kinds of jobs are you interested in training for?\"</li></ol>
<p>In LO-8 the guide adds: be <b>transparent</b> when an institutional agenda exists, and stay expansive about the person's own goals to avoid discord.</p>`,
      qs: [{ id: "f2", type: "mc", prompt: "What does the guide say helpers should do about institutional agendas?", options: ["Keep them hidden so the person feels free", "Be transparent about them, while showing interest in the person's own goals", "Put them first"], answer: 1, explain: "Openness about the agenda, plus genuine curiosity about the person's goals." }] },
    { h: "Bubble sheets and clarifying conversations",
      body: `<p>A <b>bubble sheet</b> (agenda mapping) is a page of circles, either pre-filled with topics for a more guided conversation or left blank for a person-led one. It shows the setting's \"menu of options\"; the person picks one or adds their own. <a href="#r-a-bubble">Make your own bubble sheet</a>.</p>
<p>A <b>clarifying conversation</b> fits when someone is dissatisfied but vague (\"Everything's a mess and I don't know where to start,\" \"I don't even know what I want anymore\"). Listen actively, start identifying <i>why</i> they want things better (personal values, for instance), and gently float possible goals with \"I wonder if…\". If they back away, keep listening until another suggestion fits or they offer their own.</p>`,
      qs: [{ id: "f3", type: "mc", prompt: "Someone says, \"I don't even know what I want anymore.\" Which approach does the guide suggest?", options: ["A bubble sheet of the service's programmes", "A clarifying conversation: listen for values, then gently offer \"I wonder if…\"", "A confidence ruler"], answer: 1, explain: "Clarifying conversations are for unclear direction." },
        { id: "f4", type: "text", prompt: "Have a clarifying conversation with yourself: what's bothering me, what does that say about what I value, and \"I wonder if…\" one possible goal:" }] },
    { h: "How focusing skill is rated (LO-8)",
      body: `<p>In practicum, supervisors rate recordings on five global scores from 1 (weaker) to 5 (stronger): <b>establishing focus, holding focus, developing depth and momentum, partnership</b> and <b>empathy</b>. These come from the Motivational Interviewing Focusing Instrument (MIFI), a coding tool for training and assessing focusing in health care and public health (Gobat et al., 2018).</p>`,
      qs: [{ id: "f5", type: "checks", prompt: "After a conversation where you helped someone (or yourself) pick a direction, which did you manage?", options: ["Established a focus", "Held the focus without drifting", "Built depth and momentum", "Worked as partners", "Showed empathy"] }] }
  ],
  related: ["a-bubble", "a-uw-guide", "a-uw-evoke", "a-values"],
  sources: [
    { ...UWS, cite: UWS.cite + " LO-4 and LO-8. Original of this guide." },
    { cite: "Gobat, N., Copeland, L., Cannings-John, R., Robling, M., Carpenter, J., Cowley, L., Williams, D., Sanders, J., Paranjothy, S., & Moyers, T. (2018). \"Focusing\" in motivational interviewing: Development of a training tool for practitioners. European Journal for Person Centered Healthcare, 6(1), 37–49. https://doi.org/10.5750/ejpch.v6i1.1389", find: "Journal site; Cardiff University repository." },
    MR23
  ],
  similar: [{ name: "CAMH TEACH Project (2022, October 6). Agenda mapping (4-minute video with a bubble sheet example)", where: "youtube.com/watch?v=bqK1WMocoVo (as printed)" }, MINT]
},

{
  id: "a-bubble", theme: "A", cat: "worksheet", level: 1, ev: "practice", mins: 10, format: "Therapy worksheet",
  title: "My bubble sheet: choosing what to work on",
  summary: "An agenda map for yourself. Tick the areas on your mind, add your own, then pick one to focus on for now.",
  adapted: { ...UW, note: "Based on the guide's description of bubble sheets (LO-4); the topics are written for this site." },
  sections: [
    { h: "What's on the map",
      body: `<p>A bubble sheet lays out possible topics so you can choose instead of being told. You don't have to work on everything, or anything; seeing the options is the point.</p>`,
      qs: [{ id: "b1", type: "checks", prompt: "Which of these are on your mind lately?", options: ["Sleep", "Alcohol, cannabis or other substances", "Stress or worry", "Mood", "Money", "Work or study", "Relationships or family", "Loneliness or connection", "Physical health or movement", "Food and eating routines", "Screens and phone use", "Housing or where I live", "Being kinder to myself"] },
        { id: "b2", type: "line", prompt: "Any bubbles I'd add?" }] },
    { h: "Pick one",
      body: `<p>Choose the one you're most <b>ready, willing and able</b> to look at, not necessarily the biggest. Then find a matching exercise: <a href="#r-e-sleep-tips">sleep</a>, <a href="#r-d-cannabis-checkin">cannabis</a>, <a href="#r-b-worry-time">worry</a>, <a href="#r-c-break">self-kindness</a>, or <a href="#r-a-ask-yourself">MI questions to ask yourself</a> for anything else.</p>`,
      qs: [{ id: "b3", type: "line", prompt: "The bubble I'll focus on for now:" },
        { id: "b4", type: "scale", prompt: "How ready do I feel to look at it?", min: 0, max: 10, lo: "Not at all", hi: "Completely" },
        { id: "b5", type: "text", prompt: "Why this one, and not one of the others?" }] }
  ],
  related: ["a-uw-focus", "a-ask-yourself", "a-values", "a-rulers"],
  sources: [{ ...UWS, cite: UWS.cite + " LO-4, bubble sheets." }],
  similar: [{ name: "CAMH TEACH Project, \"Agenda mapping\" video", where: "youtube.com/watch?v=bqK1WMocoVo (as printed)" }]
},

{
  id: "a-uw-evoke", theme: "A", cat: "academic", level: 3, ev: "strong", mins: 25, format: "Reading guide",
  title: "Reading guide: evoking change talk with DARN CAT (UW MC7-a, LO-5 and LO-9)",
  summary: "Evocation draws out the why and how of a goal. Learn DARN CAT through the guide's change-versus-sustain table, sort statements yourself, and practise identifying, inviting and responding to change talk.",
  adapted: { ...UW, note: "Combines LO-5 (Advanced) with LO-9 (Practicum). The guide's housing table is reproduced under its CC BY-NC licence; the matching statements are written for this site." },
  sections: [
    { h: "Evocation and DARN CAT",
      body: `<p><b>Evocation</b> draws out a person's reasons for a goal they set while focusing, to strengthen their resolve: the \"why\" and \"how\". Its shorthand is <b>DARN CAT</b>. The helper draws out and highlights <b>D</b>esire, <b>A</b>bility, <b>R</b>easons and <b>N</b>eed; then, as the person gets closer to wanting change, helps cement <b>C</b>ommitment, <b>A</b>ctivation (openness or willingness) and <b>T</b>aking steps.</p>
<p>Language toward the goal is <b>change talk</b>; language for keeping things as they are is <b>sustain talk</b>, which reflects ambivalence. The balance between them predicts change (Miller &amp; Rollnick, 2023), and helpers can shift it by underscoring change talk.</p>`,
      qs: [{ id: "e1", type: "mc", prompt: "Which part of DARN CAT is \"I'm getting my ducks in a row\"?", options: ["Desire", "Commitment", "Taking steps"], answer: 2, explain: "It describes action already under way." }] },
    { h: "The guide's example: moving inside or camping",
      body: `<div class="scroll"><table class="ref"><thead><tr><th></th><th>Change talk</th><th>Sustain talk</th></tr></thead><tbody>
<tr><td>Desire</td><td>\"I want to get housing.\"</td><td>\"I am happy camping outside.\"</td></tr>
<tr><td>Ability</td><td>\"I can get these forms done.\"</td><td>\"I don't know if I can complete the forms myself.\"</td></tr>
<tr><td>Reasons</td><td>\"I want housing so my kid can come visit me.\"</td><td>\"Camping works for me because I don't need to live by anyone else's rules.\"</td></tr>
<tr><td>Need</td><td>\"I gotta move inside.\"</td><td>\"I don't need an apartment right now.\"</td></tr>
<tr><td>Commitment</td><td>\"I can get it together to move in.\"</td><td>\"I've made up my mind to camp this summer.\"</td></tr>
<tr><td>Activation</td><td>\"I am willing to consider housing.\"</td><td>\"I'm considering camping this summer.\"</td></tr>
<tr><td>Taking steps</td><td>\"I'm getting my ducks in a row to move into housing.\"</td><td>\"I'm getting more camping gear today.\"</td></tr></tbody></table></div>
<p class="note small">Reading note: \"I can get it together to move in\" sounds as much like Ability as Commitment. Commitment language is usually more decisive (\"I will\", \"I'm going to\"). The categories overlap, so don't worry about borderline cases.</p>`,
      qs: [{ id: "e2", type: "grid", prompt: "Match each change statement to its DARN CAT category:",
          rows: ["\"I wish I didn't feel so foggy in the mornings.\"", "\"I've stopped drinking at home before; I could do it again.\"", "\"If I cut back, I'd have more money for the trip.\"", "\"I have to do something before my next check-up.\"", "\"I'm going to stop after two drinks on Friday.\"", "\"I'm willing to try a week off.\"", "\"I poured the rest of the bottle out last night.\""],
          cols: ["Desire", "Ability", "Reasons", "Need", "Commitment", "Activation", "Taking steps"], answers: [0, 1, 2, 3, 4, 5, 6] }] },
    { h: "Identify, invite, respond (LO-9)",
      body: `<p>The guide names three parts of evocation in practice: <b>identifying</b> change talk when it appears, <b>inviting</b> more of it, and <b>responding</b> well (reflecting and highlighting it). Evoking and planning are intertwined: planning needs the motivation evocation builds, and evocation gets more grounded once a concrete plan is in view.</p>
<p>The guide's practice drill, \"theatre in the round\", has one person describe a concern while others each try an assigned evoking strategy, using a MINT handout of ten such strategies. Common ones in MI texts include evocative open questions, importance and confidence rulers, looking back, looking forward, querying extremes, and exploring goals and values.</p>`,
      qs: [{ id: "e3", type: "line", prompt: "A concern of my own:" },
        { id: "e4", type: "text", prompt: "Looking back: what was it like before this was a concern? Looking forward: if nothing changes, what's it like in five years? If it changes?" },
        { id: "e5", type: "text", prompt: "Underline your own change talk in the answers above, then reflect it back to yourself in one sentence:" }] }
  ],
  related: ["a-change-sustain", "a-mi-basics", "a-rulers", "a-uw-focus", "a-action-plan"],
  sources: [
    { ...UWS, cite: UWS.cite + " LO-5 and LO-9. Original of this guide." },
    MR23,
    { cite: "Substance Abuse and Mental Health Services Administration (2019). Enhancing Motivation for Change in Substance Use Disorder Treatment (TIP 35), chapter 3, \"Motivational Interviewing as a Counseling Style\".", find: "ncbi.nlm.nih.gov/books/NBK571071/ (as printed); free." },
    { cite: "Eck-Maahs, S. (n.d.). Ten strategies for evoking change talk. Motivational Interviewing Network of Trainers.", find: "motivationalinterviewing.org (PDF linked in the guide)." },
    { cite: "Bethea, A. R. (n.d.). 10 ways to evoke change talk. Georgia Department of Behavioral Health and Developmental Disabilities.", find: "dbhdd.georgia.gov (search \"ways evoke change talk\")." },
    MARTINO
  ],
  similar: [{ name: "SAMHSA TIP 35 (free full text)", where: "ncbi.nlm.nih.gov/books/NBK571071/" }, MINT]
},

{
  id: "a-action-plan", theme: "A", cat: "worksheet", level: 2, ev: "moderate", mins: 20, format: "Therapy worksheet",
  title: "Brief action plan with a confidence ruler",
  summary: "MI's planning process for one person: a short SMART plan, a confidence ruler with the two follow-up questions, accountability, and a reframe for past setbacks.",
  adapted: { ...UW, note: "From LO-6 (co-creating a plan). The plan steps follow the guide's description of brief action planning and are written for self-use." },
  sections: [
    { h: "Before you plan",
      body: `<p>Planning is the fourth MI process, for when motivation is enough. It's fluid: if you notice resistance, go back to engaging; if ambivalence returns, go back to evoking, or refocus the goal. The plan should come from you, honouring your own autonomy. Shifting between processes is normal and likely.</p>`,
      qs: [{ id: "p1", type: "choice", prompt: "Right now, about this change I feel…", options: ["Ready to plan", "Still on the fence (try the evoking guide first)", "Not sure what the goal is (try the bubble sheet)"] }] },
    { h: "A SMART plan",
      body: `<p><b>Brief action planning</b> asks whether you'd like to commit to a concrete plan soon, makes it <b>SMART</b> (specific, measurable, achievable, relevant, time-bound), checks confidence, and sets up accountability.</p>`,
      qs: [{ id: "p2", type: "line", prompt: "What exactly will I do?" }, { id: "p3", type: "line", prompt: "How much, or how will I know I did it?" },
        { id: "p4", type: "line", prompt: "When and where, and for how long?" }, { id: "p5", type: "line", prompt: "Why it matters to me:" }] },
    { h: "Confidence ruler",
      body: `<p>Rate your confidence that you'll carry out this plan. Then two follow-ups: if you're at 7, why 7 and not a lower number like 5? (This surfaces strengths you may not credit.) And what would get you to a 9? If you're below 7, consider shrinking the plan until it's higher. Variations of the ruler can rate importance, willingness or readiness; see the <a href="#r-a-rulers">rulers worksheet</a>.</p>`,
      qs: [{ id: "p6", type: "scale", prompt: "Confidence", min: 1, max: 10, lo: "Not at all confident", hi: "Completely confident" },
        { id: "p7", type: "text", prompt: "Why this number and not a lower one?" },
        { id: "p8", type: "text", prompt: "What would raise it by two points? What barrier could I remove?" },
        { id: "p9", type: "text", prompt: "Accountability: how will I keep track, and who (if anyone) will I tell?" }] },
    { h: "Reframe the setbacks",
      body: `<p>The urge to force a plan through, the righting reflex, works on yourself too, and it tends to backfire. Check you still want this plan; people change their minds. Instead of self-criticism, <b>reframe</b>: shift a perceived obstacle or past setback into a strength or source of learning. The guide's example: \"I've tried cutting back on drinking before, and I always fail\" becomes \"You've really tried to make this work in the past. What you've learned might help set up a plan that's more achievable.\"</p>`,
      qs: [{ id: "p10", type: "text", prompt: "A setback or obstacle I'm worried about:" },
        { id: "p11", type: "text", prompt: "Reframed (what it shows about my effort, and what it taught me):" },
        { id: "p12", type: "log", prompt: "Check-ins", fields: [{ k: "d", label: "Date", type: "date" }, { k: "r", label: "How it went", type: "choice", options: ["Did it", "Partly", "Didn't", "Changed the plan"] }, { k: "n", label: "What I learned", type: "textarea" }] }] }
  ],
  related: ["a-rulers", "a-uw-evoke", "d-stair-step", "c-break"],
  sources: [
    { ...UWS, cite: UWS.cite + " LO-6. Original of this exercise." },
    { cite: "Logan, H. (2024, June 5). The planning task of motivational interviewing and brief action planning! MI Center for Change.", find: "blog.micenterforchange.com (URL as printed in the guide)." },
    { cite: "Miller, W. R., & Rollnick, S. (2002). Motivational Interviewing (2nd ed.): importance and confidence rulers handout, described in the guide as public domain.", find: "guilford.com/add/miller11_old/change_r.pdf (as printed)." },
    MARTINO
  ],
  similar: [
    { name: "Urban Indian Health Institute (2013). Motivational interview planning (handout with planning prompts)", where: "uihi.org (PDF linked in the guide)" },
    { name: "MI Center for Change (2024). Brief action planning for the planning task of MI (2.5-minute video)", where: "youtube.com/watch?v=0CpDEWWv9Z8 (as printed)" },
    { name: "Dawn Clifford's MI Tips (2019). MI tip of the day: the planning process (video)", where: "youtube.com/watch?v=1t6Erbauwpk (as printed)" }
  ]
},

{
  id: "a-oars-selfcheck", theme: "A", cat: "worksheet", level: 3, ev: "practice", mins: 15, format: "Skills practice",
  title: "OARS self-check after a real conversation",
  summary: "The practicum step for one person: after an everyday conversation where you listened, tally your questions, reflections, affirmations and summaries, and track how they change.",
  adapted: { ...UW, note: "Based on LO-7 (integrating OARS) and its self-evaluation option. The tally isn't the MITI; it's a rough personal version." },
  sections: [
    { h: "Pick a safe conversation",
      body: `${SELF}<p>The guide's practice sessions use \"no exits\" rules: the role-play client avoids crises such as suicidal thoughts, suspected abuse or dangerous intoxication. Do the same: practise on ordinary topics. If someone tells you about a crisis, stop practising and help them reach support (in the US, call or text 988, or 911 in an emergency).</p>
<p>What to aim for, from the guide: start with open questions; affirm often, even with a smile or nod; reflect a lot, since reflections are the hardest skill and need the most practice; and summarise at transitions (the guide suggests every few minutes in longer encounters).</p>`,
      qs: [{ id: "c1", type: "mc", prompt: "Which OARS skill does the guide call one of the hardest, needing the most practice?", options: ["Open questions", "Affirmations", "Reflections"], answer: 2, explain: "Especially knowing when to use simple or complex reflections, and when to overshoot or undershoot." }] },
    { h: "Tally it",
      body: `<p>Soon after the conversation, estimate your counts. Researchers coding MI with the MITI watch the <b>ratio of reflections to questions</b>; more reflections than questions is generally the aim. (The MITI 4.2 manual gives exact thresholds; check it before relying on any number.)</p>`,
      qs: [{ id: "c2", type: "log", prompt: "Conversation log", fields: [{ k: "d", label: "Date", type: "date" }, { k: "who", label: "With (no names needed)", type: "text" }, { k: "oq", label: "Open questions", type: "number" }, { k: "cq", label: "Closed questions", type: "number" }, { k: "sr", label: "Simple reflections", type: "number" }, { k: "cr", label: "Complex reflections", type: "number" }, { k: "af", label: "Affirmations", type: "number" }, { k: "su", label: "Summaries", type: "number" }, { k: "n", label: "What went well; what to try next", type: "textarea" }] }] },
    { h: "Validity check",
      body: `<p>The guide's alternative to observer scoring is self-evaluation plus a \"validity check\" from the other people present. If it's natural, ask the person afterwards how it felt to talk with you.</p>`,
      qs: [{ id: "c3", type: "text", prompt: "What did they say, or what did I notice in their response?" }] }
  ],
  related: ["a-oars-open", "a-oars-reflect", "a-oars-summary", "a-uw-oars"],
  sources: [
    { ...UWS, cite: UWS.cite + " LO-7. Original of this exercise." },
    { cite: "Center on Alcohol, Substance Use, and Addictions (n.d.). Motivational Interviewing Treatment Integrity (MITI) code 4.2.", find: "casaa.unm.edu/tools/miti.html (as printed)." },
    { cite: "Center on Alcohol, Substance Use, and Addictions (n.d.). Coding instruments (list of other MI fidelity scales).", find: "casaa.unm.edu/tools/coding-instruments.html (as printed)." }
  ],
  similar: [MINT, { name: "Building Motivational Interviewing Skills (Rosengren)", where: "Guilford Press; libraries" }]
}
);

/* Link the existing MI backgrounder to the new material. */
const basics = window.LIB.find(r => r.id === "a-mi-basics");
if (basics) basics.related = [...new Set([...(basics.related || []), "a-oars-open", "a-uw-guide", "a-change-sustain"])];
}
