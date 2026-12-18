/* Library, part 14: five SAMHSA publications (public domain).
   Advisories PEP20-06-04-005 (suicide, from TIP 50), PEP20-06-04-008 (adolescents, from TIPs 31 and 32),
   PEP20-06-04-006 (co-occurring disorders, from TIP 42); Evidence-Based Resource Guides PEP20-06-02-001
   (youth and young adults with SED/SMI and co-occurring substance use) and PEP21-PL-Guide-6 (employment).
   Paraphrased and condensed; page numbers are the publications' own. */
window.LIB = window.LIB || [];
{
const SAM = "Substance Abuse and Mental Health Services Administration (SAMHSA)";
const STORE = "store.samhsa.gov (search the publication number); free PDF";
const A_SUI = { title: "Addressing Suicidal Thoughts and Behaviors in Substance Use Treatment (Advisory)", by: SAM, year: "2021", where: "Publication No. PEP20-06-04-005; based on TIP 50" };
const A_TEEN = { title: "Screening and Treatment of Substance Use Disorders among Adolescents (Advisory)", by: SAM, year: "2021", where: "Publication No. PEP20-06-04-008; based on TIPs 31 and 32" };
const A_COD = { title: "Substance Use Disorder Treatment for People with Co-Occurring Disorders (Advisory)", by: SAM, year: "2021", where: "Publication No. PEP20-06-04-006; based on TIP 42" };
const G_YOUTH = { title: "Treatment Considerations for Youth and Young Adults with Serious Emotional Disturbances/Serious Mental Illnesses and Co-occurring Substance Use (Evidence-Based Resource Guide)", by: `${SAM}, National Mental Health and Substance Use Policy Laboratory`, year: "2021", where: "Publication No. PEP20-06-02-001" };
const G_WORK = { title: "Substance Use Disorders Recovery with a Focus on Employment (Evidence-Based Resource Guide)", by: `${SAM}, National Mental Health and Substance Use Policy Laboratory`, year: "2021", where: "Publication No. PEP21-PL-Guide-6" };
const cite = (t, y, n) => ({ cite: `Substance Abuse and Mental Health Services Administration. (${y}). ${t}. Publication No. ${n}. Rockville, MD: SAMHSA. (Public domain.)`, find: `${STORE}. Your uploaded PDF.` });
const S_SUI = cite("Addressing suicidal thoughts and behaviors in substance use treatment [Advisory]", 2021, "PEP20-06-04-005");
const S_TEEN = cite("Screening and treatment of substance use disorders among adolescents [Advisory]", 2021, "PEP20-06-04-008");
const S_COD = cite("Substance use disorder treatment for people with co-occurring disorders [Advisory]", 2021, "PEP20-06-04-006");
const S_YOUTH = cite("Treatment considerations for youth and young adults with serious emotional disturbances/serious mental illnesses and co-occurring substance use [Evidence-Based Resource Guide Series]", 2021, "PEP20-06-02-001");
const S_WORK = cite("Substance use disorders recovery with a focus on employment [Evidence-Based Resource Guide Series]", 2021, "PEP21-PL-Guide-6");
const TIP = (n, t) => ({ name: `TIP ${n}: ${t} (the full protocol behind this summary)`, where: STORE });
const HELP = `<p class="note small"><b>If you're in crisis now:</b> in the US, call or text <b>988</b> (Suicide & Crisis Lifeline; chat at 988lifeline.org), or 911 if you're in immediate danger. The advisory gives the older number, 1-800-273-8255, which still connects. Outside the US, findahelpline.com lists local lines.</p>`;
const FORPROS = `<p class="note small">Written for treatment counsellors and programme managers. This summary keeps what helps a general reader understand the field; it is not training to assess or treat anyone.</p>`;

window.LIB.push(

/* ================= Suicide (PEP20-06-04-005) ================= */
{
  id: "e-sui-signs", theme: "E", cat: "reference", level: 1, ev: "foundational", mins: 10, format: "Reference sheet",
  title: "Suicide: warning signs, risk and protective factors, and how to ask",
  summary: "Key terms, the warning signs that mean act now, the longer-term risk and protective factors, and the plain questions that open a conversation about suicide, all from SAMHSA's advisory for substance use services.",
  adapted: { ...A_SUI, note: "Pages 1–6, paraphrased and reorganised for a general reader." },
  sections: [
    { h: "Why this matters, and key terms",
      body: `${HELP}<p>Suicide was the tenth leading cause of death in the US. In 2019, 4.8% of adults (12 million) seriously thought about it, 1.4% made a plan, and 0.6% attempted (p. 1). Substance use disorders raise the likelihood and severity of suicidal thoughts, attempts and deaths, as do depression (including substance-induced depression), anxiety disorders (especially PTSD), schizophrenia and bipolar disorder, borderline and antisocial personality disorders, and anorexia.</p>
<dl class="defs"><dt>Suicidal ideation</dt><dd>Thinking about, considering or planning suicide.</dd>
<dt>Self-injury (non-suicidal self-injury, self-harm)</dt><dd>Deliberately harming one's own body, <b>without</b> intent to die.</dd>
<dt>Suicide attempt</dt><dd>Non-fatal, self-directed, potentially injurious behaviour <b>with</b> intent to die. It may cause no injury.</dd>
<dt>Suicide</dt><dd>Death from self-directed injurious behaviour with intent to die.</dd></dl>`,
      qs: [{ id: "ss1", type: "mc", prompt: "What separates self-injury from a suicide attempt, in these definitions?", options: ["Whether there's an injury", "Whether there's intent to die", "Whether substances were involved"], answer: 1, explain: "Self-injury has no intent to die; an attempt does, even if it causes no injury." }] },
    { h: "Warning signs: act now",
      body: `<p>Signs of <b>immediate</b> risk (from the Suicide Prevention Resource Center, p. 3):</p><ul><li>Talking about wanting to die or to kill oneself</li><li>Looking for a way to do it, such as searching online or getting a gun</li><li>Talking about feeling hopeless or having no reason to live</li></ul>
<p>Other signs of serious risk: talking about feeling trapped or in unbearable pain, or being a burden; <b>drinking or using more</b>; anxiety, agitation or recklessness; sleeping too little or too much; giving away important possessions; withdrawing; rage or talk of revenge; extreme mood swings.</p>
<p>If you see these in yourself or someone else, don't wait: call or text 988, stay with the person if it's safe, and help them move away from anything they could use to hurt themselves.</p>`,
      qs: [{ id: "ss2", type: "checks", prompt: "Which are listed as signs of immediate risk?", options: ["Talking about wanting to die", "Searching for a method", "Talking about hopelessness or no reason to live", "Being quieter than usual for a day"] }] },
    { h: "Risk factors and protective factors",
      body: `<div class="scroll"><table class="stack"><thead><tr><th>Raise long-term risk</th><th>Lower long-term risk</th></tr></thead><tbody>
<tr><td>Previous attempts; deliberate self-harm</td><td>Identifying reasons for living</td></tr>
<tr><td>Mental disorders; alcohol and other substance use disorders</td><td>Being substance-free; attending 12-step or other support groups</td></tr>
<tr><td>Family history of suicide; exposure to others' suicide, in life or the media</td><td>Religious or spiritual teachings against suicide</td></tr>
<tr><td>Hopelessness; impulsive or aggressive tendencies</td><td>Trait optimism</td></tr>
<tr><td>Trauma or abuse; major physical illness; loss of relationships</td><td>Supportive relationships; a child at home or childrearing duties</td></tr>
<tr><td>Isolation; stigma about asking for help; lack of care</td><td>A trusting relationship with a counsellor, doctor or other provider</td></tr>
<tr><td>Easy access to lethal means; local clusters of suicide</td><td>Getting and keeping a job</td></tr>
<tr><td>Cultural or religious beliefs that suicide is a noble way out</td><td>Close family, clan or community ties; traditional healing (culture-specific)</td></tr></tbody></table></div>
<p><b>A caution the advisory stresses:</b> protective factors may sustain someone through long-term risk, but they <b>do not protect in an acute crisis</b>. If warning signs or several risk factors are present, act regardless.</p>`,
      qs: [{ id: "ss3", type: "mc", prompt: "Someone shows warning signs but has a loving family and a steady job. What does the advisory say?", options: ["The protective factors mean action can wait", "Protective factors don't change the need to act in a crisis", "Only professionals should notice"], answer: 1, explain: "Protective factors afford no protection in acute crises; preventive action is still needed." },
        { id: "ss4", type: "text", prompt: "My own protective factors, and one I could strengthen:" }] },
    { h: "How to ask",
      body: `<p>Asking directly about suicide does not plant the idea; it opens the door. If no formal screening tool is used (validated ones include the Columbia Suicide Severity Rating Scale, the SBQ-R and the PHQ-9), the advisory suggests simple questions (pp. 5–6):</p><ul>
<li><b>Introduce it:</b> "I'm going to ask you a few questions about suicide."</li>
<li><b>Thoughts:</b> "Have you thought about killing yourself, or wished you were dead?"</li>
<li><b>Past attempts:</b> "Have you ever tried to take your own life?"</li></ul>
<p>If the answer is yes, follow up: what brings the thoughts on; when they last came; how strong and how long; how easy they are to put aside; <b>what helps you not act on them</b>; whether there's a plan, what it is, and whether there's access to a method (a gun, an overdose); and whether they intend to act. Then connect them with help: 988 or a professional. Listen without judgement; empathic support is itself one of the key messages.</p>
<p>The advisory also asks helpers to look at their own <b>attitudes</b> first: your personal and family history, what you learned about suicide growing up, and how you feel when someone raises it.</p>`,
      qs: [{ id: "ss5", type: "text", prompt: "What did I learn about suicide growing up? How might that shape how I'd react if someone told me they were thinking about it?" },
        { id: "ss6", type: "line", prompt: "The words I'd use to ask a friend directly:" }] },
    { h: "For programmes: Zero Suicide",
      body: `${FORPROS}<p>The advisory promotes <b>Zero Suicide</b>, a framework from the 2012 National Strategy for Suicide Prevention that sets the explicit goal of no suicides among people in care. Its seven elements: <b>lead</b> culture change; <b>train</b> a confident, caring workforce; <b>identify</b> risk through screening and assessment; <b>engage</b> everyone at risk with a care management plan; <b>treat</b> suicidal thoughts and behaviours directly with evidence-based care; <b>transition</b> people through care with warm hand-offs and supportive contacts; <b>improve</b> through continuous quality improvement.</p>
<p>TIP 50 sets three levels for substance use programmes: <b>Level 1</b> (every programme) can spot risk and refer; <b>Level 2</b> has a specialist on staff and can keep treating people with suicidal thoughts while monitoring them; <b>Level 3</b> is linked to hospital care and can manage acute crises. On ethics, clients should be told at the start that confidentiality has limits when their life is at risk.</p>`,
      qs: [{ id: "ss7", type: "mc", prompt: "Which TIP 50 level should every substance use programme meet?", options: ["Level 1", "Level 2", "Level 3"], answer: 0, explain: "All programmes should at least identify risk and warning signs and have referral protocols." }] }
  ],
  related: ["e-sui-plan", "e-crisis-kit", "d-cod-guide", "d-t45-cooccur"],
  sources: [S_SUI, { cite: "Center for Substance Abuse Treatment. (2009). Addressing Suicidal Thoughts and Behaviors in Substance Abuse Treatment. TIP 50. SAMHSA.", find: STORE }],
  similar: [{ name: "988 Suicide & Crisis Lifeline", where: "988lifeline.org" }, { name: "Suicide Prevention Resource Center; Zero Suicide toolkit", where: "sprc.org; zerosuicide.edc.org" }, TIP(50, "Addressing Suicidal Thoughts and Behaviors in Substance Abuse Treatment")]
},
{
  id: "e-sui-plan", theme: "E", cat: "worksheet", level: 1, ev: "moderate", mins: 20, format: "Self-care plan",
  title: "My safety plan",
  summary: "A short written plan to use if suicidal thoughts come: your warning signs, what you can do alone, people and places that distract, who to ask for help, professionals and crisis lines, making your surroundings safer, and your reasons for living.",
  adapted: { title: "Safety plan, built on the advisory's call for safety planning and lethal-means counselling", by: `${SAM} (advisory); plan steps from Stanley & Brown's Safety Planning Intervention`, year: "2021", where: "PEP20-06-04-005, pp. 3–4; Stanley & Brown (2012)", note: "The advisory names safety planning as a key element but doesn't give a template. The steps here follow the widely used Stanley–Brown model; the reasons-for-living step draws on the advisory's protective factors." },
  sections: [
    { h: "Before you start",
      body: `${HELP}<p>Write this when you're calm, ideally with someone you trust or a clinician, and keep it where you can find it fast (a photo on your phone works). Work down the steps in order; if one doesn't help, go to the next.</p>`,
      qs: [{ id: "sp0", type: "line", prompt: "Where I'll keep this plan:" }] },
    { h: "Steps 1–3: notice, cope, distract",
      body: `<p>1. <b>My warning signs</b>: thoughts, moods, situations or behaviours that tell me a crisis may be building (for example, drinking more, not sleeping, pulling away from people). See the <a href="#r-e-sui-signs">warning-signs list</a>.</p>
<p>2. <b>Things I can do on my own</b> to take my mind off it: see the <a href="#r-e-crisis-kit">crisis kit</a>, <a href="#r-e-tipp">TIPP</a> and <a href="#r-e-self-soothe">self-soothing</a>.</p>
<p>3. <b>People and places</b> that help me feel better or distract me, without having to talk about the crisis.</p>`,
      qs: [{ id: "sp1", type: "text", prompt: "1. My warning signs:" }, { id: "sp2", type: "text", prompt: "2. Things I can do on my own:" }, { id: "sp3", type: "text", prompt: "3. People and places that help (names, phone numbers, places):" }] },
    { h: "Steps 4–5: ask for help",
      body: `<p>4. <b>People I can ask for help</b> and tell what's going on.</p><p>5. <b>Professionals and services</b>: my doctor or therapist, the 988 Lifeline (call or text), the nearest emergency department, emergency services.</p>`,
      qs: [{ id: "sp4", type: "log", prompt: "4. People I can ask for help", fields: [{ k: "n", label: "Name", type: "text" }, { k: "p", label: "Phone", type: "text" }] },
        { id: "sp5", type: "text", prompt: "5. Professionals and services (names, numbers, addresses):" }] },
    { h: "Step 6: make my surroundings safer",
      body: `<p>The advisory singles out <b>lethal-means counselling</b>: finding out whether someone has access to firearms, medications or other potentially fatal means, and putting time and distance between them and those means. Crises often pass; delay saves lives. Ideas: let someone else hold firearms or store them locked and unloaded off-site; keep only small amounts of medication at home and dispose of old prescriptions; cut back on alcohol and drugs, which make impulsive acts more likely.</p>`,
      qs: [{ id: "sp6", type: "text", prompt: "6. What I'll do to make my surroundings safer, and who can help:" }] },
    { h: "Step 7: my reasons for living",
      body: `<p>"Identifying reasons for living" heads the advisory's list of protective factors. Write yours, large and small: people, pets, plans, places, things you want to see. Compare <a href="#r-f-tombstone">what you want your life to stand for</a>.</p>`,
      qs: [{ id: "sp7", type: "text", prompt: "7. The things most important to me, worth living for:" }] }
  ],
  related: ["e-sui-signs", "e-crisis-kit", "e-tipp", "e-self-soothe", "f-tombstone"],
  sources: [S_SUI, { cite: "Stanley, B., & Brown, G. K. (2012). Safety planning intervention: A brief intervention to mitigate suicide risk. Cognitive and Behavioral Practice, 19(2), 256–264. (Not cited in the advisory.)", find: "Library databases; suicidesafetyplan.com" }, { cite: "Stanley, B., et al. (2018). Comparison of the safety planning intervention with follow-up vs usual care of suicidal patients treated in the emergency department. JAMA Psychiatry, 75(9), 894–900. (Evidence for the rating; not cited in the advisory.)", find: "Library databases" }],
  similar: [{ name: "Stanley–Brown Safety Plan template and apps", where: "suicidesafetyplan.com" }, { name: "988 Lifeline: 'Make a safety plan'", where: "988lifeline.org" }]
},

/* ================= Adolescents (PEP20-06-04-008) ================= */
{
  id: "d-teen-sud", theme: "D", cat: "academic", level: 2, ev: "moderate", mins: 20, format: "Interactive lecture",
  title: "Teens and substance use: signs, screening, brief intervention and treatment",
  summary: "Why adolescent substance use needs its own approach; signs to watch for; the SBIRT pathway from screening to brief intervention to treatment; and the behavioural, family, residential and medication options.",
  adapted: { ...A_TEEN, note: "Paraphrased and condensed from the full advisory (pp. 1–8)." },
  sections: [
    { h: "Why teens are different",
      body: `${FORPROS}<p>Adolescence brings rapid physical, emotional and social change: a stronger sense of self, a push for independence, and relationships beyond the family. Risk-taking rises, and a poor relationship with family or an unsafe home makes substance use more likely. So treatment must fit teens' development, not copy adult treatment.</p>
<p>In 2019, 17.2% of 12–17-year-olds had used an illicit drug in the past year (13.2% cannabis), 9.4% drank alcohol in the past month, and 4.5% had a substance use disorder. Untreated, it raises the risk of crime, sexually transmitted infections, unplanned pregnancy, mental disorders, violence and injury.</p>
<p><b>Signs of teen substance use</b> (p. 1): sleeping too little or too much; changes in energy; trouble with daily tasks; losing interest in hobbies and friends; changes in appetite and weight; extreme mood swings; withdrawal; resisting authority; becoming disruptive or aggressive at home or school. Many overlap with ordinary teenage change or with depression, so look for a pattern, not a single sign.</p>`,
      qs: [{ id: "tn1", type: "number", prompt: "What percentage of 12–17-year-olds had a substance use disorder in 2019?", unit: "%", min: 0, max: 100 },
        { id: "tn2", type: "text", prompt: "Why might these signs be easy to miss or misread in a teenager?" }] },
    { h: "SBIRT: screening, brief intervention, referral",
      body: `<p>The American Academy of Pediatrics and SAMHSA recommend <b>universal screening</b> of teens in primary care, ideally at the yearly check-up. Schools, faith groups, sports teams and youth centres can educate and refer. Good practice: see the teen alone, explain confidentiality and its limits, and say you're on their side. Validated screeners take under two minutes: <b>S2BI</b> and <b>BSTAD</b> (NIDA), NIAAA's alcohol screen for youth, and <b>CRAFFT</b>.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Screen result</th><th>Response</th></tr></thead><tbody>
<tr><td>No use</td><td><b>Anticipatory guidance</b>: praise the choice, ask why they made it, and say most teens don't use</td></tr>
<tr><td>Mild to moderate risk</td><td><b>Brief intervention</b>: one or more short motivational conversations</td></tr>
<tr><td>Moderate to severe risk</td><td>Fuller <b>assessment</b> (history, mental and physical health, family, school, peers, strengths) and <b>referral to treatment</b></td></tr></tbody></table></div>
<p>Under DSM-5, the number of the 11 criteria met sets severity: 0–1 none, 2–3 mild, 4–5 moderate, 6 or more severe.</p>
<p>A <b>brief intervention</b> uses motivational interviewing (see <a href="#r-a-oars-open">OARS</a>): advise stopping, give information on harms, reinforce strengths, help make a plan to stop or cut down, and reduce other risks (safer sex, STI, HIV and hepatitis C testing). Its main goal is to stop use from escalating.</p>`,
      qs: [{ id: "tn3", type: "mc", prompt: "A teen meets 4 DSM-5 criteria. What severity is that?", options: ["Mild", "Moderate", "Severe"], answer: 1, explain: "4–5 criteria is moderate; 2–3 mild; 6+ severe." },
        { id: "tn4", type: "mc", prompt: "What's the recommended response to a teen who reports no use?", options: ["Nothing", "Anticipatory guidance and praise", "Referral to treatment"], answer: 1, explain: "Affirm the choice, explore why they made it, and note that most teens don't use." }] },
    { h: "Treatment options",
      body: `<p>Mostly outpatient, often combining behavioural and family therapy.</p>
<dl class="defs"><dt>Behavioural</dt><dd><b>CBT</b> (anticipate problems, build coping, spot distorted thinking); the <b>Adolescent Community Reinforcement Approach</b> (replace influences toward use with rewarding family, school and social ones); <b>contingency management</b> (small prizes or vouchers for attendance, goals and abstinence); <b>motivational enhancement therapy</b>.</dd>
<dt>Family</dt><dd>Treats the teen as part of a family system, with "family" defined by the teen. Models: Brief Strategic Family Therapy, Family Behavior Therapy, Functional Family Therapy, Multidimensional Family Therapy, and Multisystemic Therapy (shown effective for severe use with delinquency or violence).</dd>
<dt>Therapeutic communities</dt><dd>Intensive, highly structured residential programmes, usually about 12 months, in which the community itself is the teacher.</dd>
<dt>Medication</dt><dd>Few medications are approved for teens; buprenorphine is approved from age 16 for opioid use disorder. The AAP (2016) supports medication where appropriate.</dd>
<dt>Detox</dt><dd>Usually 3–5 days inpatient. Physical withdrawal is uncommon in teens, but may be needed after heavy use of benzodiazepines, barbiturates or alcohol, or for psychosocial reasons.</dd>
<dt>Recovery support</dt><dd>Continuing care, mutual-help groups, <b>recovery high schools</b> and peer recovery services.</dd></dl>`,
      qs: [{ id: "tn5", type: "mc", prompt: "Which approach uses small rewards for attendance and abstinence?", options: ["Contingency management", "Brief Strategic Family Therapy", "Therapeutic community"], answer: 0, explain: "Contingency management gives low-cost incentives (prizes, vouchers) for meeting treatment goals." },
        { id: "tn6", type: "text", prompt: "If I were the trusted adult for a teen who was using, what would I want them to know about confidentiality and about my role?" }] }
  ],
  related: ["a-oars-open", "a-t45-stages", "d-youth-cod", "d-cod-guide"],
  sources: [S_TEEN, { cite: "Levy, S. J. L., & Williams, J. F. (2016). Substance use screening, brief intervention, and referral to treatment. Pediatrics, 138(1), e20161211. (AAP policy statement cited in the advisory.)", find: "publications.aap.org" }],
  similar: [TIP(31, "Screening and Assessing Adolescents for Substance Use Disorders"), TIP(32, "Treatment of Adolescents with Substance Use Disorders"), { name: "NIDA: Screening tools for adolescent substance use (S2BI, BSTAD)", where: "nida.nih.gov" }, { name: "CRAFFT screener", where: "crafft.org" }]
},

/* ================= Co-occurring disorders (PEP20-06-04-006) ================= */
{
  id: "d-cod-guide", theme: "D", cat: "academic", level: 2, ev: "moderate", mins: 20, format: "Interactive lecture",
  title: "Co-occurring mental and substance use disorders: principles of integrated care",
  summary: "What co-occurring disorders are, why screening gaps cascade into untreated illness, the four-quadrant model, SAMHSA's seven principles of integrated treatment, the twelve-step assessment, and the main settings and models of care.",
  adapted: { ...A_COD, note: "Pages 1–9, paraphrased and condensed." },
  sections: [
    { h: "What and how common",
      body: `${FORPROS}<p>A <b>co-occurring disorder (COD)</b> means having at least one mental disorder and at least one substance use disorder. In 2019, 9.5 million US adults had both. Of them, under half (48.6%) got any treatment in the past year, and only 7.8% got care for both. CODs go with unemployment, homelessness, justice involvement and suicide. Commonly co-occurring: depression, bipolar I, PTSD, personality disorders, anxiety disorders, schizophrenia and other psychoses, ADHD and eating disorders.</p>
<p><b>Five guiding principles:</b> use a recovery perspective; adopt a multi-problem viewpoint; take a phased approach; plan for the person's cognitive and functional difficulties; and use support systems to extend treatment's effect.</p>
<p><b>The screening cascade:</b> no screening → no assessment → no diagnosis → no treatment → a smaller chance of recovery from either disorder. And there is "no wrong door": wherever someone arrives, the service should be ready for both.</p>`,
      qs: [{ id: "cd1", type: "mc", prompt: "Of adults with CODs in 2019, roughly what share got care for both conditions?", options: ["About 8%", "About 49%", "About 75%"], answer: 0, explain: "7.8% received both mental health and substance use treatment; 48.6% received either." }] },
    { h: "Four quadrants and integrated treatment",
      body: `<p>The <b>Four Quadrants Model</b> (Ries, 1993) sorts people by the severity of each disorder, which guides where care is delivered:</p>
<div class="scroll"><table class="stack"><thead><tr><th></th><th>Less severe mental disorder</th><th>More severe mental disorder</th></tr></thead><tbody>
<tr><td><b>More severe SUD</b></td><td>III</td><td>IV</td></tr>
<tr><td><b>Less severe SUD</b></td><td>I</td><td>II</td></tr></tbody></table></div>
<p><b>Integrated care</b>, treating both together, is the preferred model. SAMHSA's seven practice principles: treat both at the same time; train providers in both; go step by step according to readiness (engagement, persuasion, active treatment, relapse prevention: compare <a href="#r-a-t45-stages">stages of change</a>); build in motivational techniques; use addiction counselling for healthier thoughts and behaviour; offer individual, group, family and peer formats; and discuss, offer and monitor medication as a team.</p>`,
      qs: [{ id: "cd2", type: "mc", prompt: "Severe depression with mild alcohol misuse falls in which quadrant?", options: ["I", "II", "III", "IV"], answer: 1, explain: "Quadrant II: more severe mental disorder, less severe SUD." },
        { id: "cd3", type: "checks", prompt: "Which are among SAMHSA's integrated-treatment principles?", options: ["Treat both disorders at the same time", "Finish treating the addiction before the mental illness", "Build in motivational techniques", "Match care to stage of readiness"] }] },
    { h: "Assessment",
      body: `<p>Assessment is <b>biopsychosocial</b>: biological (family history, medical conditions), psychological (diagnoses, coping, stressors) and social (relationships, support, housing, work, access to care). Screening asks a yes/no question: are there signs of the other disorder? A full assessment then runs through twelve steps: engage the person; gather information from family or other providers (with consent); screen; decide the quadrant and who leads care; set the level of care; diagnose; gauge disability and functioning; identify strengths and supports; identify cultural and language needs; list problem areas; judge stage of change; plan treatment. The backbone is a timeline of past symptoms, diagnoses and treatment.</p>
<p>Telling which came first matters: whether the mental disorder is caused by the substance use, the substance is used to cope with the disorder, or the two are independent. To try the biopsychosocial lens on yourself, see <a href="#r-d-cod-self">my biopsychosocial picture</a>.</p>`,
      qs: [{ id: "cd4", type: "text", prompt: "Why might it matter, for treatment, whether depression came before or after heavy drinking?" }] },
    { h: "Settings, models and special groups",
      body: `<dl class="defs"><dt>Settings</dt><dd>Therapeutic communities (residential, usually 6–12 months), outpatient programmes (from intensive to one or two sessions), residential treatment, and acute or medical care for withdrawal or severe symptoms.</dd>
<dt>Models</dt><dd><b>Integrated care</b> (both disorders in the same sessions: best practice); <b>assertive community treatment</b> (an intensive team with active outreach); <b>integrated case management</b> (small caseloads; help with basics like housing); <b>dual-recovery mutual-support groups</b> (peer fellowships, not clinical care).</dd>
<dt>Special groups</dt><dd>People experiencing homelessness (programmes should build ties with housing providers) and people in the justice system (diversion, drug and mental health courts, re-entry).</dd></dl>
<p>Rates of suicide and trauma are raised across most combinations, so safety comes first (see <a href="#r-e-sui-signs">suicide warning signs</a>). The advisory also names workforce burnout as a direct threat to care, recommending supervision, manageable workloads, and support for staff <a href="#r-c-sc-science">self-compassion</a> and self-care.</p>`,
      qs: [{ id: "cd5", type: "mc", prompt: "Which model's defining feature is a low caseload per case manager?", options: ["Assertive community treatment", "Integrated case management", "Dual-recovery mutual support"], answer: 1, explain: "Integrated case management relies on small caseloads for intensive, consistent help." }] }
  ],
  related: ["d-t45-cooccur", "d-cod-self", "d-youth-cod", "a-t45-stages", "e-sui-signs"],
  sources: [S_COD, { cite: "Center for Substance Abuse Treatment. (2005; updated 2020). Substance Use Disorder Treatment for Persons With Co-Occurring Disorders. TIP 42. SAMHSA.", find: STORE }, { cite: "Ries, R. (1993). Clinical treatment matching models for dually diagnosed patients. Psychiatric Clinics of North America, 16(1), 167–175. (Source of the Four Quadrants Model, as cited.)", find: "Library databases" }],
  similar: [TIP(42, "Substance Use Disorder Treatment for Persons With Co-Occurring Disorders"), { name: "SAMHSA Integrated Treatment for Co-Occurring Disorders evidence-based practices KIT", where: STORE }, { name: "Faces & Voices of Recovery: guide to mutual-aid resources", where: "facesandvoicesofrecovery.org" }]
},
{
  id: "d-cod-self", theme: "D", cat: "worksheet", level: 1, ev: "practice", mins: 20, format: "Self-reflection",
  title: "My biopsychosocial picture",
  summary: "Look at your own wellbeing through the three lenses a co-occurring-disorders assessment uses (biological, psychological, social), plus strengths, culture and readiness to change.",
  adapted: { ...A_COD, note: "Built on the advisory's biopsychosocial factors and twelve-step assessment (p. 4); prompts are mine. A self-reflection, not an assessment." },
  sections: [
    { h: "Three lenses",
      body: `<p>Clinicians assessing co-occurring disorders look at biological, psychological and social factors together, because each can feed the others. Try it on your own life. Skip anything that feels too raw, and talk it through with someone you trust if it stirs things up.</p>`,
      qs: [{ id: "bp1", type: "text", prompt: "Biological: family history (mental health, substance use), health conditions, sleep, medications:" },
        { id: "bp2", type: "text", prompt: "Psychological: moods and worries, past diagnoses, how I cope, current stressors:" },
        { id: "bp3", type: "text", prompt: "Social: relationships and support, housing, work or study, money, access to care:" }] },
    { h: "Timeline",
      body: `<p>The core of a co-occurring assessment is a <b>timeline</b>: when mood or anxiety problems began, when substance use began or changed, and what happened around each. It helps show whether one fed the other.</p>`,
      qs: [{ id: "bp4", type: "log", prompt: "Timeline", fields: [{ k: "w", label: "When (age or year)", type: "text" }, { k: "m", label: "Mood, mental health", type: "textarea" }, { k: "s", label: "Substance use", type: "textarea" }, { k: "e", label: "What else was going on", type: "textarea" }] }] },
    { h: "Strengths, culture and readiness",
      body: `<p>Assessment also asks about strengths and supports, cultural and language needs, and stage of change. See <a href="#r-a-t45-stages">stages of change</a> and <a href="#r-d-t45-domains">thirteen recovery areas</a>.</p>`,
      qs: [{ id: "bp5", type: "text", prompt: "My strengths and supports:" },
        { id: "bp6", type: "text", prompt: "Cultural, faith or language needs that matter for any help I'd want:" },
        { id: "bp7", type: "choice", prompt: "Where am I about any change I'm considering?", options: ["Not thinking about it", "Thinking about it", "Preparing", "Doing it", "Keeping it going"] }] }
  ],
  related: ["d-cod-guide", "a-t45-stages", "d-t45-domains", "d-t45-story"],
  sources: [S_COD],
  similar: [TIP(42, "Substance Use Disorder Treatment for Persons With Co-Occurring Disorders")]
},

/* ================= Youth SED/SMI + substance use (PEP20-06-02-001) ================= */
{
  id: "d-youth-cod", theme: "D", cat: "academic", level: 3, ev: "moderate", mins: 25, format: "Interactive lecture",
  title: "Young people with serious mental illness and substance use: what the evidence supports",
  summary: "SAMHSA's evidence guide for youth and young adults: what SED and SMI mean, how common co-occurrence is, the role of trauma and adverse childhood experiences, three treatments rated as having moderate evidence (CBT, Multidimensional Family Therapy, medication), and how to keep young people engaged.",
  adapted: { ...G_YOUTH, note: "Chapters 1–3, paraphrased and condensed; chapter 4's programme examples and chapter 5's evaluation guidance are summarised briefly." },
  sections: [
    { h: "Terms and scale",
      body: `${FORPROS}<p><b>SED</b> (serious emotional disturbance, for youth) and <b>SMI</b> (serious mental illness, for adults) are not diagnoses: they are public-health umbrella terms for diagnosed conditions, such as major depression, bipolar disorder or PTSD, that <b>significantly impair functioning</b>. Substance use disorders sit outside the umbrella.</p>
<p>Mental health and substance problems often first appear in the teens, and both are easily mistaken for ordinary teenage angst. By late adolescence, over 75% have drunk alcohol and over 40% have tried an illicit drug. About 2% of 12–17-year-olds have both a major depressive episode and a substance use disorder; 3% of young adults have SMI with a substance use disorder. Teens with recent major depression were more than twice as likely to have used illicit drugs in the past year (33% vs 14%). Co-occurrence is far higher in juvenile justice (an estimated 62% have a mental disorder, and 61% of those also have a substance use disorder) and among homeless youth.</p>`,
      qs: [{ id: "yc1", type: "mc", prompt: "What makes a diagnosis count as SED or SMI?", options: ["It's on a special list of disorders", "It significantly impairs functioning", "It co-occurs with substance use"], answer: 1, explain: "SED/SMI are umbrella terms for diagnosed conditions that significantly impair functioning." }] },
    { h: "Risk, protection and trauma",
      body: `<p><b>Risk factors</b> precede and predict worse outcomes (genes, prenatal alcohol exposure, abuse, neglect, loss, community violence); <b>protective factors</b> make good outcomes likelier or soften risk (positive self-image, self-control, social competence). Some, like peer group or income, change over time.</p>
<p>More than two-thirds of US youth experience a traumatic event by 16. <b>Adverse childhood experiences</b> (ACEs: abuse, neglect, household substance use or mental illness, separation, a family member in prison), especially several of them, raise the risk of depression, substance use disorder and physical illness, <b>when not met with an understanding, trauma-aware response from adults</b>. Hence the guide's call for trauma-informed care: everyone in a service realises how widespread trauma is, recognises its signs, responds accordingly, and avoids re-traumatising clients and staff.</p>`,
      qs: [{ id: "yc2", type: "text", prompt: "The guide says ACEs do the most harm when not met with an understanding adult response. Who played that role for me, or who could I be that for?" }] },
    { h: "Three treatments with moderate evidence",
      body: `<p>The panel rated studies on design, baseline equivalence, missing data and measurement. Only randomised and strong quasi-experimental studies could earn moderate or high ratings. All three practices came out at <b>moderate evidence of causal impact</b>:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Practice</th><th>What it is</th><th>Findings</th></tr></thead><tbody>
<tr><td><b>CBT</b>, including integrated CBT (I-CBT)</td><td>Skills for emotions, negative thoughts and problem-solving; I-CBT treats both conditions in one flexible programme. Weekly, for 3–12 months</td><td>Five outpatient studies, ages 11–20, with PTSD, depression or suicidal thoughts: less cannabis and other substance use, less severe PTSD and depression. The one RCT (I-CBT) set the rating</td></tr>
<tr><td><b>Multidimensional Family Therapy</b> (MDFT)</td><td>Manualised family therapy working with the young person, parents, family relationships and outside influences. 3–6 months, 1–3 sessions a week</td><td>Fewer substance problems, less use in the past 30 days, fewer internalising symptoms. Effects in reviews are small, but larger for severe use with disruptive behaviour</td></tr>
<tr><td><b>Medication</b></td><td>FDA-approved drugs for the mental disorder (here fluoxetine or sertraline for depression or OCD), alongside CBT or MET/CBT</td><td>Depression improved; one RCT found less depression than therapy alone but <b>no extra drop in substance use</b>. Treating one condition doesn't treat the other</td></tr></tbody></table></div>
<p class="note small">Medication in youth needs close monitoring, including for clinical worsening and suicidal thoughts (antidepressants carry an FDA warning about this in young people). For opioid use disorder, buprenorphine is approved from 16, and methadone and naltrexone from 18.</p>`,
      qs: [{ id: "yc3", type: "mc", prompt: "In the reviewed trials, what did adding antidepressants to therapy improve?", options: ["Substance use", "Depression", "Both equally"], answer: 1, explain: "Depression improved; there was no additional reduction in substance use." },
        { id: "yc4", type: "mc", prompt: "What evidence rating did all three practices receive?", options: ["High", "Moderate", "Low"], answer: 1, explain: "CBT, MDFT and pharmacotherapy were each rated as moderate evidence of causal impact." }] },
    { h: "Making treatment work",
      body: `<p>The guide's implementation advice, condensed:</p><ul>
<li><b>Match</b> treatment to diagnosis, readiness to change, family factors and trauma. Attend to social needs (food, housing, transport, safety).</li>
<li><b>Adapt</b> for culture while keeping the core components: fidelity can be tracked as adherence, dose, quality of delivery, participant responsiveness and how distinct the components are.</li>
<li><b>Engage</b>: set goals together, tied to the young person's own aspirations, with small attainable steps; use <a href="#r-a-uw-guide">motivational interviewing</a>; build the alliance with client and family (the strongest predictor of staying in treatment); remove practical barriers such as transport and insurance.</li>
<li><b>Prevent relapse</b>: people with co-occurring disorders relapse more, and young people have fewer coping skills and more impulsivity, so put aftercare, case management, family support and recovery resources in place <b>before</b> treatment ends.</li></ul>
<p>Chapter 4 profiles programmes such as Bradley Hospital's intensive outpatient Co-occurring Disorders Program (ages 13–18). The guide notes that these programmes haven't been rigorously evaluated and are offered only as examples.</p>`,
      qs: [{ id: "yc5", type: "text", prompt: "Which of these engagement ideas would have mattered most to me at 16? Why?" }] }
  ],
  related: ["d-cod-guide", "d-teen-sud", "e-sui-signs", "a-uw-guide"],
  sources: [S_YOUTH, { cite: "Esposito-Smythers, C., Spirito, A., Kahler, C. W., Hunt, J., & Monti, P. (2011). Treatment of co-occurring substance abuse and suicidality among adolescents: A randomized trial. Journal of Consulting and Clinical Psychology, 79(6), 728–739. (The I-CBT trial behind the CBT rating.)", find: "Library databases" }, { cite: "Felitti, V. J., et al. (1998). Relationship of childhood abuse and household dysfunction to many of the leading causes of death in adults: The Adverse Childhood Experiences (ACE) Study. American Journal of Preventive Medicine, 14(4), 245–258.", find: "Library databases" }],
  similar: [{ name: "SAMHSA Evidence-Based Resource Guide: First-Episode Psychosis and Co-Occurring Substance Use Disorders", where: STORE }, { name: "Partnership to End Addiction (formerly Partnership for Drug-Free Kids): resources and support for parents", where: "drugfree.org" }, TIP(31, "Screening and Assessing Adolescents for Substance Use Disorders")]
},

/* ================= Employment (PEP21-PL-Guide-6) ================= */
{
  id: "d-work-guide", theme: "D", cat: "academic", level: 2, ev: "moderate", mins: 20, format: "Interactive lecture",
  title: "Work and recovery: what helps people with substance use disorders find and keep jobs",
  summary: "Why work matters to recovery, the barriers people face, the evidence for Individual Placement and Support and the Therapeutic Workplace, and the programme elements and policies that make employment support work.",
  adapted: { ...G_WORK, note: "Chapters 1–4, paraphrased and condensed." },
  sections: [
    { h: "Why work matters",
      body: `<p>People at every stage of recovery name work as a top priority, and most can and want to work. Compared with unemployed people, employed people with substance use disorders show lower rates of return to use, more abstinence, less crime, fewer parole violations, better quality of life and smoother returns home from residential treatment. People employed during treatment are more likely to complete it. <b>Even volunteer work</b> is linked to reduced use. (These are associations: people who can work may also differ in other ways.)</p>
<dl class="defs"><dt>Recovery</dt><dd>SAMHSA: "a process of change through which individuals improve their health and wellness, live self-directed lives, and strive to reach their full potential."</dd>
<dt>Supported employment</dt><dd>Help to get and keep competitive jobs chosen by the worker, with ongoing individual support.</dd>
<dt>Abstinence-enforced employment</dt><dd>Programmes where access to work depends on passing drug tests; abstinence comes first, the job second.</dd></dl>
<p><b>Barriers:</b> fewer job skills or less education, a patchy work history, interpersonal or motivation difficulties, no transport or childcare, missing ID (birth certificate, driver's licence), continued use, a criminal record, employers' misunderstanding of addiction, and clashes between work and probation or treatment schedules.</p>`,
      qs: [{ id: "wk1", type: "checks", prompt: "Which outcomes go with employment in recovery, according to the guide?", options: ["Lower rates of return to use", "Less criminal activity", "Better treatment completion", "Guaranteed abstinence"] }] },
    { h: "The evidence: IPS and the Therapeutic Workplace",
      body: `<p>Of 239 articles reviewed (2004 onward), seven studies of two programmes met the bar (at least quasi-experimental, with a comparison group). All showed positive effects.</p>
<p><b>Individual Placement and Support (IPS)</b> is supported employment built on eight principles. (Not listed in the guide; from the IPS Employment Center: competitive jobs as the goal; anyone who wants to work is eligible; integration with treatment; the person's preferences guide the search; personalised benefits counselling; rapid job search; employment staff build relationships with employers; support without time limits.)</p>
<div class="scroll"><table class="stack"><thead><tr><th>Study</th><th>Result</th></tr></thead><tbody>
<tr><td>Homeless veterans, 9 VA sites (IPS 321 vs historical comparison 308)</td><td>8.4 vs 7.3 days a month in competitive work; no difference for "any" work</td></tr>
<tr><td>Dual disorders, pooled from 4 RCTs (47 vs 59)</td><td>60% vs 24% got a competitive job; 47% vs 10% ever worked 20+ hours a week; mean wages $3,050 vs $807 over 18 months</td></tr>
<tr><td>Methadone patients, pilot RCT (22 vs 23)</td><td>50% vs 4% employed at 6 months (small; one counsellor; waitlist may have delayed job-seeking)</td></tr>
<tr><td>Formerly incarcerated veterans, modified IPS (49 vs 39)</td><td>46% vs 21% employed at 6 months; nearly double the wages</td></tr></tbody></table></div>
<p><b>The Therapeutic Workplace</b> employs people as data-entry operators and makes access to work and pay depend on drug-free urine tests. In three RCTs it raised abstinence while the contingency was in place (e.g. 83% vs 54% cocaine-negative tests over 12 months), but gains faded after it stopped, and it <b>did not improve competitive employment</b>. The authors suggest building such contingencies into ordinary workplaces.</p>`,
      qs: [{ id: "wk2", type: "mc", prompt: "In the pooled dual-disorder trials, what share of IPS participants got a competitive job, against the comparison group?", options: ["60% vs 24%", "24% vs 10%", "46% vs 21%"], answer: 0, explain: "60% of IPS participants obtained a competitive job versus 24% in the comparison condition." },
        { id: "wk3", type: "mc", prompt: "What was the main limitation of the Therapeutic Workplace?", options: ["It didn't raise abstinence at all", "Its benefits faded once contingencies ended, and it didn't improve outside employment", "It was too expensive to study"], answer: 1, explain: "Abstinence rose during the intervention but faded after; competitive employment wasn't affected." }] },
    { h: "What makes programmes work",
      body: `<dl class="defs"><dt>Service integration</dt><dd>Employment staff on the same team as clinicians, case managers and nurses, ideally in the same building, meeting weekly. A job can then be fitted around what matters most, such as time with one's children.</dd>
<dt>Long-term, individual support</dt><dd>On or off the job. Anticipate known problems (for example, wake-up calls for someone once fired for lateness), help with recurrence, tasks, transport, conflicts and skills, and widen the person's support network.</dd>
<dt>Working with employers</dt><dd>Helping them recognise and respond to signs of recurrence, and showing that time off for treatment costs less than rehiring.</dd>
<dt>Addressing criminal records</dt><dd>Expungement specialists; links with drug and mental health courts; knowing what a background check shows; finding employers for whom a felony isn't disqualifying; practising how to explain the past.</dd></dl>
<p><b>Policies:</b> recovery-friendly workplaces (e.g. New Hampshire's initiative); peer recovery specialist jobs; second-chance businesses run by people in recovery; "Ban the Box" fair-chance hiring (35 states for public jobs by 2020, though some versions may have unintended discriminatory effects). Under Title VII, US employers generally cannot refuse a job over an arrest without conviction, or over a conviction without business necessity.</p>`,
      qs: [{ id: "wk4", type: "text", prompt: "Which of these elements would matter most to someone I know, or to me? Why?" }] },
    { h: "Gaps in the evidence",
      body: `<p>Most studies follow people for two years or less, short against a lifelong recovery. Populations and programmes vary widely, so it's hard to say what works for whom. Peer recovery support is widely used but hasn't been tested on its own. The CRAFT apprenticeship programme for justice-involved youth (construction training and job placement) looked promising in one RCT and needs more study.</p>`,
      qs: [{ id: "wk5", type: "mc", prompt: "Why does the guide say peer support needs more research?", options: ["It has been shown not to work", "Its effects haven't been separated from other services", "It's too new to have been tried"], answer: 1, explain: "Studies haven't isolated peer support's own contribution from other peer-based services." }] }
  ],
  related: ["d-work-plan", "d-t45-domains", "d-cod-guide", "f-rs5-decisions"],
  sources: [S_WORK, { cite: "Mueser, K. T., Campbell, K., & Drake, R. E. (2011). The effectiveness of supported employment in people with dual disorders. Journal of Dual Diagnosis, 7(1–2), 90–102.", find: "Library databases" }, { cite: "DeFulio, A., & Silverman, K. (2011). Employment-based abstinence reinforcement as a maintenance intervention for the treatment of cocaine dependence: Post-intervention outcomes. Addiction, 106(5), 960–967.", find: "Library databases" }],
  similar: [{ name: "IPS Employment Center: the eight principles, fidelity scale and worksheets", where: "ipsworks.org" }, TIP(38, "Integrating Substance Abuse Treatment and Vocational Services"), { name: "Recovery Friendly Workplace initiatives (e.g. New Hampshire)", where: "recoveryfriendlyworkplace.com" }]
},
{
  id: "d-work-plan", theme: "D", cat: "worksheet", level: 1, ev: "practice", mins: 25, format: "Therapy worksheet",
  title: "My work and recovery plan: barriers, supports, disclosure and explaining the past",
  summary: "Take stock of what stands between you and the work you want, plan supports, weigh whether to tell an employer about recovery, and draft how you'd explain gaps or a record.",
  adapted: { ...G_WORK, note: "Built on the guide's barriers, needs assessment, disclosure and criminal-justice strategies (pp. 11, 19–24); prompts are mine." },
  sections: [
    { h: "Where I am",
      body: `<p>The guide's needs assessment starts with work history, interest in working, treatment requirements, and practical needs. Work needn't be paid to help: volunteering counts too.</p>`,
      qs: [{ id: "wp1", type: "text", prompt: "The work (paid, volunteer or study) I want, and why it matters to my recovery:" },
        { id: "wp2", type: "checks", prompt: "Barriers I face:", options: ["Skills or education", "Gaps in work history", "Getting along with people at work", "Motivation", "Transport", "Childcare", "Missing ID documents", "Continued use or risk of return to use", "A criminal record", "Schedule clashes with treatment or probation", "Housing", "Health"] },
        { id: "wp3", type: "log", prompt: "Plan for each barrier", fields: [{ k: "b", label: "Barrier", type: "text" }, { k: "s", label: "What or who could help", type: "textarea" }, { k: "n", label: "First step", type: "text" }] }] },
    { h: "Protecting recovery at work",
      body: `<p>The guide recommends planning for triggers at work before they arise. Think of stress, pay day, after-work drinking cultures and shift patterns. See <a href="#r-e-cravings">coping with cravings</a> and <a href="#r-d-hr-plan">harm-reduction planning</a>.</p>`,
      qs: [{ id: "wp4", type: "text", prompt: "Work situations that could put my recovery at risk, and how I'll handle each:" },
        { id: "wp5", type: "text", prompt: "People who could support me in work (counsellor, sponsor, family, a colleague):" }] },
    { h: "To tell or not to tell",
      body: `<p>Disclosing recovery to an employer is <b>your choice</b>. Telling them can bring on-the-job support and, in the US, protection under Title I of the Americans with Disabilities Act for people in recovery who aren't currently using illegal drugs. Not telling avoids stigma; support can still be given off the job.</p>`,
      qs: [{ id: "wp6", type: "log", prompt: "Weighing disclosure", fields: [{ k: "o", label: "Option", type: "choice", options: ["Tell my employer", "Tell one trusted person at work", "Don't tell"] }, { k: "p", label: "Pros", type: "textarea" }, { k: "c", label: "Cons", type: "textarea" }] }] },
    { h: "Explaining gaps or a record",
      body: `<p>For people with a criminal history, the guide's advice is: meet employers face to face where possible; practise what you'll say; consider a short disclosure letter with applications; be upfront; take responsibility and explain how your life has changed; and say why you'd be a good employee. Find out what a background check will show, and whether you could get old records sealed or expunged. The same structure works for explaining gaps in work history.</p>`,
      qs: [{ id: "wp7", type: "text", prompt: "My short, honest explanation: what happened, the responsibility I take, what's different now, and what I offer:" },
        { id: "wp8", type: "line", prompt: "One step this week (e.g. get my ID, ask about expungement, contact an IPS or vocational programme):" }] }
  ],
  related: ["d-work-guide", "d-t45-domains", "e-cravings", "c-rs4-no"],
  sources: [S_WORK, { cite: "IPS Learning Community Expert Employment Specialist Project. (2010). Nobody would hire me if they knew: A worksheet for people who want to find good jobs in spite of a criminal history. (Cited in the guide.)", find: "ipsworks.org" }],
  similar: [{ name: "IPS Employment Center: tips for people with criminal histories", where: "ipsworks.org" }, { name: "National H.I.R.E. Network (now part of the Legal Action Center)", where: "lac.org" }, { name: "CareerOneStop: reentry and job-seeking resources (US Dept. of Labor)", where: "careeronestop.org" }]
}
);

/* Point existing resources at these. */
for (const [id, add] of [["e-crisis-kit", ["e-sui-plan", "e-sui-signs"]], ["d-t45-cooccur", ["d-cod-guide", "d-cod-self"]], ["a-t45-stages", ["d-cod-guide"]], ["d-t45-domains", ["d-work-plan", "d-cod-self"]], ["a-oars-open", ["d-teen-sud"]], ["f-tombstone", ["e-sui-plan"]], ["e-tipp", ["e-sui-plan"]]]) { const r = window.LIB.find(x => x.id === id); if (r) r.related = [...new Set([...(r.related || []), ...add])]; }
}
