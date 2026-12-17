/* Curated library, part 1: themes A (Motivational interviewing) and B (Metacognition).
   Each resource is plain data; app.js renders it. Bodies are trusted, hand-written HTML.
   Reading guides summarise published work in our own words; they do not reproduce it. */
window.LIB = window.LIB || [];
window.LIB.push(

/* ---------------- A · Motivational interviewing ---------------- */
{
  id: "a-mi-basics", theme: "A", cat: "reference", level: 1, ev: "strong", mins: 10,
  format: "Backgrounder",
  title: "MI at a glance: spirit, OARS and change talk",
  summary: "The core ideas of motivational interviewing on one sheet, with a quick check after each part. Use it before any of the MI worksheets.",
  sections: [
    { h: "What MI is for",
      body: `<p>Motivational interviewing (MI) is a collaborative way of talking about change. It was developed by William Miller and Stephen Rollnick for situations where a person feels <b>ambivalent</b>: part of them wants to change and part of them doesn't.</p>
<p>MI treats ambivalence as normal, not as denial. The aim is to help the person hear and strengthen <i>their own</i> reasons for change, rather than supplying reasons for them. People tend to argue for whichever side of the ambivalence is not being pushed on them, which is why lecturing often backfires.</p>`,
      qs: [{ id: "q1", type: "mc", prompt: "In MI, ambivalence about change is treated as…",
        options: ["A sign of denial to be confronted", "A normal stage to be explored", "A reason to stop the conversation"], answer: 1,
        explain: "MI sees ambivalence as a normal part of change, something to explore with curiosity." }] },
    { h: "The spirit: partnership, acceptance, compassion, empowerment",
      body: `<p>Miller and Rollnick describe an underlying <b>spirit</b> that matters more than any single technique:</p>
<ul><li><b>Partnership</b>: working <i>with</i> the person, not on them.</li>
<li><b>Acceptance</b>: respecting autonomy, recognising strengths, and trying to understand their point of view.</li>
<li><b>Compassion</b>: actively putting the person's wellbeing first.</li>
<li><b>Empowerment</b> (called <i>evocation</i> in earlier editions): drawing out the person's own wisdom and motivation.</li></ul>
<p>You can use this spirit with yourself, too: approaching your own ambivalence with curiosity rather than self-criticism.</p>`,
      qs: [{ id: "q2", type: "text", prompt: "Think of a change you've been on the fence about. In one or two sentences, what would \"partnership\" with yourself sound like?" }] },
    { h: "OARS: the four core skills",
      body: `<ul><li><b>Open questions</b>: \"What would be different if…?\" rather than yes/no questions.</li>
<li><b>Affirmations</b>: genuinely noticing effort and strengths.</li>
<li><b>Reflections</b>: saying back what you heard, sometimes adding a guess at the meaning underneath. Skilled MI uses more reflections than questions.</li>
<li><b>Summaries</b>: collecting what has been said, often emphasising the reasons for change.</li></ul>`,
      qs: [{ id: "q3", type: "mc", prompt: "Which is an open question?",
        options: ["Do you want to cut down?", "What worries you, if anything, about how things are going?", "You know this is bad for you, right?"], answer: 1,
        explain: "It invites a full answer and doesn't presume the answer." }] },
    { h: "Change talk and sustain talk",
      body: `<p><b>Change talk</b> is anything the person says in favour of change; <b>sustain talk</b> favours staying the same. Research on MI sessions links more change talk (especially commitment language) to better outcomes.</p>
<p>A common shorthand for change talk is <b>DARN-CAT</b>: <b>D</b>esire (\"I want to…\"), <b>A</b>bility (\"I could…\"), <b>R</b>easons (\"It would help my sleep\"), <b>N</b>eed (\"I have to…\"), then <b>C</b>ommitment (\"I will\"), <b>A</b>ctivation (\"I'm ready\") and <b>T</b>aking steps (\"I already…\").</p>`,
      qs: [{ id: "q4", type: "mc", prompt: "\"I could probably skip the second drink on weeknights\" is which kind of change talk?",
        options: ["Desire", "Ability", "Commitment"], answer: 1, explain: "\"I could\" expresses ability." },
        { id: "q5", type: "text", prompt: "Write one sentence of your own change talk about something you're considering. Try to make it a Commitment or Taking-steps sentence." }] }
  ],
  related: ["a-rulers", "a-decisional", "a-values", "d-plan"],
  sources: [
    { cite: "Miller, W. R., & Rollnick, S. (2023). Motivational Interviewing: Helping People Change and Grow (4th ed.). Guilford Press.", find: "Guilford Press catalogue; most university and public libraries. The 3rd edition (2013) is also widely held." },
    { cite: "Lundahl, B. W., et al. (2010). A meta-analysis of motivational interviewing: Twenty-five years of empirical studies. Research on Social Work Practice, 20(2), 137–160.", find: "SAGE Journals; search the title in Google Scholar for an accessible copy. See the reading guide in this library." },
    { cite: "Amrhein, P. C., Miller, W. R., Yahne, C. E., Palmer, M., & Fulcher, L. (2003). Client commitment language during motivational interviewing predicts drug use outcomes. Journal of Consulting and Clinical Psychology, 71(5), 862–878.", find: "APA PsycNet; Google Scholar." }
  ],
  similar: [
    { name: "Motivational Interviewing Network of Trainers (MINT) resource library", where: "motivationalinterviewing.org" },
    { name: "Center on Alcohol, Substance use, And Addictions (CASAA), University of New Mexico: free MI instruments and coding manuals", where: "casaa.unm.edu" },
    { name: "SAMHSA TIP 35: Enhancing Motivation for Change in Substance Use Disorder Treatment (free PDF)", where: "store.samhsa.gov, search \"TIP 35\"" }
  ]
},

{
  id: "a-values", theme: "F", cat: "worksheet", level: 1, ev: "practice", mins: 15,
  format: "Exercise",
  title: "Quick values sort",
  summary: "Pick the values that matter most to you, then check how your current habits line up with them. A gentle, low-pressure way into change talk.",
  sections: [
    { h: "Why values first",
      body: `<p>MI often starts with what a person cares about, because a gap between values and current behaviour is one of the strongest natural sources of motivation. This short sort is adapted from the idea behind the public-domain <i>Personal Values Card Sort</i> (Miller, C'de Baca, Matthews &amp; Wilbourne, 2001).</p>
<p>Read the list below and choose the <b>three</b> values that feel most important to you right now: health, honesty, family, friendship, independence, creativity, learning, faith or spirituality, adventure, security, kindness, achievement, fun, justice, calm, being useful to others.</p>`,
      qs: [{ id: "v1", type: "text", prompt: "My three most important values right now are…" }] },
    { h: "Line them up with your week",
      body: `<p>For each value, think about the last seven days. Where did you live it out? Where did something get in the way? There is no score here; the point is to notice.</p>`,
      qs: [{ id: "v2", type: "text", prompt: "One moment this week when I acted on one of these values:" },
        { id: "v3", type: "text", prompt: "One habit or pattern that pulls me away from one of these values:" },
        { id: "v4", type: "scale", prompt: "How much does that gap matter to you?", min: 0, max: 10, lo: "Not at all", hi: "A great deal" }] }
  ],
  related: ["a-mi-basics", "a-rulers"],
  sources: [
    { cite: "Miller, W. R., C'de Baca, J., Matthews, D. B., & Wilbourne, P. L. (2001). Personal Values Card Sort. University of New Mexico.", find: "Free (public domain) from CASAA at the University of New Mexico: casaa.unm.edu, Instruments." },
    { cite: "Miller, W. R., & Rollnick, S. (2023). Motivational Interviewing (4th ed.), chapters on exploring values and goals.", find: "Guilford Press; libraries." }
  ],
  similar: [
    { name: "Values clarification worksheets from Acceptance and Commitment Therapy (e.g., the Valued Living Questionnaire)", where: "Association for Contextual Behavioral Science: contextualscience.org" },
    { name: "Therapist Aid values worksheets (free, printable)", where: "therapistaid.com" }
  ]
},

{
  id: "a-rulers", theme: "A", cat: "worksheet", level: 2, ev: "practice", mins: 10,
  format: "Exercise",
  title: "Importance and confidence rulers",
  summary: "Two 0–10 scales and two follow-up questions that turn a vague \"I should\" into your own reasons and a next step.",
  sections: [
    { h: "Pick one change",
      body: `<p>Name one specific change you're considering. Smaller and concrete works best, e.g. \"no screens in bed on weeknights\" rather than \"sleep better\".</p>`,
      qs: [{ id: "r0", type: "text", prompt: "The change I'm thinking about:" }] },
    { h: "Importance",
      body: `<p>On a scale from 0 to 10, how important is this change to you right now?</p>
<p>The key move is the follow-up question: <b>\"Why that number and not a lower one?\"</b> Answering it makes you name your own reasons, which is change talk. Asking \"why not higher?\" tends to produce reasons <i>against</i> change, so MI practitioners usually avoid it.</p>`,
      qs: [{ id: "r1", type: "scale", prompt: "Importance", min: 0, max: 10, lo: "Not important", hi: "Extremely important" },
        { id: "r2", type: "text", prompt: "Why that number and not a lower one?" }] },
    { h: "Confidence",
      body: `<p>Now: if you decided to make this change, how confident are you that you could? Then ask: <b>\"What would it take to move up one point?\"</b></p>`,
      qs: [{ id: "r3", type: "scale", prompt: "Confidence", min: 0, max: 10, lo: "Not confident", hi: "Completely confident" },
        { id: "r4", type: "text", prompt: "What would move me one point higher?" },
        { id: "r5", type: "mc", prompt: "Which follow-up question is most likely to draw out reasons FOR change?",
          options: ["Why not a 10?", "Why that number and not a lower one?", "Why haven't you done it already?"], answer: 1,
          explain: "Asking why it isn't lower prompts you to defend the importance you already feel." }] }
  ],
  related: ["a-mi-basics", "a-decisional", "d-plan", "e-sleep-tips"],
  sources: [
    { cite: "Miller, W. R., & Rollnick, S. (2013). Motivational Interviewing: Helping People Change (3rd ed.). Guilford Press. (Importance and confidence rulers.)", find: "Guilford Press; libraries." },
    { cite: "Rollnick, S., Miller, W. R., & Butler, C. C. (2008). Motivational Interviewing in Health Care. Guilford Press.", find: "Guilford Press; libraries." }
  ],
  similar: [
    { name: "Readiness ruler handouts", where: "CASAA (casaa.unm.edu) and many university health-service websites; search \"readiness ruler\"" },
    { name: "SAMHSA TIP 35, chapter on evoking change talk", where: "store.samhsa.gov" }
  ]
},

{
  id: "a-decisional", theme: "A", cat: "worksheet", level: 3, ev: "moderate", mins: 25,
  format: "Exercise with reading",
  title: "Decisional balance, and when not to use it",
  summary: "The classic pros-and-cons grid, plus the research debate about when weighing both sides can actually lower commitment.",
  sections: [
    { h: "The four-box grid",
      body: `<p>A decisional balance lists the good and less-good things about both staying the same and changing. It became popular through the transtheoretical (\"stages of change\") model and is common in addiction treatment.</p>
<p>Fill in each box for the change you named in the rulers exercise, or another one.</p>`,
      qs: [{ id: "d1", type: "text", prompt: "Good things about how things are now:" },
        { id: "d2", type: "text", prompt: "Not-so-good things about how things are now:" },
        { id: "d3", type: "text", prompt: "Not-so-good things about changing:" },
        { id: "d4", type: "text", prompt: "Good things about changing:" }] },
    { h: "The catch: balance can keep you balanced",
      body: `<p>Miller and Rose (2015) reviewed the evidence and argued that, for people who are <i>already ambivalent</i>, spending equal time on reasons to stay the same can strengthen sustain talk and leave commitment lower than a conversation that mainly evokes reasons for change.</p>
<p>They suggest the full four-box grid fits best when a helper deliberately wants to stay <b>neutral</b> (for example, a hard personal decision with no \"right\" answer), and that a change-focused conversation fits better when the person already leans toward a healthier option. The evidence base here is limited and mostly indirect, which is why this resource is rated <i>moderate</i>.</p>`,
      qs: [{ id: "d5", type: "mc", prompt: "According to Miller and Rose (2015), a full decisional balance is best suited to…",
        options: ["Every conversation about substance use", "Situations where the helper intends to stay neutral", "People with no ambivalence at all"], answer: 1,
        explain: "They recommend it mainly when counselling with neutrality (equipoise)." }] },
    { h: "Reflect",
      body: `<p>Look back at your four boxes. Which box was easiest to fill? Read only the \"good things about changing\" box aloud. Notice whether that feels different from reading all four.</p>`,
      qs: [{ id: "d6", type: "text", prompt: "What did you notice?" }] }
  ],
  related: ["a-rulers", "a-mi-basics", "a-lundahl"],
  sources: [
    { cite: "Miller, W. R., & Rose, G. S. (2015). Motivational interviewing and decisional balance: Contrasting responses to client ambivalence. Behavioural and Cognitive Psychotherapy, 43(2), 129–141.", find: "Cambridge Core; Google Scholar for an author copy." },
    { cite: "Janis, I. L., & Mann, L. (1977). Decision Making: A Psychological Analysis of Conflict, Choice, and Commitment. Free Press. (Origin of the decisional balance sheet.)", find: "Libraries; used-book sellers." },
    { cite: "Prochaska, J. O., & DiClemente, C. C. (1983). Stages and processes of self-change of smoking. Journal of Consulting and Clinical Psychology, 51(3), 390–395.", find: "APA PsycNet; Google Scholar." }
  ],
  similar: [
    { name: "MINT discussions of decisional balance in MI practice", where: "motivationalinterviewing.org" },
    { name: "Cost-benefit analysis worksheets in CBT (similar format, different purpose)", where: "Greenberger & Padesky, Mind Over Mood (2nd ed.); therapistaid.com" }
  ]
},

{
  id: "a-lundahl", theme: "A", cat: "academic", level: 3, ev: "strong", mins: 30,
  format: "Reading guide",
  title: "Reading guide: Does MI work? (Lundahl et al., 2010)",
  summary: "A sectioned walk-through of a large meta-analysis of motivational interviewing, with comprehension checks between parts.",
  sections: [
    { h: "Part 1 · The question",
      body: `<p>By 2010, motivational interviewing had been tested in well over a hundred studies across alcohol, drugs, tobacco, diet, exercise and treatment engagement. Brad Lundahl and colleagues asked: <b>across all of these, how large is MI's effect, and what makes it larger or smaller?</b></p>
<p>A <b>meta-analysis</b> pools the results of many studies into a weighted average effect size, and then tests \"moderators\", features of studies that might explain why results differ.</p>`,
      qs: [{ id: "l1", type: "mc", prompt: "What does a meta-analysis do?",
        options: ["Runs one very large trial", "Pools results across many studies statistically", "Interviews experts for their opinion"], answer: 1,
        explain: "It combines effect sizes from many independent studies." }] },
    { h: "Part 2 · What they found overall",
      body: `<p>The authors analysed 119 studies. Compared with weak comparison conditions (no treatment or waitlist), MI produced a <b>small but statistically significant</b> average benefit. Compared with other active, specific treatments, MI did about as well, often in fewer sessions.</p>
<p>Effects were seen for alcohol, marijuana, tobacco and other drugs, and for health behaviours and engagement in treatment. They tended to be more durable than some critics expected, though they were smaller at later follow-ups.</p>`,
      qs: [{ id: "l2", type: "mc", prompt: "Against other active treatments, MI was found to be…",
        options: ["Much better", "About as effective, often with less time", "Clearly worse"], answer: 1,
        explain: "Roughly equivalent outcomes, frequently delivered in less time." },
        { id: "l3", type: "text", prompt: "In your own words, why might a \"small\" average effect still matter for a brief intervention?" }] },
    { h: "Part 3 · What changed the size of the effect",
      body: `<p>Moderator analyses suggested some features mattered: for example, MI delivered with <b>feedback</b> from an assessment (as in the Motivational Enhancement Therapy format) and longer contact time were associated with larger effects in some comparisons. The authors also noted that manualised delivery was not always better.</p>
<p>Moderator findings in meta-analyses are <i>correlational</i>: studies differ in many ways at once, so these clues guide future trials rather than proving cause.</p>`,
      qs: [{ id: "l4", type: "mc", prompt: "Why should moderator results be read with caution?",
        options: ["They come from animal studies", "Studies differ in many ways at once, so the link isn't proof of cause", "They are always statistically insignificant"], answer: 1,
        explain: "Moderators are observed differences between studies, not randomised comparisons." }] },
    { h: "Part 4 · Limitations and how to read them",
      body: `<p>Common limits in this literature include variable fidelity (did counsellors really do MI?), heterogeneous outcome measures, and publication bias. Later reviews in specific areas (for example, Cochrane reviews for substance use in young people) have sometimes found smaller or less certain effects, so it's worth checking the most recent review for the behaviour you care about.</p>
<p><b>Takeaway:</b> MI is a well-studied, modestly effective, efficient approach, best seen as one tool among several.</p>`,
      qs: [{ id: "l5", type: "text", prompt: "Diary prompt: How does knowing the evidence is \"modest but real\" change how you'd use MI with yourself or others?" }] }
  ],
  related: ["a-mi-basics", "a-decisional"],
  sources: [
    { cite: "Lundahl, B. W., Kunz, C., Brownell, C., Tollefson, D., & Burke, B. L. (2010). A meta-analysis of motivational interviewing: Twenty-five years of empirical studies. Research on Social Work Practice, 20(2), 137–160.", find: "SAGE Journals (doi.org/10.1177/1049731509347850); Google Scholar for accessible versions." },
    { cite: "Burke, B. L., Arkowitz, H., & Menchola, M. (2003). The efficacy of motivational interviewing: A meta-analysis of controlled clinical trials. Journal of Consulting and Clinical Psychology, 71(5), 843–861.", find: "APA PsycNet; Google Scholar." },
    { cite: "Cochrane Library reviews of motivational interviewing (e.g., for substance use in people under 25).", find: "cochranelibrary.com, search \"motivational interviewing\"." }
  ],
  similar: [
    { name: "Recent MI systematic reviews", where: "PubMed (pubmed.ncbi.nlm.nih.gov), search \"motivational interviewing meta-analysis\" and filter by year" },
    { name: "Plain-language evidence summaries", where: "Cochrane plain-language summaries; SAMHSA Evidence-Based Practices Resource Center" }
  ]
},

/* ---------------- B · Metacognition ---------------- */
{
  id: "b-biases", theme: "B", cat: "reference", level: 1, ev: "foundational", mins: 12,
  format: "Reference sheet",
  title: "Thinking traps and cognitive biases",
  summary: "A reference sheet of common thinking traps, each linked to the exercise that works on it.",
  sections: [
    { h: "Two families of errors",
      body: `<p><b>Cognitive distortions</b> come from clinical work (Aaron Beck, later popularised by David Burns): habitual, emotionally loaded ways of interpreting events that feed low mood and anxiety. <b>Cognitive biases</b> come from research on judgment (Amos Tversky, Daniel Kahneman and others): systematic shortcuts everyone uses, even when calm. They overlap, and both can be caught and checked.</p>`,
      qs: [{ id: "b0", type: "mc", prompt: "The \"availability heuristic\" comes from which tradition?",
        options: ["Clinical cognitive therapy", "Research on judgment and decision-making"], answer: 1,
        explain: "Tversky and Kahneman described it in their judgment research." }] },
    { h: "Thinking traps (cognitive distortions)",
      body: `<table class="ref"><thead><tr><th>Trap</th><th>Sounds like</th><th>Try</th></tr></thead><tbody>
<tr><td>All-or-nothing thinking</td><td>\"If it's not perfect, it's a failure.\"</td><td><a href="#r-b-thought-record">Thought record</a></td></tr>
<tr><td>Catastrophising</td><td>\"This will be a disaster.\"</td><td><a href="#r-b-thought-record">Thought record</a>, <a href="#r-b-worry-time">Worry postponement</a></td></tr>
<tr><td>Mind reading</td><td>\"They think I'm useless.\"</td><td><a href="#r-b-thought-record">Thought record</a> (evidence columns)</td></tr>
<tr><td>Emotional reasoning</td><td>\"I feel guilty, so I must have done wrong.\"</td><td><a href="#r-b-journal">Metacognitive journal</a></td></tr>
<tr><td>Overgeneralisation</td><td>\"I always mess this up.\"</td><td><a href="#r-b-thought-record">Thought record</a></td></tr>
<tr><td>\"Should\" statements</td><td>\"I should be over this by now.\"</td><td><a href="#r-c-break">Self-compassion break</a></td></tr>
<tr><td>Personalisation</td><td>\"It's all my fault.\"</td><td><a href="#r-c-letter">Compassionate letter</a></td></tr></tbody></table>`,
      qs: [] },
    { h: "Judgment biases",
      body: `<table class="ref"><thead><tr><th>Bias</th><th>What happens</th><th>Try</th></tr></thead><tbody>
<tr><td>Confirmation bias</td><td>Noticing evidence that fits what we already believe.</td><td><a href="#r-b-thought-record">Thought record</a> (\"evidence against\")</td></tr>
<tr><td>Availability heuristic</td><td>Judging likelihood by how easily examples come to mind.</td><td><a href="#r-b-tk-reading">Reading guide: Tversky &amp; Kahneman</a></td></tr>
<tr><td>Anchoring</td><td>Estimates stick near the first number we hear.</td><td><a href="#r-b-tk-reading">Reading guide: Tversky &amp; Kahneman</a></td></tr>
<tr><td>Negativity bias</td><td>Bad events weigh more than equally sized good ones.</td><td><a href="#r-b-journal">Metacognitive journal</a></td></tr>
<tr><td>Fundamental attribution error</td><td>Explaining others' behaviour by character, our own by circumstance.</td><td><a href="#r-c-neff-lecture">Neff: common humanity</a></td></tr></tbody></table>`,
      qs: [{ id: "b1", type: "text", prompt: "Which one or two traps do you recognise most in yourself? Note when they tend to show up." }] }
  ],
  related: ["b-thought-record", "b-worry-time", "b-journal", "b-tk-reading", "c-break"],
  sources: [
    { cite: "Beck, A. T., Rush, A. J., Shaw, B. F., & Emery, G. (1979). Cognitive Therapy of Depression. Guilford Press.", find: "Guilford Press; libraries." },
    { cite: "Burns, D. D. (1980). Feeling Good: The New Mood Therapy. William Morrow.", find: "Bookshops and libraries; widely available in paperback." },
    { cite: "Tversky, A., & Kahneman, D. (1974). Judgment under uncertainty: Heuristics and biases. Science, 185(4157), 1124–1131.", find: "Science (JSTOR); many university course pages host a copy. See the reading guide here." },
    { cite: "Baumeister, R. F., Bratslavsky, E., Finkenauer, C., & Vohs, K. D. (2001). Bad is stronger than good. Review of General Psychology, 5(4), 323–370.", find: "APA PsycNet; Google Scholar." }
  ],
  similar: [
    { name: "Kahneman, D. (2011). Thinking, Fast and Slow", where: "Bookshops and libraries" },
    { name: "Cognitive distortions handouts", where: "therapistaid.com; Centre for Clinical Interventions (cci.health.wa.gov.au), free CBT modules" }
  ]
},

{
  id: "b-journal", theme: "B", cat: "worksheet", level: 1, ev: "practice", mins: 10,
  format: "Diary prompts",
  title: "Metacognitive journal: noticing your thinking",
  summary: "Three short diary prompts for stepping back from a thought and looking at it, rather than through it.",
  sections: [
    { h: "Thoughts are events",
      body: `<p><b>Metacognition</b> means thinking about thinking. A key metacognitive skill is noticing that a thought is a mental event (\"I'm having the thought that I'll fail\") rather than a fact (\"I'll fail\"). Clinicians call this <i>decentering</i> or <i>defusion</i>.</p>`,
      qs: [{ id: "j1", type: "text", prompt: "Write down one thought that bothered you today, exactly as it showed up." },
        { id: "j2", type: "text", prompt: "Now rewrite it starting with \"I notice I'm having the thought that…\". Does anything shift?" }] },
    { h: "Feelings as data, not verdicts",
      body: `<p>Emotional reasoning treats a feeling as proof (\"I feel anxious, so something is wrong\"). A feeling is real information about your state, but not always about the world.</p>`,
      qs: [{ id: "j3", type: "text", prompt: "Describe a recent feeling. What was it telling you about you, and what was it possibly getting wrong about the situation?" }] },
    { h: "Spot the pattern",
      body: `<p>Look at the <a href="#r-b-biases">thinking traps sheet</a>. Did any of today's thoughts follow one of those patterns?</p>`,
      qs: [{ id: "j4", type: "text", prompt: "Pattern I noticed, and one thing I could try next time:" }] }
  ],
  related: ["b-biases", "b-thought-record", "b-worry-time"],
  sources: [
    { cite: "Fresco, D. M., et al. (2007). Initial psychometric properties of the Experiences Questionnaire: Validation of a self-report measure of decentering. Behavior Therapy, 38(3), 234–246.", find: "ScienceDirect; Google Scholar." },
    { cite: "Pennebaker, J. W. (1997). Writing about emotional experiences as a therapeutic process. Psychological Science, 8(3), 162–166.", find: "SAGE Journals; Google Scholar." }
  ],
  similar: [
    { name: "Expressive writing instructions from James Pennebaker's lab", where: "University of Texas at Austin psychology department pages; search \"Pennebaker expressive writing\"" },
    { name: "Cognitive defusion exercises (Acceptance and Commitment Therapy)", where: "contextualscience.org; Harris, R. (2008), The Happiness Trap" }
  ]
},

{
  id: "b-thought-record", theme: "B", cat: "worksheet", level: 2, ev: "strong", mins: 20,
  format: "Therapy worksheet",
  title: "Thought record (cognitive reframing)",
  summary: "The classic CBT worksheet: catch an automatic thought, weigh the evidence, write a more balanced one, and re-rate how you feel.",
  sections: [
    { h: "Situation and feeling",
      body: `<p>Thought records are a core tool of cognitive behavioural therapy (CBT), one of the most studied psychological treatments for depression and anxiety. Pick a recent moment when your mood dropped.</p>`,
      qs: [{ id: "t1", type: "text", prompt: "Situation: where were you, what was happening?" },
        { id: "t2", type: "text", prompt: "Feeling(s), in one word each:" },
        { id: "t3", type: "scale", prompt: "How strong was the main feeling?", min: 0, max: 100, step: 5, lo: "Barely", hi: "Overwhelming" }] },
    { h: "The automatic thought",
      body: `<p>What went through your mind just before or as the feeling arrived? Look for the \"hot\" thought, the one most connected to the feeling. Check the <a href="#r-b-biases">thinking traps sheet</a> to see if it fits a pattern.</p>`,
      qs: [{ id: "t4", type: "text", prompt: "Hot thought:" }] },
    { h: "Weigh the evidence",
      body: `<p>Act like a fair investigator. What facts support the thought? What facts don't fit it? Facts are things a camera would record, not interpretations.</p>`,
      qs: [{ id: "t5", type: "text", prompt: "Evidence that supports the thought:" },
        { id: "t6", type: "text", prompt: "Evidence that doesn't fully support it:" }] },
    { h: "Balanced thought and re-rating",
      body: `<p>Write a thought that takes <i>all</i> the evidence into account. It doesn't have to be positive, just fairer. Then rate the feeling again.</p>`,
      qs: [{ id: "t7", type: "text", prompt: "Balanced thought:" },
        { id: "t8", type: "scale", prompt: "How strong is the feeling now?", min: 0, max: 100, step: 5, lo: "Barely", hi: "Overwhelming" },
        { id: "t9", type: "mc", prompt: "A good balanced thought is…",
          options: ["Always cheerful", "Fair to all of the evidence", "The opposite of the hot thought"], answer: 1,
          explain: "The aim is accuracy, not forced positivity." }] }
  ],
  related: ["b-biases", "b-journal", "c-letter", "a-rulers"],
  sources: [
    { cite: "Greenberger, D., & Padesky, C. A. (2016). Mind Over Mood (2nd ed.). Guilford Press.", find: "Guilford Press; libraries. Includes the seven-column thought record." },
    { cite: "Beck, J. S. (2021). Cognitive Behavior Therapy: Basics and Beyond (3rd ed.). Guilford Press.", find: "Guilford Press; libraries." },
    { cite: "Cuijpers, P., et al. (2013). A meta-analysis of cognitive-behavioural therapy for adult depression, alone and in comparison with other treatments. Canadian Journal of Psychiatry, 58(7), 376–385.", find: "SAGE Journals; PubMed Central." }
  ],
  similar: [
    { name: "Free CBT workbooks and thought-record PDFs", where: "Centre for Clinical Interventions: cci.health.wa.gov.au" },
    { name: "Beck Institute patient resources", where: "beckinstitute.org" }
  ]
},

{
  id: "b-worry-time", theme: "B", cat: "worksheet", level: 2, ev: "moderate", mins: 15,
  format: "Exercise",
  title: "Worry postponement and detached mindfulness",
  summary: "Two techniques from metacognitive therapy that change your relationship with worry instead of arguing with each worry.",
  sections: [
    { h: "Beliefs about worry",
      body: `<p>Adrian Wells' <b>metacognitive therapy</b> (MCT) proposes that persistent worry and rumination are kept going by beliefs <i>about</i> thinking, e.g. \"worrying helps me prepare\" (positive) or \"my worry is uncontrollable\" (negative). Rather than challenging the content of each worry, MCT tests these beliefs.</p>`,
      qs: [{ id: "w1", type: "mc", prompt: "MCT mainly targets…",
        options: ["The content of each worry", "Beliefs about worry and thinking", "Physical symptoms of anxiety"], answer: 1,
        explain: "It works at the meta level: beliefs about the thinking process." },
        { id: "w2", type: "text", prompt: "Do you hold any positive or negative beliefs about your own worrying? Write them down." }] },
    { h: "Detached mindfulness",
      body: `<p>When a worry trigger appears, notice it, and then <b>choose not to engage</b>: don't analyse it, don't push it away. Wells uses images like watching clouds pass or treating the thought like a stranger walking by. Try it now for one minute with any thought that comes.</p>`,
      qs: [{ id: "w3", type: "text", prompt: "What happened when you didn't engage with the thought?" }] },
    { h: "Worry postponement experiment",
      body: `<p>Set a 15-minute \"worry period\" later in the day (not right before bed). When a worry shows up before then, notice it and postpone it. At worry time, you may worry if you still want to. Many people find they don't.</p>
<p>This tests the belief that worry is uncontrollable. Record what happened over a few days.</p>`,
      qs: [{ id: "w4", type: "text", prompt: "My worry time (time and place):" },
        { id: "w5", type: "scale", prompt: "How much do you now believe your worry is uncontrollable?", min: 0, max: 100, step: 5, lo: "Not at all", hi: "Completely" },
        { id: "w6", type: "text", prompt: "Results of the experiment so far:" }] }
  ],
  related: ["b-journal", "b-biases", "e-sleep-tips"],
  sources: [
    { cite: "Wells, A. (2009). Metacognitive Therapy for Anxiety and Depression. Guilford Press.", find: "Guilford Press; libraries." },
    { cite: "Normann, N., & Morina, N. (2018). The efficacy of metacognitive therapy: A systematic review and meta-analysis. Frontiers in Psychology, 9, 2211.", find: "Open access at frontiersin.org; PubMed Central." },
    { cite: "Borkovec, T. D., Wilkinson, L., Folensbee, R., & Lerman, C. (1983). Stimulus control applications to the treatment of worry. Behaviour Research and Therapy, 21(3), 247–251.", find: "ScienceDirect; Google Scholar. (Origin of scheduled worry periods.)" }
  ],
  similar: [
    { name: "MCT Institute resources", where: "mct-institute.co.uk" },
    { name: "\"What? Me Worry!?!\" free self-help module", where: "Centre for Clinical Interventions: cci.health.wa.gov.au" }
  ]
},

{
  id: "b-tk-reading", theme: "B", cat: "academic", level: 3, ev: "foundational", mins: 30,
  format: "Reading guide",
  title: "Reading guide: Judgment under uncertainty (Tversky & Kahneman, 1974)",
  summary: "The paper that introduced three famous mental shortcuts, broken into short parts with comprehension checks and a diary prompt.",
  sections: [
    { h: "Part 1 · Heuristics",
      body: `<p>Tversky and Kahneman argued that people judging probabilities rely on a few <b>heuristics</b>, mental shortcuts that are usually useful but lead to <b>systematic</b> and predictable errors. The paper describes three: representativeness, availability, and adjustment and anchoring.</p>`,
      qs: [{ id: "k1", type: "mc", prompt: "Errors from heuristics are described as…",
        options: ["Random", "Systematic and predictable", "Only found in people with low education"], answer: 1,
        explain: "The point is that they are predictable patterns, seen even in experts." }] },
    { h: "Part 2 · Representativeness",
      body: `<p>We judge how likely something belongs to a category by how much it <i>resembles</i> our stereotype of that category. This leads us to neglect <b>base rates</b> (how common the category actually is) and sample size. In one well-known demonstration, people judged a described person's job mostly by the description and largely ignored the stated proportions of each job in the group.</p>`,
      qs: [{ id: "k2", type: "mc", prompt: "Representativeness leads people to under-use…",
        options: ["Base rates", "Vivid examples", "First numbers they hear"], answer: 0,
        explain: "Resemblance crowds out information about how common something is." }] },
    { h: "Part 3 · Availability",
      body: `<p>We estimate frequency by how easily examples come to mind. Things that are recent, vivid or heavily covered feel more common than they are. Mood can do something similar: when you feel low, memories of failure are more available, which can make failure feel more likely.</p>`,
      qs: [{ id: "k3", type: "text", prompt: "Diary prompt: name a fear that feels likely mainly because an example is vivid or recent. What would the base rate be?" }] },
    { h: "Part 4 · Anchoring",
      body: `<p>When people start from an initial value and adjust, they usually adjust too little. In one experiment, a number from a spinning wheel, obviously irrelevant, still shifted people's estimates of a quantity in the direction of that number.</p>
<p><b>Why it matters here:</b> the same shortcuts shape how we judge ourselves. Pairing this reading with a <a href="#r-b-thought-record">thought record</a> lets you check those judgments against the evidence.</p>`,
      qs: [{ id: "k4", type: "mc", prompt: "In anchoring, people typically…",
        options: ["Ignore the starting number", "Adjust too little from the starting number", "Over-correct away from it"], answer: 1,
        explain: "Insufficient adjustment is the hallmark of anchoring." }] }
  ],
  related: ["b-biases", "b-thought-record"],
  sources: [
    { cite: "Tversky, A., & Kahneman, D. (1974). Judgment under uncertainty: Heuristics and biases. Science, 185(4157), 1124–1131.", find: "Science / JSTOR; frequently posted on university course pages (search the title)." },
    { cite: "Kahneman, D., & Tversky, A. (1973). On the psychology of prediction. Psychological Review, 80(4), 237–251. (Base-rate studies.)", find: "APA PsycNet; Google Scholar." },
    { cite: "Kahneman, D. (2011). Thinking, Fast and Slow. Farrar, Straus and Giroux.", find: "Bookshops and libraries." }
  ],
  similar: [
    { name: "Gigerenzer's critique and \"ecological rationality\" work (a useful counterpoint)", where: "Gigerenzer, G. (2008). Rationality for Mortals. Oxford University Press" },
    { name: "Lists of cognitive biases with research links", where: "The Decision Lab (thedecisionlab.com), biases index" }
  ]
}
);
