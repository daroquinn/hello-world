/* Library, part 5: cognitive distortions and imposter fears (photo batch 4).
   Sources: NIH OITE Resilient Scientist Workbook II (Milgram, 2017); PA Child Welfare Resource Center
   Handout #15 (which reprints Burns, 1989, with permission); and an untitled Burns-based handout with an
   "Examining Thoughts" worksheet. Burns's text is copyrighted, so all of it is paraphrased. */
window.LIB = window.LIB || [];
{
const NIH = { title: "Becoming a Resilient Scientist Series, Workbook II: Understanding Cognitive Distortions & Imposter Fears", by: "Sharon L. Milgram, PhD, Director, NIH Office of Intramural Training & Education (OITE), Bethesda, MD", year: 2017, where: "NIH OITE (training.nih.gov); search the workbook title", note: "Written for trainees in science; its lab examples are kept alongside everyday ones." };
const PA = { title: "Thinking About Thinking (Handout #15)", by: "Pennsylvania Child Welfare Resource Center, curriculum 313: Managing the Impact of Traumatic Stress on the Child Welfare Professional", where: "Printed handout. Its distortion list is reprinted with permission from Burns (1989), The Feeling Good Handbook, HarperCollins", note: "Burns's wording is copyrighted, so it is paraphrased here." };
const UNK = { title: "Cognitive Distortions (adapted from Feeling Good: The New Mood Therapy by David Burns) and Examining Thoughts Worksheet", by: "Printed handout, source unknown", where: "Printed handout" };
const NIHsrc = { cite: "Milgram, S. L. (2017). Becoming a Resilient Scientist Series, Workbook II: Understanding Cognitive Distortions & Imposter Fears. NIH Office of Intramural Training & Education.", find: "training.nih.gov (OITE). The workbook's distortion table says it was modified from a UCF Student Academic Resource Center handout (Cognitive Distortions in Academics) and healthypsych.com." };
const PAsrc = { cite: "Pennsylvania Child Welfare Resource Center. Thinking About Thinking (Handout #15, curriculum 313), reprinting Burns (1989) with permission.", find: "Printed handout; the PA CWRC curricula are listed at pacwrc.pitt.edu." };
const BURNS80 = { cite: "Burns, D. D. (1980). Feeling Good: The New Mood Therapy. William Morrow. Revised edition 1999 (Avon/HarperCollins), with a foreword by Aaron T. Beck; this is probably what the NIH workbook means by \"Burns & Beck (1999)\".", find: "Libraries; widely available in paperback." };
const BURNS89 = { cite: "Burns, D. D. (1989). The Feeling Good Handbook. William Morrow. Revised 1999 (Plume). The NIH workbook dates it 1980, which is the year of Feeling Good, not the Handbook.", find: "Libraries; widely available in paperback." };
const BECK = { cite: "Beck, A. T. (1976). Cognitive Therapy and the Emotional Disorders. International Universities Press.", find: "Libraries. The origin of the cognitive model and \"automatic thoughts\"." };
const ELLIS = { cite: "Ellis, A. (1962). Reason and Emotion in Psychotherapy. Lyle Stuart. The source of the A-B-C model (activating event, belief, consequence), later extended with D (dispute) and E (effect).", find: "Libraries." };
const BECKINST = { name: "Beck Institute: Understanding CBT and the cognitive model", where: "beckinstitute.org (the NIH workbook cites beckinstitute.org/cognitive-model)" };
const FIND = { name: "Psychology Today therapist finder (filter by approach, e.g. CBT)", where: "psychologytoday.com/us/therapists" };
const SELF = `<p class="note small">This is a self-help version of a CBT skill. If your thoughts are heavy for weeks, or you're thinking of harming yourself, please reach out: in the US, call or text 988.</p>`;
const DIST = ["All-or-nothing", "Overgeneralization", "Mental filter", "Discounting the positive", "Jumping to conclusions", "Magnifying / catastrophizing", "Emotional reasoning", "Should statements", "Labeling", "Personalization & blame", "Not sure"];

window.LIB.push(

/* ---------- Reference: the ten distortions, merged ---------- */
{
  id: "b-distortions", theme: "B", cat: "reference", level: 1, ev: "strong", mins: 20, format: "Interactive mini-lecture",
  title: "Cognitive distortions: the ten thinking traps",
  summary: "How thoughts drive feelings and actions, then the ten classic distortions, merged from three handouts, with two quick matching quizzes.",
  adapted: { ...NIH, note: "Merged with the PA Child Welfare handout (Burns, 1989) and an untitled Burns-based handout. Examples are rewritten." },
  sections: [
    { h: "The cognitive triangle",
      body: `<p>Thoughts, emotions and behaviour are linked: each one feeds the other two. In the NIH workbook's lab example, a failed experiment (event) prompts the thought \"I'll never get this right\", which brings discouragement, which leads to avoiding the bench, which makes the next attempt less likely to work.</p>
<p>This is Aaron Beck's <b>cognitive model</b>: it isn't the event alone that shapes how we feel, but how we interpret it. Fast, unquestioned interpretations are called <b>automatic thoughts</b>, and the negative ones are often called <b>ANTs</b> (automatic negative thoughts).</p>`,
      qs: [{ id: "d1", type: "mc", prompt: "In the cognitive model, what most directly shapes how we feel about an event?", options: ["The event itself", "How we interpret the event", "How other people react to it"], answer: 1, explain: "Interpretation sits between the event and the feeling, which is why changing the thought can change the feeling." }] },
    { h: "Adversity, beliefs, consequences, dispute",
      body: `<p>The workbook's second page lays this out as a chain: <b>A</b>dversity, plus the stories we tell ourselves, become <b>B</b>eliefs, which have <b>C</b>onsequences. The way out is to <b>D</b>ispute them. This is Albert Ellis's ABC model; Martin Seligman's resilience work adds E for the energy or effect of a successful dispute.</p>`,
      qs: [{ id: "d2", type: "text", prompt: "A recent adversity, the story I told myself, and what it led to:" }] },
    { h: "The first five traps",
      body: `<dl>
<dt>All-or-nothing thinking</dt><dd>Seeing things in two boxes: perfect or a failure. One typo and the whole paper is \"ruined\".</dd>
<dt>Overgeneralization</dt><dd>Treating one bad event as a never-ending pattern, often with words like <i>always</i> and <i>never</i>.</dd>
<dt>Mental filter</dt><dd>Picking out one negative detail and dwelling on it until everything looks dark, like one ink drop clouding a glass of water.</dd>
<dt>Discounting (disqualifying) the positive</dt><dd>Turning good things into nothing: \"They only said that to be nice.\" Unlike the filter, you notice the positive, then explain it away.</dd>
<dt>Jumping to conclusions</dt><dd>Deciding something is bad without the evidence. Two kinds: <b>mind reading</b> (\"she thinks I'm useless\") and <b>fortune telling</b> (\"this will go badly\").</dd></dl>`,
      qs: [{ id: "d3", type: "grid", prompt: "Match each thought to its trap:", explain: "Watch the clue words: \"always\" for overgeneralizing, \"only said that\" for discounting, guessing others' minds or the future for jumping to conclusions.",
          rows: ["\"I got one question wrong, so I'm terrible at this.\"", "\"I'm always the one who messes up the group project.\"", "\"Ten people liked my talk, but I keep replaying the one person who yawned.\"", "\"My manager praised the report, but she has to say that.\"", "\"They didn't reply yet, so they must be annoyed with me.\""],
          cols: DIST.slice(0, 5), answers: [0, 1, 2, 3, 4] }] },
    { h: "The other five traps",
      body: `<dl>
<dt>Magnification and minimization</dt><dd>Blowing up your mistakes (or others' successes) and shrinking your strengths. Burns called it the \"binocular trick\". Its extreme is <b>catastrophizing</b>: jumping to the worst outcome. The NIH workbook files minimizing under \"discounting the positive\".</dd>
<dt>Emotional reasoning</dt><dd>Taking a feeling as proof: \"I feel like a fraud, so I must be one.\"</dd>
<dt>Should statements</dt><dd>Running on <i>should</i>, <i>must</i> and <i>ought</i>. Aimed at yourself they bring guilt; aimed at others, resentment. Albert Ellis nicknamed the habit \"musterbation\".</dd>
<dt>Labeling</dt><dd>Turning one action into an identity: \"I'm a loser\" instead of \"I made a mistake.\" The handouts differ here (see below).</dd>
<dt>Personalization and blame</dt><dd>Holding yourself responsible for things outside your control, or the reverse: blaming others and overlooking your own part.</dd></dl>`,
      qs: [{ id: "d4", type: "grid", prompt: "Match each thought to its trap:", explain: "Feelings aren't facts; \"should\" signals a rule; \"I'm a…\" signals a label; owning what you didn't control signals personalization.",
          rows: ["\"My hands are shaking, so the interview will be a total disaster and I'll never work again.\"", "\"I feel stupid, so I must be stupid.\"", "\"I should be able to do this without help.\"", "\"I forgot her birthday. I'm a terrible friend.\"", "\"The team missed the deadline, and it's all because of me.\""],
          cols: DIST.slice(5, 10), answers: [0, 1, 2, 3, 4] }] },
    { h: "Where the handouts disagree",
      body: `<ul>
<li><b>Labeling.</b> Burns describes mainly self-labeling (\"I'm a loser\"). The NIH workbook defines it as explaining <i>another person's</i> action by their character rather than the situation (\"my lab mate is a jerk\"), which is close to what social psychologists call the fundamental attribution error. Both are worth catching.</li>
<li><b>Catastrophizing.</b> The NIH list has catastrophizing as its own trap; Burns folds it into magnification.</li>
<li><b>Blame.</b> Burns's \"personalization and blame\" points both ways, at yourself and at others. NIH's \"personalization\" covers only the self-blaming direction.</li></ul>
<p>The lists aren't a fixed scientific taxonomy: traps overlap, and one thought often fits two or three. Naming any of them is enough to slow the thought down.</p>`,
      qs: [{ id: "d5", type: "mc", prompt: "A thought fits two traps. What should you do?", options: ["Work out which one it really is before going on", "Note both; the point is to notice the thought, not classify it perfectly", "Skip it"], answer: 1, explain: "Labels are tools for spotting thoughts, not a test." },
        { id: "d6", type: "checks", prompt: "The traps I fall into most:", options: DIST.slice(0, 10) }] },
    { h: "What to do next",
      body: `<p>Spotting a trap is step one. Practise with:</p><ul>
<li><a href="#r-b-ants">ANT journal</a>: catch thoughts as they happen.</li>
<li><a href="#r-b-hats">HATS</a> and the <a href="#r-b-thought-record">thought record</a>: weigh the evidence and talk back.</li>
<li><a href="#r-b-growth">Growth-mindset rewrites</a>: practise reframing ten example thoughts.</li>
<li><a href="#r-c-imposter">Imposter fears</a>: the same traps applied to \"I don't belong here.\"</li>
<li>For biases in judgement (rather than mood), see <a href="#r-b-biases">thinking traps and cognitive biases</a>.</li></ul>`,
      qs: [] }
  ],
  related: ["b-ants", "b-hats", "b-thought-record", "b-biases", "b-growth", "c-imposter"],
  sources: [NIHsrc, PAsrc,
    { cite: "Cognitive Distortions, adapted from Feeling Good: The New Mood Therapy by David Burns (handout, source unknown).", find: "Printed handout." },
    BURNS80, BURNS89, BECK, ELLIS,
    { cite: "Reivich, K., & Shatté, A. (2002). The Resilience Factor. Broadway Books. (The ABCDE approach as used in Seligman's resilience programmes.)", find: "Libraries." }],
  similar: [BECKINST, { name: "Mind Over Mood (Greenberger & Padesky), a CBT self-help workbook", where: "Guilford Press; libraries" }, { name: "Get Self Help: unhelpful thinking habits sheets", where: "getselfhelp.co.uk" }]
},

/* ---------- Worksheet: ANT journal ---------- */
{
  id: "b-ants", theme: "B", cat: "worksheet", level: 1, ev: "moderate", mins: 10, format: "Diary prompts",
  title: "ANT journal: catching automatic negative thoughts",
  summary: "Log your automatic negative thoughts as they happen, name the distortion, then step back and look for patterns.",
  adapted: { ...NIH, note: "Journaling I (Encountering ANTs) and Journaling III (Reflection) from the workbook, with a log added." },
  sections: [
    { h: "Encountering ANTs",
      body: `${SELF}<p>Automatic negative thoughts arrive fast and feel like facts. The workbook's first journal asks you to slow them down. Think of a recent stressful moment, then write the thoughts that ran through your head and the stories you told yourself about them. Then look back at the <a href="#r-b-distortions">ten distortions</a> and name any you see.</p>`,
      qs: [{ id: "n1", type: "text", prompt: "Thoughts that ran through my head:" },
        { id: "n2", type: "text", prompt: "The story I told myself about what this means:" },
        { id: "n3", type: "checks", prompt: "Distortions I can spot:", options: DIST.slice(0, 10) }] },
    { h: "Keep a running log",
      body: `<p>Patterns only show up over time. Log ANTs as they happen for a week or two. Write the thought word for word, as a statement, not a summary (\"I'll never finish this,\" not \"I was worried about work\").</p>`,
      qs: [{ id: "n4", type: "log", prompt: "ANT log", fields: [{ k: "d", label: "Date", type: "date" }, { k: "s", label: "Situation", type: "text" }, { k: "t", label: "Automatic thought (word for word)", type: "textarea" }, { k: "x", label: "Main distortion", type: "choice", options: DIST }, { k: "f", label: "Feeling and strength (0–10)", type: "text" }] }] },
    { h: "Reflection: jackal, giraffe or ostrich?",
      body: `<p>The workbook's final journal asks which animal you are more like, without saying what each means. Our reading, which we haven't confirmed from the workshop itself:</p><ul>
<li><b>Jackal</b>: harsh, judging self-talk. Marshall Rosenberg's Nonviolent Communication uses the jackal for blaming, judging language.</li>
<li><b>Giraffe</b>: the big-hearted, realistic voice. NVC uses the giraffe, the land animal with the largest heart, for compassionate communication; the workbook's \"talk back like a realistic giraffe\" fits this.</li>
<li><b>Ostrich</b>: head in the sand, avoiding the thought or the problem.</li></ul>`,
      qs: [{ id: "n5", type: "text", prompt: "Which distortions are behind the stories I tell myself most often?" },
        { id: "n6", type: "choice", prompt: "Right now I'm most like a…", options: ["Jackal", "Giraffe", "Ostrich", "A mix"] },
        { id: "n7", type: "text", prompt: "What am I noticing that might help me shift my thinking?" },
        { id: "n8", type: "text", prompt: "What will I do to put this into practice?" }] }
  ],
  related: ["b-distortions", "b-hats", "b-thought-record", "b-journal"],
  sources: [{ ...NIHsrc, cite: NIHsrc.cite + " Journaling I and III. Original of this exercise." }, BECK,
    { cite: "Rosenberg, M. B. (2015). Nonviolent Communication: A Language of Life (3rd ed.). PuddleDancer Press. (Source of the jackal/giraffe language.)", find: "Libraries; cnvc.org." }],
  similar: [BECKINST, { name: "Feeling Good (Burns): the daily mood log", where: "Libraries; feelinggood.com" }]
},

/* ---------- Worksheet: HATS ---------- */
{
  id: "b-hats", theme: "B", cat: "worksheet", level: 2, ev: "moderate", mins: 25, format: "Therapy worksheet",
  title: "HATS: hear, appreciate, talk, seek help",
  summary: "A four-step routine for negative self-talk: hear it, remember you have a choice and fact-check it, talk back kindly, and get support.",
  adapted: { ...NIH, note: "HATS (pp. 8–10). Step A folds in the Examining Thoughts Worksheet from an untitled Burns-based handout." },
  sections: [
    { h: "The four steps",
      body: `${SELF}<p>The workbook's acronym:</p><ul>
<li><b>H</b>ear your negative self-talk.</li>
<li><b>A</b>ppreciate that you have a choice (and check the facts).</li>
<li><b>T</b>alk to yourself compassionately.</li>
<li><b>S</b>eek help and use your resources.</li></ul>`,
      qs: [{ id: "h0", type: "line", prompt: "The situation I'm working on:" }] },
    { h: "H: Hear your negative self-talk",
      body: `<p>Write the thoughts word for word, then name the distortions (see the <a href="#r-b-distortions">reference sheet</a>).</p>`,
      qs: [{ id: "h1", type: "text", prompt: "What I'm telling myself:" },
        { id: "h2", type: "checks", prompt: "Distortions in it:", options: DIST.slice(0, 10) }] },
    { h: "A: Appreciate your choice, and fact-check",
      body: `<p>A thought is something you can examine, not an order. The workbook's example: \"I'll lose my job because I left a sample out of the freezer.\" Evidence for: \"My boss will be really angry. It was a precious sample.\" Evidence against: \"There is more of the sample in another freezer. I have never made this kind of mistake before.\"</p>
<p>The untitled Burns-based handout's <b>Examining Thoughts Worksheet</b> pushes further. Its tips:</p><ul>
<li>Write each thought as a statement, not a question: \"I'll fail,\" not \"What if I fail?\"</li>
<li>For each thought, aim for <b>7–10 facts</b> as rational responses. A few half-hearted ones won't outweigh a thought you've believed for years.</li>
<li>Keep the sheet with you and reread it when the thought comes back.</li></ul>`,
      qs: [{ id: "h3", type: "text", prompt: "Evidence that supports the thought:" },
        { id: "h4", type: "text", prompt: "Evidence against it:" },
        { id: "h5", type: "log", prompt: "Examining thoughts", fields: [{ k: "t", label: "Thought (as a statement)", type: "textarea" }, { k: "x", label: "Possible distortion(s)", type: "text" }, { k: "r", label: "Rational responses (aim for 7–10 facts)", type: "textarea" }, { k: "b", label: "Belief in the thought now (0–100)", type: "number" }] }] },
    { h: "T: Talk back like a realistic giraffe",
      body: `<p>Imagine a good friend had this thought. What would you say to them? Now say it to yourself. Keep it realistic: not \"everything's perfect,\" but kind and true. See <a href="#r-c-break">self-compassion break</a> for a short practice.</p>`,
      qs: [{ id: "h6", type: "text", prompt: "What I'd say to a friend in this situation:" },
        { id: "h7", type: "text", prompt: "What I'll say to myself:" }] },
    { h: "S: Seek help and use your resources",
      body: `<p>The workbook lists campus supports (employee assistance, ombuds, career and wellness services) and a therapist finder. Your own list might include a friend, a mentor, a support group, a GP, or a counsellor.</p>
<ul><li>US crisis line: call or text <b>988</b>.</li><li>Therapist finder: psychologytoday.com/us/therapists (filter by CBT).</li></ul>`,
      qs: [{ id: "h8", type: "text", prompt: "People and resources I can turn to:" },
        { id: "h9", type: "line", prompt: "One I'll actually contact this week:" }] }
  ],
  related: ["b-distortions", "b-thought-record", "c-break", "b-ants"],
  sources: [{ ...NIHsrc, cite: NIHsrc.cite + " HATS (pp. 8–10). Original of this exercise." },
    { cite: "Examining Thoughts Worksheet (handout, source unknown), which refers to an \"Identifying Negative Automatic Thoughts\" section of a larger manual we couldn't identify.", find: "Printed handout." },
    BURNS80,
    { cite: "Hofmann, S. G., Asnaani, A., Vonk, I. J. J., Sawyer, A. T., & Fang, A. (2012). The efficacy of cognitive behavioral therapy: A review of meta-analyses. Cognitive Therapy and Research, 36(5), 427–440.", find: "Free via PubMed Central. (Cited from memory; check before relying on it.)" }],
  similar: [FIND, BECKINST, { name: "Mind Over Mood (Greenberger & Padesky): thought records", where: "Guilford Press; libraries" }]
},

/* ---------- Worksheet: imposter fears ---------- */
{
  id: "c-imposter", theme: "C", cat: "worksheet", level: 1, ev: "moderate", mins: 15, format: "Diary prompts",
  title: "Imposter fears: you are not alone",
  summary: "Explore the feeling that you're a fraud who got lucky, how it holds you back, and who else has felt it.",
  adapted: { ...NIH, note: "Journaling II (Exploring imposter fears) and \"You are not alone\" (pp. 6–7)." },
  sections: [
    { h: "What imposter fears are",
      body: `<p>Pauline Clance and Suzanne Imes (1978) described the <b>impostor phenomenon</b> in high-achieving women who believed they weren't really bright and had fooled everyone. It's now known to affect people of all genders and fields. It isn't a diagnosis. A 2020 systematic review (Bravata et al.) found very wide prevalence estimates, roughly 9% to 82% depending on the measure and group, and links to anxiety, depression and burnout. (Figures from memory; check the review.)</p>
<p>It feeds on the <a href="#r-b-distortions">distortions</a>: discounting the positive (\"I was lucky\"), emotional reasoning (\"I feel like a fraud\"), and mind reading (\"they'll find out\").</p>`,
      qs: [{ id: "i1", type: "mc", prompt: "Which thought best fits imposter fears?", options: ["\"I worked hard and it paid off.\"", "\"I only got the job because they were desperate.\"", "\"That task was harder than I expected.\""], answer: 1, explain: "Putting success down to luck or others' mistakes is the classic pattern." }] },
    { h: "Exploring your imposter fears",
      body: `<p>The workbook's prompts, in order.</p>`,
      qs: [{ id: "i2", type: "text", prompt: "When do I feel like a fraud, or that I'm just lucky?" },
        { id: "i3", type: "text", prompt: "When do I work extra hard on things that should be easy, so no one finds out?" },
        { id: "i4", type: "text", prompt: "In what situations do these feelings come up most?" },
        { id: "i5", type: "text", prompt: "How do these fears undermine me (avoiding, over-preparing, not asking questions)?" }] },
    { h: "You are not alone",
      body: `<p>The workbook lists well-known people who have spoken about these feelings:</p><ul>
<li><b>Maya Angelou</b>, poet and author, is widely quoted as saying that each time she wrote a book she feared people would \"find out\" she'd fooled them. The quote is very widely shared, but we haven't traced it to a primary source.</li>
<li><b>Serena Williams</b>, former world number one in tennis.</li>
<li><b>Howard Schultz</b>, former Starbucks CEO. The workbook's net-worth figure ($4.3 billion) is from around 2017 and is out of date.</li></ul>
<p>We haven't checked the Williams and Schultz attributions. The point holds either way: success doesn't switch the feeling off. Add people you know or admire who've said something similar.</p>`,
      qs: [{ id: "i6", type: "log", prompt: "People who've felt this", fields: [{ k: "p", label: "Name", type: "text" }, { k: "w", label: "Who they are", type: "text" }, { k: "q", label: "What they said or did (and where I read it)", type: "textarea" }] },
        { id: "i7", type: "text", prompt: "What would I say to one of them if they told me they felt like a fraud?" }] },
    { h: "Turning it toward compassion",
      body: `<p>Self-compassion researchers suggest treating the fear as a shared human experience rather than proof of failure. Use the <a href="#r-b-hats">HATS</a> steps on your loudest imposter thought, or try a <a href="#r-c-break">self-compassion break</a>.</p>`,
      qs: [{ id: "i8", type: "text", prompt: "A kinder, realistic statement about my abilities:" }] }
  ],
  related: ["b-hats", "b-distortions", "c-break", "b-growth"],
  sources: [{ ...NIHsrc, cite: NIHsrc.cite + " Journaling II and \"You are not alone\". Original of this exercise." },
    { cite: "Clance, P. R., & Imes, S. A. (1978). The imposter phenomenon in high achieving women: Dynamics and therapeutic intervention. Psychotherapy: Theory, Research & Practice, 15(3), 241–247.", find: "APA PsycNet; libraries. (Cited from memory.)" },
    { cite: "Clance, P. R. (1985). The Impostor Phenomenon: Overcoming the Fear That Haunts Your Success. Peachtree. (Listed in the workbook.)", find: "Libraries; secondhand." },
    { cite: "Bravata, D. M., et al. (2020). Prevalence, predictors, and treatment of impostor syndrome: A systematic review. Journal of General Internal Medicine, 35(4), 1252–1275.", find: "Free via PubMed Central. (Cited from memory; check figures before relying on them.)" },
    { cite: "American Psychological Association, Psychological Science Agenda (September 2018), article on imposter syndrome. Listed in the workbook as apa.org/science/about/psa/2018/09/imposter-syndrome.", find: "apa.org (URL as printed; not checked)." },
    { cite: "Time: How to deal with impostor syndrome. Listed in the workbook as time.com/5312483/how-to-deal-with-impostor-syndrome/.", find: "time.com (URL as printed; not checked)." }],
  similar: [{ name: "Clance Impostor Phenomenon Scale (CIPS), a 20-item self-test", where: "paulineroseclance.com" }, { name: "Self-compassion exercises (Kristin Neff)", where: "self-compassion.org" }]
},

/* ---------- Worksheet: growth-mindset rewrites ---------- */
{
  id: "b-growth", theme: "B", cat: "worksheet", level: 2, ev: "moderate", mins: 20, format: "Short exercises",
  title: "Growth-mindset rewrites and reframing",
  summary: "Rewrite ten fixed-mindset thoughts, then use four reframing tips on what's stressing you. Includes what the research does and doesn't show.",
  adapted: { ...NIH, note: "Growth-mindset exercise (pp. 11–12), plus the Reframing Tips (The Resilience Alliance, 2011) from the PA Child Welfare handout." },
  sections: [
    { h: "Fixed and growth mindsets",
      body: `<p>Carol Dweck's term: a <b>fixed</b> mindset treats ability as set (\"I'm just not a maths person\"), while a <b>growth</b> mindset treats it as something that develops with effort, strategy and help. Rewriting a fixed thought isn't about pretending; it adds \"yet\", a next step, or what you can learn.</p>
<p><b>What the evidence shows.</b> Large studies are more modest than the popular message. A 2018 meta-analysis (Sisk et al.) found weak links between mindset and achievement, and small effects from mindset interventions. A large US national experiment (Yeager et al., 2019) found a short online intervention raised grades slightly, mostly among lower-achieving students. Treat this as a useful reframing habit, not a cure. (Cited from memory.)</p>`,
      qs: [{ id: "g0", type: "mc", prompt: "What did large studies of mindset interventions find?", options: ["Large effects for everyone", "Small effects, larger for some groups", "No effect at all"], answer: 1, explain: "Effects were small on average and concentrated in some groups, such as lower-achieving students." }] },
    { h: "Rewrite these thoughts (1–5)",
      body: `<p>The workbook's examples, from a lab setting. Rewrite each as a growth-minded thought. Note the fifth: it's already positive, but it describes a fixed talent. How could you make it about growth?</p>`,
      qs: [
        { id: "g1", type: "text", prompt: "\"I give up! I tried three times to get this abstract written and it's still no good.\"" },
        { id: "g2", type: "text", prompt: "\"I'm feeling down and my experiment probably won't work, so I'll just check out during lab today.\"" },
        { id: "g3", type: "text", prompt: "\"Her poster is so much better than mine; mine will never look that good.\"" },
        { id: "g4", type: "text", prompt: "\"I'm not a good public speaker – I don't want to do this presentation.\"" },
        { id: "g5", type: "text", prompt: "\"I'm really good at using PowerPoint.\"" }] },
    { h: "Rewrite these thoughts (6–10)",
      body: `<p>Keep going. For each, try naming the distortion first, then the rewrite.</p>`,
      qs: [
        { id: "g6", type: "text", prompt: "\"Lab math is just too hard.\"" },
        { id: "g7", type: "text", prompt: "\"I won't raise my hand and ask because my question is probably a bad one anyway.\"" },
        { id: "g8", type: "text", prompt: "\"I'm SO stupid for making that mistake.\"" },
        { id: "g9", type: "text", prompt: "\"I won't know what to ask during the informational interview – I'll probably say something foolish.\"" },
        { id: "g10", type: "text", prompt: "\"I just lose my temper sometimes, sorry.\"" },
        { id: "g11", type: "text", prompt: "One fixed thought of my own, and its rewrite:" }] },
    { h: "Reframing tips",
      body: `<p>The PA handout closes with four reframing tips from The Resilience Alliance (2011):</p><ol>
<li>Look at what's stressing you with fresh, positive eyes.</li>
<li>Find the parts you can change.</li>
<li>Name any benefits hidden in the situation.</li>
<li>Find the humour in it.</li></ol>
<p>Reframing works best on real evidence. If a reframe feels false, go back to <a href="#r-b-hats">HATS</a> and check the facts first.</p>`,
      qs: [{ id: "g12", type: "line", prompt: "Something stressing me right now:" },
        { id: "g13", type: "text", prompt: "Seen with fresh eyes:" },
        { id: "g14", type: "text", prompt: "What I can change:" },
        { id: "g15", type: "text", prompt: "Any benefit in it:" },
        { id: "g16", type: "text", prompt: "Anything funny about it:" }] }
  ],
  related: ["b-distortions", "b-hats", "c-imposter", "a-action-plan"],
  sources: [{ ...NIHsrc, cite: NIHsrc.cite + " Growth-mindset exercise (pp. 11–12). Original of this exercise." },
    { ...PAsrc, cite: "The Resilience Alliance (2011). Reframing Tips, printed in the PA Child Welfare Resource Center's Handout #15." },
    { cite: "Dweck, C. S. (2006; updated 2016). Mindset: The New Psychology of Success. Random House. (The workbook lists a 2008 printing.)", find: "Libraries." },
    { cite: "Sisk, V. F., Burgoyne, A. P., Sun, J., Butler, J. L., & Macnamara, B. N. (2018). To what extent and under which circumstances are growth mind-sets important to academic achievement? Two meta-analyses. Psychological Science, 29(4), 549–571.", find: "SAGE Journals; libraries. (Cited from memory.)" },
    { cite: "Yeager, D. S., et al. (2019). A national experiment reveals where a growth mindset improves achievement. Nature, 573, 364–369.", find: "Free via PubMed Central. (Cited from memory.)" },
    { cite: "Further reading listed in the workbook: mindsetkit.org; hbr.org/2016/01/what-having-a-growth-mindset-actually-means; a Psychology Today blog post, 15 ways to build a growth mindset (2019); FutureEd's report on teacher mindsets (2019).", find: "URLs as printed in the workbook; not checked." }],
  similar: [{ name: "Mindset Kit (free lessons, from PERTS)", where: "mindsetkit.org (listed in the workbook)" }, BECKINST]
}
);

/* Point the older reference sheet and thought record at the new material. */
for (const [id, add] of [["b-biases", ["b-distortions", "b-hats"]], ["b-thought-record", ["b-distortions", "b-hats"]]]) {
  const r = window.LIB.find(x => x.id === id);
  if (r) r.related = [...new Set([...(r.related || []), ...add])];
}
}
