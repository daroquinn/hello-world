/* Library, part 8: theme F, values, ethics and meaning. Seeded with exercises in the tradition of
   Viktor Frankl's logotherapy, plus values clarification (ACT) and everyday ethical reflection.
   Written for this library; short quotations are credited. Research claims marked "from memory" need checking. */
window.LIB = window.LIB || [];
{
const MSFM = { cite: "Frankl, V. E. (2006). Man's Search for Meaning. Beacon Press. (First published in German, 1946; English 1959. The 1984 edition added the postscript \"The Case for a Tragic Optimism\".)", find: "Libraries and bookshops; many editions." };
const WILL = { cite: "Frankl, V. E. (1969/2014). The Will to Meaning: Foundations and Applications of Logotherapy. Plume (expanded edition).", find: "Libraries." };
const VOS = { cite: "Vos, J., Craig, M., & Cooper, M. (2015). Existential therapies: A meta-analysis of their effects on psychological outcomes. Journal of Consulting and Clinical Psychology, 83(1), 115–128.", find: "APA PsycNet; Google Scholar. (Details and findings cited from memory; check before relying on them.)" };
const STEGER = { cite: "Steger, M. F., Frazier, P., Oishi, S., & Kaler, M. (2006). The Meaning in Life Questionnaire: Assessing the presence of and search for meaning in life. Journal of Counseling Psychology, 53(1), 80–93.", find: "APA PsycNet; the questionnaire is posted on Michael Steger's lab site for non-commercial use. (From memory.)" };
const VFI = { name: "Viktor Frankl Institute, Vienna: logotherapy resources and literature lists", where: "viktorfrankl.org" };
const SELF = `<p class="note small">These are reflection exercises, not therapy. Questions about meaning can stir up grief or despair; if a sense of pointlessness lasts for weeks, or you think about ending your life, please talk to someone: call or text 988 (US).</p>`;

window.LIB.push(

/* ---------- Reference: logotherapy ---------- */
{
  id: "f-logotherapy", theme: "F", cat: "reference", level: 1, ev: "moderate", mins: 15, format: "Interactive mini-lecture",
  title: "Logotherapy: Frankl's search for meaning",
  summary: "Viktor Frankl's core ideas: the will to meaning, three ways to find it, the \"tragic triad\", and the techniques logotherapy is known for, with what the research says.",
  sections: [
    { h: "The will to meaning",
      body: `<p>Viktor Frankl (1905–1997), a Viennese psychiatrist and neurologist, developed <b>logotherapy</b> (from the Greek <i>logos</i>, here meaning \"meaning\") before the Second World War and refined it after surviving Nazi concentration camps, described in <i>Man's Search for Meaning</i>.</p>
<p>Where Freud stressed a will to pleasure and Adler a will to power, Frankl argued that people's primary drive is a <b>will to meaning</b>. When it's frustrated, he described an <b>existential vacuum</b>: boredom, emptiness, or a sense that nothing matters, which can feed depression, addiction or aggression. Meaning, for Frankl, isn't invented; it's <i>discovered</i> in each situation, and life asks the question while we answer it through how we live.</p>`,
      qs: [{ id: "l1", type: "mc", prompt: "In Frankl's view, the primary human motivation is…", options: ["A will to pleasure", "A will to power", "A will to meaning"], answer: 2, explain: "He set his view against Freud's pleasure principle and Adler's striving for superiority." }] },
    { h: "Three ways to find meaning",
      body: `<p>Frankl described three avenues:</p><ul>
<li><b>Creative values</b>: what we give to the world, by creating a work or doing a deed.</li>
<li><b>Experiential values</b>: what we receive from the world, by experiencing something (beauty, nature, art, truth) or encountering someone, above all in love.</li>
<li><b>Attitudinal values</b>: the stance we take toward unavoidable suffering. When a situation can't be changed, we can still choose how we meet it. His best-known line on this: everything can be taken from a person but \"the last of the human freedoms—to choose one's attitude in any given set of circumstances\".</li></ul>`,
      qs: [{ id: "l2", type: "grid", prompt: "Which avenue is each example?", explain: "Giving (creative), receiving (experiential), or the stance toward what can't be changed (attitudinal).",
          rows: ["Finishing a quilt for a grandchild", "Being moved by a sunrise on a hike", "Facing a chronic illness with dignity and humour", "Mentoring a new colleague", "A long conversation with an old friend"],
          cols: ["Creative", "Experiential", "Attitudinal"], answers: [0, 1, 2, 0, 1] }] },
    { h: "The tragic triad and tragic optimism",
      body: `<p>In a 1984 postscript Frankl named a <b>tragic triad</b> every life meets: <b>pain</b>, <b>guilt</b> and <b>death</b> (transience). <b>Tragic optimism</b> is saying yes to life in spite of them: turning suffering into an achievement, drawing from guilt the chance to change for the better, and drawing from life's transience an incentive to act responsibly.</p>
<p>He was careful to add that suffering is not <i>required</i> for meaning: if suffering can be avoided, the meaningful thing is to remove its cause. Attitudinal values apply to what's truly unavoidable.</p>`,
      qs: [{ id: "l3", type: "mc", prompt: "If suffering can be avoided, Frankl says the meaningful response is to…", options: ["Endure it anyway, to build character", "Remove its cause", "Ignore it"], answer: 1, explain: "Unnecessary suffering is masochism, not heroism, in his phrase." }] },
    { h: "Logotherapy's techniques",
      body: `<ul><li><b>Socratic dialogue</b>: guided questions that help you notice meanings already present in your life.</li>
<li><b>Dereflection</b>: turning attention away from excessive self-observation (\"hyper-reflection\") and toward something or someone worth attending to.</li>
<li><b>Paradoxical intention</b>: deliberately wishing for the thing you fear, often with humour, to break a cycle of anticipatory anxiety.</li></ul>
<p>Try the last two in <a href="#r-f-paradox">paradoxical intention and dereflection</a>.</p>`,
      qs: [{ id: "l4", type: "mc", prompt: "Dereflection means…", options: ["Thinking harder about your symptoms", "Redirecting attention from yourself toward meaningful tasks or people", "Imagining the worst case"], answer: 1, explain: "Frankl thought hyper-attention to oneself can make problems worse." }] },
    { h: "What the research says",
      body: `<p>Logotherapy itself has a small research base, much of it older case material. Related <b>meaning-centred</b> therapies have been tested more: a meta-analysis of existential therapies (Vos, Craig &amp; Cooper, 2015) found the clearest effects for meaning-centred approaches, especially on meaning in life, with smaller effects on symptoms; and meaning-centred group psychotherapy for people with advanced cancer (Breitbart and colleagues) has randomised trials showing improved spiritual well-being and meaning. (Both from memory.) Questionnaires such as the Meaning in Life Questionnaire (Steger et al., 2006) separate the <b>presence</b> of meaning from the <b>search</b> for it.</p>`,
      qs: [{ id: "l5", type: "scale", prompt: "Right now, how much do I feel my life has meaning (presence)?", min: 0, max: 10, lo: "Not at all", hi: "Very much" },
        { id: "l6", type: "scale", prompt: "How much am I looking for meaning (search)?", min: 0, max: 10, lo: "Not at all", hi: "Very much" },
        { id: "l7", type: "text", prompt: "Where do I most look for meaning: creating, experiencing, or my attitude to what I can't change?" }] }
  ],
  related: ["f-meaning-diary", "f-values-ethics", "f-paradox", "f-tragic-optimism"],
  sources: [MSFM, WILL, VOS,
    { cite: "Breitbart, W., et al. (2015). Meaning-centered group psychotherapy: An effective intervention for improving psychological well-being in patients with advanced cancer. Journal of Clinical Oncology, 33(7), 749–754.", find: "ascopubs.org; PubMed Central. (Cited from memory.)" },
    STEGER],
  similar: [VFI, { name: "Existential psychotherapy (Irvin Yalom), a related tradition", where: "Yalom, I. D. (1980). Existential Psychotherapy. Basic Books" }]
},

/* ---------- Worksheet: meaning diary ---------- */
{
  id: "f-meaning-diary", theme: "F", cat: "worksheet", level: 1, ev: "practice", mins: 5, format: "Daily log",
  title: "Meaning moments: a three-avenue diary",
  summary: "Each evening, note one moment of meaning through what you gave, what you received, or how you met something hard.",
  sections: [
    { h: "How to use it",
      body: `${SELF}<p>Meaning often lives in small moments that slip past unnoticed. Using Frankl's <a href="#r-f-logotherapy">three avenues</a>, each evening jot down one moment, even a tiny one. After a week or two, look for patterns: which avenue do you lean on, and which is thin?</p>`,
      qs: [{ id: "md1", type: "log", prompt: "Meaning log", fields: [{ k: "d", label: "Date", type: "date" }, { k: "a", label: "Avenue", type: "choice", options: ["Creative (what I gave or made)", "Experiential (what or who I received)", "Attitudinal (how I met something hard)"] }, { k: "m", label: "The moment", type: "textarea" }, { k: "r", label: "Why it mattered", type: "text" }] }] },
    { h: "Looking back",
      body: `<p>Frankl held that meaning is found, not manufactured, so this isn't about forcing significance onto every day. Some days will be empty, and that's honest data too.</p>`,
      qs: [{ id: "md2", type: "text", prompt: "Which avenue shows up most for me, and which is missing?" },
        { id: "md3", type: "text", prompt: "One small way to open up the missing avenue this week:" }] }
  ],
  related: ["f-logotherapy", "e-pleasant", "f-values-ethics", "c-needs"],
  sources: [MSFM, STEGER,
    { cite: "Steger, M. F., Kashdan, T. B., & Oishi, S. (2008). Being good by doing good: Daily eudaimonic activity and well-being. Journal of Research in Personality, 42(1), 22–42.", find: "ScienceDirect. (A daily-diary study of meaningful activities; cited from memory.)" }],
  similar: [VFI, { name: "Three good things (a related gratitude diary, Seligman et al., 2005)", where: "Greater Good in Action: ggia.berkeley.edu" }]
},

/* ---------- Worksheet: values and ethics ---------- */
{
  id: "f-values-ethics", theme: "F", cat: "worksheet", level: 2, ev: "moderate", mins: 25, format: "Therapy worksheet",
  title: "Values compass and a personal ethical code",
  summary: "Tell values from goals, rate how closely you're living by them in four life areas, draft a personal code, and think through a real decision with four ethical lenses.",
  sections: [
    { h: "Values are directions, goals are destinations",
      body: `${SELF}<p>Acceptance and commitment therapy (ACT) defines <b>values</b> as chosen qualities of action you can keep living out, like a compass direction (\"being a caring parent\", \"learning\"), and <b>goals</b> as things you can tick off (\"read 12 books\"). You never \"finish\" a value. Frankl's language is different, but the idea of answering life through how you act is close.</p>`,
      qs: [{ id: "ve1", type: "grid", prompt: "Value or goal?", explain: "Values are ongoing qualities of action; goals can be completed.",
          rows: ["Get a promotion by June", "Being honest with people I care about", "Run a half marathon", "Treating my body with care", "Being curious and always learning"],
          cols: ["Value", "Goal"], answers: [1, 0, 1, 0, 0] }] },
    { h: "Your compass in four areas",
      body: `<p>Based on the ACT \"bull's-eye\" exercise (Lundgren and colleagues): for each life area, write a value in a sentence, then rate how close your actions have been to it lately. The gaps aren't failures; they show where to aim. See also the <a href="#r-a-values">values sort</a> and <a href="#r-c-needs">giving ourselves what we need</a>.</p>`,
      qs: [
        { id: "ve2", type: "line", prompt: "Work or education: my value" }, { id: "ve3", type: "scale", prompt: "How close have I been to it?", min: 0, max: 10, lo: "Far off", hi: "Bull's-eye" },
        { id: "ve4", type: "line", prompt: "Relationships: my value" }, { id: "ve5", type: "scale", prompt: "How close have I been to it?", min: 0, max: 10, lo: "Far off", hi: "Bull's-eye" },
        { id: "ve6", type: "line", prompt: "Personal growth and health: my value" }, { id: "ve7", type: "scale", prompt: "How close have I been to it?", min: 0, max: 10, lo: "Far off", hi: "Bull's-eye" },
        { id: "ve8", type: "line", prompt: "Leisure and play: my value" }, { id: "ve9", type: "scale", prompt: "How close have I been to it?", min: 0, max: 10, lo: "Far off", hi: "Bull's-eye" },
        { id: "ve10", type: "text", prompt: "What gets in the way where the gap is biggest?" }] },
    { h: "A personal code",
      body: `<p>Ethics isn't only about dilemmas; it's also the everyday standards you hold yourself to. Character-strength research (Peterson &amp; Seligman, 2004) groups 24 strengths, such as honesty, kindness, fairness and courage, under six broad virtues; the free VIA survey can suggest your top ones.</p>`,
      qs: [{ id: "ve11", type: "checks", prompt: "Strengths I most want to live by:", options: ["Honesty", "Kindness", "Fairness", "Courage", "Perseverance", "Humility", "Gratitude", "Forgiveness", "Self-control", "Curiosity", "Love", "Hope", "Humour", "Spirituality or sense of purpose"] },
        { id: "ve12", type: "text", prompt: "My personal code, in three to five \"I…\" sentences:" }] },
    { h: "Four lenses on a real decision",
      body: `<p>When you're torn, looking through several ethical lenses can show what matters. These four are common in applied ethics teaching (for example, the Markkula Center at Santa Clara University):</p><ul>
<li><b>Consequences</b>: which option does the most good and least harm, for everyone affected?</li>
<li><b>Duties and rights</b>: what promises, rules or rights are at stake?</li>
<li><b>Character</b>: what would the person I want to be do?</li>
<li><b>Care</b>: which option best honours my relationships and the people who depend on me?</li></ul>
<p>The lenses can disagree. The point is to see the whole picture before you choose, and to own the choice.</p>`,
      qs: [{ id: "ve13", type: "line", prompt: "The decision I'm wrestling with:" },
        { id: "ve14", type: "text", prompt: "Consequences:" }, { id: "ve15", type: "text", prompt: "Duties and rights:" },
        { id: "ve16", type: "text", prompt: "Character:" }, { id: "ve17", type: "text", prompt: "Care:" },
        { id: "ve18", type: "text", prompt: "Where I'm leaning, and which lens decided it:" }] }
  ],
  related: ["a-values", "c-needs", "f-logotherapy", "a-action-plan"],
  sources: [
    { cite: "Hayes, S. C., Strosahl, K. D., & Wilson, K. G. (2012). Acceptance and Commitment Therapy: The Process and Practice of Mindful Change (2nd ed.). Guilford Press.", find: "Guilford Press; libraries." },
    { cite: "Lundgren, T., Luoma, J. B., Dahl, J., Strosahl, K., & Melin, L. (2012). The Bull's-Eye Values Survey: A psychometric evaluation. Cognitive and Behavioral Practice, 19(4), 518–526.", find: "ScienceDirect. (Citation from memory; check details.)" },
    { cite: "Peterson, C., & Seligman, M. E. P. (2004). Character Strengths and Virtues: A Handbook and Classification. Oxford University Press / APA.", find: "Libraries; the free VIA Survey is at viacharacter.org." },
    { cite: "Markkula Center for Applied Ethics. A Framework for Ethical Decision Making.", find: "scu.edu/ethics (search the title)." }],
  similar: [{ name: "The Happiness Trap (Russ Harris): values chapters and free worksheets", where: "thehappinesstrap.com; actmindfully.com.au" }, { name: "VIA character strengths survey (free)", where: "viacharacter.org" }]
},

/* ---------- Worksheet: paradoxical intention and dereflection ---------- */
{
  id: "f-paradox", theme: "F", cat: "worksheet", level: 2, ev: "emerging", mins: 15, format: "Short exercises",
  title: "Paradoxical intention and dereflection",
  summary: "Two logotherapy techniques: wish, with humour, for the very thing you fear, and turn attention away from yourself toward something that matters.",
  sections: [
    { h: "Anticipatory anxiety",
      body: `<p>Frankl noticed a loop: fearing a symptom (blushing, sweating, not sleeping) makes you watch for it, and watching makes it more likely. Trying hard to make it <i>not</i> happen (\"hyper-intention\") backfires too, as anyone who has tried to force sleep knows.</p>
<p class="note small"><b>Caution:</b> use these only for mild, everyday anxieties. For panic disorder, OCD, trauma or anything that feels overwhelming, work with a therapist; exposure-based CBT is the better-tested route. Never use paradoxical intention on urges to harm yourself or others.</p>`,
      qs: [{ id: "px1", type: "text", prompt: "A small fear I keep watching for in myself (e.g. blushing in meetings, my voice shaking, not falling asleep):" }] },
    { h: "Paradoxical intention",
      body: `<p>Instead of fighting the symptom, deliberately wish for it, exaggerated to the point of humour. Frankl's examples include a man who feared sweating telling himself he'd show everyone how much he could <i>really</i> sweat: \"a whole litre this time\". The humour creates distance from the fear. For insomnia, the version is to lie in bed trying to stay awake, which has some research support (from memory).</p>`,
      qs: [{ id: "px2", type: "text", prompt: "My paradoxical, exaggerated wish (keep it light and absurd):" },
        { id: "px3", type: "log", prompt: "Tries", fields: [{ k: "d", label: "Date", type: "date" }, { k: "s", label: "Situation", type: "text" }, { k: "b", label: "Anxiety before (0–10)", type: "number" }, { k: "a", label: "Anxiety after (0–10)", type: "number" }, { k: "n", label: "What happened", type: "textarea" }] }] },
    { h: "Dereflection",
      body: `<p>Some problems grow under the spotlight of constant self-monitoring: checking how happy you are, how your body feels, whether you're performing well. Dereflection moves the spotlight outward, to a task, a person, or a cause. Frankl's phrase: happiness can't be pursued; it must ensue, as a side effect of dedication to something beyond yourself. Compare <a href="#r-b-observe">observing</a> and <a href="#r-b-worry-time">worry postponement</a>.</p>`,
      qs: [{ id: "px4", type: "text", prompt: "Something I over-monitor in myself:" },
        { id: "px5", type: "text", prompt: "A person, task or cause I could turn my attention to instead:" },
        { id: "px6", type: "mc", prompt: "According to Frankl, happiness is best…", options: ["Pursued directly", "Allowed to ensue from commitment to something beyond yourself", "Avoided"], answer: 1, explain: "Pursuing it directly tends to make it recede." }] }
  ],
  related: ["f-logotherapy", "b-worry-time", "b-observe", "e-sleep-tips"],
  sources: [MSFM,
    { cite: "Frankl, V. E. (1960). Paradoxical intention: A logotherapeutic technique. American Journal of Psychotherapy, 14(3), 520–535.", find: "psychiatryonline.org; Google Scholar. (Citation from memory.)" },
    { cite: "Ascher, L. M., & Turner, R. M. (1979). Paradoxical intention and insomnia: An experimental investigation. Behaviour Research and Therapy, 17(4), 408–411.", find: "ScienceDirect. (One of the early insomnia studies; cited from memory.)" },
    WILL],
  similar: [VFI, { name: "CBT-I and exposure-based self-help", where: "This library: e-sleep-tips, b-opposite" }]
},

/* ---------- Worksheet: tragic optimism ---------- */
{
  id: "f-tragic-optimism", theme: "F", cat: "worksheet", level: 2, ev: "practice", mins: 25, format: "Diary prompts",
  title: "Tragic optimism: meaning in pain, guilt and transience",
  summary: "Reflect on Frankl's tragic triad: what an unavoidable hardship asks of you, what guilt could teach you, and how life's shortness might shape what you do next.",
  sections: [
    { h: "Before you start",
      body: `${SELF}<p>This works best with a hardship you have some distance from. If you're in fresh grief, crisis or trauma, it's fine to skip this, or come back to it later with support. Nothing here suggests suffering is good or deserved; Frankl insisted avoidable suffering should be removed.</p>`,
      qs: [] },
    { h: "Pain: what does this ask of me?",
      body: `<p>Frankl reframed the question \"What do I expect from life?\" as \"What does life expect from me?\" For an unavoidable hardship, ask what attitude or response it calls for.</p>`,
      qs: [{ id: "to1", type: "text", prompt: "A hardship I can't change:" },
        { id: "to2", type: "text", prompt: "What it asks of me (patience, courage, honesty, care for others in the same place…):" },
        { id: "to3", type: "text", prompt: "Who might I be for someone else because of it?" }] },
    { h: "Guilt: the chance to change",
      body: `<p>Frankl saw guilt as an opportunity to change for the better, not a verdict. Pair this with self-compassion: acknowledging harm honestly and treating yourself kindly can go together (see <a href="#r-c-motivate">motivating change with compassion</a>).</p>`,
      qs: [{ id: "to4", type: "text", prompt: "Something I regret:" },
        { id: "to5", type: "text", prompt: "What I've learned, and any repair or change I can make:" }] },
    { h: "Transience: living as if for the second time",
      body: `<p>Frankl's \"categorical imperative\" of logotherapy: live as if you were living for the second time, and as if you had acted wrongly the first time, as wrongly as you're about to act now. It asks you to see the present from the vantage point of looking back. For Frankl, what's been done can't be undone, but it also can't be lost: the past is where our achievements are safely stored.</p>`,
      qs: [{ id: "to6", type: "text", prompt: "Imagining I'm living this week for the second time: what would I do differently?" },
        { id: "to7", type: "text", prompt: "Something from my past that is \"safely stored\", that I'm glad happened or that I did:" },
        { id: "to8", type: "line", prompt: "One action I'll take this week because life is short:" }] }
  ],
  related: ["f-logotherapy", "c-sc-science", "c-motivate", "f-meaning-diary"],
  sources: [MSFM, WILL,
    { cite: "Wong, P. T. P. (2012). The Human Quest for Meaning: Theories, Research, and Applications (2nd ed.). Routledge.", find: "Libraries; Wong's site drpaulwong.com has related articles on tragic optimism and meaning therapy." }],
  similar: [VFI, { name: "Meaning-centered psychotherapy materials (Breitbart)", where: "Breitbart, W., & Poppito, S. R. (2014). Individual Meaning-Centered Psychotherapy for Patients with Advanced Cancer. Oxford University Press" }]
}
);

/* Link existing values-related entries to the new theme. */
for (const [id, add] of [["a-values", ["f-values-ethics", "f-logotherapy"]], ["c-needs", ["f-values-ethics", "f-meaning-diary"]], ["e-pleasant", ["f-meaning-diary"]]]) {
  const r = window.LIB.find(x => x.id === id);
  if (r) r.related = [...new Set([...(r.related || []), ...add])];
}
}
