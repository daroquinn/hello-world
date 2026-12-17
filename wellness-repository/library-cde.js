/* Curated library, part 2: themes C (Self-compassion), D (Harm reduction), E (Sleep & mental hygiene). */
window.LIB = window.LIB || [];
window.LIB.push(

/* ---------------- C · Self-compassion ---------------- */
{
  id: "c-neff-lecture", theme: "C", cat: "reference", level: 1, ev: "moderate", mins: 12,
  format: "Interactive mini-lecture",
  title: "Neff's three components of self-compassion",
  summary: "A short interactive lecture on Kristin Neff's model: self-kindness, common humanity and mindfulness, each paired with a one-minute exercise.",
  sections: [
    { h: "1 · Self-kindness vs. self-judgment",
      body: `<p>Kristin Neff (2003) defined self-compassion as treating yourself, when you suffer or fail, the way you would treat a good friend. The first component is <b>self-kindness</b>: warmth and understanding instead of harsh self-criticism.</p>
<p><b>Try it (1 minute):</b> recall something you criticised yourself for this week. What would you say to a friend in the same situation?</p>`,
      qs: [{ id: "n1", type: "text", prompt: "What I'd say to a friend:" }] },
    { h: "2 · Common humanity vs. isolation",
      body: `<p>When things go wrong we often feel uniquely flawed. <b>Common humanity</b> is recognising that imperfection and struggle are part of being human: this is something many people go through.</p>
<p><b>Try it:</b> finish the sentence \"Other people who might feel this way right now include…\"</p>`,
      qs: [{ id: "n2", type: "text", prompt: "Other people who might feel this way right now include…" },
        { id: "n3", type: "mc", prompt: "Common humanity is the opposite of…",
          options: ["Self-judgment", "Isolation", "Over-identification"], answer: 1,
          explain: "Neff pairs common humanity with its opposite, isolation." }] },
    { h: "3 · Mindfulness vs. over-identification",
      body: `<p><b>Mindfulness</b> here means holding painful feelings in balanced awareness: neither suppressing them nor getting swept away (over-identification). You have to notice you're suffering before you can respond kindly.</p>
<p><b>Try it:</b> name what you feel right now in a few plain words, as if describing weather.</p>`,
      qs: [{ id: "n4", type: "text", prompt: "Right now I notice…" }] },
    { h: "What the research says",
      body: `<p>Self-compassion, usually measured with Neff's Self-Compassion Scale, is consistently associated with lower depression, anxiety and stress (MacBeth &amp; Gumley, 2012), and randomised trials of self-compassion interventions show benefits across several outcomes (Ferrari et al., 2019). Researchers still debate how to score the scale, especially its negative items. See the <a href="#r-c-macbeth">reading guide</a> for the details.</p>`,
      qs: [{ id: "n5", type: "mc", prompt: "Which is NOT one of Neff's three components?",
        options: ["Self-kindness", "Self-esteem", "Common humanity"], answer: 1,
        explain: "Neff contrasts self-compassion with self-esteem, which depends on evaluating yourself favourably." }] }
  ],
  related: ["c-break", "c-fierce", "c-letter", "c-macbeth"],
  sources: [
    { cite: "Neff, K. D. (2003). Self-compassion: An alternative conceptualization of a healthy attitude toward oneself. Self and Identity, 2(2), 85–101.", find: "Free PDF on self-compassion.org (Research section); Taylor & Francis Online." },
    { cite: "Neff, K. D. (2003). The development and validation of a scale to measure self-compassion. Self and Identity, 2(3), 223–250.", find: "self-compassion.org; Taylor & Francis Online." },
    { cite: "Neff, K. (2011). Self-Compassion: The Proven Power of Being Kind to Yourself. William Morrow.", find: "Bookshops and libraries." }
  ],
  similar: [
    { name: "Guided practices and the Self-Compassion Scale (free)", where: "self-compassion.org" },
    { name: "Center for Mindful Self-Compassion courses", where: "centerformsc.org" },
    { name: "Compassion-focused therapy (Paul Gilbert), a related approach", where: "compassionatemind.co.uk" }
  ]
},

{
  id: "c-break", theme: "C", cat: "worksheet", level: 1, ev: "practice", mins: 5,
  format: "Exercise",
  title: "The self-compassion break",
  summary: "A five-minute practice that walks through Neff's three components in three phrases. Good for the moment something goes wrong.",
  sections: [
    { h: "Bring a difficulty to mind",
      body: `<p>Choose something mildly to moderately stressful, not your hardest problem. Let yourself feel a little of the discomfort in your body.</p>`,
      qs: [{ id: "s1", type: "text", prompt: "The situation (a few words is enough):" }] },
    { h: "Three phrases",
      body: `<ol><li><b>Mindfulness:</b> \"This is a moment of suffering.\" (or \"This hurts.\" \"This is stress.\")</li>
<li><b>Common humanity:</b> \"Suffering is a part of life.\" (or \"Other people feel this way.\" \"I'm not alone.\")</li>
<li><b>Self-kindness:</b> \"May I be kind to myself.\" Some people add a hand over the heart or another soothing touch.</li></ol>
<p>If the wording feels awkward, find your own words that mean the same thing.</p>`,
      qs: [{ id: "s2", type: "text", prompt: "My own version of the three phrases:" },
        { id: "s3", type: "scale", prompt: "How do you feel compared with before?", min: -5, max: 5, lo: "Worse", hi: "Better" }] }
  ],
  related: ["c-neff-lecture", "c-letter", "b-biases"],
  sources: [
    { cite: "Neff, K. (n.d.). Self-Compassion Break (guided practice and script).", find: "self-compassion.org, Guided Practices / Exercises." },
    { cite: "Neff, K., & Germer, C. (2018). The Mindful Self-Compassion Workbook. Guilford Press.", find: "Guilford Press; libraries." }
  ],
  similar: [
    { name: "Mindful Self-Compassion (MSC) practice recordings", where: "centerformsc.org; chrisgermer.com" },
    { name: "Compassionate Mind Foundation exercises", where: "compassionatemind.co.uk" }
  ]
},

{
  id: "c-letter", theme: "C", cat: "worksheet", level: 2, ev: "moderate", mins: 20,
  format: "Diary prompts",
  title: "A compassionate letter to yourself",
  summary: "A structured writing exercise: describe something you dislike about yourself, then write about it from the viewpoint of a kind, wise friend.",
  sections: [
    { h: "Name it",
      body: `<p>Everyone has something about themselves that brings up shame or a sense of not being good enough. Describe one such thing briefly and honestly. This stays in your private journal.</p>`,
      qs: [{ id: "c1", type: "text", prompt: "Something about myself I tend to judge harshly:" }] },
    { h: "Imagine a compassionate friend",
      body: `<p>Picture a friend who is unconditionally accepting and wise. They know all your strengths and weaknesses, including this one. They understand your history and the many things that shaped you.</p>`,
      qs: [{ id: "c2", type: "text", prompt: "Write a short letter to yourself from that friend's perspective:" }] },
    { h: "Read it later",
      body: `<p>Come back to the letter after some time has passed and read it slowly. Studies of brief self-compassionate writing have found reductions in shame and increased motivation to improve after a mistake (e.g. Breines &amp; Chen, 2012).</p>`,
      qs: [{ id: "c3", type: "text", prompt: "After re-reading: what landed, and what felt hard to accept?" }] }
  ],
  related: ["c-break", "c-neff-lecture", "b-thought-record"],
  sources: [
    { cite: "Neff, K. (n.d.). Exploring self-compassion through writing (exercise).", find: "self-compassion.org, Exercises." },
    { cite: "Breines, J. G., & Chen, S. (2012). Self-compassion increases self-improvement motivation. Personality and Social Psychology Bulletin, 38(9), 1133–1143.", find: "SAGE Journals; Google Scholar." },
    { cite: "Leary, M. R., Tate, E. B., Adams, C. E., Allen, A. B., & Hancock, J. (2007). Self-compassion and reactions to unpleasant self-relevant events. Journal of Personality and Social Psychology, 92(5), 887–904.", find: "APA PsycNet; Google Scholar." }
  ],
  similar: [
    { name: "Compassionate letter writing in compassion-focused therapy", where: "Gilbert, P. (2009). The Compassionate Mind; compassionatemind.co.uk" },
    { name: "Expressive writing protocols", where: "Pennebaker, J. W., & Smyth, J. M. (2016). Opening Up by Writing It Down (3rd ed.)" }
  ]
},

{
  id: "c-fierce", theme: "C", cat: "reference", level: 2, ev: "emerging", mins: 15,
  format: "Interactive mini-lecture",
  title: "Fierce and tender: the yin and yang of self-compassion",
  summary: "Neff's later model of two sides of self-compassion, how gender roles may shape which side people find easier, and what the evidence does and doesn't show.",
  sections: [
    { h: "Two energies",
      body: `<p>In <i>Fierce Self-Compassion</i> (2021), Neff describes two sides. <b>Tender</b> (yin) self-compassion is about \"being with\" ourselves: comforting, soothing and validating. <b>Fierce</b> (yang) self-compassion is about acting to alleviate suffering: protecting ourselves (saying no, setting boundaries), providing for our needs, and motivating ourselves to grow.</p>
<p>She argues the two need to be in balance: tenderness without fierceness can slide into passivity, and fierceness without tenderness can turn hostile.</p>`,
      qs: [{ id: "f1", type: "mc", prompt: "Setting a boundary with someone is an example of…",
        options: ["Tender self-compassion", "Fierce self-compassion"], answer: 1,
        explain: "Protecting yourself is one of the fierce, action-oriented forms." }] },
    { h: "Gendered patterns",
      body: `<p>Neff draws on the yin–yang image partly to discuss gender roles. Her argument is that many cultures encourage women to be tender and discourage them from fierceness, while men are more often encouraged toward fierceness and discouraged from tenderness, so many people find one side harder to access.</p>
<p>The empirical picture is narrower than the argument. A meta-analysis by Yarnell and colleagues (2015) found men scored <b>slightly</b> higher than women on the Self-Compassion Scale, a small difference with lots of overlap between groups. The specific fierce/tender framework is newer, and its measures and trials are still developing, so treat it as a useful lens rather than an established finding.</p>`,
      qs: [{ id: "f2", type: "mc", prompt: "What did Yarnell et al. (2015) find about gender and self-compassion scores?",
        options: ["Large differences favouring women", "A small difference, with men scoring slightly higher", "No research has looked at this"], answer: 1,
        explain: "A small average difference, with lots of overlap." }] },
    { h: "Your balance",
      body: `<p>Gender is only one influence; family, culture and temperament matter too. Use the scales below for yourself, not as a judgment of any group.</p>`,
      qs: [{ id: "f3", type: "scale", prompt: "How easy is it for you to comfort yourself (tender)?", min: 0, max: 10, lo: "Very hard", hi: "Very easy" },
        { id: "f4", type: "scale", prompt: "How easy is it for you to protect or stand up for yourself (fierce)?", min: 0, max: 10, lo: "Very hard", hi: "Very easy" },
        { id: "f5", type: "text", prompt: "Which side would you like to practise this week, and in what situation?" }] }
  ],
  related: ["c-neff-lecture", "c-break", "c-macbeth"],
  sources: [
    { cite: "Neff, K. (2021). Fierce Self-Compassion: How Women Can Harness Kindness to Speak Up, Claim Their Power, and Thrive. Harper Wave.", find: "Bookshops and libraries; summary talks at self-compassion.org." },
    { cite: "Yarnell, L. M., Stafford, R. E., Neff, K. D., Reilly, E. D., Knox, M. C., & Mullarkey, M. (2015). Meta-analysis of gender differences in self-compassion. Self and Identity, 14(5), 499–520.", find: "self-compassion.org (Research); Taylor & Francis Online." },
    { cite: "Neff, K. D., et al. (2021). The development and validation of the Fierce and Tender Self-Compassion scales (preprint and later publications).", find: "Search Google Scholar for \"tender and fierce self-compassion scale\" to find the current version." }
  ],
  similar: [
    { name: "Neff's talks and articles on fierce self-compassion", where: "self-compassion.org" },
    { name: "Research on gender-role norms and help-seeking (e.g., masculinity norms)", where: "APA Psychology of Men & Masculinities journal; Google Scholar" }
  ]
},

{
  id: "c-macbeth", theme: "C", cat: "academic", level: 3, ev: "strong", mins: 30,
  format: "Reading guide",
  title: "Reading guide: Self-compassion and mental health (MacBeth & Gumley, 2012)",
  summary: "A meta-analysis linking self-compassion to lower distress, read in four short parts, with the measurement debate that followed.",
  sections: [
    { h: "Part 1 · The question",
      body: `<p>By 2012 many studies had measured self-compassion alongside symptoms. Angus MacBeth and Andrew Gumley pooled these to ask: <b>how strongly is self-compassion related to depression, anxiety and stress?</b></p>
<p>Because the studies were mostly <b>cross-sectional</b> (one point in time), the analysis is about association, not cause.</p>`,
      qs: [{ id: "m1", type: "mc", prompt: "A cross-sectional study can show…",
        options: ["That one thing causes another", "That two things are associated at one time", "Change over many years"], answer: 1,
        explain: "Measurements at one time point show association only." }] },
    { h: "Part 2 · The finding",
      body: `<p>Across 20 samples, higher self-compassion was associated with lower psychopathology with a <b>large</b> effect size (a pooled correlation of about r = −0.54). The relationship held across depression, anxiety and stress.</p>`,
      qs: [{ id: "m2", type: "mc", prompt: "The pooled relationship was…",
        options: ["Small and positive", "Large and negative (more self-compassion, less distress)", "Not significant"], answer: 1,
        explain: "Around r = −0.54: more self-compassion, less distress." }] },
    { h: "Part 3 · The measurement debate",
      body: `<p>The Self-Compassion Scale includes positive items (self-kindness, common humanity, mindfulness) and negative items (self-judgment, isolation, over-identification). Critics such as Muris and Petrocchi (2017) showed that the negative items relate much more strongly to psychopathology than the positive items, so a total score may partly measure the <i>absence of self-criticism</i> and symptoms themselves. Neff has responded that the components work as a system. The practical point: be cautious about how big the \"self-compassion effect\" really is.</p>`,
      qs: [{ id: "m3", type: "text", prompt: "In your own words: why might negative items inflate the link between self-compassion and distress?" }] },
    { h: "Part 4 · From association to intervention",
      body: `<p>Stronger evidence comes from randomised trials. Ferrari and colleagues (2019) meta-analysed 27 RCTs of self-compassion interventions and found improvements in outcomes including self-criticism, rumination, depression, anxiety and stress, with effects varying by outcome. Trials were often small and many used waitlist controls.</p>
<p><b>Takeaway:</b> self-compassion is a promising, trainable skill. The size of its effects is still being worked out.</p>`,
      qs: [{ id: "m4", type: "mc", prompt: "Why are RCTs stronger evidence than the studies in MacBeth & Gumley?",
        options: ["They are always larger", "Random assignment lets us infer that the intervention caused the change", "They use the same measures"], answer: 1,
        explain: "Randomisation is what supports causal conclusions." },
        { id: "m5", type: "text", prompt: "Diary prompt: Which practice from this theme would you test on yourself for two weeks, and how would you know if it helped?" }] }
  ],
  related: ["c-neff-lecture", "c-fierce", "c-break"],
  sources: [
    { cite: "MacBeth, A., & Gumley, A. (2012). Exploring compassion: A meta-analysis of the association between self-compassion and psychopathology. Clinical Psychology Review, 32(6), 545–552.", find: "ScienceDirect; Google Scholar for author copies." },
    { cite: "Muris, P., & Petrocchi, N. (2017). Protection or vulnerability? A meta-analysis of the relations between the positive and negative components of self-compassion and psychopathology. Clinical Psychology & Psychotherapy, 24(2), 373–383.", find: "Wiley Online Library; Google Scholar." },
    { cite: "Ferrari, M., Hunt, C., Harrysunker, A., Abbott, M. J., Beath, A. P., & Einstein, D. A. (2019). Self-compassion interventions and psychosocial outcomes: A meta-analysis of RCTs. Mindfulness, 10(8), 1455–1473.", find: "SpringerLink; Google Scholar." }
  ],
  similar: [
    { name: "Neff's research library (many free PDFs)", where: "self-compassion.org, Research" },
    { name: "Recent self-compassion trials", where: "PubMed, search \"self-compassion randomized controlled trial\"" }
  ]
},

/* ---------------- D · Harm reduction ---------------- */
{
  id: "d-what-is", theme: "D", cat: "reference", level: 1, ev: "strong", mins: 12,
  format: "Backgrounder",
  title: "What harm reduction is, and isn't",
  summary: "The principles behind harm reduction, the evidence for its main interventions, and common misunderstandings, with checks along the way.",
  sections: [
    { h: "Meeting people where they are",
      body: `<p>Harm reduction is a set of practical strategies and a philosophy aimed at reducing the negative consequences of drug and alcohol use, without requiring abstinence as a precondition for help. G. Alan Marlatt summarised it as \"come as you are\": any step that reduces harm counts, and abstinence is one possible goal among others.</p>`,
      qs: [{ id: "h1", type: "mc", prompt: "Does harm reduction oppose abstinence?",
        options: ["Yes, it discourages abstinence", "No; abstinence is one possible goal on a range", "Only for alcohol"], answer: 1,
        explain: "Abstinence fits within harm reduction; it just isn't required first." }] },
    { h: "Core principles",
      body: `<ul><li>Respect for the autonomy and dignity of people who use drugs.</li>
<li>Pragmatism: focus on reducing harms that can actually be reduced.</li>
<li>Incremental change is valued.</li>
<li>People with lived experience help design services.</li>
<li>Attention to the social conditions (poverty, stigma, criminalisation) that increase risk.</li></ul>
<p>The US Substance Abuse and Mental Health Services Administration (SAMHSA) published a Harm Reduction Framework in 2023 setting out similar principles.</p>`,
      qs: [{ id: "h2", type: "text", prompt: "Which principle stands out to you, and why?" }] },
    { h: "What the evidence supports",
      body: `<p>Well-supported interventions include <b>naloxone distribution</b> to reverse opioid overdoses, <b>syringe services programs</b> (associated with lower HIV and hepatitis C transmission and not with increased drug use), and <b>medications for opioid use disorder</b> (methadone, buprenorphine), which reduce mortality. Evidence for other strategies, such as drug checking and supervised consumption sites, is growing but more mixed in study quality.</p>`,
      qs: [{ id: "h3", type: "mc", prompt: "Research on syringe services programs has found they…",
        options: ["Increase drug use", "Are associated with lower HIV and hepatitis C transmission without increasing use", "Have never been studied"], answer: 1,
        explain: "CDC summarises them as safe, effective and cost-saving." }] }
  ],
  related: ["d-overdose", "d-plan", "d-walley", "a-mi-basics"],
  sources: [
    { cite: "Marlatt, G. A. (1996). Harm reduction: Come as you are. Addictive Behaviors, 21(6), 779–788.", find: "ScienceDirect; Google Scholar." },
    { cite: "Substance Abuse and Mental Health Services Administration (2023). Harm Reduction Framework.", find: "samhsa.gov, search \"harm reduction framework\" (free PDF)." },
    { cite: "Centers for Disease Control and Prevention. Syringe Services Programs (SSPs): fact sheets and summary of evidence.", find: "cdc.gov, search \"syringe services programs\"." },
    { cite: "Sordo, L., et al. (2017). Mortality risk during and after opioid substitution treatment: systematic review and meta-analysis of cohort studies. BMJ, 357, j1550.", find: "Open access at bmj.com; PubMed Central." }
  ],
  similar: [
    { name: "National Harm Reduction Coalition: principles, trainings and resource library", where: "harmreduction.org" },
    { name: "Harm Reduction International (global perspective and reports)", where: "hri.global" },
    { name: "NIDA research summaries on harm reduction", where: "nida.nih.gov" }
  ]
},

{
  id: "d-overdose", theme: "D", cat: "reference", level: 1, ev: "strong", mins: 8,
  format: "Reference sheet",
  title: "Opioid overdose: recognise and respond",
  summary: "A one-page reference for spotting an opioid overdose and what to do, with a short self-check. Keep it somewhere you can find it.",
  sections: [
    { h: "Signs of an opioid overdose",
      body: `<ul><li>Won't wake up or respond to a loud voice or a firm knuckle rub on the breastbone</li>
<li>Slow, shallow or stopped breathing; gurgling or snoring sounds</li>
<li>Very small (\"pinpoint\") pupils</li>
<li>Blue, grey or ashen lips and fingertips; cold, clammy skin</li></ul>
<p>Risk is higher when opioids are mixed with alcohol, benzodiazepines or other sedatives, after a period of not using (lower tolerance, for example after detox or release from jail), and when the drug supply may contain fentanyl.</p>`,
      qs: [{ id: "o1", type: "mc", prompt: "Which is a sign of opioid overdose?",
        options: ["Very large pupils", "Pinpoint pupils and slow or stopped breathing", "Fast, deep breathing"], answer: 1,
        explain: "Opioids shrink pupils and suppress breathing." }] },
    { h: "What to do",
      body: `<ol><li><b>Call 911</b> (in the US). Many states have Good Samaritan laws that offer some legal protection to people who call for help; check your state's law.</li>
<li><b>Give naloxone</b> (e.g. Narcan nasal spray), if you have it. In the US, a 4 mg naloxone nasal spray has been available over the counter without a prescription since 2023. If there is no response after 2–3 minutes, give another dose.</li>
<li><b>Support breathing</b>: give rescue breaths if you're trained.</li>
<li><b>Recovery position</b>: on their side, top knee bent, so they don't choke.</li>
<li><b>Stay with them.</b> Naloxone can wear off before the opioids do, so the overdose can return.</li></ol>`,
      qs: [{ id: "o2", type: "mc", prompt: "Why should you stay with someone after giving naloxone?",
        options: ["It can wear off before the opioid does", "Naloxone is addictive", "It's required by law"], answer: 0,
        explain: "Naloxone's effect can be shorter than that of the opioid." }] },
    { h: "Prevention",
      body: `<ul><li>Don't use alone. If you do, tell someone or use a never-use-alone hotline service, which stays on the phone and sends help if you stop responding.</li>
<li>Carry naloxone and tell friends where it is.</li>
<li>Use fentanyl test strips where available. They detect presence, not amount, so a negative result doesn't guarantee safety.</li>
<li>Start low and go slow, especially with a new supply.</li></ul>
<p><b>Help lines (US):</b> 988 Suicide &amp; Crisis Lifeline (call or text 988). SAMHSA National Helpline: 1-800-662-4357 (free, confidential, 24/7 treatment referral).</p>`,
      qs: [{ id: "o3", type: "text", prompt: "My plan: where I could get naloxone, and who I'd tell where it is:" }] }
  ],
  related: ["d-what-is", "d-plan", "d-walley"],
  sources: [
    { cite: "Substance Abuse and Mental Health Services Administration. SAMHSA Overdose Prevention and Response Toolkit.", find: "store.samhsa.gov, search \"overdose prevention toolkit\" (free)." },
    { cite: "Centers for Disease Control and Prevention. Lifesaving Naloxone; fentanyl test strip information.", find: "cdc.gov/stop-overdose" },
    { cite: "US Food and Drug Administration (March 2023). FDA approves first over-the-counter naloxone nasal spray.", find: "fda.gov news releases (2023)." }
  ],
  similar: [
    { name: "Naloxone finder and overdose training", where: "harmreduction.org; your state health department website" },
    { name: "Never Use Alone hotline information", where: "neverusealone.com (check the site for the current number)" },
    { name: "Good Samaritan law summaries by state", where: "Legislative Analysis and Public Policy Association (legislativeanalysis.org); NCSL (ncsl.org)" }
  ]
},

{
  id: "d-plan", theme: "D", cat: "worksheet", level: 2, ev: "moderate", mins: 20,
  format: "Therapy worksheet",
  title: "My safer-use plan",
  summary: "A personal plan built from protective strategies with research behind them, using MI's rulers to check commitment. Works for alcohol or other substances.",
  sections: [
    { h: "Choose your focus",
      body: `<p>This plan is for reducing risk, whatever your goal: cutting down, using more safely, or stopping. Be specific about the substance and situation.</p>`,
      qs: [{ id: "p1", type: "text", prompt: "Substance and situation (e.g. \"drinking at weekend parties\"):" },
        { id: "p2", type: "text", prompt: "What I'd like to be different:" }] },
    { h: "Protective strategies",
      body: `<p>Research on <b>protective behavioural strategies</b> (PBS), mostly with college drinkers, finds that people who use more of them tend to experience fewer harms. Examples:</p>
<ul><li><b>Manner of use:</b> alternate with water; avoid drinking games or shots; pace (no more than one drink an hour).</li>
<li><b>Limits:</b> decide in advance how much and when to stop; bring only a set amount of money.</li>
<li><b>Serious harm reduction:</b> use with people you trust; have a sober friend; plan a safe ride home; don't mix depressants.</li></ul>
<p>The evidence here is mostly correlational, which is why it's rated <i>moderate</i>.</p>`,
      qs: [{ id: "p3", type: "text", prompt: "Three strategies I'll use:" },
        { id: "p4", type: "mc", prompt: "Mixing alcohol with opioids or benzodiazepines is risky mainly because…",
          options: ["They cancel each other out", "Both suppress breathing, and the effects add up", "It only affects taste"], answer: 1,
          explain: "Combined central nervous system depressants increase overdose risk." }] },
    { h: "Commitment check",
      body: `<p>Borrowing from <a href="#r-a-rulers">motivational interviewing</a>: how confident are you about this plan? What would move you one point higher?</p>`,
      qs: [{ id: "p5", type: "scale", prompt: "Confidence in this plan", min: 0, max: 10, lo: "Not confident", hi: "Completely confident" },
        { id: "p6", type: "text", prompt: "Who could support this plan, and how?" }] }
  ],
  related: ["a-rulers", "d-what-is", "d-overdose"],
  sources: [
    { cite: "Martens, M. P., et al. (2005). Development of the Protective Behavioral Strategies Survey. Journal of Studies on Alcohol, 66(5), 698–705.", find: "Journal of Studies on Alcohol and Drugs (jsad.com); Google Scholar." },
    { cite: "Pearson, M. R. (2013). Use of alcohol protective behavioral strategies among college students: A critical review. Clinical Psychology Review, 33(8), 1025–1040.", find: "ScienceDirect; PubMed Central." },
    { cite: "National Institute on Alcohol Abuse and Alcoholism. Rethinking Drinking.", find: "rethinkingdrinking.niaaa.nih.gov (free tools and calculators)." }
  ],
  similar: [
    { name: "College AIM: NIAAA's guide to alcohol interventions on campuses, rated by evidence", where: "collegedrinkingprevention.gov" },
    { name: "Safer-use guides for specific substances", where: "harmreduction.org; dancesafe.org" }
  ]
},

{
  id: "d-walley", theme: "D", cat: "academic", level: 3, ev: "strong", mins: 30,
  format: "Reading guide",
  title: "Reading guide: Naloxone distribution and overdose deaths (Walley et al., 2013)",
  summary: "How a Massachusetts study linked community naloxone programs to fewer opioid overdose deaths, and what its design can and can't tell us.",
  sections: [
    { h: "Part 1 · The question",
      body: `<p>Overdose education and naloxone distribution (OEND) programs train people who use opioids, and their friends and family, to recognise overdoses and give naloxone. Alexander Walley and colleagues asked whether Massachusetts communities that implemented OEND saw different opioid overdose death rates from communities that didn't.</p>`,
      qs: [{ id: "x1", type: "mc", prompt: "Who do OEND programs train?",
        options: ["Only emergency physicians", "People likely to witness an overdose, including people who use opioids", "Only police"], answer: 1,
        explain: "Bystanders, including people who use drugs, are often first on the scene." }] },
    { h: "Part 2 · The design",
      body: `<p>This was an <b>interrupted time series</b> analysis of 19 communities with a large number of overdose deaths, from 2002 to 2009. The researchers compared death rates by how many people per 100,000 population had enrolled in OEND, adjusting for factors such as population, poverty, and rates of addiction treatment and emergency visits.</p>`,
      qs: [{ id: "x2", type: "mc", prompt: "Was this a randomised trial?",
        options: ["Yes", "No, it was an observational time-series comparison of communities"], answer: 1,
        explain: "Communities weren't randomly assigned to OEND." }] },
    { h: "Part 3 · The findings",
      body: `<p>Compared with communities without OEND, overdose death rates were lower where OEND had been implemented, and the reduction was larger with higher enrollment: roughly a 27% lower rate (rate ratio about 0.73) at lower enrollment and roughly 46% lower (about 0.54) at higher enrollment. Hundreds of overdose rescues were reported by participants.</p>
<p>A \"dose–response\" pattern like this (more enrollment, larger effect) strengthens the case that the association is real.</p>`,
      qs: [{ id: "x3", type: "mc", prompt: "Why does a dose–response pattern strengthen the evidence?",
        options: ["It proves causation on its own", "It's what we'd expect if the program really caused the reduction", "It means the study was randomised"], answer: 1,
        explain: "It's consistent with causation, though not proof by itself." },
        { id: "x4", type: "text", prompt: "Explain the finding to a friend in two sentences." }] },
    { h: "Part 4 · Limits and where the field went",
      body: `<p>Observational designs can't rule out other differences between communities. Still, this study was influential, and later evidence, including systematic reviews of take-home naloxone, generally supports naloxone distribution as an effective way to reduce overdose mortality. In 2023 the FDA approved naloxone nasal spray for over-the-counter sale.</p>`,
      qs: [{ id: "x5", type: "text", prompt: "Diary prompt: What would make it easier for people you know to carry naloxone?" }] }
  ],
  related: ["d-overdose", "d-what-is"],
  sources: [
    { cite: "Walley, A. Y., Xuan, Z., Hackman, H. H., et al. (2013). Opioid overdose rates and implementation of overdose education and nasal naloxone distribution in Massachusetts: interrupted time series analysis. BMJ, 346, f174.", find: "Open access at bmj.com; PubMed Central." },
    { cite: "McDonald, R., & Strang, J. (2016). Are take-home naloxone programmes effective? Systematic review utilizing application of the Bradford Hill criteria. Addiction, 111(7), 1177–1187.", find: "Wiley Online Library; PubMed Central." }
  ],
  similar: [
    { name: "Recent naloxone and overdose prevention research", where: "PubMed, search \"take-home naloxone\"" },
    { name: "Overdose data dashboards", where: "CDC's Drug Overdose Surveillance and Epidemiology (DOSE) and state health department dashboards" }
  ]
},

/* ---------------- E · Sleep & mental hygiene ---------------- */
{
  id: "e-sleep-tips", theme: "E", cat: "selfcare", level: 1, ev: "strong", mins: 12,
  format: "Reference sheet",
  title: "Sleep tips, graded by evidence",
  summary: "Common sleep advice sorted by how strong the evidence really is, from CBT-I techniques at the top to popular tips with weaker support.",
  sections: [
    { h: "Strongest: CBT-I techniques",
      body: `<p>Cognitive behavioural therapy for insomnia (CBT-I) is the <b>recommended first-line treatment</b> for chronic insomnia in adults (American College of Physicians, 2016). Two of its behavioural parts can be started on your own:</p>
<ul><li><b>Stimulus control:</b> use the bed only for sleep and sex; go to bed only when sleepy; if you can't sleep after about 20 minutes, get up and do something calm in dim light, and return when sleepy; get up at the same time every day.</li>
<li><b>Consistent wake time</b>, including weekends. It anchors your body clock more reliably than a fixed bedtime.</li></ul>
<p>A third part, <b>sleep restriction</b> (temporarily limiting time in bed to match actual sleep), is very effective but best done with guidance, and not on your own if you have bipolar disorder, seizures or a job where sleepiness is dangerous.</p>`,
      qs: [{ id: "e1", type: "mc", prompt: "Under stimulus control, if you can't fall asleep after about 20 minutes you should…",
        options: ["Stay in bed and try harder", "Get up, do something calm in dim light, return when sleepy", "Check your phone in bed"], answer: 1,
        explain: "This retrains the bed as a cue for sleep." }] },
    { h: "Good evidence: caffeine, alcohol, light",
      body: `<ul><li><b>Caffeine:</b> in a laboratory study, 400 mg of caffeine taken even 6 hours before bedtime reduced total sleep by more than an hour (Drake et al., 2013). Consider a cutoff in the early afternoon.</li>
<li><b>Alcohol</b> can make you fall asleep faster but disrupts sleep in the second half of the night (Ebrahim et al., 2013).</li>
<li><b>Morning daylight</b> and dim evenings support a stable body clock. Bright, short-wavelength evening light delays melatonin; in one study, reading on a light-emitting e-reader before bed delayed sleepiness and melatonin compared with a printed book (Chang et al., 2015).</li></ul>`,
      qs: [{ id: "e2", type: "mc", prompt: "Alcohol before bed tends to…",
        options: ["Improve the whole night", "Help sleep onset but disrupt the second half of the night", "Have no effect"], answer: 1,
        explain: "Sleep later in the night becomes more fragmented." }] },
    { h: "Weaker on its own: general 'sleep hygiene'",
      body: `<p>Lists of sleep hygiene rules (a quiet dark room, no heavy meals late, regular exercise) are sensible, but on their own they show <b>small or inconsistent effects</b> for people with insomnia (Irish et al., 2015). Use them alongside the techniques above, not instead of them.</p>
<p><b>When to get help:</b> trouble sleeping at least three nights a week for three months or more, loud snoring or pauses in breathing, or daytime sleepiness that affects safety. A doctor can screen for sleep apnea and refer you to CBT-I, including digital CBT-I programs.</p>`,
      qs: [{ id: "e3", type: "text", prompt: "One change I'll try this week, and how I'll know if it helped:" }] }
  ],
  related: ["e-diary", "e-irish", "e-breathing", "b-worry-time"],
  sources: [
    { cite: "Qaseem, A., et al. (2016). Management of chronic insomnia disorder in adults: A clinical practice guideline from the American College of Physicians. Annals of Internal Medicine, 165(2), 125–133.", find: "acpjournals.org; free summary on PubMed." },
    { cite: "Drake, C., Roehrs, T., Shambroom, J., & Roth, T. (2013). Caffeine effects on sleep taken 0, 3, or 6 hours before going to bed. Journal of Clinical Sleep Medicine, 9(11), 1195–1200.", find: "Open access at jcsm.aasm.org; PubMed Central." },
    { cite: "Ebrahim, I. O., Shapiro, C. M., Williams, A. J., & Fenwick, P. B. (2013). Alcohol and sleep I: Effects on normal sleep. Alcoholism: Clinical and Experimental Research, 37(4), 539–549.", find: "Wiley Online Library; Google Scholar." },
    { cite: "Chang, A.-M., Aeschbach, D., Duffy, J. F., & Czeisler, C. A. (2015). Evening use of light-emitting eReaders negatively affects sleep, circadian timing, and next-morning alertness. PNAS, 112(4), 1232–1237.", find: "Open access at pnas.org; PubMed Central." },
    { cite: "Irish, L. A., Kline, C. E., Gunn, H. E., Buysse, D. J., & Hall, M. H. (2015). The role of sleep hygiene in promoting public health: A review of empirical evidence. Sleep Medicine Reviews, 22, 23–36.", find: "ScienceDirect; PubMed Central. See the reading guide here." }
  ],
  similar: [
    { name: "CBT-i Coach (free app from the US Department of Veterans Affairs)", where: "mobile.va.gov/app/cbt-i-coach" },
    { name: "Patient information on insomnia and sleep apnea", where: "American Academy of Sleep Medicine: sleepeducation.org" },
    { name: "Free sleep self-help module", where: "Centre for Clinical Interventions: cci.health.wa.gov.au, \"Sleep\"" }
  ]
},

{
  id: "e-diary", theme: "E", cat: "worksheet", level: 2, ev: "strong", mins: 3,
  format: "Daily log",
  title: "Sleep diary",
  summary: "A nightly log based on the Consensus Sleep Diary. It works out your sleep efficiency, the number CBT-I uses to guide changes.",
  sections: [
    { h: "How to use it",
      body: `<p>Fill it in each morning for one to two weeks, within an hour of getting up. Estimates are fine; don't watch the clock at night. Sleep diaries are the standard way to track insomnia in CBT-I and in research.</p>
<p><b>Sleep efficiency</b> = time asleep ÷ time in bed × 100. CBT-I programs often aim for about 85% or higher.</p>`,
      qs: [{ id: "log", type: "sleeplog", prompt: "Last night" }] },
    { h: "Look for patterns",
      body: `<p>After a week, look at your entries. Is your wake time consistent? Are late nights followed by long lie-ins? Does caffeine or alcohol line up with poorer nights?</p>`,
      qs: [{ id: "g1", type: "text", prompt: "Patterns I notice:" }] }
  ],
  related: ["e-sleep-tips", "e-irish"],
  sources: [
    { cite: "Carney, C. E., Buysse, D. J., Ancoli-Israel, S., et al. (2012). The Consensus Sleep Diary: Standardizing prospective sleep self-monitoring. Sleep, 35(2), 287–302.", find: "Open access at academic.oup.com/sleep; PubMed Central (includes the diary form)." },
    { cite: "Spielman, A. J., Saskin, P., & Thorpy, M. J. (1987). Treatment of chronic insomnia by restriction of time in bed. Sleep, 10(1), 45–56.", find: "Oxford Academic; Google Scholar." }
  ],
  similar: [
    { name: "Printable sleep diaries", where: "sleepeducation.org (AASM); CBT-i Coach app" },
    { name: "Digital CBT-I programs (ask a clinician which are evidence-based where you live)", where: "Society of Behavioral Sleep Medicine provider directory: behavioralsleep.org" }
  ]
},

{
  id: "e-breathing", theme: "E", cat: "selfcare", level: 1, ev: "emerging", mins: 5,
  format: "Bioregulation exercise",
  title: "Slow breathing and cyclic sighing",
  summary: "A built-in breathing pacer for two techniques with early research support, with notes on what that research can and can't tell us.",
  sections: [
    { h: "Why breathing",
      body: `<p>Breathing is one of the few parts of the autonomic nervous system you can steer directly. Slow breathing, around <b>6 breaths per minute</b>, is associated with higher heart-rate variability and calmer self-reported states (Zaccaro et al., 2018, a systematic review of mostly small studies).</p>
<p>In a one-month remote trial, daily 5-minute <b>cyclic sighing</b> (two inhales through the nose, then a long, slow exhale through the mouth) improved mood and reduced respiratory rate more than mindfulness meditation did (Balban et al., 2023). It was a single study, with differences between conditions that were modest.</p>`,
      qs: [{ id: "br1", type: "mc", prompt: "Cyclic sighing emphasises…",
        options: ["A long, slow exhale", "Holding the breath as long as possible", "Fast, shallow breaths"], answer: 0,
        explain: "Two inhales, then an extended exhale." }] },
    { h: "Practise",
      body: `<p>Sit comfortably. Pick a pattern and follow the circle for a few minutes. Stop if you feel light-headed.</p>`,
      qs: [{ id: "pace", type: "pacer", prompt: "Breathing pacer" },
        { id: "br2", type: "scale", prompt: "Stress level after practice", min: 0, max: 10, lo: "Calm", hi: "Very stressed" }] }
  ],
  related: ["e-sleep-tips", "e-move", "c-break"],
  sources: [
    { cite: "Balban, M. Y., Neri, E., Kogon, M. M., et al. (2023). Brief structured respiration practices enhance mood and reduce physiological arousal. Cell Reports Medicine, 4(1), 100895.", find: "Open access at cell.com/cell-reports-medicine; PubMed Central." },
    { cite: "Zaccaro, A., Piarulli, A., Laurino, M., et al. (2018). How breath-control can change your life: A systematic review on psycho-physiological correlates of slow breathing. Frontiers in Human Neuroscience, 12, 353.", find: "Open access at frontiersin.org; PubMed Central." }
  ],
  similar: [
    { name: "Heart-rate variability biofeedback research", where: "Lehrer, P. M., & Gevirtz, R. (2014). Heart rate variability biofeedback: how and why does it work? Frontiers in Psychology, 5, 756 (open access)" },
    { name: "Relaxation and breathing audio", where: "NHS Every Mind Matters (nhs.uk/every-mind-matters); UCLA Mindful app" }
  ]
},

{
  id: "e-move", theme: "E", cat: "selfcare", level: 2, ev: "strong", mins: 10,
  format: "Self-care plan",
  title: "Movement for mood",
  summary: "What a large umbrella review says about physical activity for depression and anxiety, and a quick plan to fit some into your week.",
  sections: [
    { h: "What the evidence says",
      body: `<p>An umbrella review of 97 reviews (over 1,000 trials) by Singh and colleagues (2023) found that physical activity produced <b>moderate improvements</b> in symptoms of depression and anxiety compared with usual care, across many groups of adults. Higher-intensity activity was associated with larger improvements, and benefits appeared within weeks. Walking, resistance training, yoga and mixed exercise all helped.</p>
<p>Caveat: many included trials had a high risk of bias, and exercise is best seen as one part of care, not a replacement for treatment when symptoms are severe.</p>`,
      qs: [{ id: "mv1", type: "mc", prompt: "Which kinds of activity helped in this review?",
        options: ["Only intense running", "A range, including walking, resistance training and yoga", "None reliably"], answer: 1,
        explain: "Many forms of activity helped; intensity mattered somewhat." }] },
    { h: "Plan a small dose",
      body: `<p>Start smaller than you think you need to. Tie activity to something you already do (after lunch, after class). Morning daylight walks also help your <a href="#r-e-sleep-tips">sleep timing</a>.</p>`,
      qs: [{ id: "mv2", type: "text", prompt: "Activity, when, and what it's linked to:" },
        { id: "mv3", type: "scale", prompt: "How confident am I that I'll do it this week?", min: 0, max: 10, lo: "Not confident", hi: "Completely" }] }
  ],
  related: ["e-breathing", "e-sleep-tips", "a-rulers"],
  sources: [
    { cite: "Singh, B., Olds, T., Curtis, R., et al. (2023). Effectiveness of physical activity interventions for improving depression, anxiety and distress: an overview of systematic reviews. British Journal of Sports Medicine, 57(18), 1203–1209.", find: "Open access at bjsm.bmj.com; PubMed." },
    { cite: "US Department of Health and Human Services (2018). Physical Activity Guidelines for Americans (2nd ed.).", find: "health.gov, Physical Activity Guidelines (free PDF)." }
  ],
  similar: [
    { name: "Move Your Way activity planner", where: "health.gov/moveyourway" },
    { name: "Exercise and mental health summaries", where: "Mind (mind.org.uk); Royal College of Psychiatrists (rcpsych.ac.uk)" }
  ]
},

{
  id: "e-irish", theme: "E", cat: "academic", level: 3, ev: "strong", mins: 30,
  format: "Reading guide",
  title: "Reading guide: Why sleep hygiene isn't enough (Irish et al., 2015)",
  summary: "A sectioned guide to a major review of sleep hygiene evidence, with checks between parts and a final diary prompt.",
  sections: [
    { h: "Part 1 · What counts as sleep hygiene",
      body: `<p>\"Sleep hygiene\" is a set of behavioural and environmental recommendations first put forward by Peter Hauri in the 1970s: limit caffeine, alcohol and nicotine; exercise regularly; keep a regular schedule; manage stress; and keep the bedroom quiet, dark and comfortable. Irish and colleagues reviewed the evidence for each component and for sleep hygiene as a whole.</p>`,
      qs: [{ id: "i1", type: "mc", prompt: "Sleep hygiene is best described as…",
        options: ["A single drug treatment", "A bundle of behavioural and environmental recommendations", "A sleep tracking device"], answer: 1,
        explain: "It's a set of general recommendations." }] },
    { h: "Part 2 · Evidence for the components",
      body: `<p>Individually, several components are supported by experimental and epidemiological research: caffeine, alcohol and nicotine all disrupt sleep; regular exercise is associated with better sleep; irregular schedules are linked with poorer sleep. Evidence for others, such as daytime napping or noise, was more mixed or depended on context.</p>`,
      qs: [{ id: "i2", type: "text", prompt: "Which component do you think matters most for you, and why?" }] },
    { h: "Part 3 · The surprising finding",
      body: `<p>When sleep hygiene is used <b>alone as a treatment</b> for insomnia, effects are generally small, and it typically performs worse than full CBT-I. In many trials, sleep hygiene education is the <i>control</i> condition. The authors argue it is better suited to <b>public health promotion</b> in the general population than as a standalone treatment for clinical insomnia, and that more research is needed on how to get people to adopt it.</p>`,
      qs: [{ id: "i3", type: "mc", prompt: "For clinical insomnia, sleep hygiene alone is…",
        options: ["The gold-standard treatment", "Generally less effective than CBT-I", "Harmful"], answer: 1,
        explain: "CBT-I is recommended first-line; hygiene is often the comparison condition." }] },
    { h: "Part 4 · Applying it",
      body: `<p>The lesson is not that sleep hygiene is useless, but that it's a foundation, not a cure. If sleep problems persist, look into CBT-I (see the <a href="#r-e-sleep-tips">graded tips</a> and the <a href="#r-e-diary">sleep diary</a>).</p>`,
      qs: [{ id: "i4", type: "text", prompt: "Diary prompt: Have you been relying on general sleep tips for a problem that might need a more structured approach?" }] }
  ],
  related: ["e-sleep-tips", "e-diary"],
  sources: [
    { cite: "Irish, L. A., Kline, C. E., Gunn, H. E., Buysse, D. J., & Hall, M. H. (2015). The role of sleep hygiene in promoting public health: A review of empirical evidence. Sleep Medicine Reviews, 22, 23–36.", find: "ScienceDirect; open copy on PubMed Central." },
    { cite: "Hauri, P. (1977). The Sleep Disorders. Upjohn. (Origin of the term \"sleep hygiene\".)", find: "Libraries; cited historically in Irish et al. (2015)." },
    { cite: "Trauer, J. M., Qian, M. Y., Doyle, J. S., Rajaratnam, S. M., & Cunnington, D. (2015). Cognitive behavioral therapy for chronic insomnia: A systematic review and meta-analysis. Annals of Internal Medicine, 163(3), 191–204.", find: "acpjournals.org; PubMed." }
  ],
  similar: [
    { name: "Sleep research summaries for the public", where: "National Sleep Foundation (thensf.org); sleepeducation.org" },
    { name: "Recent sleep intervention reviews", where: "PubMed, search \"CBT-I meta-analysis\"" }
  ]
}
);
