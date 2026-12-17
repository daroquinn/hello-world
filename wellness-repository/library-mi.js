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
  adapted: { ...UW, note: "Only the opening pages, LO-1, LO-2 and the start of LO-3 were in the photos; LO-4 to LO-9 are not covered. The printed version was marked valid until 12/31/2025, so check for a newer one. Activities written for classrooms are adapted for one person." },
  sections: [
    { h: "Where this fits",
      body: `<p>The unit teaches MI to behavioral health support specialists (BHSSs) in three tiers, which line up with this site's levels:</p>
<div class="scroll"><table class="ref"><thead><tr><th>Tier</th><th>Learning objectives</th><th>Here</th></tr></thead><tbody>
<tr><td>Foundations</td><td>LO-1 describe the guiding spirit; LO-2 recognise the four processes</td><td>This guide; <a href="#r-a-mi-quiz">vocabulary quiz</a></td></tr>
<tr><td>Advanced</td><td>LO-3 OARS; LO-4 focusing on a goal; LO-5 change vs sustain talk; LO-6 co-creating a plan</td><td><a href="#r-a-uw-oars">LO-3 guide</a>; <a href="#r-a-change-sustain">change and sustain talk</a></td></tr>
<tr><td>Practicum</td><td>LO-7 to LO-9: using OARS, eliciting goals and evoking change talk with real patients</td><td>Not for self-study; needs supervised practice</td></tr></tbody></table></div>`,
      qs: [{ id: "g0", type: "mc", prompt: "Which tier of the unit is built around real patient encounters?", options: ["Foundations", "Advanced", "Practicum"], answer: 2, explain: "Practicum objectives (LO-7 to LO-9) involve actual patients." }] },
    { h: "What MI is, and does it work?",
      body: `<p>The guide calls MI a brief, person-centered, evidence-based \"way of being\" with patients, usable across health care, forensic and community settings. It helps people consider current behaviours (such as substance use), notice any <b>discrepancy</b> between current and desired behaviour, and resolve it toward positive change.</p>
<p>On evidence, it cites a review of reviews (Frost et al., 2018) for MI improving outcomes, particularly for substance use, and points to MINT's database of meta-analyses. <i>Reading note:</i> that review also judged much of the underlying evidence to be of low to moderate quality, with effects varying by behaviour. Use the rescan below to check this summary against the paper.</p>`,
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
        { id: "g9", type: "text", prompt: "For a change you're considering, which process are you in right now? What would the next step look like?" }] }
  ],
  related: ["a-uw-oars", "a-mi-quiz", "a-mi-basics", "b-backstory", "a-lundahl"],
  sources: [
    { cite: "Collins, S. (2025). Meta-Competency 7-a: Motivational Interviewing. BHSS Educator's Guide, Version 1. University of Washington Psychiatry & Behavioral Sciences. CC BY-NC. Original of this guide.", find: "University of Washington Psychiatry & Behavioral Sciences (search the title)." },
    { cite: "Frost, H., Campbell, P., Maxwell, M., et al. (2018). Effectiveness of motivational interviewing on adult behaviour change in health and social care settings: A systematic review of reviews. PLoS ONE, 13(10), e0204890.", find: "Open access at journals.plos.org." },
    MR23, RMB,
    { cite: "Frey, J., & Hall, A. (2021). Motivational Interviewing for Mental Health Clinicians: A Toolkit for Skills Enhancement. PESI. (Sample reading listed in the guide.)", find: "PESI; bookshops." },
    { cite: "Levounis, P., Arnaout, B., & Marienfeld, C. (2017). Motivational Interviewing for Clinical Practice. American Psychiatric Association Publishing. https://doi.org/10.1176/appi.books.9781615371860 (sample reading listed in the guide).", find: "APA Publishing; libraries." },
    { cite: "Naar-King, S., & Suarez, M. (2021). Motivational Interviewing with Adolescents and Young Adults (2nd ed.). Guilford Press. (Sample reading listed in the guide.)", find: "Guilford Press; libraries." },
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
      qs: [{ id: "u7", type: "text", prompt: "Popcorn: one open question, one affirmation, one reflection and one summary sentence, as fast as you can:" }] }
  ],
  related: ["a-uw-guide", "a-oars-open", "a-oars-reflect", "a-oars-summary"],
  sources: [
    { cite: "Collins, S. (2025). Meta-Competency 7-a: Motivational Interviewing (LO-3). BHSS Educator's Guide, Version 1. University of Washington Psychiatry & Behavioral Sciences. CC BY-NC. Original of this guide.", find: "University of Washington Psychiatry & Behavioral Sciences (search the title)." },
    MR23, RMB,
    { cite: "Motivational Interviewing Network of Trainers (2020). Practice exercise guidelines for participant trainers (listed in the guide, for LO-2).", find: "motivationalinterviewing.org/sites/default/files/training_exercise_handouts.pdf (as printed)." }
  ],
  similar: [MINT, { name: "Building Motivational Interviewing Skills (Rosengren)", where: "Guilford Press; libraries" }]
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

/* Link the existing MI backgrounder to the new material. */
const basics = window.LIB.find(r => r.id === "a-mi-basics");
if (basics) basics.related = [...new Set([...(basics.related || []), "a-oars-open", "a-uw-guide", "a-change-sustain"])];
}
