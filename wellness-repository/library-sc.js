/* Library, part 6: fierce self-compassion practices and DBT crisis skills (photo batch 5).
   Sources: Kristin Neff's "Fierce Self-Compassion" workshop handout (c. 2019), and two "Counseling and
   Psychological Services" handouts (STOP, adapted from Perepletchikova & Axelrod; TIPP, adapted from Linehan, 2015).
   The scripts are copyrighted, so they are paraphrased, keeping only short key phrases. */
window.LIB = window.LIB || [];
{
const NEFF = { title: "Fierce Self-Compassion (workshop handout: The Science of Self-Compassion, and Practices)", by: "Kristin Neff, PhD", year: 2019, where: "Workshop handout, dated about 2019 from its \"forthcoming\" listings. Neff's own versions of many practices are at self-compassion.org", note: "The guided scripts are paraphrased here for self-study. The handout says its practices weren't taught in the workshop for lack of time." };
const CAPS = { by: "Counseling and Psychological Services (a university counselling centre; the institution isn't named on the handout)", where: "Printed handout" };
const NEFFsrc = { cite: "Neff, K. (c. 2019). Fierce Self-Compassion: workshop handout (The Science of Self-Compassion; Practices; resource list).", find: "Printed handout. Similar material: self-compassion.org and Neff (2021), Fierce Self-Compassion, Harper Wave." };
const MSCW = { cite: "Neff, K. D., & Germer, C. K. (2018). The Mindful Self-Compassion Workbook: A Proven Way to Accept Yourself, Find Inner Strength, and Thrive. Guilford Press.", find: "Guilford Press; libraries. Contains versions of soften-soothe-allow and the motivating practices." };
const FIERCE21 = { cite: "Neff, K. (2021). Fierce Self-Compassion: How Women Can Harness Kindness to Speak Up, Claim Their Power, and Thrive. Harper Wave.", find: "Libraries. The book-length version of this workshop's yin–yang model." };
const MSC13 = { cite: "Neff, K. D., & Germer, C. K. (2013). A pilot study and randomized controlled trial of the Mindful Self-Compassion program. Journal of Clinical Psychology, 69(1), 28–44.", find: "self-compassion.org (Research); Wiley Online Library. (Details from memory; this is the trial the handout cites as \"Neff & Germer, 2013\" but leaves out of its reference list.)" };
const LINEHAN = { cite: "Linehan, M. M. (2015). DBT Skills Training Handouts and Worksheets (2nd ed.). Guilford Press.", find: "Guilford Press; libraries." };
const SITE = { name: "Self-Compassion guided practices, the Self-Compassion Scale and research articles (free)", where: "self-compassion.org" };
const CMSC = { name: "Center for Mindful Self-Compassion: 8-week MSC courses, live online MSC", where: "centerformsc.org" };
const SAFE = `<p class="note small">Pick something mild to moderate, not your hardest situation, so you can learn the skill without being overwhelmed. Stop whenever you need to and just feel your breath. If you're in danger, get help first: in the US call or text 988, or 911 in an emergency.</p>`;
const own = (id, prompt) => ({ id, type: "line", prompt });

window.LIB.push(

/* ---------- Academic: the science handout, chunked ---------- */
{
  id: "c-sc-science", theme: "C", cat: "academic", level: 2, ev: "moderate", mins: 25, format: "Reading guide",
  title: "The science of self-compassion (Neff's fierce self-compassion handout)",
  summary: "A chunked reading of Neff's workshop handout: the three components, the yin–yang model, near enemies, and the research behind four common misgivings, with citation checks.",
  adapted: NEFF,
  sections: [
    { h: "What self-compassion is",
      body: `<p>The handout's informal definition: treating yourself the way you'd treat a close friend who was struggling. Formally (Neff, 2003b) there are three components, each set against its opposite:</p><ul>
<li><b>Self-kindness vs. self-judgment</b>: care and understanding instead of harsh judgment, with a wish to ease suffering.</li>
<li><b>Common humanity vs. isolation</b>: seeing your experience as part of the larger human one, not as abnormal; life is imperfect, and so are we.</li>
<li><b>Mindfulness vs. over-identification</b>: being with painful feelings as they are, without suppressing them or running away with them.</li></ul>
<p>For a slower introduction, see <a href="#r-c-neff-lecture">Neff's three components</a>.</p>`,
      qs: [{ id: "s1", type: "grid", prompt: "Match each opposite to the component it's set against:", explain: "Each component has a \"near opposite\" that it replaces.",
          rows: ["Self-judgment", "Isolation", "Over-identification"], cols: ["Self-kindness", "Common humanity", "Mindfulness"], answers: [0, 1, 2] }] },
    { h: "Yin and yang",
      body: `<p>Neff borrows the yin–yang image. <b>Yin</b> is the tender side, \"being with\" ourselves so we can heal: comforting (kindness), reassuring ourselves we aren't alone (common humanity), and being present with our pain (mindfulness). <b>Yang</b> is the fierce side, acting in the world to ease suffering. It has three forms:</p>
<table class="ref"><thead><tr><th>Purpose</th><th>Self-kindness</th><th>Common humanity</th><th>Mindfulness</th></tr></thead><tbody>
<tr><td>Yin (be with)</td><td>Loving</td><td>Connected</td><td>Presence</td></tr>
<tr><td>Yang (protect)</td><td>Fierce: boundaries</td><td>Empowered: strength in numbers</td><td>Clarity: seeing and speaking the truth</td></tr>
<tr><td>Yang (provide)</td><td>Fulfilling: meeting our needs</td><td>Balanced: giving to self and others</td><td>Authenticity: knowing our real needs</td></tr>
<tr><td>Yang (motivate)</td><td>Encouraging: growth</td><td>Wise: learning from mistakes</td><td>Vision: seeing what needs to change</td></tr></tbody></table>
<p>The handout describes yin as \"yielding, passive, soft, feminine\" and yang as \"forceful, active, hard, masculine\", the traditional associations. Neff's point is that everyone needs both. For her argument about gender, and what the data show, see <a href="#r-c-fierce">fierce and tender</a>.</p>`,
      qs: [{ id: "s2", type: "grid", prompt: "Which purpose does each action serve?", explain: "Protect is about safety and boundaries, provide about needs, motivate about change and growth.",
          rows: ["Saying no to an unfair extra shift", "Booking a weekend to rest after months of caregiving", "Encouraging yourself to try the job application again", "Sitting with your grief without trying to fix it"],
          cols: ["Be with (yin)", "Protect", "Provide", "Motivate"], answers: [1, 2, 3, 0] }] },
    { h: "Balance and the near enemies",
      body: `<p>The handout says yin and yang must be balanced and integrated, a \"caring force\". Out of balance, each yang purpose has a <b>near enemy</b>, a look-alike that misses the point:</p><ul>
<li>Self-acceptance can become <b>complacency</b>.</li><li>Self-protection can become <b>hostility</b>.</li><li>Self-providing can become <b>greed</b>.</li><li>Self-motivation can become <b>perfectionism</b>.</li></ul>
<p>It also argues that girls are socialised toward yin and boys toward yang, which disempowers women, makes men fear vulnerability, and helps \"lock patriarchy in place\". That's presented as Neff's view; the handout cites no data for it.</p>`,
      qs: [{ id: "s3", type: "grid", prompt: "Which near enemy is each of these?", explain: "Each is a healthy purpose pushed too far without its balancing side.",
          rows: ["\"I'm fine as I am, so why bother changing anything?\"", "\"Anything less than perfect means I failed.\"", "\"I'll take what I need, whatever it costs anyone else.\"", "\"They crossed me, so they deserve whatever I throw back.\""],
          cols: ["Complacency", "Hostility", "Greed", "Perfectionism"], answers: [0, 3, 2, 1] },
        { id: "s4", type: "text", prompt: "Which near enemy do I slide toward most, and when?" }] },
    { h: "What the research links it to",
      body: `<p>The handout notes an explosion of research, mostly using the Self-Compassion Scale (Neff, 2003a). Citing a meta-analysis (Zessin, Dickhäuser &amp; Garbade, 2015), it lists links to less anxiety, depression, stress, perfectionism, shame, body dissatisfaction and disordered eating, and to more life satisfaction, happiness, self-confidence, body appreciation and immune function.</p>
<p><b>Read carefully.</b> Most of this research is <b>correlational</b>: people who score higher on self-compassion report these outcomes, which doesn't show that self-compassion causes them. As far as we know, Zessin et al. covered well-being measures, not immune function, so that item probably comes from other studies. (From memory; check the paper.)</p>`,
      qs: [{ id: "s5", type: "mc", prompt: "Most of the findings listed show that self-compassion is…", options: ["Proven to cause better well-being", "Associated with better well-being", "Unrelated to well-being"], answer: 1, explain: "Mostly correlational studies; trials like the MSC one below test change more directly." }] },
    { h: "Four misgivings, and the evidence offered",
      body: `<p>Neff says misunderstandings come from missing the yang side. For each worry, the studies the handout cites:</p><ul>
<li><b>\"It's weak.\"</b> Linked to coping and resilience: divorce (Sbarra et al., 2012), PTSD after combat (Hiraoka et al., 2015), chronic illness (Sirois, 2015), raising children with autism (Neff &amp; Faso, 2014).</li>
<li><b>\"It's selfish.\"</b> Linked to more caring relationship behaviour as rated by partners, more forgiveness and perspective-taking, and more willingness to compromise. (No citations given here; the reference list includes Neff &amp; Beretvas, 2013 and Neff &amp; Pommier, 2013, which fit.)</li>
<li><b>\"It's self-indulgent.\"</b> Linked to healthier behaviour: more exercise and doctor visits, safer sex, less alcohol (Terry &amp; Leary, 2011).</li>
<li><b>\"It'll kill my motivation.\"</b> Linked to more motivation, less fear of failure, trying again after failing, and more responsibility for repairing mistakes (Breines &amp; Chen, 2012, which included experiments).</li></ul>`,
      qs: [{ id: "s6", type: "grid", prompt: "Which misgiving does each finding answer?", explain: "Matching the evidence to the worry it addresses.",
          rows: ["Partners rate self-compassionate people as more caring", "Self-compassionate people try again after failure", "Self-compassion predicts recovery after divorce", "Self-compassion goes with more exercise and less alcohol"],
          cols: ["Weak", "Selfish", "Self-indulgent", "Undermines motivation"], answers: [1, 3, 0, 2] },
        { id: "s7", type: "text", prompt: "Which misgiving have I held myself, and does the evidence change my mind?" }] },
    { h: "Mindful Self-Compassion (MSC)",
      body: `<p>The handout describes MSC (Neff &amp; Germer, 2013) as an 8-week course of 2.5-hour sessions, shown to increase self-compassion, mindfulness and well-being, with gains kept up for a year. That trial was small, with a waitlist comparison. Later meta-analyses of self-compassion interventions (e.g. Ferrari et al., 2019) support benefits across several outcomes. (From memory.)</p>`,
      qs: [{ id: "s8", type: "mc", prompt: "How long is the MSC course, per the handout?", options: ["One weekend", "8 weeks, 2.5 hours a session", "6 months"], answer: 1, explain: "There's also a 10-week live online version listed on the resource page." }] },
    { h: "Citation notes",
      body: `<p>Checked against the handout's own reference list:</p><ul>
<li><b>Neff &amp; Germer (2013)</b>, the MSC trial, is cited in the text but missing from the reference list (added below).</li>
<li><b>Zessin</b>'s co-author is spelled \"Garbadee\" in the text and \"Garbade\" in the references; the references' spelling is correct.</li>
<li>The text cites <b>\"Sirois, 2015\"</b>; the reference is Sirois, Molnar &amp; Hirsch (2015).</li>
<li>The <b>Hiraoka et al.</b> author list is garbled (\"B. DeBeer, B. B.\"); it should read DeBeer, B. B.</li>
<li><b>Neff &amp; Faso (2014)</b> is listed with pages \"1–10\", an online-first version; we believe the print version is <i>Mindfulness</i>, 6(4), 938–947 (2015). (From memory.)</li>
<li><b>Kuyken et al. (2010)</b> is in <i>Behaviour Research and Therapy</i> (British spelling).</li>
<li>Several references (Braun, Gilbert, Keng, Kuyken, Raab, Neff &amp; Vonk) aren't cited in the handout's text; they're background reading.</li>
<li>The resource page lists two titles as \"forthcoming\" in 2019. <i>Teaching the Mindful Self-Compassion Program</i> came out in 2019; the \"Yin and Yang\" audio training's material grew into Neff's 2021 book <i>Fierce Self-Compassion</i>.</li></ul>`,
      qs: [{ id: "s9", type: "text", prompt: "One study from the reference list I'd like to read, and why:" }] }
  ],
  related: ["c-fierce", "c-neff-lecture", "c-yang-breaks", "c-macbeth"],
  sources: [NEFFsrc,
    { cite: "Neff, K. D. (2003a). Development and validation of a scale to measure self-compassion. Self and Identity, 2, 223–250.", find: "self-compassion.org (Research)." },
    { cite: "Neff, K. D. (2003b). Self-compassion: An alternative conceptualization of a healthy attitude toward oneself. Self and Identity, 2, 85–102.", find: "self-compassion.org (Research)." },
    { cite: "Zessin, U., Dickhäuser, O., & Garbade, S. (2015). The relationship between self-compassion and well-being: A meta-analysis. Applied Psychology: Health and Well-Being, 7(3), 340–364.", find: "Wiley Online Library; Google Scholar." },
    { cite: "Sbarra, D. A., Smith, H. L., & Mehl, M. R. (2012). When leaving your ex, love yourself: Observational ratings of self-compassion predict the course of emotional recovery following marital separation. Psychological Science, 23(3), 261–269.", find: "SAGE Journals; PubMed." },
    { cite: "Hiraoka, R., Meyer, E. C., Kimbrel, N. A., DeBeer, B. B., Gulliver, S. B., & Morissette, S. B. (2015). Self-compassion as a prospective predictor of PTSD symptom severity among trauma-exposed U.S. Iraq and Afghanistan war veterans. Journal of Traumatic Stress, 28, 1–7.", find: "Wiley Online Library; PubMed." },
    { cite: "Sirois, F. M., Molnar, D. S., & Hirsch, J. K. (2015). Self-compassion, stress, and coping in the context of chronic illness. Self and Identity, 14(3), 334–347.", find: "Taylor & Francis Online." },
    { cite: "Neff, K. D., & Faso, D. J. (2015). Self-compassion and well-being in parents of children with autism. Mindfulness, 6(4), 938–947. (Listed in the handout as 2014, online first.)", find: "self-compassion.org; Springer." },
    { cite: "Terry, M. L., & Leary, M. R. (2011). Self-compassion, self-regulation, and health. Self and Identity, 10(3), 352–362.", find: "Taylor & Francis Online." },
    { cite: "Breines, J. G., & Chen, S. (2012). Self-compassion increases self-improvement motivation. Personality and Social Psychology Bulletin, 38(9), 1133–1143.", find: "SAGE Journals." },
    { cite: "Neff, K. D., & Beretvas, S. N. (2013). The role of self-compassion in romantic relationships. Self and Identity, 12(1), 78–98.", find: "self-compassion.org (Research)." },
    { cite: "Neff, K. D., & Pommier, E. (2013). The relationship between self-compassion and other-focused concern among college undergraduates, community adults, and practicing meditators. Self and Identity, 12(2), 160–176.", find: "self-compassion.org (Research)." },
    MSC13,
    { cite: "Further references in the handout: Braun, Park & Gorin (2016), Body Image 17, 117–131; Gilbert (2010), Compassion Focused Therapy, Routledge; Keng et al. (2012), Journal of Cognitive Psychotherapy 26(3), 270–280; Kuyken et al. (2010), Behaviour Research and Therapy 48, 1105–1112; Neff & Vonk (2009), Journal of Personality 77, 23–50; Raab (2014), Journal of Health Care Chaplaincy 20(3), 95–108.", find: "Google Scholar; most are on publisher sites or self-compassion.org." },
    { cite: "Ferrari, M., Hunt, C., Harrysunker, A., Abbott, M. J., Beath, A. P., & Einstein, D. A. (2019). Self-compassion interventions and psychosocial outcomes: A meta-analysis of RCTs. Mindfulness, 10, 1455–1473.", find: "Springer; Google Scholar. (Cited from memory.)" },
    FIERCE21,
    { cite: "Germer, C. K., & Neff, K. D. (2019). Teaching the Mindful Self-Compassion Program: A Guide for Professionals. Guilford Press.", find: "Guilford Press." }],
  similar: [SITE, CMSC, { name: "Neff & Germer, The Power of Self-Compassion (2017 online course) and Neff, Self-Compassion Step by Step (2013 audio)", where: "soundstrue.com (as listed on the handout)" }]
},

/* ---------- Worksheet: the three yang breaks ---------- */
{
  id: "c-yang-breaks", theme: "C", cat: "worksheet", level: 1, ev: "practice", mins: 15, format: "Exercise",
  title: "Fierce self-compassion breaks: protect, provide, motivate",
  summary: "Three versions of the self-compassion break for when kindness needs to act: standing up for yourself, meeting your needs, and encouraging a change.",
  adapted: { ...NEFF, note: "The Fierce, Providing and Motivating Self-Compassion Breaks (handout pp. 7, 13, 14). The soothing version is the existing self-compassion break." },
  sections: [
    { h: "How these breaks work",
      body: `${SAFE}<p>The <a href="#r-c-break">self-compassion break</a> soothes. These three use the same structure (a mindfulness phrase, a common-humanity phrase, a kindness phrase and a gesture) for the fierce, yang side. Do one at a time. If you can't find words, imagine someone you care about in the same spot: what would you say to them? Then say it to yourself.</p>`,
      qs: [{ id: "y0", type: "choice", prompt: "Which break fits what I'm facing today?", options: ["Protect: I need to stand up for myself", "Provide: my needs aren't being met", "Motivate: I want to change a habit"] }] },
    { h: "Protect (the fierce break)",
      body: `<p>Think of a situation where you need to protect yourself, draw a boundary or stand up for yourself: being taken advantage of, treated unfairly, or something unjust you want to stop. Notice the emotions (fear, anger, frustration?) and where you feel them in your body. Then, slowly and with conviction:</p><ol>
<li><b>Mindfulness</b>: \"I clearly see the truth of what's happening.\" (Or: \"This is not okay.\" \"This is unfair.\")</li>
<li><b>Common humanity</b>: \"I do not stand alone; I stand with others.\" (Or: \"All human beings deserve just treatment.\" \"Me too.\")</li>
<li>Put a fist over your heart, a gesture of strength. <b>Kindness</b>: \"I will protect myself.\" (Or: \"I will not yield.\" \"Stop!\")</li></ol>
<p>Finally, cover the fist with your other hand, holding it tenderly. Let yourself feel the anger and resolve, and the love too. Aim the fierceness at the harm, not at the person causing it.</p>`,
      qs: [{ id: "y1", type: "text", prompt: "The situation, and what I feel:" },
        own("y2", "My mindfulness phrase:"), own("y3", "My common-humanity phrase:"), own("y4", "My kindness phrase:"),
        { id: "y5", type: "text", prompt: "What I'd say to a friend being treated this way:" }] },
    { h: "Provide",
      body: `<p>Think of a situation where your needs aren't being met: caregiving with no time for yourself, overwork, or always giving in a relationship and not getting back what you need. Notice the feelings (exhaustion, resentment, hopelessness?) and the need underneath: rest, peace, reciprocity, fun, balance. Then:</p><ol>
<li><b>Mindfulness</b>: \"This is what I need to be authentic and whole.\" (Or: \"My needs exist.\" \"This really matters to me.\")</li>
<li><b>Common humanity</b>: \"I will honour my needs as well as yours.\" (Or: \"My needs count as much as others'.\" \"Life involves receiving as well as giving.\")</li>
<li>Both hands on your solar plexus, your centre. <b>Kindness</b>: \"I will commit to fulfilling my needs as best I can.\" (Or: \"I will provide for myself.\")</li></ol>
<p>Then one hand on your heart, the other staying on your centre: pursue what you need, while knowing you already have loving, connected presence. Meeting your needs lets others benefit from you too.</p>`,
      qs: [{ id: "y6", type: "text", prompt: "Where my needs aren't being met:" },
        { id: "y7", type: "checks", prompt: "The need underneath:", options: ["Rest", "Peace", "Reciprocity", "Fun", "Balance", "Connection", "Something else"] },
        own("y8", "My three phrases, in my own words:"),
        { id: "y9", type: "text", prompt: "One concrete thing I'll do to meet this need:" }] },
    { h: "Motivate",
      body: `<p>Think of a habit that's causing problems and that you'd like to change, but can't find the energy or willpower for. Notice what comes up (frustration, disappointment, fear, excitement?). Then:</p><ol>
<li><b>Mindfulness</b>: \"I can see this behaviour needs to change; it's not good for me.\" (Or: \"I'm not where I want to be right now.\")</li>
<li><b>Common humanity</b>: \"This is a life learning experience.\" (Or: \"Change and growth are part of being human.\" \"We usually get it wrong before we get it right.\")</li>
<li>A supportive touch: a pat on the shoulder, or holding your own hand. <b>Kindness</b>: \"I will do my very best to change this behaviour.\" (Or: \"I have your back.\" \"Just try your best and see what happens.\")</li></ol>
<p>The change isn't because you're inadequate; it's because you want to suffer less. And you're okay as you are even while you try: it's fine to be imperfect.</p>`,
      qs: [{ id: "y10", type: "line", prompt: "The behaviour I'd like to change:" },
        { id: "y11", type: "text", prompt: "What I'd say to a friend with the same habit (including any constructive criticism, and my tone):" },
        { id: "y12", type: "scale", prompt: "How motivated do I feel now?", min: 0, max: 10, lo: "Not at all", hi: "Very" }] },
    { h: "Afterwards",
      body: `<p>Notice which phrases felt true and which felt forced. Keep the ones that work and drop the rest.</p>`,
      qs: [{ id: "y13", type: "log", prompt: "Practice log", fields: [{ k: "d", label: "Date", type: "date" }, { k: "b", label: "Which break", type: "choice", options: ["Soothe", "Protect", "Provide", "Motivate"] }, { k: "p", label: "Phrase that worked", type: "text" }, { k: "n", label: "Notes", type: "textarea" }] }] }
  ],
  related: ["c-break", "c-fierce", "c-anger", "c-needs", "c-motivate"],
  sources: [{ ...NEFFsrc, cite: NEFFsrc.cite + " Fierce, Providing and Motivating Self-Compassion Breaks (pp. 7, 13, 14). Original of this exercise." }, FIERCE21, MSCW],
  similar: [SITE, { name: "Fierce Self-Compassion Break audio (Neff)", where: "self-compassion.org, guided practices" }]
},

/* ---------- Self-care: breathing yin and yang ---------- */
{
  id: "c-yin-yang-breath", theme: "C", cat: "selfcare", level: 1, ev: "practice", mins: 17, format: "Bioregulation exercise",
  title: "Breathing yin and yang",
  summary: "A seated breathing practice in four stages: breathing in tenderness, a short burst of energising \"breath of fire\", breathing out fierceness, then both together.",
  adapted: { ...NEFF, note: "Breathing Yin and Yang (handout p. 8)." },
  sections: [
    { h: "Before you start",
      body: `<p>Sit upright. The whole practice takes about 15–17 minutes. <b>Caution:</b> \"breath of fire\" is a fast, forceful belly breath from kundalini yoga. It can cause light-headedness or tingling. Go gently, and skip it or keep it slow if you're pregnant, have a heart, blood-pressure or breathing condition, or are prone to panic attacks. (This caution is ours; the handout doesn't give one.) The breath holds below are optional too.</p>`,
      qs: [] },
    { h: "1. Breathing in yin (about 5 minutes)",
      body: `<p>Settle in, hands on your heart or another supportive place. Notice your breath without changing it. When your mind wanders, bring it back as gently as you would a young child who had wandered off. Then focus on the in-breath, imagining you're breathing in tender yin energy, loving, connected presence, filling and healing you. Some people picture a golden light. To finish, take a big breath, hold it briefly (the handout says about 15 seconds) and release.</p>`,
      qs: [] },
    { h: "2. Breath of fire (about 3 minutes)",
      body: `<p>Both hands on your abdomen. Breathe in and let your belly expand; breathe out and pull it in, firmly and deliberately. Slowly pick up the pace, but only to a speed that's comfortable; the key is belly out on the in-breath, in on the out-breath. Finish with another big breath, a short hold, and release. Let your breathing return to normal and notice any energy along your spine.</p>`,
      qs: [] },
    { h: "3. Breathing out yang (about 2 minutes)",
      body: `<p>Now, with each out-breath, imagine fierce yang compassion arising in you and flowing out into the world: fierce, empowered clarity.</p>`,
      qs: [] },
    { h: "4. Both together (about 5 minutes)",
      body: `<p>One hand on your heart, the other on your belly. Breathe in tender yin compassion; breathe out fierce yang compassion. Let the two merge, as naturally as waves coming in and going out. When you're ready, open your eyes.</p>`,
      qs: [{ id: "yb1", type: "scale", prompt: "How grounded do I feel now?", min: 0, max: 10, lo: "Not at all", hi: "Very" },
        { id: "yb2", type: "choice", prompt: "Which part felt most useful?", options: ["Breathing in yin", "Breath of fire", "Breathing out yang", "Both together"] },
        { id: "yb3", type: "text", prompt: "What I noticed:" }] }
  ],
  related: ["e-breathing", "c-fierce", "c-yang-breaks", "c-soften"],
  sources: [{ ...NEFFsrc, cite: NEFFsrc.cite + " Breathing Yin and Yang (p. 8). Original of this exercise." }, FIERCE21],
  similar: [SITE, { name: "Slow breathing and cyclic sighing, with a pacer", where: "This library: e-breathing" }]
},

/* ---------- Self-care: soften, soothe, allow ---------- */
{
  id: "c-soften", theme: "C", cat: "selfcare", level: 1, ev: "practice", mins: 12, format: "Guided exercise",
  title: "Soften, soothe, allow: holding a difficult emotion",
  summary: "Name the strongest emotion, find where it sits in your body, then soften around it, soothe yourself, and let it be there.",
  adapted: { ...NEFF, note: "Soften-Soothe-Allow (handout pp. 9–10). A version is also in The Mindful Self-Compassion Workbook." },
  sections: [
    { h: "Settle and recall",
      body: `${SAFE}<p>This is for when you need tenderness and acceptance. Sit or lie down, close your eyes, take three relaxing breaths. Place a hand on your heart for a moment as a reminder that you, too, deserve kindness. Then recall a mildly to moderately difficult situation you're in now, enough to feel a little stress in your body. Who was there, what was said, what happened, or what <i>might</i> happen?</p>`,
      qs: [{ id: "sa1", type: "text", prompt: "The situation:" }] },
    { h: "Label the emotion",
      body: `<p>Notice which emotions come up, and see if a name arrives. If there are several, pick the strongest. Then repeat its name to yourself in a warm, understanding voice, as if validating a friend's feeling: \"That's grief.\" \"That's longing.\"</p>`,
      qs: [{ id: "sa2", type: "checks", prompt: "Emotions I notice:", options: ["Sadness", "Grief", "Confusion", "Fear", "Anger", "Shame", "Loneliness", "Longing", "Other"] },
        own("sa3", "The strongest one:")] },
    { h: "Find it in the body",
      body: `<p>Scan from head to toe for where you feel it most easily, a little tension or discomfort. Choose one spot if you can: tight neck muscles, an ache in the stomach or the heart. Lean toward it gently. If a single spot is too specific, just feel the general discomfort.</p>`,
      qs: [own("sa4", "Where I feel it:"), { id: "sa5", type: "scale", prompt: "How intense is it?", min: 0, max: 10, lo: "Barely", hi: "Very strong" }] },
    { h: "Soften, soothe, allow",
      body: `<ul><li><b>Soften</b>: let the muscles there relax, as if in warm water. You're not trying to change the feeling, just hold it tenderly; softening a little around the edges is enough.</li>
<li><b>Soothe</b>: comfort yourself <i>because</i> this is hard. Maybe a hand over the spot, feeling its warmth. What would you say to a friend feeling this? (\"I'm so sorry you feel this way.\") Can you offer yourself something similar? (\"It's so hard to feel this.\")</li>
<li><b>Allow</b>: let the discomfort be there, without needing it to go away, and let yourself be just as you are, if only for this moment.</li></ul>
<p>Repeat softening… soothing… allowing on your own for a while. The feeling may shift or move; that's fine. Then let go and rest in your body as a whole.</p>`,
      qs: [{ id: "sa6", type: "text", prompt: "Words of comfort I offered myself:" },
        { id: "sa7", type: "scale", prompt: "Intensity now:", min: 0, max: 10, lo: "Barely", hi: "Very strong" },
        { id: "sa8", type: "text", prompt: "What I noticed (it's fine if nothing changed; the aim is to hold it, not remove it):" }] }
  ],
  related: ["c-break", "c-yin-yang-breath", "b-observe", "b-urge-surfing"],
  sources: [{ ...NEFFsrc, cite: NEFFsrc.cite + " Soften-Soothe-Allow (pp. 9–10). Original of this exercise." }, MSCW,
    { cite: "Lieberman, M. D., et al. (2007). Putting feelings into words: Affect labeling disrupts amygdala activity in response to affective stimuli. Psychological Science, 18(5), 421–428.", find: "SAGE Journals. (Background on naming emotions; cited from memory.)" }],
  similar: [SITE, CMSC]
},

/* ---------- Worksheet: working with anger ---------- */
{
  id: "c-anger", theme: "C", cat: "worksheet", level: 2, ev: "practice", mins: 15, format: "Guided exercise",
  title: "Working with anger",
  summary: "Feel anger as a protective, fierce energy in the body, hear what it has to say, then turn toward the hurt or fear it may be guarding.",
  adapted: { ...NEFF, note: "Working with Anger (handout pp. 11–12)." },
  sections: [
    { h: "Choose wisely",
      body: `${SAFE}<p>The aim is to practise with the yang energy of anger itself and blend it with yin. Choose something that makes you angry at about <b>3 or 4 out of 10</b>: strong enough to work with, not overwhelming.</p>`,
      qs: [{ id: "an1", type: "text", prompt: "The situation (past or present). Were boundaries crossed, respect withheld, an injustice done?" },
        { id: "an2", type: "number", prompt: "Anger right now (0–10):", min: 0, max: 10 }] },
    { h: "Feel it in the body",
      body: `<p>Let the anger come. Put both hands on your solar plexus to steady yourself, and feel the soles of your feet on the floor. Then let go of the storyline and feel the anger as sensation. Where is it? Hot, cold, pulsing, throbbing?</p>`,
      qs: [own("an3", "Where I feel it, and what it's like:")] },
    { h: "Owning your fierceness",
      body: `<p>It's natural to feel this: your fierce \"mama bear\" energy protecting you, a form of self-compassion. You might tell yourself, \"It's okay to feel angry. This is fierce compassion, the natural wish to protect myself.\" Validate it fully while staying with the anger, not the story. Let it flow without stifling or judging it, staying grounded through your feet.</p>
<p>Maybe the anger has a message. From a steady, centred place, what does it want to say? Can you thank it for trying to protect you?</p>`,
      qs: [{ id: "an4", type: "text", prompt: "What my anger wants to say:" },
        { id: "an5", type: "text", prompt: "A word of thanks to it:" }] },
    { h: "Bringing in the love",
      body: `<p>Keep one hand on your solar plexus and put the other on your heart. Feel the space between them. From the strength of the anger, turn toward your heart and call up some tenderness. There may be hurt or fear underneath that needs holding; contact it only if that feels right, otherwise stay with the anger. Can you honour that tender part too?</p>
<p>Let yourself be fierce and tender at once, like a tree with a strong trunk and flexible branches. Then let go of the exercise, rest, and open your eyes.</p>`,
      qs: [{ id: "an6", type: "checks", prompt: "Feelings under the anger (if any):", options: ["Hurt", "Fear", "Sadness", "Shame", "Feeling powerless", "None I could find"] },
        { id: "an7", type: "text", prompt: "What the tender part wants to say:" },
        { id: "an8", type: "number", prompt: "Anger now (0–10):", min: 0, max: 10 },
        { id: "an9", type: "text", prompt: "Is there an action (a boundary, a conversation) this points to? See the protect break." }] }
  ],
  related: ["c-yang-breaks", "c-soften", "b-stop", "c-fierce"],
  sources: [{ ...NEFFsrc, cite: NEFFsrc.cite + " Working with Anger (pp. 11–12). Original of this exercise." }, FIERCE21],
  similar: [SITE, { name: "DBT emotion regulation: checking the facts and opposite action for anger", where: "Linehan (2015), DBT Skills Training Handouts and Worksheets" }]
},

/* ---------- Worksheet: giving ourselves what we need ---------- */
{
  id: "c-needs", theme: "C", cat: "worksheet", level: 2, ev: "practice", mins: 25, format: "Diary prompts",
  title: "Giving ourselves what we need: living by your core values",
  summary: "Find your core values from the vantage point of old age, notice where life is out of step with one, and use fierce and tender self-compassion to act on it.",
  adapted: { ...NEFF, note: "Giving Ourselves What We Need (handout pp. 15–16)." },
  sections: [
    { h: "The key question",
      body: `<p>Neff calls \"What do I need?\" the quintessential self-compassion question. It means kindness <i>and</i> working out what you need to be happy, then doing something about it. One route to that is your <b>core values</b>: what gives your life meaning, such as learning, creativity or nature. This is a writing exercise. Start by closing your eyes, hand on your solar plexus, and feeling your centre.</p>`,
      qs: [] },
    { h: "Looking back",
      body: `<p>Imagine you're old, sitting in a lovely garden, looking back on your life. You feel deep satisfaction and contentment: life wasn't always easy, but you stayed true to yourself as best you could. Which values does that life show?</p>`,
      qs: [{ id: "nd1", type: "checks", prompt: "Values I see (tick any):", options: ["Adventure", "Creativity", "Learning", "Spirituality", "Nature", "Family", "Friendship", "Health", "Justice", "Service", "Honesty", "Independence"] },
        own("nd2", "Other values, in my own words:")] },
    { h: "Out of step?",
      body: `<p>Are there ways you aren't living by these values, or your life feels out of balance with them? (For example, too busy for quiet time in nature, though nature is your great love.) If there are several, choose the one that matters most to work with.</p>`,
      qs: [{ id: "nd3", type: "text", prompt: "The value I'll work with, and how my life is out of step with it:" }] },
    { h: "Obstacles",
      body: `<p><b>External</b> obstacles: not enough money or time, or obligations like supporting a family. <b>Internal</b> ones: fear of failure, doubting your abilities, feeling it's selfish, or feeling you don't deserve to be happy.</p>`,
      qs: [{ id: "nd4", type: "text", prompt: "External obstacles:" }, { id: "nd5", type: "text", prompt: "Internal obstacles:" }] },
    { h: "Calling on yang",
      body: `<p>Feel the yearning to meet this need, as a physical sensation if you can. Can you give yourself permission to bring more balance in? Neff's view: it isn't selfish; the more you meet your own needs, the more you have to give. Could self-compassion help you feel safe and confident enough to try new things, risk failure, or let go of what isn't serving you?</p>`,
      qs: [{ id: "nd6", type: "text", prompt: "How self-compassion could help with my obstacles, and what I can do to be happier and more fulfilled:" }] },
    { h: "Calling on yin, then both",
      body: `<p>Some obstacles can't be overcome; we can't have everything exactly as we want. Hands on your heart: can you make room for that, and still hold yourself with loving, connected presence?</p>
<p>Then integrate the two. Accepting things as they are, is there a creative way to express this value anyway, even partly? The handout's example: if you love nature but work in an office all day, bring in plants and stones. Small things can keep the flame of a value alive.</p>`,
      qs: [{ id: "nd7", type: "text", prompt: "What I need to accept for now:" },
        { id: "nd8", type: "text", prompt: "Small, creative ways I'll keep this value alive:" }] }
  ],
  related: ["a-values", "c-yang-breaks", "a-action-plan", "c-motivate"],
  sources: [{ ...NEFFsrc, cite: NEFFsrc.cite + " Giving Ourselves What We Need (pp. 15–16). Original of this exercise." }, MSCW, FIERCE21],
  similar: [SITE, { name: "ACT values exercises (e.g. the Valued Living Questionnaire)", where: "Harris, R. (2019). ACT Made Simple (2nd ed.); actmindfully.com.au" }]
},

/* ---------- Worksheet: motivating change with compassion ---------- */
{
  id: "c-motivate", theme: "C", cat: "worksheet", level: 2, ev: "moderate", mins: 25, format: "Diary prompts",
  title: "Motivating change with compassion instead of criticism",
  summary: "Hear your inner critic, recognise what it's trying to protect, then write yourself an encouraging letter about the change you want to make.",
  adapted: { ...NEFF, note: "Motivating Change with Compassion (handout pp. 17–18). A version is also in The Mindful Self-Compassion Workbook." },
  sections: [
    { h: "Why criticism backfires",
      body: `<p>Often when we criticise ourselves into changing, we're also trying to keep ourselves safe, afraid of rejection or of harm. But harsh self-criticism tends to undermine confidence and feed fear of failure. Neff argues that the encouraging energy of motivating yang is more productive and sustainable. Breines and Chen (2012) found self-compassion after a failure led people to try harder to improve.</p>
<p>Choose a behaviour that's mildly to moderately problematic and that you often criticise yourself for: \"I eat unhealthy food,\" \"I procrastinate,\" \"I'm very impatient.\" Not something extremely harmful.</p>`,
      qs: [{ id: "mc1", type: "line", prompt: "The behaviour I'd like to change:" },
        { id: "mc2", type: "text", prompt: "The problems it's causing:" }] },
    { h: "Finding your self-critical voice",
      body: `<p>How does your inner critic show up when this happens? Harsh words, a tone of voice, or a feeling of disappointment or inner coldness?</p>`,
      qs: [{ id: "mc3", type: "text", prompt: "What my inner critic says or does:" }] },
    { h: "Compassion for feeling criticised",
      body: `<p>Switch perspective to the part of you that <i>receives</i> the criticism. How does it feel? If you like, bring in some yin: \"This is hard.\" \"This hurts.\"</p>`,
      qs: [{ id: "mc4", type: "text", prompt: "How it feels to be criticised like this:" }] },
    { h: "Turning toward the inner critic",
      body: `<p>Now look at the critic with curiosity. Is it trying to protect you or help you somehow, even if it hasn't worked? If so, write what motivates it, and maybe a few words of thanks: its intention was good, even if it isn't serving you now.</p>
<p class="note small">If you can't find any way it's trying to help, or it sounds like the voice of someone who hurt or abused you, don't thank it. The handout says to stop here and keep giving yourself compassion for how you've suffered from that criticism. If that voice is loud or persistent, a therapist can help.</p>`,
      qs: [{ id: "mc5", type: "choice", prompt: "Is my critic trying to help?", options: ["Yes, I can see how", "Not sure", "No, or it's someone else's harmful voice (stop here)"] },
        { id: "mc6", type: "text", prompt: "What motivates my inner critic, and my words of thanks:" }] },
    { h: "Finding your motivating yang",
      body: `<p>Close your eyes and feel your wish to change, and the part of you with encouraging, wise vision that wants you to be happy. Unlike the simplistic critic, which sees the behaviour as proof you're bad, this part sees bigger patterns: being busy or stressed, habits from how you were raised, lessons from past attempts.</p>`,
      qs: [{ id: "mc7", type: "text", prompt: "Patterns or reasons this keeps happening, and lessons from past attempts:" },
        own("mc8", "A phrase for my compassionate voice (e.g. \"I care about you, and that's why I'd like to help you change\"):")] },
    { h: "A letter, then acceptance",
      body: `<p>Write a short letter to yourself in that compassionate voice, freely, about the behaviour. What comes from the wish \"I'm here to encourage and support you to change\"? If it's hard, write what you'd say to a dear friend with the same struggle.</p>
<p>Finally, hold the wish to change together with the fact that it's okay to be where you are, a work in progress. Do your best, then accept whatever happens.</p>`,
      qs: [{ id: "mc9", type: "text", prompt: "My letter:" },
        { id: "mc10", type: "text", prompt: "Words of acceptance: whether or not I succeed, I'm okay as I am because…" }] }
  ],
  related: ["c-letter", "c-yang-breaks", "a-action-plan", "b-motivation"],
  sources: [{ ...NEFFsrc, cite: NEFFsrc.cite + " Motivating Change with Compassion (pp. 17–18). Original of this exercise." }, MSCW,
    { cite: "Breines, J. G., & Chen, S. (2012). Self-compassion increases self-improvement motivation. Personality and Social Psychology Bulletin, 38(9), 1133–1143.", find: "SAGE Journals." },
    { cite: "Gilbert, P. (2010). Compassion Focused Therapy: Distinctive Features. Routledge. (On the inner critic as a threat-based protector.)", find: "Libraries." }],
  similar: [SITE, { name: "Compassionate Mind Foundation: working with the inner critic", where: "compassionatemind.co.uk" }]
},

/* ---------- DBT: STOP ---------- */
{
  id: "b-stop", theme: "B", cat: "selfcare", level: 1, ev: "practice", mins: 5, format: "Self-care plan",
  title: "STOP: pause before you react",
  summary: "A four-step distress-tolerance skill for the moment an emotion is pushing you to act: Stop, Take a step back, Observe, Proceed mindfully.",
  adapted: { title: "Distress Tolerance: STOP Technique", ...CAPS, note: "The handout says it's adapted from an unpublished worksheet by Francheska Perepletchikova and Seth Axelrod, with their permission." },
  sections: [
    { h: "The four steps",
      body: `<dl><dt>S: Stop</dt><dd>Don't just react. Freeze, don't move a muscle. Emotions may push you to act without thinking; stay in control.</dd>
<dt>T: Take a step back</dt><dd>Step back from the situation. Take a break, breathe deeply, let go. Don't let feelings make you act impulsively.</dd>
<dt>O: Observe</dt><dd>Notice what's happening inside and outside you. What's the situation? What are your thoughts and feelings? What are others saying or doing?</dd>
<dt>P: Proceed mindfully</dt><dd>Act with awareness, considering your own thoughts and feelings and other people's. Ask your Wise Mind: which actions will make this better, and which worse?</dd></dl>
<p>STOP is one of DBT's distress-tolerance skills; it appears in Linehan's 2015 skills handouts, also credited to Perepletchikova and Axelrod. (From memory.) For Wise Mind, see <a href="#r-c-wise-mind">Wise Mind</a>; for observing, <a href="#r-b-observe">observe and describe</a>.</p>`,
      qs: [{ id: "st1", type: "grid", prompt: "Which step is each of these?", explain: "Freeze, then get distance, then gather facts, then choose.",
          rows: ["Asking \"Will this make things better or worse?\"", "Not hitting send on the angry reply, yet", "Noticing \"I'm thinking they did it on purpose, and my jaw is tight\"", "Leaving the room for a few slow breaths"],
          cols: ["Stop", "Take a step back", "Observe", "Proceed mindfully"], answers: [3, 0, 2, 1] }] },
    { h: "Plan ahead",
      body: `<p>STOP works best when you've decided in advance where you'll use it.</p>`,
      qs: [{ id: "st2", type: "text", prompt: "Situations where I tend to react before thinking:" },
        own("st3", "My step-back move (leave the room, three breaths, put the phone down…):")] },
    { h: "Log it",
      body: `<p>Record times you used it, or wish you had.</p>`,
      qs: [{ id: "st4", type: "log", prompt: "STOP log", fields: [{ k: "d", label: "Date", type: "date" }, { k: "s", label: "Situation", type: "text" }, { k: "o", label: "What I observed (inside and out)", type: "textarea" }, { k: "p", label: "What I did", type: "textarea" }, { k: "r", label: "Did it help?", type: "choice", options: ["Yes", "Somewhat", "No", "I reacted first"] }] }] }
  ],
  related: ["e-tipp", "c-wise-mind", "b-observe", "b-urge-surfing"],
  sources: [{ cite: "Counseling and Psychological Services (n.d.). Distress Tolerance: STOP Technique (handout), adapted from an unpublished worksheet by F. Perepletchikova and S. Axelrod. Original of this exercise.", find: "Printed handout; many university counselling centres post similar DBT handouts." }, LINEHAN],
  similar: [{ name: "The Dialectical Behavior Therapy Skills Workbook (McKay, Wood & Brantley)", where: "Bookshops and libraries" }, { name: "DBT Self Help: distress tolerance skills", where: "dbtselfhelp.com" }]
},

/* ---------- DBT: TIPP ---------- */
{
  id: "e-tipp", theme: "E", cat: "selfcare", level: 1, ev: "emerging", mins: 15, format: "Bioregulation exercise",
  title: "TIPP: crisis skills for very intense emotions",
  summary: "Four fast, body-based ways to bring extreme emotion down: cold Temperature, Intense exercise, Paced breathing and Progressive muscle relaxation. Includes a pacer.",
  adapted: { title: "Crisis Survival Skills: TIPP Skills for Managing Extreme Emotions", ...CAPS, note: "The handout says it's adapted from Linehan (2015), DBT Skills Training Handouts and Worksheets (2nd ed.)." },
  sections: [
    { h: "When to use TIPP",
      body: `<p>When emotional arousal is very high, you're caught in \"emotion mind\", not taking in information, and overwhelmed. TIPP changes your body chemistry to bring that down quickly, so you can think again. It's for getting through the next few minutes, not for solving the problem.</p>
<p class="note small"><b>Medical caution (from the handout):</b> cold water lowers your heart rate quickly, and intense exercise raises it. If you have a heart or other medical condition, a lowered heart rate from medication, take a beta blocker, or have an eating disorder, check with a health-care provider before using these. Avoid ice water if you're allergic to cold. If you're thinking of harming yourself, call or text 988 (US).</p>`,
      qs: [{ id: "tp1", type: "mc", prompt: "TIPP is mainly for…", options: ["Solving the problem behind the emotion", "Quickly lowering extreme arousal so you can think", "Everyday mild stress"], answer: 1, explain: "It's a crisis-survival skill: settle the body first, then problem-solve." }] },
    { h: "T: Temperature",
      body: `<p>Cool your face to calm down fast. Holding your breath, put your face in a bowl of cold water (keep it above 50°F / 10°C), or hold a cold pack or a zip-lock bag of ice water on your eyes and cheeks for about 30 seconds, or splash cold water on your face. This triggers the \"dive reflex\", which slows the heart.</p>`,
      qs: [] },
    { h: "I: Intense exercise",
      body: `<p>When your body is revved up by emotion, burn it off with 10–15 minutes of intense aerobic exercise: running, fast walking, jumping jacks or skipping rope, basketball, weights, or dancing to music. Don't overdo it.</p>`,
      qs: [] },
    { h: "P: Paced breathing",
      body: `<p>Slow your breathing way down, to about 5–7 breaths a minute. Breathe from the belly, and breathe <b>out more slowly than in</b>, e.g. 4 seconds in and 6 out. One or two minutes can bring arousal down. Use the pacer: pick \"Paced breathing (4 in, 6 out)\" and 1 minute.</p>`,
      qs: [{ id: "pace", type: "pacer", prompt: "Breathing pacer" }] },
    { h: "P: Progressive muscle relaxation",
      body: `<p>Go from head to toe, one muscle group at a time: tense for about 5 seconds, then let go completely. Notice the tension, then the difference when it's relaxed. (Linehan's 2015 handout calls the second P \"paired muscle relaxation\", pairing the release with the out-breath; this handout uses progressive muscle relaxation. From memory.)</p>`,
      qs: [] },
    { h: "Your crisis plan",
      body: `<p>Decide in advance which skills you can actually use where you usually are (at home, at work), and keep what you need ready, like an ice pack in the freezer.</p>`,
      qs: [{ id: "tp2", type: "checks", prompt: "Skills I can use:", options: ["Cold water or ice pack", "Intense exercise", "Paced breathing", "Muscle relaxation"] },
        { id: "tp3", type: "log", prompt: "TIPP log", fields: [{ k: "d", label: "Date", type: "date" }, { k: "s", label: "Skill used", type: "choice", options: ["Temperature", "Intense exercise", "Paced breathing", "Muscle relaxation"] }, { k: "b", label: "Distress before (0–10)", type: "number" }, { k: "a", label: "Distress after (0–10)", type: "number" }, { k: "n", label: "Notes", type: "textarea" }] }] }
  ],
  related: ["b-stop", "e-breathing", "e-move", "c-wise-mind"],
  sources: [{ cite: "Counseling and Psychological Services (n.d.). Crisis Survival Skills: TIPP Skills for Managing Extreme Emotions (handout), adapted from Linehan (2015). Original of this exercise.", find: "Printed handout." }, LINEHAN,
    { cite: "Godek, D., & Freeman, A. M. (2023). Physiology, diving reflex. In StatPearls. StatPearls Publishing.", find: "NCBI Bookshelf (ncbi.nlm.nih.gov/books). (Cited from memory.)" },
    { cite: "Zaccaro, A., et al. (2018). How breath-control can change your life: A systematic review on psycho-physiological correlates of slow breathing. Frontiers in Human Neuroscience, 12, 353.", find: "Open access at frontiersin.org." }],
  similar: [{ name: "DBT Self Help: TIPP and other crisis survival skills", where: "dbtselfhelp.com" }, { name: "988 Suicide & Crisis Lifeline", where: "988lifeline.org; call or text 988 (US)" }]
}
);

/* Point existing entries at the new material. */
for (const [id, add, src] of [
  ["c-break", ["c-yang-breaks", "c-soften"], { ...NEFFsrc, cite: NEFFsrc.cite + " Soothing Self-Compassion Break (p. 6): the same practice, with a hand over the heart and alternative phrases such as \"This hurts\", \"We all struggle in our lives\" and \"May I accept myself as I am\"." }],
  ["c-fierce", ["c-sc-science", "c-yang-breaks", "c-yin-yang-breath"], NEFFsrc],
  ["c-neff-lecture", ["c-sc-science"]],
  ["e-breathing", ["e-tipp"]],
  ["c-wise-mind", ["b-stop", "e-tipp"]]]) {
  const r = window.LIB.find(x => x.id === id);
  if (!r) continue;
  r.related = [...new Set([...(r.related || []), ...add])];
  if (src) r.sources = [...(r.sources || []), src];
}
}
