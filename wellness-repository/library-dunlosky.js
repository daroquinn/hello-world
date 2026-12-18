/* Library, part 11: resources drawn from Dunlosky, Rawson, Marsh, Nathan & Willingham (2013),
   "Improving Students' Learning With Effective Learning Techniques", Psychological Science in the Public Interest 14(1), 4–58.
   Paraphrased for personal study, with printed page numbers (PDF page = printed page − 2 in the JSTOR copy). */
window.LIB = window.LIB || [];
{
const DUN = { title: "Improving Students' Learning With Effective Learning Techniques: Promising Directions From Cognitive and Educational Psychology", by: "John Dunlosky, Katherine A. Rawson, Elizabeth J. Marsh, Mitchell J. Nathan & Daniel T. Willingham", year: "2013", where: "Psychological Science in the Public Interest, 14(1), 4–58; JSTOR or the publisher's site" };
const D13 = { cite: "Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013). Improving students' learning with effective learning techniques: Promising directions from cognitive and educational psychology. Psychological Science in the Public Interest, 14(1), 4–58. https://doi.org/10.1177/1529100612453266", find: "journals.sagepub.com (DOI above); JSTOR stable URL 23484712. Your uploaded PDF." };
const PASHLER = { cite: "Pashler, H., Bain, P. M., Bottge, B. A., Graesser, A., Koedinger, K., McDaniel, M., & Metcalfe, J. (2007). Organizing Instruction and Study to Improve Student Learning (NCER 2007-2004). US Institute of Education Sciences. (Recommended in the monograph's note 1.)", find: "ies.ed.gov, What Works Clearinghouse practice guides" };
const SIM = [{ name: "Make It Stick: The Science of Successful Learning (Brown, Roediger & McDaniel, 2014)", where: "Libraries, bookshops" }, { name: "The Learning Scientists (free posters and blog on the same techniques)", where: "learningscientists.org" }];
const RATED = `<p class="note small">The authors rated each technique's <b>utility</b> (low, moderate or high) by how far its benefits generalise across four kinds of variable: <b>learning conditions</b> (e.g. how much practice, alone or in a group), <b>student characteristics</b> (age, prior knowledge, ability), <b>materials</b> (vocabulary to science texts to maths problems) and <b>criterion tasks</b> (recall, problem solving, comprehension), plus how easy it is to use and whether it works in real classrooms (pp. 6–7).</p>`;

window.LIB.push(

/* ---------- Reference sheet ---------- */
{
  id: "b-dun-glance", theme: "G", cat: "reference", level: 1, ev: "strong", mins: 6, format: "Reference sheet",
  title: "Ten study techniques, rated: the Dunlosky review at a glance",
  summary: "The ten learning techniques Dunlosky and colleagues reviewed, what each involves, and how useful the evidence says it is. Two came out high, three moderate, five low, including the two students use most.",
  adapted: { ...DUN, note: "Tables 1 and 4 (pp. 6 and 45), combined and paraphrased." },
  sections: [
    { h: "The ratings",
      body: `${RATED}<div class="scroll"><table class="stack"><thead><tr><th>Technique</th><th>What it involves</th><th>Utility</th><th>Try it</th></tr></thead><tbody>
<tr><td>Practice testing</td><td>Testing yourself, or taking practice tests, on what you're learning</td><td><b>High</b></td><td><a href="#r-b-dun-retrieval">Self-testing session</a></td></tr>
<tr><td>Distributed practice</td><td>Spreading study out over time instead of cramming</td><td><b>High</b></td><td><a href="#r-b-dun-spacing">Spacing planner</a></td></tr>
<tr><td>Elaborative interrogation</td><td>Explaining <i>why</i> a stated fact or concept is true</td><td>Moderate</td><td><a href="#r-b-dun-why">Why and how prompts</a></td></tr>
<tr><td>Self-explanation</td><td>Explaining how new information relates to what you know, or the reasons for each step in solving a problem</td><td>Moderate</td><td><a href="#r-b-dun-why">Why and how prompts</a></td></tr>
<tr><td>Interleaved practice</td><td>Mixing different kinds of problems or material within one session</td><td>Moderate</td><td><a href="#r-b-dun-interleave">Interleaving planner</a></td></tr>
<tr><td>Summarisation</td><td>Writing summaries of what you read</td><td>Low</td><td><a href="#r-b-dun-swap">Swap your habits</a></td></tr>
<tr><td>Highlighting and underlining</td><td>Marking possibly important parts while reading</td><td>Low</td><td><a href="#r-b-dun-swap">Swap your habits</a></td></tr>
<tr><td>Keyword mnemonic</td><td>Linking words through a sound-alike keyword and a mental image</td><td>Low</td><td><a href="#r-b-dun-swap">Swap your habits</a></td></tr>
<tr><td>Imagery for text</td><td>Forming mental pictures of what you read or hear</td><td>Low</td><td><a href="#r-b-dun-swap">Swap your habits</a></td></tr>
<tr><td>Rereading</td><td>Studying the text again after a first reading</td><td>Low</td><td><a href="#r-b-dun-swap">Swap your habits</a></td></tr></tbody></table></div>
<p>"Low utility" doesn't mean useless. It means the benefits are narrow, unreliable or not well enough tested, or that other techniques do better for the same effort (p. 7). The authors also stress that no technique is a cure-all: they help students who are motivated and able to use them (p. 47).</p>`,
      qs: [{ id: "dg1", type: "grid", prompt: "Match each technique to its utility rating.", rows: ["Rereading", "Practice testing", "Self-explanation", "Highlighting", "Distributed practice", "Interleaved practice"], cols: ["High", "Moderate", "Low"], answers: [2, 0, 1, 2, 0, 1] },
        { id: "dg2", type: "mc", prompt: "Why did the authors include highlighting and rereading at all?", options: ["They expected them to be the best", "Students report relying on them heavily, so it matters whether they work", "They are the newest techniques"], answer: 1, explain: "Some techniques were chosen for promise, others because they're popular (p. 4)." }] }
  ],
  related: ["b-dun-map", "b-dun-retrieval", "b-dun-spacing", "b-dun-swap"],
  sources: [D13],
  similar: SIM
},

/* ---------- Reading map ---------- */
{
  id: "b-dun-map", theme: "G", cat: "academic", level: 2, ev: "strong", mins: 15, format: "Reading map",
  title: "Reading map: Dunlosky et al., \"Improving Students' Learning With Effective Learning Techniques\"",
  summary: "How the 55-page monograph is built, how its ratings work, Table 4's detailed scores, and the authors' closing argument about why students stick with weak strategies.",
  adapted: { ...DUN, note: "Summary, introduction and closing remarks (pp. 4–7, 44–47), with Tables 2 and 4." },
  sections: [
    { h: "What the monograph is",
      body: `<p>A review for teachers and students of ten learning techniques chosen because students could use them alone, without special materials or technology, and because there was enough research to judge them (p. 5). Five cognitive and educational psychologists wrote it. It's modular: each review has the same five parts (description and why it should work; how general the effects are; effects in real educational settings; issues for implementation; overall assessment), so you can read any one on its own (p. 4).</p>
<p>Why it was needed: the authors surveyed six educational psychology textbooks and found that, apart from imagery mnemonics, none of the techniques was covered by all six, and coverage was usually thin (p. 46).</p>`,
      qs: [{ id: "dm1", type: "mc", prompt: "What made a technique eligible for the review?", options: ["It needed special software", "Students could use it alone, and enough evidence existed to judge it", "Teachers had to prepare the materials"], answer: 1 }] },
    { h: "The map",
      body: `<p class="small">Each link goes straight to the part of this app that covers it. Page numbers are the journal's; the original is at <a href="https://doi.org/10.1177/1529100612453266" target="_blank" rel="noopener">doi.org/10.1177/1529100612453266</a>.</p>
<dl class="defs">
<dt>1. Elaborative interrogation, pp. 8–11</dt><dd>Moderate. See <a href="#r-b-dun-moderate~p0">the moderate techniques: elaborative interrogation</a> and <a href="#r-b-dun-why~p0">the "ask why" prompts</a>.</dd>
<dt>2. Self-explanation, pp. 11–14</dt><dd>Moderate. See <a href="#r-b-dun-moderate~p1">the moderate techniques: self-explanation</a> and <a href="#r-b-dun-why~p1">the "explain it to yourself" prompts</a>.</dd>
<dt>3. Summarisation, pp. 14–18</dt><dd>Low. See <a href="#r-b-dun-low~p0">the low-utility five: summarisation</a>.</dd>
<dt>4. Highlighting and underlining, pp. 18–21</dt><dd>Low. See <a href="#r-b-dun-low~p1">highlighting and underlining</a>.</dd>
<dt>5. Keyword mnemonic, pp. 21–24</dt><dd>Low. See <a href="#r-b-dun-low~p2">keyword mnemonic and imagery</a>.</dd>
<dt>6. Imagery for text learning, pp. 24–26</dt><dd>Low. In <a href="#r-b-dun-low~p2">the same part</a>.</dd>
<dt>7. Rereading, pp. 26–29</dt><dd>Low. See <a href="#r-b-dun-low~p3">rereading</a>.</dd>
<dt>8. Practice testing, pp. 29–35</dt><dd>High. See <a href="#r-b-dun-high~p0">the evidence</a>, <a href="#r-b-dun-high~p1">why it works and how to do it well</a>, and the <a href="#r-b-dun-retrieval">self-testing session</a>.</dd>
<dt>9. Distributed practice, pp. 35–40</dt><dd>High. See <a href="#r-b-dun-high~p2">the evidence</a>, <a href="#r-b-dun-high~p3">why we cram anyway</a>, and the <a href="#r-b-dun-spacing">spacing planner</a>.</dd>
<dt>10. Interleaved practice, pp. 40–44</dt><dd>Moderate. See <a href="#r-b-dun-moderate~p2">the moderate techniques: interleaved practice</a> and the <a href="#r-b-dun-interleave">interleaving planner</a>.</dd>
<dt>Closing remarks, pp. 44–47</dt><dd>In this guide: <a href="#r-b-dun-map~p2">Table 4, decoded</a> and <a href="#r-b-dun-map~p3">why students use weak strategies</a>.</dd></dl>`,
      qs: [{ id: "dm2", type: "checks", prompt: "Reviews I want to read in full:", options: ["Elaborative interrogation", "Self-explanation", "Summarisation", "Highlighting", "Keyword mnemonic", "Imagery", "Rereading", "Practice testing", "Distributed practice", "Interleaved practice", "Closing remarks"] }] },
    { h: "Table 4, decoded",
      body: `${RATED}<p>Each cell is scored <b>P</b> (positive: evidence shows it works), <b>N</b> (negative: largely ineffective), <b>Q</b> (qualified: works under some conditions or for some people) or <b>I</b> (insufficient evidence). "P-I" means positive on one dimension, not enough evidence on another, often durability over long delays (p. 44–45).</p>
<div class="scroll"><table class="stack"><thead><tr><th>Technique</th><th>Utility</th><th>Learners</th><th>Materials</th><th>Criterion tasks</th><th>Implementation</th><th>Classrooms</th></tr></thead><tbody>
<tr><td>Elaborative interrogation</td><td>Moderate</td><td>P-I</td><td>P</td><td>I</td><td>P</td><td>I</td></tr>
<tr><td>Self-explanation</td><td>Moderate</td><td>P-I</td><td>P</td><td>P-I</td><td>Q</td><td>I</td></tr>
<tr><td>Summarisation</td><td>Low</td><td>Q</td><td>P-I</td><td>Q</td><td>Q</td><td>I</td></tr>
<tr><td>Highlighting</td><td>Low</td><td>Q</td><td>Q</td><td>N</td><td>P</td><td>N</td></tr>
<tr><td>Keyword mnemonic</td><td>Low</td><td>Q</td><td>Q</td><td>Q-I</td><td>Q</td><td>Q-I</td></tr>
<tr><td>Imagery for text</td><td>Low</td><td>Q</td><td>Q</td><td>Q-I</td><td>P</td><td>I</td></tr>
<tr><td>Rereading</td><td>Low</td><td>I</td><td>P</td><td>Q-I</td><td>P</td><td>I</td></tr>
<tr><td>Practice testing</td><td>High</td><td>P-I</td><td>P</td><td>P</td><td>P</td><td>P</td></tr>
<tr><td>Distributed practice</td><td>High</td><td>P-I</td><td>P</td><td>P-I</td><td>P</td><td>P-I</td></tr>
<tr><td>Interleaved practice</td><td>Moderate</td><td>I</td><td>Q</td><td>P-I</td><td>P</td><td>P-I</td></tr></tbody></table></div>`,
      qs: [{ id: "dm3", type: "mc", prompt: "Highlighting scored P for implementation but N for criterion tasks. What does that mean?", options: ["It's easy to do but doesn't improve test performance", "It's hard to do but works well", "There's not enough evidence either way"], answer: 0, explain: "Students already know how to highlight; the problem is it doesn't boost performance across tests (p. 21)." },
        { id: "dm4", type: "mc", prompt: "Which technique was the only one scored P for every rated category?", options: ["Distributed practice", "Practice testing", "Elaborative interrogation"], answer: 1 }] },
    { h: "Why students use weak strategies",
      body: `<p>The authors draw on Pressley's "good strategy user" model: skilled learners know which strategies serve which goals, and when and how to use them. Yet surveys show students mostly endorse rereading and highlighting. Students who do self-test seem to benefit: in one introductory psychology course, how often students reported practice testing correlated with their final exam score (Gurung, 2005, as cited, p. 46).</p>
<p>Possible reasons: students aren't taught which techniques work; teachers aren't either, since textbooks barely cover them; and schooling puts a premium on delivering content rather than teaching how to learn (quoting McNamara, 2010, p. 46). Teachers can also build the techniques into lessons: start a unit with a practice test, interleave old problems with new ones, revisit key ideas across classes, and ask "why" questions (pp. 46–47).</p>`,
      qs: [{ id: "dm5", type: "text", prompt: "How was I taught to study, if at all? What did I pick up on my own?" }] }
  ],
  related: ["b-dun-glance", "b-dun-high", "b-dun-moderate", "b-dun-low"],
  sources: [D13, PASHLER],
  similar: SIM
},

/* ---------- Reading guide: high utility ---------- */
{
  id: "b-dun-high", theme: "G", cat: "academic", level: 2, ev: "strong", mins: 20, format: "Reading guide",
  title: "Reading guide: practice testing and distributed practice, the two high-utility techniques",
  summary: "Why testing yourself beats restudying, which kinds of practice test work best, why spacing beats cramming, how far apart to space, and why students don't do it naturally.",
  adapted: { ...DUN, note: "Sections 8 and 9 (pp. 29–40), with Figures 7–12." },
  sections: [
    { h: "Practice testing: the evidence",
      body: `<p>"Practice testing" here means low- or no-stakes testing you do to learn, not exams that grade you: flashcards, end-of-chapter questions, practice tests (p. 29). More than a century of research, since Abbott (1909), shows it improves learning. Some examples the authors give (pp. 29–30):</p><ul>
<li>Word pairs, tested once versus not: 53% versus 36% remembered after 10 minutes, 35% versus 4% after a week (Runquist, 1983).</li>
<li>A short text, followed by a recall test or a second reading: a week later, 56% versus 42% (Roediger & Karpicke, 2006b).</li>
<li>Swahili–English vocabulary, once recalled correctly: dropping further tests and only restudying gave 36% a week later; continuing to test gave 80% (Karpicke & Roediger, 2008).</li></ul>
<p>The effects hold across ages from preschool to older adults, across materials (vocabulary, facts, texts, maps, diagrams, even resuscitation skills) and for delays of weeks, months and years (pp. 31–34). In a real online course, exam grades were higher for material that had been practice-tested than for material restudied or not practised, including on new questions about the same ideas (McDaniel et al., 2012; Fig. 9).</p>`,
      qs: [{ id: "dh1", type: "mc", prompt: "Once students could recall a word, what happened when they stopped testing and only restudied?", options: ["They did just as well", "They remembered far less a week later (36% vs 80%)", "They did better"], answer: 1, explain: "Continuing to retrieve, even after a first success, made a large difference (Karpicke & Roediger, 2008)." }] },
    { h: "Why testing works, and how to do it well",
      body: `<p>Two kinds of effect: <b>direct</b> effects of retrieving (searching memory activates related information, giving more routes back to it later) and <b>mediated</b> effects (testing improves how you encode material when you restudy it) (p. 30).</p>
<p>Practical findings (pp. 31, 34–35):</p><ul>
<li><b>Recall beats recognition.</b> Free recall practice beat fill-in-the-blank, which beat recognition (Glover, 1989).</li>
<li><b>More is better</b>, with diminishing returns: recalling each item correctly several times beats once.</li>
<li><b>Spread it out.</b> Repeated tests back to back help little; spaced tests help a lot.</li>
<li><b>Get feedback.</b> Testing with feedback consistently beats testing alone, and protects against learning wrong answers (Butler & Roediger, 2008). Feedback can even be delayed.</li>
<li>Errors on practice tests do little harm, and are outweighed by the benefits.</li>
<li>It takes little time or training, e.g. flashcards, or the Cornell note-taking system's blank column for questions.</li></ul>`,
      qs: [{ id: "dh2", type: "grid", prompt: "Better or worse practice?", rows: ["Free recall instead of multiple choice", "Five tests in a row on the same item", "Checking the answer after each try", "Stopping after the first correct recall"], cols: ["Better", "Worse"], answers: [0, 1, 0, 1] }] },
    { h: "Distributed practice: the evidence",
      body: `<p>Spreading study out (spacing) beats massing it together, and longer gaps beat shorter ones up to a point (p. 36). A meta-analysis of 254 studies with over 14,000 participants found 47% recall after spaced study versus 37% after massed (Cepeda et al., 2006). In Bahrick's (1979) classic study, Spanish vocabulary relearned in sessions 30 days apart was hardest during practice but best remembered 30 days later (Fig. 10).</p>
<p><b>How far apart?</b> In a study with 26 conditions and retention intervals up to 350 days, the best gap was about <b>10–20% of how long you want to remember</b>: to remember something for a week, space sessions 12–24 hours apart; for five years, 6–12 months apart (Cepeda et al., 2008; p. 37). Cramming can help on an immediate test, but spacing wins on delayed ones (p. 38).</p>
<p>It works for preschoolers to older adults, including people with memory difficulties, and in classrooms: fifth graders remembered vocabulary better five weeks later when sessions were a week apart rather than a minute (Sobel et al., 2011), and a statistics course spread over six months beat the same course squeezed into eight weeks (Budé et al., 2011) (pp. 37–38).</p>`,
      qs: [{ id: "dh3", type: "mc", prompt: "Using the 10–20% rule: I want to remember something for 30 days. Roughly how far apart should sessions be?", options: ["A few hours", "3–6 days", "About a month"], answer: 1, explain: "10–20% of 30 days is 3–6 days." },
        { id: "dh4", type: "mc", prompt: "Why does spacing feel worse while you're doing it?", options: ["Because it is worse", "More forgetting between sessions makes practice harder, but that effort produces better long-term retention", "It takes much more total time"], answer: 1, explain: "In Bahrick's study the 30-day group did worst during practice and best on the final test." }] },
    { h: "Why we cram anyway",
      body: `<p>The "procrastination scallop": study time climbs as an exam approaches (Michael, 1991). With daily tests, students studied evenly; with a test every three weeks, they bunched study before it (Mawhinney et al., 1971). Textbooks also lump practice problems at the end of chapters and rarely revisit old material. And students often feel they learned more from massed study even after experiencing the benefit of spacing (Kornell & Bjork, 2008). The authors suggest students may need convincing, and that a demonstration plus explanation helps (p. 39).</p>`,
      qs: [{ id: "dh5", type: "text", prompt: "When do I notice the procrastination scallop in my own life, and what could I schedule to flatten it?" }] }
  ],
  related: ["b-dun-retrieval", "b-dun-spacing", "b-dun-map", "b-dun-moderate"],
  sources: [D13, { cite: "Cepeda, N. J., Vul, E., Rohrer, D., Wixted, J. T., & Pashler, H. (2008). Spacing effects in learning: A temporal ridgeline of optimal retention. Psychological Science, 19, 1095–1102. (As cited.)", find: "Journal databases" }, { cite: "Roediger, H. L., III, & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. Psychological Science, 17, 249–255. (As cited.)", find: "Journal databases" }],
  similar: SIM
},

/* ---------- Reading guide: moderate ---------- */
{
  id: "b-dun-moderate", theme: "G", cat: "academic", level: 3, ev: "moderate", mins: 20, format: "Reading guide",
  title: "Reading guide: elaborative interrogation, self-explanation and interleaved practice",
  summary: "Three promising techniques rated moderate: asking why facts are true, explaining your own thinking, and mixing problem types. What works, for whom, and what evidence is still missing.",
  adapted: { ...DUN, note: "Sections 1, 2 and 10 (pp. 8–14, 40–44), with Figures 1, 2, 13 and 14." },
  sections: [
    { h: "Elaborative interrogation",
      body: `<p>Prompting yourself to explain <b>why</b> a stated fact is true. In an early study, students read sentences like "The hungry man got into the car"; those asked "Why did that man do that?" recalled about 72% versus 37% for those who were given an explanation or just read (Pressley et al., 1987). The usual prompt is "Why would this fact be true of this [X] and not some other [X]?" (p. 8).</p>
<p>Why it might work: it links new facts to what you know and highlights how similar facts differ. Effects are bigger with more prior knowledge: in one study, students gained 24% in a domain they knew well and 12% in one they didn't (Fig. 1). It needs little training and little extra time. In an undergraduate biology class, 21 "Why is this true?" prompts in a text on digestion lifted test scores from 69% to 76% (pp. 9–10).</p>
<p><b>Why only moderate:</b> it applies most clearly to lists of discrete facts; it's unclear how to aim "why" questions at complex systems; prompts every page or two may dilute the effect; few studies tested comprehension or long delays (pp. 10–11).</p>`,
      qs: [{ id: "dmo1", type: "mc", prompt: "Who benefits most from elaborative interrogation?", options: ["People with more prior knowledge of the topic", "People with none", "It makes no difference"], answer: 0 }] },
    { h: "Self-explanation",
      body: `<p>Explaining how new information relates to what you know, or the reasons behind each step while solving a problem. In Berry's (1983) logic-puzzle study, all groups did about equally well on practice problems, but on harder abstract versions those who self-explained <i>while</i> solving scored about 90% against about 27% for those who didn't (Fig. 2). Typical content-free prompts: "What new information does this sentence give me? How does it relate to what I already know?"; "What parts of this page are new to me? What does the statement mean? Is there anything I still don't understand?" (pp. 11, 13).</p>
<p>Strengths: it works across ages from kindergarten up, across logic, maths, chess, science texts and narratives, and for memory, comprehension and transfer to new problems (p. 12). Weaknesses: it can take 30–100% more time; few studies tested delays beyond a day or two; and it helps less when ready-made explanations are available, because people then barely try (pp. 12–14). Students with weak skills tended to paraphrase rather than explain, so some coaching may help.</p>`,
      qs: [{ id: "dmo2", type: "mc", prompt: "In Berry's study, where did self-explanation make the biggest difference?", options: ["The practice problems", "New abstract transfer problems", "Neither"], answer: 1, explain: "Everyone did well on practice; self-explainers did far better on transfer." }] },
    { h: "Interleaved practice",
      body: `<p>Mixing different kinds of problems in one session (A B C A C B…) instead of blocking them (AAA BBB CCC). In Rohrer and Taylor's (2007) study on volumes of geometric solids, blocked practice scored about 89% during practice but only about 20% a week later; interleaved practice scored about 60% in practice but about 63% on the test (Fig. 13). Fourth graders learning prism formulas did 77% versus 38% the next day, mostly because interleaving cut <i>discrimination</i> errors, using the wrong formula for a problem type (Taylor & Rohrer, 2010; Fig. 14).</p>
<p>Why it might work: comparing different problems teaches you to tell them apart (discriminative contrast), and switching forces you to retrieve each method from memory (pp. 41–42). It also helped learning to tell painters' styles apart and to read ECGs (47% vs 30%). College students with weak maths skills who reviewed old algebra rules mixed with new ones did substantially better on the final tests (Mayfield & Chase, 2002).</p>
<p><b>Why only moderate:</b> the research is small and has null results; it didn't help foreign-language vocabulary; and beginners may need some blocked practice before mixing (pp. 42–44). When categories are very different, blocking may even be better for spotting what members have in common.</p>`,
      qs: [{ id: "dmo3", type: "mc", prompt: "Interleaving made practice look worse. What happened on the later test?", options: ["Interleaved students did much better", "Blocked students did better", "No difference"], answer: 0, explain: "About 63% versus 20% a week later in Rohrer and Taylor (2007)." },
        { id: "dmo4", type: "text", prompt: "Which of these three would suit something I'm learning now, and why?" }] }
  ],
  related: ["b-dun-why", "b-dun-interleave", "b-dun-high", "b-dun-map"],
  sources: [D13],
  similar: SIM
},

/* ---------- Reading guide: low utility ---------- */
{
  id: "b-dun-low", theme: "G", cat: "academic", level: 2, ev: "strong", mins: 20, format: "Reading guide",
  title: "Reading guide: why summarising, highlighting, keywords, imagery and rereading rated low",
  summary: "The five techniques that fell short, including the two students rely on most. Why each disappointed, and the narrow situations where each can still help.",
  adapted: { ...DUN, note: "Sections 3–7 (pp. 14–29), with Figures 3–6 and Table 3." },
  sections: [
    { h: "Summarisation",
      body: `<p>Writing summaries can help: students who summarised each page of a 2,000-word text did as well as note-takers and better than those who copied lines verbatim, because summarising means extracting and organising the gist (Bretzing & Kulhavy, 1979; Fig. 3). But <b>quality matters</b>: better summaries go with better scores (Table 3), and many people, including children and some undergraduates, need extensive training to summarise well (pp. 14–18). One study even found summarising hurt performance on evaluation and synthesis questions (Annis, 1985), and remedial college students trained to write their own questions beat those trained to summarise (Brozo et al., 1985).</p>
<p><b>Still useful when</b> you already summarise well; it's likely better than highlighting or rereading, but generally weaker than self-explanation or self-questioning (p. 18).</p>`,
      qs: [{ id: "dl1", type: "mc", prompt: "What most limits summarisation as a study technique?", options: ["It takes no effort", "Many learners need a lot of training to summarise well", "It only works for maths"], answer: 1 }] },
    { h: "Highlighting and underlining",
      body: `<p>Popular because it's easy and needs no extra time. In a classic study, students who highlighted did no better a week later than those who just read (Fowler & Barker, 1974). Highlighted material is remembered better, but unhighlighted material can suffer, and many students mark far too much; in one small sample, scores tended to fall as more text was marked, though the trend wasn't statistically significant (pp. 19–20). Underlining may even <b>hurt inference</b>: underliners did as well on fact questions but worse on questions linking ideas across a history chapter (Peterson, 1992).</p>
<p><b>Still useful when</b> marking is kept sparing (e.g. one sentence per paragraph), or texts are hard. Training with feedback, including penalties for over-marking, has helped (p. 21).</p>`,
      qs: [{ id: "dl2", type: "mc", prompt: "What did Peterson (1992) find about underlining?", options: ["It improved everything", "It didn't help facts and hurt questions needing inferences", "It only helped the strongest students"], answer: 1 }] },
    { h: "Keyword mnemonic and imagery",
      body: `<p><b>Keyword mnemonic:</b> link a foreign word to a sound-alike keyword and an image (la dent → "dentist" holding a large tooth). It boosts recall on immediate tests for "keyword-friendly" concrete material (p. 22). But abstract words are hard to picture; students struggle to generate good keywords; and it may <b>speed forgetting</b>: when immediate testing was controlled for, the rote-repetition group remembered more a week later (Wang et al., 1992; Fig. 4), perhaps because the image is hard to decode later (was it "tooth", "molar" or "pliers"?). Practice testing matched or beat it (pp. 22–24).</p>
<p><b>Imagery for text:</b> picturing each paragraph helped tenth graders answer inference questions about a science text (Leutner et al., 2009; Fig. 5), but drawing cancelled the benefit. Generally, imagery helps with easy-to-picture texts, more when listening than reading, on memory tests rather than comprehension, and its durability is little studied (pp. 24–26).</p>`,
      qs: [{ id: "dl3", type: "grid", prompt: "Where does each tend to help?", rows: ["Keyword mnemonic", "Imagery for text"], cols: ["Concrete, picturable vocabulary on short-term tests", "Picturable texts, especially when listening"], answers: [0, 1] }] },
    { h: "Rereading",
      body: `<p>The most common technique: in one survey, 84% of students at an elite university listed rereading, and 55% said it was their most-used (Karpicke et al., 2009). Rereading does improve recall (Fig. 6), but most of the gain comes from the second reading, and <b>spaced</b> rereading beats rereading straight away (pp. 26–29). Effects on comprehension are muddy, and almost no studies involve anyone younger than college age.</p>
<p>It's cheap and needs no training, but head to head, elaborative interrogation, self-explanation and practice testing consistently beat it. That relative weakness is "the largest strike against rereading" (p. 29).</p>`,
      qs: [{ id: "dl4", type: "mc", prompt: "If you're going to reread, what does the evidence suggest?", options: ["Reread immediately, many times", "Reread once, after a delay", "Never reread"], answer: 1, explain: "Most of the gain is from the second reading, and spaced rereading beats massed." },
        { id: "dl5", type: "checks", prompt: "Which of these do I rely on?", options: ["Summarising", "Highlighting", "Keyword mnemonics", "Picturing what I read", "Rereading"] }] }
  ],
  related: ["b-dun-swap", "b-dun-glance", "b-dun-high", "b-dun-map"],
  sources: [D13],
  similar: SIM
},

/* ---------- Worksheet: self-testing ---------- */
{
  id: "b-dun-retrieval", theme: "G", cat: "worksheet", level: 1, ev: "strong", mins: 20, format: "Exercise",
  title: "A self-testing session: retrieve, check, repeat",
  summary: "Turn something you're learning into a short practice test, recall before you look, check against the source, and repeat until each item comes back more than once, then schedule the next round.",
  adapted: { ...DUN, note: "Built from section 8's implementation advice (pp. 31, 34–35). The steps are a practical arrangement of the findings, not a protocol from the monograph." },
  sections: [
    { h: "1. Choose and write questions",
      body: `<p>Pick a chapter, an article in this hub, or a set of terms. Write questions that make you <b>produce</b> the answer, not just recognise it: "Explain…", "What are the three…", or a term on one side of a flashcard and its meaning on the other. Recall-style questions work better than multiple choice (p. 31).</p>`,
      qs: [{ id: "rt1", type: "line", prompt: "What I'm learning:" }, { id: "rt2", type: "text", prompt: "My questions (one per line):" }] },
    { h: "2. Blank-page recall",
      body: `<p>Close the source. Write down everything you can remember about the topic, or answer each question, before looking anything up. It's meant to feel effortful.</p>`,
      qs: [{ id: "rt3", type: "text", prompt: "Everything I can recall, without looking:" }] },
    { h: "3. Check and correct",
      body: `<p>Now open the source and check. Feedback is what makes testing reliably better than restudying, and it corrects mistakes before they stick (p. 35). Pay special attention to answers you were confident about but got wrong.</p>`,
      qs: [{ id: "rt4", type: "text", prompt: "What I missed or got wrong:" }, { id: "rt5", type: "scale", prompt: "How much did I get right?", min: 0, max: 10, lo: "Almost nothing", hi: "Almost everything" }] },
    { h: "4. Repeat, then space",
      body: `<p>Go through the missed items again until you can recall each one correctly, ideally more than once, with other items in between rather than right away (p. 31). Then come back another day: repeated testing works far better spread across sessions. See the <a href="#r-b-dun-spacing">spacing planner</a>.</p>`,
      qs: [{ id: "rt6", type: "log", prompt: "Self-test log", fields: [{ k: "d", label: "Date", type: "date" }, { k: "t", label: "Topic", type: "text" }, { k: "s", label: "Score (0–10)", type: "number" }, { k: "n", label: "Still shaky", type: "textarea" }] }] }
  ],
  related: ["b-dun-spacing", "b-dun-high", "b-dun-why", "b-dun-glance"],
  sources: [D13],
  similar: [{ name: "Spaced-repetition flashcard apps (e.g. Anki)", where: "apps.ankiweb.net" }, ...SIM]
},

/* ---------- Worksheet: spacing ---------- */
{
  id: "b-dun-spacing", theme: "G", cat: "worksheet", level: 1, ev: "strong", mins: 10, format: "Planner",
  title: "Spacing planner: spread study to match how long you need to remember",
  summary: "Use the 10–20% rule of thumb to choose gaps between study sessions, plan your next few sessions, and log them so you don't slide into cramming.",
  adapted: { ...DUN, note: "Section 9 (pp. 35–40), especially the Cepeda et al. (2008) rule of thumb on p. 37." },
  sections: [
    { h: "Pick your gap",
      body: `<p>The best gap between study sessions was roughly <b>10–20% of how long you want to remember</b> the material (Cepeda et al., 2008, as cited, p. 37). Some worked examples:</p>
<div class="scroll"><table class="stack"><thead><tr><th>I need to remember it for…</th><th>Space sessions about…</th></tr></thead><tbody>
<tr><td>1 week</td><td>12–24 hours apart (the monograph's example)</td></tr>
<tr><td>1 month</td><td>3–6 days apart (my calculation from the rule)</td></tr>
<tr><td>6 months</td><td>2½–5 weeks apart (my calculation)</td></tr>
<tr><td>5 years</td><td>6–12 months apart (the monograph's example)</td></tr></tbody></table></div>
<p>For things you want to keep for good, gaps of a month or more may be ideal. Expect spaced sessions to feel harder: that's forgetting you then overcome, which is the point (pp. 36–37).</p>`,
      qs: [{ id: "sp1", type: "line", prompt: "What I want to learn:" },
        { id: "sp2", type: "choice", prompt: "How long do I need to remember it?", options: ["About a week", "About a month", "About six months", "A year or more"] },
        { id: "sp3", type: "text", prompt: "My next three session dates:" }] },
    { h: "Make it happen",
      body: `<p>Students tend to bunch study before deadlines (the procrastination scallop), and frequent small tests are what spread it out (p. 39). Put sessions in a calendar, make each one a <a href="#r-b-dun-retrieval">self-testing session</a> (spaced testing beats spaced rereading), and weave in old material.</p>`,
      qs: [{ id: "sp4", type: "log", prompt: "Spaced sessions", fields: [{ k: "d", label: "Date", type: "date" }, { k: "w", label: "What I reviewed", type: "text" }, { k: "h", label: "How hard was recall?", type: "choice", options: ["Easy", "Effortful", "Very hard"] }, { k: "n", label: "Notes", type: "textarea" }] }] }
  ],
  related: ["b-dun-retrieval", "b-dun-interleave", "b-dun-high", "b-dun-glance"],
  sources: [D13, { cite: "Cepeda, N. J., Vul, E., Rohrer, D., Wixted, J. T., & Pashler, H. (2008). Spacing effects in learning: A temporal ridgeline of optimal retention. Psychological Science, 19, 1095–1102. (As cited.)", find: "Journal databases" }],
  similar: SIM
},

/* ---------- Worksheet: why and how ---------- */
{
  id: "b-dun-why", theme: "G", cat: "worksheet", level: 1, ev: "moderate", mins: 15, format: "Exercise",
  title: "Why and how prompts: elaborative interrogation and self-explanation",
  summary: "Practise asking why stated facts are true and explaining what new information means to you, using the prompts from the research.",
  adapted: { ...DUN, note: "Prompts from sections 1 and 2 (pp. 8, 11, 13), set out as exercises." },
  sections: [
    { h: "Ask why",
      body: `<p>Take three facts from something you're reading. For each, ask: <b>"Why would this be true of this, and not of something similar?"</b> Answer from your own knowledge before checking. Precise answers help more than vague ones, and generating your own beats being given one (p. 8).</p>
<p class="small muted">Example from the monograph's style: "The Western spotted skunk's hole is usually found on a sandy piece of farmland near crops." Why there, and not in a forest?</p>`,
      qs: [{ id: "wh1", type: "log", prompt: "Why questions", fields: [{ k: "f", label: "Fact", type: "text" }, { k: "w", label: "Why would it be true of this and not something similar?", type: "textarea" }, { k: "c", label: "Checked?", type: "choice", options: ["Right", "Partly", "Wrong", "Not checked"] }] }] },
    { h: "Explain it to yourself",
      body: `<p>Read a passage a couple of lines at a time. After each chunk, answer these content-free prompts (from studies cited on pp. 11 and 13):</p><ul>
<li>What new information does this give me?</li><li>How does it relate to what I already know?</li>
<li>What parts are new to me? What does the statement mean?</li><li>Is there anything I still don't understand?</li></ul>
<p>Explain, don't just paraphrase. If you're solving a problem, explain the reason for each step as you do it, not afterwards. And try before you peek at any worked explanation (pp. 12–13).</p>`,
      qs: [{ id: "wh2", type: "line", prompt: "What I'm reading:" }, { id: "wh3", type: "text", prompt: "My self-explanation of the first chunk:" }, { id: "wh4", type: "text", prompt: "Something I still don't understand:" }] }
  ],
  related: ["b-dun-moderate", "b-dun-retrieval", "b-dun-glance"],
  sources: [D13],
  similar: SIM
},

/* ---------- Worksheet: interleaving ---------- */
{
  id: "b-dun-interleave", theme: "G", cat: "worksheet", level: 2, ev: "moderate", mins: 15, format: "Planner",
  title: "Interleaving planner: learn each new type, then mix it with the old",
  summary: "Plan practice the way the monograph recommends: block practice on a new kind of problem first, then mix it with earlier kinds you'll need to tell apart.",
  adapted: { ...DUN, note: "Section 10.4 (p. 44), drawing on Mayfield and Chase (2002) and Rohrer (2009)." },
  sections: [
    { h: "The recipe",
      body: `<p>From the monograph's implementation advice (p. 44):</p><ol>
<li>When a new kind of problem or topic is introduced, practise that one first on its own.</li>
<li>Then add practice that mixes it with the kinds from earlier sessions, especially ones you'll need to tell apart on a test.</li>
<li>Expect to be slower and to feel less fluent. That slowing likely reflects the comparisons that make interleaving work.</li></ol>
<p>It suits skills where the hard part is choosing the right method (maths, diagnosis, recognising styles or categories). It didn't help foreign vocabulary in the studies reviewed (p. 43).</p>`,
      qs: [{ id: "il1", type: "line", prompt: "The skill or subject:" },
        { id: "il2", type: "text", prompt: "The kinds of problem or topic I need to tell apart (list them):" },
        { id: "il3", type: "text", prompt: "Today's new kind (blocked practice first):" },
        { id: "il4", type: "text", prompt: "My mixed set: which earlier kinds I'll shuffle in, and in what order:" }] },
    { h: "Afterwards",
      body: `<p>Check whether your mistakes were about choosing the wrong method (what interleaving targets) or about carrying it out.</p>`,
      qs: [{ id: "il5", type: "choice", prompt: "Most of my mistakes were…", options: ["Choosing the wrong method", "Carrying out the right method wrongly", "Both", "Hardly any"] }, { id: "il6", type: "text", prompt: "What helped me tell the kinds apart:" }] }
  ],
  related: ["b-dun-moderate", "b-dun-spacing", "b-dun-retrieval"],
  sources: [D13, { cite: "Rohrer, D. (2009). The effects of spacing and mixing practice problems. Journal for Research in Mathematics Education, 40, 4–17. (Cited on p. 44 for implementation details.)", find: "Journal databases" }],
  similar: SIM
},

/* ---------- Worksheet: swap ---------- */
{
  id: "b-dun-swap", theme: "G", cat: "worksheet", level: 1, ev: "strong", mins: 10, format: "Self-assessment",
  title: "Swap your study habits: from low-utility to high-utility",
  summary: "Take stock of how you study now, see where the evidence puts each habit, and choose one small swap toward self-testing, spacing or explaining.",
  adapted: { ...DUN, note: "Built on the ratings and implementation sections throughout; the swaps are suggestions drawn from the monograph's comparisons." },
  sections: [
    { h: "How I study now",
      body: `<p>Be honest: most students mainly reread and highlight (p. 46).</p>`,
      qs: [{ id: "sw1", type: "grid", prompt: "How often do I use each?", rows: ["Rereading", "Highlighting or underlining", "Summarising", "Testing myself (flashcards, recall, practice questions)", "Spacing study over days", "Cramming the night before", "Asking why or explaining to myself", "Mixing problem types"], cols: ["Rarely", "Sometimes", "Often"] }] },
    { h: "Pick a swap",
      body: `<dl class="defs">
<dt>Instead of rereading straight away</dt><dd>Close the book and recall, then check (<a href="#r-b-dun-retrieval">self-testing session</a>). If you reread, do it once, after a delay.</dd>
<dt>Instead of highlighting everything</dt><dd>Mark at most one sentence per paragraph, then turn marked lines into questions.</dd>
<dt>Instead of one long session</dt><dd>Split the same time across days (<a href="#r-b-dun-spacing">spacing planner</a>).</dd>
<dt>Instead of copying or summarising</dt><dd>Ask "why is this true?" or explain each chunk in your own words (<a href="#r-b-dun-why">why and how prompts</a>).</dd>
<dt>Instead of doing all problems of one type</dt><dd>Mix in earlier types (<a href="#r-b-dun-interleave">interleaving planner</a>).</dd></dl>`,
      qs: [{ id: "sw2", type: "line", prompt: "The one swap I'll try this week:" }, { id: "sw3", type: "line", prompt: "When and where I'll do it:" }, { id: "sw4", type: "text", prompt: "After a week: what I noticed (it may feel harder; check your results, not your sense of fluency):" }] }
  ],
  related: ["b-dun-glance", "b-dun-low", "b-dun-retrieval", "b-dun-spacing"],
  sources: [D13],
  similar: SIM
}
);
/* Point existing metacognition resources at these. */
for (const [id, add] of [["b-growth", ["b-dun-glance"]], ["b-motivation", ["b-dun-swap"]]]) { const r = window.LIB.find(x => x.id === id); if (r) r.related = [...new Set([...(r.related || []), ...add])]; }
}
