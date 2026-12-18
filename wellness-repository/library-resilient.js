/* Library, part 12: NIH OITE "Becoming a Resilient Scientist" workbooks I, III, IV and V (Sharon L. Milgram).
   Workbook II is already adapted in library-cbt.js. Prompts are reworded; page numbers are the workbooks' own. */
window.LIB = window.LIB || [];
{
const BY = "Sharon L. Milgram, PhD, Director, NIH Office of Intramural Training & Education (OITE), Bethesda, MD";
const WHERE = "NIH OITE (training.nih.gov); search the workbook title. Each accompanies a recorded workshop lecture on OITE's YouTube channel";
const W1 = { title: "Becoming a Resilient Scientist Series, Workbook I: An Introduction to Resilience & Wellness", by: BY, year: "n.d.", where: WHERE };
const W3 = { title: "Becoming a Resilient Scientist Series, Workbook III: Emotions & Emotional Intelligence in the Workplace", by: BY, year: "n.d.", where: WHERE };
const W4 = { title: "Becoming a Resilient Scientist Series, Workbook IV: Self-Advocacy & Assertiveness", by: BY, year: "n.d.", where: WHERE };
const W5 = { title: "Becoming a Resilient Scientist Series, Workbook V: Managing Up to Maximize Mentoring Relationships", by: BY, year: "2022", where: WHERE };
const src = (n, t, y) => ({ cite: `Milgram, S. L. (${y}). Becoming a Resilient Scientist Series, Workbook ${n}: ${t}. NIH Office of Intramural Training & Education.`, find: "training.nih.gov (OITE). Your uploaded PDF." });
const S1 = src("I", "An Introduction to Resilience & Wellness", "n.d."), S3 = src("III", "Emotions & Emotional Intelligence in the Workplace", "n.d."), S4 = src("IV", "Self-Advocacy & Assertiveness", "n.d."), S5 = src("V", "Managing Up to Maximize Mentoring Relationships", "2022");
const LAB = `<p class="note small">Written for trainees in science (students, postdocs, lab staff). Where it says "mentor" or "PI", read whoever guides or supervises you: a manager, teacher, sponsor or elder.</p>`;
const SERIES = { name: "Becoming a Resilient Scientist lecture series (the talks these workbooks accompany)", where: "NIH OITE YouTube channel; training.nih.gov" };
const scale = ["1", "2", "3", "4", "5"];

window.LIB.push(

/* ================= Workbook I ================= */
{
  id: "e-rs1-overview", theme: "E", cat: "reference", level: 1, ev: "practice", mins: 5, format: "Reference sheet",
  title: "Resilience: an overview, and four tools to build it",
  summary: "What resilience is, the seven foundational skills behind it, and the four tools the workbook recommends: journaling, mindfulness, community and therapy. Links to the exercises.",
  adapted: { ...W1, note: "Pages 1–2, paraphrased." },
  sections: [
    { h: "What resilience is",
      body: `<p>The ability to adapt and grow through adversity, to navigate hard challenges with awareness, attention and skill, and to find a constructive way forward through difficult times. It is not a fixed trait but <b>a set of attitudes and behaviours that can be learned</b> through education, self-reflection and practice. The workbook's shorthand: <b>resilience = people + process + preparation</b> (p. 1, citing the APA's "Road to Resilience" and a Psychology Today article on traits of emotionally resilient people).</p>
<p>Foundational skills:</p><ul><li>Self-awareness</li><li>Willingness to change</li><li>Realistic expectations</li><li>Perseverance, and a willingness to let go</li><li>Wanting the best while accepting "what is"</li><li>Reaching positive emotions while still acknowledging and feeling the negative ones</li><li>Setting personal boundaries (see <a href="#r-c-rs4-boundaries">boundaries</a>)</li></ul>`,
      qs: [{ id: "ro1", type: "checks", prompt: "Skills I already lean on:", options: ["Self-awareness", "Willingness to change", "Realistic expectations", "Perseverance and letting go", "Accepting what is", "Feeling both positive and negative emotions", "Boundaries"] },
        { id: "ro2", type: "line", prompt: "The one I most want to grow:" }] },
    { h: "Four tools",
      body: `<dl class="defs"><dt>Journaling</dt><dd>Writing to process what happens. Start with the <a href="#r-b-rs1-journal">resilience journal</a>.</dd>
<dt>Mindfulness</dt><dd>The workbook points to mindful.org's getting-started guide and the Ten Percent Happier, Tara Brach and Insight Timer resources. In this hub: <a href="#r-b-stop">STOP</a> and <a href="#r-b-observe">observing</a>.</dd>
<dt>Community</dt><dd>Peers and groups who understand. See <a href="#r-e-rs1-support">your support group and resources</a>.</dd>
<dt>Therapy</dt><dd>The workbook lists therapist directories beyond campus: GoodTherapy, Therapy Tribe, Inclusive Therapists, and a round-up of directories for therapists of colour (Just Davia).</dd></dl>`,
      qs: [{ id: "ro3", type: "choice", prompt: "Which tool will I try first?", options: ["Journaling", "Mindfulness", "Community", "Therapy"] }] }
  ],
  related: ["b-rs1-journal", "e-rs1-support", "e-rs1-wellness", "f-rs1-collage"],
  sources: [S1, { cite: "American Psychological Association. The Road to Resilience (cited in the workbook; now published as \"Building your resilience\").", find: "apa.org/topics/resilience" }],
  similar: [{ name: "GoodTherapy; Inclusive Therapists; Therapy Tribe (directories named in the workbook)", where: "goodtherapy.org; inclusivetherapists.com; support.therapytribe.com" }, SERIES]
},
{
  id: "b-rs1-journal", theme: "B", cat: "worksheet", level: 1, ev: "practice", mins: 25, format: "Diary prompts",
  title: "Resilience journal: past setbacks, self-talk, asking for help and mindset",
  summary: "Four of the workbook's journaling exercises: a time you came through stronger and a time you didn't, whether you talk to yourself like a jackal or a giraffe, your beliefs about asking for help, and where you hold a growth or fixed mindset.",
  adapted: { ...W1, note: "Journaling exercises I, IV, V and VI (pp. 3, 6–8). Don't worry about grammar or style; just write what comes." },
  sections: [
    { h: "When I was resilient, and when I wasn't",
      body: `<p>Think of a time you faced a hard challenge, worked through it and came out stronger. Then think of a significant challenge where you weren't as resilient as you'd hoped (p. 3).</p>`,
      qs: [{ id: "rj1", type: "text", prompt: "The time I came out stronger. What behaviours and attitudes helped? Which didn't, and how did I keep them small?" },
        { id: "rj2", type: "text", prompt: "The time I struggled more. What got in the way? What made it hard to reach my resilience toolkit?" }] },
    { h: "Jackal or giraffe?",
      body: `<p>Borrowing Nonviolent Communication's animals: the <b>jackal</b> blames, criticises, judges and demands; the <b>giraffe</b> observes, connects, feels and requests (p. 6). Resilience means being thoughtful about how we meet setbacks and how we answer our own distorted self-talk, both the inner critic and the inner champion. Workbook II's version is in <a href="#r-b-hats">HATS</a>.</p>`,
      qs: [{ id: "rj3", type: "text", prompt: "Do I talk to myself like a jackal or a giraffe? And to others? What happens in me when someone jackals at me?" }] },
    { h: "Asking for help",
      body: `<p>"Asking for help is nearly always hard, and nearly always part of the solution" (p. 7, paraphrased). Question your beliefs about seeking help, using resources and receiving feedback.</p>`,
      qs: [{ id: "rj4", type: "text", prompt: "What do I believe about asking for help? Where did those beliefs come from? Are they helping or hurting?" }] },
    { h: "Growth and fixed mindset",
      body: `<p>Drawing on Carol Dweck's <i>Mindset</i> (2008): resilience grows with a growth mindset and the "power of yet" in areas that matter to you (p. 8). See also <a href="#r-b-growth">growth-mindset rewrites</a>.</p>`,
      qs: [{ id: "rj5", type: "text", prompt: "Where do I see a growth mindset in myself, at work or study and elsewhere? Where a fixed one?" },
        { id: "rj6", type: "text", prompt: "Why do I get caught in the fixed mindset, and what helps me hold onto the growth one?" }] }
  ],
  related: ["e-rs1-overview", "b-hats", "b-growth", "e-rs1-support"],
  sources: [S1, { cite: "Dweck, C. S. (2008). Mindset: The New Psychology of Success. Random House. (Cited p. 8.)", find: "Libraries" }, { cite: "Rosenberg, M. B. (2015). Nonviolent Communication: A Language of Life (3rd ed.). PuddleDancer Press. (Origin of the jackal/giraffe language.)", find: "Libraries; cnvc.org" }],
  similar: [SERIES]
},
{
  id: "e-rs1-support", theme: "E", cat: "worksheet", level: 1, ev: "practice", mins: 15, format: "Therapy worksheet",
  title: "Your support group and your resources",
  summary: "Who you turn to in hard times and how to lean on them now, people who could become supports, and a running list of resources and what each could help with.",
  adapted: { ...W1, note: "Journaling exercises II and III (pp. 4–5)." },
  sections: [
    { h: "Who is in your support group?",
      body: `<p>Strong, positive relationships with peers and mentors buffer stress and help protect physical and mental health (p. 4).</p>`,
      qs: [{ id: "su1", type: "text", prompt: "Who do I turn to in difficult times? Why do they matter, and when and how have they supported me?" },
        { id: "su2", type: "text", prompt: "How could I engage with them during what I'm facing now?" },
        { id: "su3", type: "text", prompt: "People I've met who could become supports in the future. How might I reach out to them now?" }] },
    { h: "A gratitude letter",
      body: `<p>The workbook suggests turning your answers into a gratitude letter or email: it's fun, makes someone's day and builds your resilience (p. 4).</p>`,
      qs: [{ id: "su4", type: "text", prompt: "Draft of a thank-you note to one of these people:" }] },
    { h: "Using resources",
      body: `<p>List the resources you already have and what each could help with, then add new ones by asking mentors and peers and doing some research (p. 5). Your <a href="#r-e-crisis-kit">crisis kit</a> may overlap.</p>`,
      qs: [{ id: "su5", type: "log", prompt: "My resources", fields: [{ k: "r", label: "Resource", type: "text" }, { k: "n", label: "Current or new?", type: "choice", options: ["Current", "New"] }, { k: "h", label: "Potentially helpful for", type: "text" }] }] }
  ],
  related: ["e-rs5-mentors", "e-crisis-kit", "b-rs1-journal", "e-rs1-overview"],
  sources: [S1],
  similar: [SERIES]
},
{
  id: "e-rs1-wellness", theme: "E", cat: "selfcare", level: 1, ev: "practice", mins: 15, format: "Self-assessment",
  title: "Wellness assessment: body, mind, heart and spirit",
  summary: "Rate 28 everyday habits from never to always across four areas, then note where you're doing well, where you'd like to improve, and one thing you can do now. Retake every few months.",
  adapted: { ...W1, note: "Wellness assessment and journaling exercise VII (pp. 9–11). Items reworded slightly." },
  sections: [
    { h: "Body",
      body: `<p>"To do well, we have to be well." Rate each from 1 (never) to 5 (always) (p. 9).</p>`,
      qs: [{ id: "wa1", type: "grid", prompt: "Body (1 never, 3 sometimes, 5 always)", rows: ["Enough sleep (7–9 hours a night)", "Balanced, nutritious meals", "Avoiding excess caffeine", "Avoiding excess alcohol and other drugs", "Regular exercise (at least three times a week)", "Regular health care for myself", "Looking after myself when sick, tired or needing a break"], cols: scale }] },
    { h: "Mind",
      body: ``,
      qs: [{ id: "wa2", type: "grid", prompt: "Mind (1 never, 3 sometimes, 5 always)", rows: ["Not getting caught up in perfectionism", "Staying in the present rather than rehashing the past or worrying about the future", "Avoiding negative or deceptive self-talk", "Practising self-affirmation and positive self-talk", "Not judging myself against others", "Giving myself time to explore and learn new things", "Being open to counselling as a way to stay well"], cols: scale }] },
    { h: "Heart",
      body: ``,
      qs: [{ id: "wa3", type: "grid", prompt: "Heart (1 never, 3 sometimes, 5 always)", rows: ["In touch with myself, letting myself feel all my emotions", "Reaching out for support when I need it", "Communicating needs and feelings directly and honestly", "Making time for friends and family", "Doing fun, relaxing things", "Not using my phone heavily to cope or avoid", "Showing compassion to myself and others"], cols: scale }] },
    { h: "Spirit",
      body: ``,
      qs: [{ id: "wa4", type: "grid", prompt: "Spirit (1 never, 3 sometimes, 5 always)", rows: ["Feeling connected to something bigger than me, however I define it", "Seeking out practices, people and places that nurture me spiritually", "Reflecting on and investing in what's meaningful to me", "Reading or watching things that inspire me", "Thinking about and caring for people different from me", "Allowing time just to be (human being, not human doing)", "Doing things that support my life's purpose"], cols: scale }] },
    { h: "To do well, we have to be well",
      body: `<p>This isn't a one-off: retake the assessment every few months and compare (p. 11). Related: <a href="#r-e-please">PLEASE</a>, <a href="#r-e-sleep-audit">sleep self-audit</a>.</p>`,
      qs: [{ id: "wa5", type: "text", prompt: "My current wellness and self-care practice. Where am I doing well?" },
        { id: "wa6", type: "text", prompt: "Where would I like to improve?" },
        { id: "wa7", type: "line", prompt: "Something I can do now:" },
        { id: "wa8", type: "log", prompt: "Retake log", fields: [{ k: "d", label: "Date", type: "date" }, { k: "lo", label: "Lowest area", type: "choice", options: ["Body", "Mind", "Heart", "Spirit"] }, { k: "n", label: "What changed", type: "textarea" }] }] }
  ],
  related: ["e-please", "e-sleep-audit", "f-rs1-collage", "e-rs1-overview"],
  sources: [S1],
  similar: [{ name: "NIH Wellness Toolkit; Greater Good Science Center (named in the workbook)", where: "nih.gov; greatergood.berkeley.edu" }, SERIES]
},
{
  id: "f-rs1-collage", theme: "F", cat: "selfcare", level: 1, ev: "practice", mins: 20, format: "Self-care plan",
  title: "Wellness collage: what brings meaning to your day, week and month",
  summary: "Gather the things that bring you happiness and meaning, including what you do for others, as a collage on paper or a list here.",
  adapted: { ...W1, note: "Wellness collage (p. 12). The workbook suggests a paper collage; the list below is an in-app alternative." },
  sections: [
    { h: "Make the collage",
      body: `<p>Resilience grows when we do things that bring meaning. Make a collage, on paper or here as lists, of what brings you happiness and meaning. While you work, remember: <b>never underestimate the things that bring you happiness and meaning</b>, and <b>never underestimate the power of doing for others</b> (p. 12).</p>`,
      qs: [{ id: "wc1", type: "text", prompt: "In a day:" }, { id: "wc2", type: "text", prompt: "In a week:" }, { id: "wc3", type: "text", prompt: "In a month:" },
        { id: "wc4", type: "text", prompt: "Things I do for others that bring me meaning:" },
        { id: "wc5", type: "line", prompt: "If I made a paper collage, where I'd keep it so I see it:" }] }
  ],
  related: ["e-rs1-wellness", "f-tombstone", "e-pleasant"],
  sources: [S1],
  similar: [SERIES]
},

/* ================= Workbook III ================= */
{
  id: "b-rs3-eq", theme: "B", cat: "reference", level: 1, ev: "moderate", mins: 15, format: "Backgrounder",
  title: "Emotional intelligence: the four domains, and a self-check",
  summary: "What emotional intelligence is, Goleman's four domains, an online quiz the workbook recommends, and a reflection on one area to grow.",
  adapted: { ...W3, note: "Pages 1–4, drawing on Goleman (1998) and the Consortium for Research on Emotional Intelligence in Organizations." },
  sections: [
    { h: "What it is",
      body: `${LAB}<p>Emotional intelligence (EI, or "EQ") is the ability to recognise and manage your own emotions <b>and</b> to recognise and respond well to other people's. It's a set of skills that can be learned. Emotional literacy matters for resilience because emotions strongly shape how we respond to setbacks; building it helps mental health, behaviour and relationships (pp. 1–2).</p>
<div class="scroll"><table class="stack"><thead><tr><th>Domain</th><th>About</th></tr></thead><tbody>
<tr><td>Self-awareness</td><td>Recognising your own emotions and their impact</td></tr>
<tr><td>Self-management</td><td>Managing your own emotions and their impact</td></tr>
<tr><td>Social awareness</td><td>Accurately reading others' emotions and behaviour</td></tr>
<tr><td>Relationship management</td><td>Inspiring, influencing and motivating others while handling conflict well</td></tr></tbody></table></div>
<p class="small muted">The workbook's printed description of self-management repeats self-awareness's wording; the line above uses the usual definition. Its quiz (MindTools) splits things a little differently: self-regulation plus motivation ≈ self-management, empathy ≈ social awareness, social skills ≈ relationship management (p. 2).</p>`,
      qs: [{ id: "eq1", type: "grid", prompt: "Which domain?", rows: ["Noticing I'm getting defensive in a meeting", "Taking a breath before replying to an annoying email", "Sensing a friend is upset despite their 'I'm fine'", "Helping two colleagues settle a disagreement"], cols: ["Self-awareness", "Self-management", "Social awareness", "Relationship management"], answers: [0, 1, 2, 3] }] },
    { h: "Self-check",
      body: `<p>The workbook asks you to take the free emotional intelligence quiz on MindTools (no sign-up needed) and look at your breakdown by area. If that page has moved, rate yourself on the four domains below instead.</p>`,
      qs: [{ id: "eq2", type: "grid", prompt: "Where I'd place myself", rows: ["Self-awareness", "Self-management", "Social awareness", "Relationship management"], cols: ["A strength", "Middling", "Needs work"] },
        { id: "eq3", type: "text", prompt: "What did I learn? Did anything surprise me?" },
        { id: "eq4", type: "text", prompt: "One area to improve, and how I'll do it:" }] }
  ],
  related: ["b-rs3-rabbits", "c-rs3-lessons", "b-observe"],
  sources: [S3, { cite: "Goleman, D. (1998). Working with Emotional Intelligence. Bantam. (Cited p. 3.)", find: "Libraries" }, { cite: "Salovey, P., & Mayer, J. D. (1990). Emotional intelligence. Imagination, Cognition and Personality, 9(3), 185–211. (Listed in the workbook's further reading.)", find: "Journal databases" }],
  similar: [{ name: "Emotional intelligence quiz", where: "mindtools.com (search \"emotional intelligence quiz\")" }, { name: "Emotional Agility (Susan David, 2016); Emotional Intelligence 2.0 (Bradberry & Greaves, 2009)", where: "Libraries (workbook's further reading)" }, SERIES]
},
{
  id: "b-rs3-rabbits", theme: "B", cat: "worksheet", level: 1, ev: "practice", mins: 10, format: "Mood tracker",
  title: "R.A.B.B.I.T.S. and a week of mood tracking",
  summary: "Seven steps for meeting a feeling, a model of how work events become emotions, attitudes and behaviour, and a week-long tracker to spot your patterns.",
  adapted: { ...W3, note: "Pages 5–9: RABBITS, the emotional-impacts model, the mood-tracking exercise and journaling exercise I." },
  sections: [
    { h: "R.A.B.B.I.T.S.",
      body: `<p>With any feeling, aim to (p. 5):</p><dl class="defs">
<dt>R</dt><dd>Recognise it</dd><dt>A</dt><dd>Acknowledge it</dd><dt>B</dt><dd>Breathe deeply</dd><dt>B</dt><dd>Be with it; don't suppress it</dd>
<dt>I</dt><dd>Interpret it accurately</dd><dt>T</dt><dd>Take action, or know when not to</dd><dt>S</dt><dd>Seek support and guidance when needed</dd></dl>`,
      qs: [{ id: "rb1", type: "mc", prompt: "Which step guards against acting on a misread feeling?", options: ["Breathe deeply", "Interpret it accurately", "Seek support"], answer: 1 }] },
    { h: "From events to behaviour",
      body: `<p>The workbook's model (p. 6): <b>work events</b> (daily hassles and lifts) stir <b>emotions</b> (comfortable or uncomfortable), which shape <b>attitudes</b> (satisfied or not, connected or not, useful or useless) and then <b>behaviour</b> (helpful or unhelpful, engage or withdraw, persist or give up). Emotional awareness, accurate interpretation and regulation are where emotional intelligence steps in, so decisions are judgement-driven rather than emotion-driven. Run it backwards, too: start from a behaviour and ask what attitude, emotion and event lie behind it (p. 8).</p>`,
      qs: [{ id: "rb2", type: "log", prompt: "Mood tracker (aim for a week)", fields: [{ k: "d", label: "Date", type: "date" }, { k: "e", label: "Event (hassle or lift)", type: "text" }, { k: "f", label: "Emotion", type: "text" }, { k: "c", label: "Comfortable?", type: "choice", options: ["Comfortable", "Uncomfortable", "Mixed"] }, { k: "a", label: "Attitude it led to", type: "text" }, { k: "b", label: "What I did", type: "textarea" }] }] },
    { h: "End of the week",
      body: `<p>Look back over your tracker (p. 9). Compare with <a href="#r-b-ants">the ANT journal</a> if you keep one.</p>`,
      qs: [{ id: "rb3", type: "text", prompt: "What did I notice about my emotions, their causes and my behaviour? Is there a pattern? What underlies my attitudes and actions?" }] }
  ],
  related: ["b-rs3-eq", "c-rs3-lessons", "b-ants", "b-stop"],
  sources: [S3, { cite: "Healthline. How to keep a mood journal (linked from the workbook's mood-tracking page).", find: "healthline.com" }],
  similar: [SERIES]
},
{
  id: "c-rs3-lessons", theme: "C", cat: "worksheet", level: 1, ev: "practice", mins: 25, format: "Diary prompts",
  title: "Where my emotional rules came from, and tolerating frustration",
  summary: "Journal about what your childhood, your cultures and your workplace taught you about feelings, keep what helps, then practise sitting with frustration, irritation and anger without acting them out.",
  adapted: { ...W3, note: "Journaling exercises II–V (pp. 10–14)." },
  sections: [
    { h: "Lessons from childhood and culture",
      body: `<p>Each of us absorbed messages about which emotions are allowed and how to show them. Some still help; some don't (pp. 10–11).</p>`,
      qs: [{ id: "el1", type: "text", prompt: "What did I learn about emotions and expressing them as a child? What helps me now, and what doesn't?" },
        { id: "el2", type: "text", prompt: "What messages came from the culture(s) I grew up in or spent a lot of time in? What helps, and what doesn't?" }] },
    { h: "Lessons from where I work or study",
      body: `<p>The workbook asks about your lab's culture and the culture of science (p. 12). Use whatever setting you spend your days in.</p>`,
      qs: [{ id: "el3", type: "text", prompt: "What messages about emotions am I getting from my workplace or field now?" }] },
    { h: "Emotions of discomfort",
      body: `<p>Treat frustration, irritation and anger as a dimmer switch and an early-warning system: useful when they prompt constructive action, harmful when we act out (p. 13). <b>Frustration and discomfort tolerance</b> is the learned ability to keep going through obstacles and delays, accepting uncomfortable feelings for the sake of something that matters, and to set aside emotions that are getting in the way. See also <a href="#r-c-anger">self-compassion for anger</a>.</p>`,
      qs: [{ id: "el4", type: "text", prompt: "What do frustration, irritation or anger look and feel like for me?" },
        { id: "el5", type: "checks", prompt: "Reframes to try next time (p. 14):", options: ["Is this worth getting heated about?", "Is there another approach?", "What would I tell a friend?", "Picture the moment from a calm distance"] },
        { id: "el6", type: "text", prompt: "A recent frustration, worked through with one of those reframes:" }] }
  ],
  related: ["b-rs3-rabbits", "c-rs4-boundaries", "c-anger", "c-friend"],
  sources: [S3, { cite: "Mesquita, B., & Frijda, N. H. (1992). Cultural variations in emotions: A review. Psychological Bulletin, 112(2), 179–204. (Workbook's further reading.)", find: "APA PsycNet" }],
  similar: [{ name: "Writing for Emotional Balance (Beth Jacobs, 2004)", where: "New Harbinger (workbook's further reading)" }, SERIES]
},

/* ================= Workbook IV ================= */
{
  id: "c-rs4-boundaries", theme: "C", cat: "worksheet", level: 1, ev: "practice", mins: 25, format: "Diary prompts",
  title: "Boundaries and assertiveness: what I learned, and what I need now",
  summary: "What assertiveness and boundaries are, what gets in the way, and five journal exercises on what your family and culture taught you, what you'd say yes and no to, and times you were and weren't assertive.",
  adapted: { ...W4, note: "Pages 1–9." },
  sections: [
    { h: "A question to start",
      body: `<p>Write without stopping (p. 1). What holds us back is usually either something to change in ourselves or something we need to say to someone else.</p>`,
      qs: [{ id: "bd1", type: "text", prompt: "Is something bothering me enough to be a distraction, getting in the way of my success, someone I need to talk to, or something I'd benefit from changing?" }] },
    { h: "What assertiveness and boundaries are",
      body: `<p><b>Assertiveness</b>: expressing your feelings, rights and needs while respecting other people's; communicating directly, openly and honestly; and setting boundaries that fit the situation (p. 2).</p>
<p><b>Boundaries</b> decide what actions, words and behaviour we'll accept from others, and what we will and won't share. They protect us from overworking, absorbing other people's emotions, breaching our ethics, taking in unwarranted input, and doing things we don't want to do (p. 3). We learn them in childhood, from family, culture and experience. Three things get in the way: <b>cognitive distortions</b> (see <a href="#r-b-distortions">the ten thinking traps</a>), <b>shame and feeling "less than"</b>, and <b>missing assertiveness skills</b> (p. 4).</p>`,
      qs: [{ id: "bd2", type: "checks", prompt: "What gets in the way of my boundaries?", options: ["Cognitive distortions", "Shame or feeling 'less than'", "Not knowing what to say", "Something else"] }] },
    { h: "Boundaries journal",
      body: `<p>Exercises I–III (pp. 5–7).</p>`,
      qs: [{ id: "bd3", type: "text", prompt: "What did I learn about boundaries from my family and culture? What helps me now, and what doesn't?" },
        { id: "bd4", type: "text", prompt: "What boundaries would help with what I'm facing now?" },
        { id: "bd5", type: "line", prompt: "What I'd love to say no to right now:" }, { id: "bd6", type: "line", prompt: "What I'd love to say yes to right now:" },
        { id: "bd7", type: "text", prompt: "Actions I need to take to start putting helpful boundaries in place:" }] },
    { h: "Assertiveness journal",
      body: `<p>Exercises IV–V (pp. 8–9). Letting go of unhelpful habits takes commitment and practice, but it can be done.</p>`,
      qs: [{ id: "bd8", type: "text", prompt: "What did my family and cultures teach me about being assertive and having hard conversations? Which messages help, and which don't?" },
        { id: "bd9", type: "text", prompt: "A time I struggled to be assertive in an important relationship: what happened, why, how it felt, what I wish had gone differently." },
        { id: "bd10", type: "text", prompt: "A time I was assertive and communicated my needs well: what happened, why, how it felt, anything I'd change." }] }
  ],
  related: ["c-rs4-toolkit", "c-rs4-no", "c-needs", "b-distortions"],
  sources: [S4],
  similar: [{ name: "The Assertiveness Workbook (Randy Paterson, 2000); Your Perfect Right (Alberti & Emmons)", where: "Libraries (workbook's further reading)" }, SERIES]
},
{
  id: "c-rs4-toolkit", theme: "C", cat: "reference", level: 1, ev: "practice", mins: 8, format: "Reference sheet",
  title: "Assertiveness toolkit: decision questions and five techniques",
  summary: "Questions to think through before a hard conversation, and five assertive communication techniques: I-statements, empathic listening, fogging, the stuck record and negative or positive inquiry.",
  adapted: { ...W4, note: "Assertiveness toolkit (pp. 10–11), which credits SkillsYouNeed's assertiveness techniques page." },
  sections: [
    { h: "Before you speak",
      body: `<p>Decision-making questions (p. 10):</p><ul>
<li>What are my options?</li><li>What's the best possible outcome for me? The worst?</li><li>Are there middle outcomes I could be happy with?</li>
<li>Can I offer anything that eases the other person's concerns or meets their needs?</li><li>Who can help me prepare?</li><li>If needed, who can add to my safety?</li></ul>`,
      qs: [{ id: "tk1", type: "text", prompt: "A conversation I'm facing, run through these questions:" }] },
    { h: "Five techniques",
      body: `<dl class="defs">
<dt>I-statements</dt><dd>Owning your feelings, wants and needs, and saying them clearly. Practise in <a href="#r-c-rs4-no">I-statements and saying no</a>.</dd>
<dt>Empathic listening</dt><dd>Every so often, summarising what you think the other person thinks, feels, means and needs, without necessarily agreeing.</dd>
<dt>Fogging</dt><dd>Calmly giving a minimal response that acknowledges whatever is true in a criticism, without getting defensive or arguing.</dd>
<dt>Stuck record</dt><dd>Repeating what you want, again and again, without raising your voice, getting angry or chasing side issues.</dd>
<dt>Negative or positive inquiry</dt><dd>Asking questions to find out what feedback really means when you need more to learn from it.</dd></dl>`,
      qs: [{ id: "tk2", type: "grid", prompt: "Which technique?", rows: ["\"You may be right that I've been late twice this month.\"", "\"So you're worried the deadline will slip and you'll take the blame?\"", "\"I understand. I still need the report by Friday.\"", "\"What specifically about my draft felt unclear?\""], cols: ["Fogging", "Empathic listening", "Stuck record", "Inquiry"], answers: [0, 1, 2, 3] }] }
  ],
  related: ["c-rs4-no", "c-rs4-boundaries", "b-rs5-conversation", "a-oars-reflect"],
  sources: [S4, { cite: "SkillsYouNeed. Assertiveness techniques (cited p. 11).", find: "skillsyouneed.com" }],
  similar: [{ name: "When I Say No, I Feel Guilty (Manuel J. Smith)", where: "Libraries; origin of fogging and the broken record (workbook's further reading)" }, SERIES]
},
{
  id: "c-rs4-no", theme: "C", cat: "worksheet", level: 1, ev: "practice", mins: 10, format: "Exercise",
  title: "I-statements and saying no",
  summary: "Build an I-statement for a situation you're in, run a request through nine questions to decide whether to say no, then write and practise your no.",
  adapted: { ...W4, note: "Pages 12–14." },
  sections: [
    { h: "Practise an I-statement",
      body: `<p>The structure (p. 12), not always all four parts: <b>"I feel…"</b> / <b>"When ___, I…"</b> / <b>"Because of ___, I…"</b> / <b>"I would like…"</b></p>`,
      qs: [{ id: "ns1", type: "line", prompt: "The situation:" }, { id: "ns2", type: "text", prompt: "My I-statement:" }] },
    { h: "Should I say no?",
      body: `<p>Questions to ask yourself (p. 13).</p>`,
      qs: [{ id: "ns3", type: "line", prompt: "The request:" },
        { id: "ns4", type: "checks", prompt: "Tick each that's true:", options: ["It helps me reach an important goal", "It advances my career or studies", "It gives me some intangible benefit I care about now", "It has a deadline I can't move", "It ranks high among everything else going on", "It's from someone I can't ignore", "It's from someone I really care about", "It will matter in a week, month or year", "It matters if I don't do it"] }] },
    { h: "Say it",
      body: `<p>Don't over-apologise, and don't say "ask me again" unless you mean it (p. 14). Ways to say it, reworded from the workbook:</p><ul>
<li>"I've got a lot on and can't take on anything new right now."</li><li>"My situation right now makes it hard for me to…"</li>
<li>"I can't take part in this one. Maybe another time."</li><li>"I'd like to help with ___, but this is a really busy time. Let's find a time to talk about it."</li></ul>`,
      qs: [{ id: "ns5", type: "text", prompt: "My no-statement:" }, { id: "ns6", type: "choice", prompt: "Did I use it?", options: ["Yes, it went well", "Yes, it was hard", "Not yet"] }] }
  ],
  related: ["c-rs4-toolkit", "c-rs4-boundaries", "c-needs"],
  sources: [S4],
  similar: [SERIES]
},

/* ================= Workbook V ================= */
{
  id: "e-rs5-mentors", theme: "E", cat: "worksheet", level: 2, ev: "practice", mins: 25, format: "Therapy worksheet",
  title: "Mapping your mentors: needs, roles and finding new ones",
  summary: "List what you need guidance on, map who fills the roles of supervisor, mentor, coach and advocate, and plan how to find and approach a new mentor.",
  adapted: { ...W5, note: "Pages 1–6." },
  sections: [
    { h: "What I need, and who provides it",
      body: `${LAB}<p>Start broad: everything you need, want or expect guidance on (p. 1). Then the four roles (p. 2), which one person may fill several of, though we usually need several people over a life:</p><dl class="defs">
<dt>Supervisor</dt><dd>Makes sure the work gets done.</dd><dt>Mentor</dt><dd>Advises on personal and professional development.</dd>
<dt>Coach</dt><dd>Teaches specific skills for your work and career.</dd><dt>Advocate</dt><dd>Speaks up for you about advancement.</dd></dl>`,
      qs: [{ id: "mn1", type: "text", prompt: "Everything I currently need, want or expect guidance on:" },
        { id: "mn2", type: "log", prompt: "My support network (p. 3)", fields: [{ k: "r", label: "Role", type: "choice", options: ["Supervisor", "Mentor", "Coach", "Advocate"] }, { k: "n", label: "Name", type: "text" }, { k: "g", label: "Consistently gives me", type: "text" }, { k: "w", label: "What I'd like more of", type: "text" }, { k: "h", label: "How I can raise it with them", type: "text" }, { k: "s", label: "Where else I can get it", type: "text" }] }] },
    { h: "Why more than one",
      body: `<p>Several mentors support a many-sided life and career and spread the risk of relying on one person (p. 4). Questions as you look:</p><ul>
<li>What do I want guidance on, and do they have (or can they reach) that expertise?</li><li>Where could I find someone? Which networks can I tap? Can my current mentor introduce me?</li>
<li>What signs would tell me the relationship is comfortable enough? Are they available?</li><li>How can I ask for the right balance of encouragement and hard questions?</li>
<li>Can I ask their current mentees about their style?</li><li>What are the risks and rewards of asking? Does it need to be formal, or can it be as-needed?</li></ul>`,
      qs: [{ id: "mn3", type: "text", prompt: "Someone I could approach, and my answers to the questions that matter most:" }] },
    { h: "What I'm looking for",
      body: `<p>Possible questions to ask a potential mentor: What's your ideal mentoring relationship? How do you like to support people? What do you expect of mentees? What could I bring that would help? (p. 5)</p>`,
      qs: [{ id: "mn4", type: "grid", prompt: "I'm looking for someone who is more…", rows: ["Strict (firm boundaries) or flexible (autonomy)", "Focused on work only, or on me as a whole person", "Fact-oriented, or facts plus stories", "Sharing my interests, or introducing new ones", "Instruction-based, or teaching by action and example"], cols: ["The first", "Either", "The second"] },
        { id: "mn5", type: "checks", prompt: "Qualities to check for in someone I have in mind:", options: ["Available (time, energy)", "Willing to invest in the relationship", "A strong communicator", "Non-judgmental", "A good listener", "Resilient and inspiring", "Open to new perspectives", "Adaptable", "Empathetic", "Skilled at meaningful feedback", "Able to take feedback well", "Growth rather than fixed mindset", "Knows outside resources", "Passionate about the topic", "Respectful", "Able to track our progress", "A lifelong learner", "Willing to share knowledge"] }] },
    { h: "Making contact",
      body: `<p>Reaching out can be stressful. Plan it (p. 6).</p>`,
      qs: [{ id: "mn6", type: "choice", prompt: "How I'll approach them:", options: ["Email", "Phone", "Text", "In person"] },
        { id: "mn7", type: "text", prompt: "What I'll say, which needs I'll share, and how I'll learn about their interests first:" },
        { id: "mn8", type: "line", prompt: "What to bring (e.g. a CV or some work), and time to prepare and debrief:" },
        { id: "mn9", type: "line", prompt: "How I'll follow up with thanks, and a request to meet again if it fits:" }] }
  ],
  related: ["e-rs1-support", "b-rs5-styles", "a-t45-helper"],
  sources: [S5],
  similar: [{ name: "Entering Mentoring and other CIMER resources on mentoring relationships", where: "cimerproject.org" }, SERIES]
},
{
  id: "b-rs5-styles", theme: "B", cat: "worksheet", level: 2, ev: "practice", mins: 25, format: "Therapy worksheet",
  title: "Managing up: communication styles, conflict styles and flexing",
  summary: "Compare your style with your mentor's or manager's, learn the five conflict styles and when each fits, adapt to four communication styles, and plan how to flex.",
  adapted: { ...W5, note: "Pages 7–13. The conflict styles follow the Thomas–Kilmann model; the communication styles are based on Darling & Leffel (2010)." },
  sections: [
    { h: "Your style and theirs",
      body: `${LAB}<p>Managing up means learning to work effectively with whoever supervises you (p. 7).</p>`,
      qs: [{ id: "ms1", type: "text", prompt: "My communication style at work, and theirs:" },
        { id: "ms2", type: "text", prompt: "Where our styles mesh, where they clash, and where they need adapting:" },
        { id: "ms3", type: "log", prompt: "Pros and cons of their approach for my goals (p. 8)", fields: [{ k: "a", label: "Area", type: "choice", options: ["The work itself", "Professional / career", "Psychosocial / emotional", "Other"] }, { k: "p", label: "Pros", type: "textarea" }, { k: "c", label: "Cons", type: "textarea" }] }] },
    { h: "Five conflict styles",
      body: `<p>Conflict is a normal part of any long relationship (p. 9). When each style fits (p. 10):</p>
<div class="scroll"><table class="stack"><thead><tr><th>Style</th><th>Fits when</th><th>Doesn't fit when</th></tr></thead><tbody>
<tr><td>Avoiding</td><td>The issue isn't critical right now; you don't feel safe speaking up</td><td>The issue matters; avoiding has become an unhealthy pattern</td></tr>
<tr><td>Accommodating</td><td>Any outcome is fine, or at least tolerable, for both</td><td>The difference in outcome is critical; it's become an unhealthy pattern</td></tr>
<tr><td>Compromising</td><td>Either outcome is fine; win/lose beats lose/lose</td><td>The solution doesn't work for you and isn't tolerable</td></tr>
<tr><td>Competing</td><td>The outcome is critical to you; you're sure you're right; safety or ethics are at stake</td><td>It's your go-to style and you're alienating people</td></tr>
<tr><td>Collaborating</td><td>The relationship, fairness and everyone's commitment are the priority</td><td>Time is short, there's manipulation or overload, or other goals come first</td></tr></tbody></table></div>`,
      qs: [{ id: "ms4", type: "choice", prompt: "My usual conflict style:", options: ["Avoiding", "Accommodating", "Compromising", "Competing", "Collaborating"] },
        { id: "ms5", type: "choice", prompt: "Their usual style, as I see it:", options: ["Avoiding", "Accommodating", "Compromising", "Competing", "Collaborating"] },
        { id: "ms6", type: "text", prompt: "Their hot buttons, and the best times to raise hard topics:" },
        { id: "ms7", type: "text", prompt: "When I use each style well and badly, and one I'd like to try:" }] },
    { h: "Adapting to their communication style",
      body: `<p>Suggestions, not rules; most people mix styles (p. 11):</p><dl class="defs">
<dt>Amiable</dt><dd>Match a calmer pace and tone; invite opinions; welcome feedback and questions; avoid judgement or an aggressive tone; listen patiently; agree outcomes together and keep talking.</dd>
<dt>Expressive</dt><dd>Respect their energy; be open and responsive; treat debate as idea-forming, not attack; balance socialising with focus; start from the big idea; use stories; write down who does what by when and follow up.</dd>
<dt>Analytical</dt><dd>Come prepared with information from several angles; be more formal than personal and respect their time; use facts and precise language; explain risks and rewards; give them time to process; be concrete; anticipate scepticism and follow up in writing.</dd>
<dt>Driver</dt><dd>Respect time limits; be direct, efficient and concise; focus on results with evidence; consider all options, and don't accept a compromise that doesn't work for you if you've proposed a sound solution.</dd></dl>`,
      qs: [{ id: "ms8", type: "choice", prompt: "They're mostly…", options: ["Amiable", "Expressive", "Analytical", "Driver", "A mix"] },
        { id: "ms9", type: "text", prompt: "I'll flex my style by… and remember to do it using… (self-talk, reminders, mindfulness in the moment):" },
        { id: "ms10", type: "text", prompt: "Signs it's working (how I feel during and after, changes in the work or relationship, asking for feedback):" },
        { id: "ms11", type: "text", prompt: "Tactics they appreciate, and comfortable ways I can adapt:" }] }
  ],
  related: ["b-rs5-conversation", "e-rs5-mentors", "c-rs4-toolkit"],
  sources: [S5, { cite: "Darling, J., & Leffel, A. (2010). Developing the leadership team in an entrepreneurial venture: A case focusing on the importance of styles. Journal of Small Business & Entrepreneurship, 23(3), 355–371. https://doi.org/10.1080/08276331.2010.10593490", find: "Journal databases (cited p. 13)" }, { cite: "Thomas, K. W., & Kilmann, R. H. Thomas–Kilmann Conflict Mode Instrument (linked p. 10).", find: "kilmanndiagnostics.com" }],
  similar: [SERIES]
},
{
  id: "b-rs5-conversation", theme: "B", cat: "worksheet", level: 2, ev: "practice", mins: 30, format: "Therapy worksheet",
  title: "Preparing for a hard conversation with someone above you",
  summary: "Questions to prepare your clear ask, a check-in on the emotions you bring, and a two-scenario worksheet for testing worst-case fears against evidence.",
  adapted: { ...W5, note: "Pages 14–19." },
  sections: [
    { h: "Prepare",
      body: `${LAB}<p>Sometimes you'll need to ask them to adapt to you, through a conversation about your goals, wants and needs (p. 14).</p>`,
      qs: [{ id: "cv1", type: "text", prompt: "My rights and responsibilities in this relationship, and the assertiveness skills I'll need:" },
        { id: "cv2", type: "text", prompt: "Style differences likely to come up, and how I'll handle them:" },
        { id: "cv3", type: "text", prompt: "The perspective I want to get across, and what theirs might be:" },
        { id: "cv4", type: "line", prompt: "My clear ask:" },
        { id: "cv5", type: "text", prompt: "Questions they might ask, and outside pressures (deadlines, the group, collaborators):" },
        { id: "cv6", type: "line", prompt: "Who I can practise with:" }] },
    { h: "What am I bringing in?",
      body: `<p>Emotions are critical data and shouldn't be ignored, but acting on emotion alone means reacting instead of responding (p. 15). Ways to respond: breathe, ask clarifying questions, slow down and summarise, pause, refocus on the process. See <a href="#r-b-stop">STOP</a>.</p>`,
      qs: [{ id: "cv7", type: "choice", prompt: "I'm coming in…", options: ["Open and optimistic", "Closed and fearful", "Pessimistic", "Anxious", "Mixed"] },
        { id: "cv8", type: "text", prompt: "What I feel in my body, where, and what it's telling me:" },
        { id: "cv9", type: "text", prompt: "My reaction tendency, and how I'd rather respond:" }] },
    { h: "Testing my fears",
      body: `<p>Cognitive distortions are a big barrier to managing up (p. 16). Pick a specific situation you're struggling to raise. Fill in one or two scenarios (pp. 16–19). Background: <a href="#r-b-distortions">the ten thinking traps</a>.</p>`,
      qs: [{ id: "cv10", type: "checks", prompt: "Distortions that may be present:", options: ["All-or-nothing thinking", "Catastrophising", "Overgeneralising", "Emotional reasoning", "Jumping to conclusions", "Mind-reading", "Predicting the future", "Minimising the positive", "Imposter fears"] },
        { id: "cv11", type: "log", prompt: "Scenarios", fields: [{ k: "w", label: "Worst case playing in my mind", type: "textarea" }, { k: "e", label: "Concrete evidence it could happen", type: "textarea" }, { k: "d", label: "Distorted thoughts or past experiences feeding the worry", type: "textarea" }, { k: "p", label: "Evidence from past encounters with this person", type: "textarea" }, { k: "m", label: "If the worst happened, how I'd manage", type: "textarea" }, { k: "h", label: "Who can help me with these distortions", type: "text" }] },
        { id: "cv12", type: "line", prompt: "The best case is:" }, { id: "cv13", type: "line", prompt: "The most probable case is:" },
        { id: "cv14", type: "text", prompt: "Evidence for the best or most probable case, and what I'll take from this next time:" }] }
  ],
  related: ["b-rs5-styles", "c-rs4-toolkit", "b-distortions", "f-rs5-decisions"],
  sources: [S5],
  similar: [SERIES]
},
{
  id: "f-rs5-decisions", theme: "F", cat: "worksheet", level: 2, ev: "practice", mins: 25, format: "Therapy worksheet",
  title: "When a mentoring relationship isn't working: signs, support and four options",
  summary: "Unwritten expectations of a good mentoring relationship, signs it may be time for change, who to lean on, telling a problem from a PROBLEM, and weighing four options: accept, change the situation, change your response, or leave.",
  adapted: { ...W5, note: "Pages 20–24." },
  sections: [
    { h: "Signs it may be time for change",
      body: `${LAB}<p>Unwritten expectations: the relationship should be rewarding, built on mutual respect, trust, commitment and shared goals, and both sides should adjust. If it feels unsafe, toxic, traumatic, harmful, chronically distressing or generally unsupportive, change must be considered (p. 20).</p>`,
      qs: [{ id: "dc1", type: "checks", prompt: "I consistently feel…", options: ["Confused or misled", "Like I'm not growing or progressing", "Like I'm not learning from them", "That they can't or won't provide a safe, supportive environment", "That attempts to adapt keep failing", "Unheard, invisible or looked down on", "Unsafe, disrespected, treated unfairly or bullied", "Kept from chances to fail, learn and grow", "Like a failure or inherently flawed after talking to them", "Blown off, ignored or bottom priority", "That my goals have changed beyond their expertise", "That they're disinterested or annoyed by the role"] }] },
    { h: "Don't decide alone",
      body: `<p>These feelings are critical data, and they're hard to sort out alone while living in them (p. 21).</p>`,
      qs: [{ id: "dc2", type: "text", prompt: "Who I can go to: family, friends, institutional offices, mental health professionals, trusted colleagues, other mentors:" },
        { id: "dc3", type: "text", prompt: "What might stop me asking for help, and how I'll get past it:" }] },
    { h: "A problem or a PROBLEM?",
      body: `<p>Gauge the size first (p. 22). Remember discomfort tolerance: an option being uncomfortable doesn't rule it out.</p>
<div class="scroll"><table class="stack"><thead><tr><th>a "problem"</th><th>a "PROBLEM"</th></tr></thead><tbody>
<tr><td>Challenging, frustrating, uncomfortable, but doable</td><td>Hindering your growth</td></tr>
<tr><td>Something you're working on together</td><td>Sapping your passion for the work</td></tr>
<tr><td>A chance to reframe</td><td>Irreparable; damaging or traumatic</td></tr>
<tr><td>Not affecting growth, progress, passion or confidence</td><td>Leaving you stuck and/or alone</td></tr></tbody></table></div>`,
      qs: [{ id: "dc4", type: "choice", prompt: "This is more of a…", options: ["problem (small, manageable)", "PROBLEM (large, critical)", "Not sure yet"] }] },
    { h: "Four options",
      body: `<p>When each fits, and what it requires (p. 23):</p><dl class="defs">
<dt>Accept it and do nothing</dt><dd>When you're mostly happy and getting many needs met, near the end, or it's short-lived. Requires accepting there's no perfect, letting go, handling the emotions, filling gaps in support elsewhere, and looking after yourself.</dd>
<dt>Change the situation</dt><dd>When you haven't raised it yet, things are mostly good but this matters, or you love the work and want to make it work. Requires talking with them (and others), assertive communication, advice from other mentors and offices, and self-care.</dd>
<dt>Change your response</dt><dd>When you've tried to change it without success and can't or don't want to leave. Requires being sure you made a clear ask first, filling gaps elsewhere, handling the emotions, and self-care.</dd>
<dt>Leave</dt><dd>When it's beating the love of the work out of you, staying is hurting your health, or you're early and have other options. Requires usually trying to improve things first, thinking options through, using institutional resources, finding support, self-care, and over time letting go of the hurt.</dd></dl>`,
      qs: [{ id: "dc5", type: "log", prompt: "Risks and rewards (p. 24)", fields: [{ k: "o", label: "Option", type: "choice", options: ["Accept and do nothing", "Change the situation", "Change my response", "Leave"] }, { k: "r", label: "Risks", type: "textarea" }, { k: "w", label: "Rewards", type: "textarea" }] },
        { id: "dc6", type: "text", prompt: "Where I'm leaning, and my next step:" }] }
  ],
  related: ["b-rs5-conversation", "b-rs5-styles", "e-rs5-mentors", "c-needs"],
  sources: [S5],
  similar: [SERIES]
}
);
/* Point existing resources at these. */
for (const [id, add] of [["b-hats", ["b-rs1-journal"]], ["b-distortions", ["b-rs5-conversation"]], ["c-needs", ["c-rs4-boundaries", "c-rs4-no"]], ["e-crisis-kit", ["e-rs1-support"]], ["b-growth", ["b-rs1-journal"]], ["a-t45-helper", ["e-rs5-mentors"]]]) { const r = window.LIB.find(x => x.id === id); if (r) r.related = [...new Set([...(r.related || []), ...add])]; }
}
