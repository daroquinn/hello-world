/* Library, part 10: resources drawn from SAMHSA's TIP 45, "Detoxification and Substance Abuse Treatment"
   (Center for Substance Abuse Treatment, 2006; revised through 2015). The TIP is in the public domain; it is
   condensed and paraphrased here, with figure and page numbers. It was written for clinicians: nothing here is
   a self-detox plan, and medication doses are left out on purpose. Claims marked "from memory" need checking. */
window.LIB = window.LIB || [];
{
const TIP = { title: "TIP 45: Detoxification and Substance Abuse Treatment", by: "Center for Substance Abuse Treatment, SAMHSA (consensus panel chaired by Norman S. Miller, MD)", year: "2006; revised 2015", where: "the SAMHSA Store, store.samhsa.gov (public domain)" };
const T45 = { cite: "Center for Substance Abuse Treatment. (2006, revised 2015). Detoxification and Substance Abuse Treatment. Treatment Improvement Protocol (TIP) Series, No. 45. HHS Publication No. (SMA) 15-4131. Rockville, MD: Substance Abuse and Mental Health Services Administration.", find: "SAMHSA Store (store.samhsa.gov, search \"TIP 45\"); public domain. Your uploaded PDF." };
const DSM5 = { cite: "American Psychiatric Association. (2013). Diagnostic and Statistical Manual of Mental Disorders (5th ed.).", find: "Libraries. (Replaced the DSM-IV-TR terms the TIP uses; noted from memory.)" };
const SAFE = `<p class="note small"><b>Read this first.</b> This is for understanding, not a plan to withdraw on your own. Stopping alcohol, benzodiazepines or other sedatives (including GHB) after heavy, regular use can cause seizures or delirium and can kill; it should be done with medical help. In the US: emergencies 911; SAMHSA's free, 24/7 treatment helpline 1-800-662-4357; thoughts of suicide, call or text 988.</p>`;
const DATED = `<p class="note small">TIP 45 dates from 2006 (revised to 2015) and uses DSM-IV-TR terms: "abuse" and "dependence". DSM-5 (2013) folded both into one diagnosis, <i>substance use disorder</i>, rated mild to severe, and today's services usually say "withdrawal management" rather than "detox". Some medication and policy details have changed since (from memory). The principles below have held up well.</p>`;
const SIM = [{ name: "Other TIPs (35 on motivation, 42 on co-occurring disorders, 63 on opioid use disorder medications)", where: "SAMHSA Store, store.samhsa.gov" }, { name: "Find treatment", where: "FindTreatment.gov (SAMHSA's locator)" }];

window.LIB.push(

/* ---------- Reading map ---------- */
{
  id: "d-t45-map", theme: "D", cat: "academic", level: 2, ev: "foundational", mins: 15, format: "Reading map",
  title: "Reading map: TIP 45, detoxification and substance use treatment",
  summary: "What a TIP is, who TIP 45 was written for, a chapter-by-chapter map linked to the exercises drawn from it, and what has changed since it was written.",
  adapted: { ...TIP, note: "All 257 pages read in outline; chapters 1–5 and appendices B–C in detail. Chapter 6 (financing) and the bibliography are summarised only." },
  sections: [
    { h: "What a TIP is",
      body: `${DATED}<p>Treatment Improvement Protocols are best-practice guides from SAMHSA's Center for Substance Abuse Treatment. Each is written by a <b>consensus panel</b> of clinicians, researchers and administrators. The TIP says plainly how to read it: where research supports a practice, a citation is given; <b>where no citation is given, the advice rests on the panel's clinical experience</b>. So treat uncited statements as expert opinion, not settled evidence.</p>
<p>TIP 45 revises TIP 19 (1995). Its audience is counsellors, doctors, nurses, programme managers, insurers and policymakers, not people using substances, so it is frank about medical detail. It is in the public domain: SAMHSA allows free copying, with credit.</p>`,
      qs: [{ id: "tm1", type: "mc", prompt: "A TIP 45 statement has no citation. What does it rest on?", options: ["A randomised trial", "The consensus panel's clinical knowledge and experience", "SAMHSA policy"], answer: 1, explain: "The TIP's own note: when no citation is provided, the information comes from the panel's collective clinical experience." }] },
    { h: "The map",
      body: `<dl class="defs">
<dt>Executive summary</dt><dd>The whole argument in six pages: detox is not treatment; it should lead into treatment; placement should match need. Folded into <a href="#r-d-t45-detox~p1">detox is not treatment</a>.</dd>
<dt>Chapter 1: concepts and definitions</dt><dd>History, the three parts of detox, eight guiding principles. See <a href="#r-d-t45-detox">what detox is, and what it isn't</a>: <a href="#r-d-t45-detox~p0">history</a>, <a href="#r-d-t45-detox~p1">the three parts of detox</a>, <a href="#r-d-t45-detox~p2">eight principles</a>.</dd>
<dt>Chapter 2: settings and levels of care</dt><dd>The five ASAM detox levels; when inpatient is safer. See <a href="#r-d-t45-detox~p4">choosing the setting</a>, and <a href="#r-d-t45-detox~p3">the revolving door</a> on why so few go on to treatment.</dd>
<dt>Chapter 3: psychosocial and biomedical issues</dt><dd>Warning signs, de-escalation, culture, stages of change, the therapeutic alliance, linking to treatment. See <a href="#r-d-t45-warning">warning signs</a>, <a href="#r-a-t45-stages">stages of change</a>, <a href="#r-a-t45-helper">finding a helper</a>, <a href="#r-d-t45-story">your own story</a> and <a href="#r-d-t45-domains">thirteen areas</a>.</dd>
<dt>Chapter 4: withdrawal from specific substances</dt><dd>The longest chapter. See <a href="#r-d-t45-depressants">alcohol, sedatives and opioids</a>, <a href="#r-d-t45-other">stimulants, cannabis and other drugs</a>, <a href="#r-d-t45-table">the at-a-glance table</a>, <a href="#r-d-t45-nicotine">nicotine</a> and <a href="#r-e-t45-comfort">comfort basics</a>.</dd>
<dt>Chapter 5: co-occurring medical and psychiatric conditions</dt><dd>See <a href="#r-d-t45-cooccur">mental health and substance use together</a>: <a href="#r-d-t45-cooccur~p0">waiting before diagnosing</a>, <a href="#r-d-t45-cooccur~p1">medication</a>, <a href="#r-d-t45-cooccur~p2">treating both together</a>. The medical half (liver, heart, blood, lungs, nerves, infections) is clinician reference and is only <a href="#r-d-t45-cooccur~p3">outlined there</a>.</dd>
<dt>Chapter 6: financing and organisation</dt><dd>For programme managers: funding mixes, managed care, "unbundling" (paying for detox separately from the treatment that should follow it). Not adapted here; read it in the original.</dd>
<dt>Appendix B</dt><dd>A one-page table of intoxication and withdrawal by drug; folded into <a href="#r-d-t45-table">the at-a-glance table</a>.</dd>
<dt>Appendix C</dt><dd>A catalogue of screening tools (AUDIT, CAGE, the Brief MAST, the Addiction Severity Index, SOCRATES, URICA and others), with who they suit and whether they're free. It lists the tools; it doesn't reproduce their questions. For screens you can use on yourself, see <a href="#r-d-t45-nicotine">the nicotine self-check</a>.</dd></dl>
<p class="small">The original is free from the <a href="https://store.samhsa.gov" target="_blank" rel="noopener">SAMHSA Store</a> (search "TIP 45"); it's in the public domain.</p>`,
      qs: [{ id: "tm2", type: "checks", prompt: "Parts I want to read in the original:", options: ["Executive summary", "Chapter 1", "Chapter 2", "Chapter 3", "Chapter 4", "Chapter 5", "Chapter 6", "Appendix B", "Appendix C"] }] },
    { h: "What has changed since",
      body: `<ul><li><b>Language.</b> "Substance abuse" and "abuser" have given way to "substance use disorder" and person-first language; the TIP itself calls them "patients".</li>
<li><b>Diagnosis.</b> DSM-5 merged abuse and dependence, and added cannabis withdrawal, which the TIP says was not yet in the DSM (from memory).</li>
<li><b>Opioids.</b> Since 2006, fentanyl has changed the overdose picture, naloxone has become widely available without a prescription, and buprenorphine prescribing rules were loosened (from memory). The TIP's warning that tolerance drops after detox, raising overdose risk, matters more than ever.</li>
<li><b>Alcohol withdrawal.</b> Newer guidance exists, such as ASAM's 2020 guideline on alcohol withdrawal management (from memory).</li></ul>
<p>Use the rescan panel below with the PDF to check these notes and the summaries in the linked resources.</p>`,
      qs: [{ id: "tm3", type: "text", prompt: "Why I'm reading this TIP, and what I want from it:" }] }
  ],
  related: ["d-t45-detox", "d-t45-warning", "d-t45-depressants", "d-t45-other", "a-t45-stages"],
  sources: [T45, DSM5],
  similar: SIM
},

/* ---------- Reading guide: chapters 1–2 ---------- */
{
  id: "d-t45-detox", theme: "D", cat: "academic", level: 2, ev: "moderate", mins: 20, format: "Reading guide",
  title: "Reading guide: what detox is, and what it isn't (TIP 45, chapters 1–2)",
  summary: "Detox manages intoxication and withdrawal; it is not treatment. The three parts of detox, the panel's eight principles, why so few people go on to treatment, and how the setting is chosen.",
  adapted: { ...TIP, note: "Chapters 1–2, the executive summary and Figures 1-1, 1-2 and 2-1, condensed." },
  sections: [
    { h: "From drunk tanks to a compassionate science",
      body: `${DATED}<p>Before the 1970s, public drunkenness was a crime and people went through withdrawal in jail cells with little medical help. Two shifts changed this: the American Medical Association called alcoholism a disease in 1958, and a 1971 model state law recommended treatment rather than prosecution. Two styles of detox grew up: a <b>medical model</b> (doctors, nurses, medication) and a <b>social model</b> (no routine medication; a supportive, non-hospital setting). Today most programmes mix the two. The TIP's phrase for where the field has arrived is "a compassionate science".</p>`,
      qs: [{ id: "dx1", type: "mc", prompt: "What does the \"social model\" of detox rely on?", options: ["Medication given by nurses", "A supportive, non-hospital environment rather than routine medication", "Jail supervision"], answer: 1, explain: "The social model rejects routine medication and medical care, relying on a supportive setting; most programmes now blend both models." }] },
    { h: "Detox is not treatment",
      body: `<p>The TIP defines detoxification as a set of interventions to <b>manage acute intoxication and withdrawal</b>, aimed at minimising physical harm. Treatment, by contrast, is ongoing: assessing risks and triggers, building relapse prevention, medical and psychiatric care, and aiming at better functioning over time. In the panel's words, detox "is not designed to resolve the long-standing psychological, social, and behavioral problems" behind substance use (quoting the Washington Circle Group).</p>
<p>Detox has <b>three essential parts</b>, and a process missing any of them is "incomplete and inadequate":</p>
<ol><li><b>Evaluation</b>: testing for substances, screening for other conditions, and assessing the person's situation to plan what comes next.</li>
<li><b>Stabilisation</b>: helping the person through intoxication and withdrawal to a medically stable, substance-free state, with or without medication, and explaining what treatment will involve.</li>
<li><b>Fostering entry into treatment</b>: preparing the person to follow through, sometimes with a voluntary, non-binding written agreement.</li></ol>
<p>All three should be done with compassion: the person "need[s] to know that someone cares about them, respects them as individuals, and has hope for their future".</p>`,
      qs: [{ id: "dx2", type: "mc", prompt: "Which is NOT one of the TIP's three parts of detox?", options: ["Evaluation", "Stabilisation", "Long-term relapse prevention", "Fostering entry into treatment"], answer: 2, explain: "Relapse prevention belongs to treatment, which detox should lead into." },
        { id: "dx3", type: "grid", prompt: "Match each term (Figure 1-1, DSM-IV-TR) to its meaning.", rows: ["Intoxication", "Withdrawal", "Dependence", "Abuse"], cols: ["Problems from repeated use, without the full dependence pattern", "Tolerance, withdrawal and compulsive use despite problems", "A reversible syndrome from recent use", "Symptoms after stopping or cutting down heavy, prolonged use"], answers: [2, 3, 1, 0], explain: "DSM-5 later merged abuse and dependence into substance use disorder." }] },
    { h: "Eight guiding principles",
      body: `<p>Figure 1-2, condensed:</p><ol>
<li>Detox is one part of a continuum of care, not treatment in itself.</li>
<li>It has three parts (above), and all three are needed.</li>
<li>It can happen in many settings and at different intensities; placement should fit the person's needs.</li>
<li>Whatever the setting, people should get all three parts.</li>
<li>Everyone should get care of the same quality and be connected to treatment afterwards: "no wrong door to treatment".</li>
<li>Insurance that covers the whole process is cost-effective; cutting it short leads to unattended withdrawal and higher costs later.</li>
<li>Services must be culturally competent, and staff trained to make them so.</li>
<li>Success is measured partly by whether the person enters, stays in and follows through with treatment.</li></ol>`,
      qs: [{ id: "dx4", type: "text", prompt: "Which principle surprised me, or matches something I've seen?" }] },
    { h: "The revolving door",
      body: `<p>The TIP's main worry is people cycling through detox without going on to treatment. Figures it cites (Mark et al., 2002): at least 300,000 people a year were detoxed in US general hospitals, but only about <b>one in five</b> of those discharged got substance use treatment during that stay, and only <b>15 percent</b> of people detoxed through an emergency room went on to any treatment. Continuing care, by contrast, is linked to better abstinence and fewer readmissions. Linking detox to treatment reduces repeated withdrawals and saves money.</p>`,
      qs: [{ id: "dx5", type: "mc", prompt: "Of people admitted for detox through an emergency room, roughly how many went on to treatment?", options: ["15 percent", "50 percent", "80 percent"], answer: 0, explain: "Only about 15 percent, which is why the TIP stresses linkage." }] },
    { h: "Choosing the setting",
      body: `<p>The TIP uses the American Society of Addiction Medicine's five detox levels (from its Patient Placement Criteria, 2001): <b>I-D</b> outpatient without extended on-site monitoring; <b>II-D</b> outpatient with extended monitoring; <b>III.2-D</b> clinically managed residential; <b>III.7-D</b> medically monitored inpatient; <b>IV-D</b> medically managed intensive inpatient (hospital). For alcohol, sedative and opioid withdrawal, the panel prefers 24-hour medical care where possible, for safety and humane reasons. Placement also weighs six dimensions: withdrawal risk, medical conditions, emotional and cognitive conditions, readiness to change, relapse potential, and the recovery environment.</p>
<p>Figure 2-1 lists what tips the balance toward inpatient care:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Consideration</th><th>What it suggests</th></tr></thead><tbody>
<tr><td>Can get to a clinic every day</td><td>Needed for outpatient detox</td></tr>
<tr><td>Past delirium tremens or withdrawal seizures</td><td>Argues against outpatient: they're likely to recur</td></tr>
<tr><td>Can't give informed consent</td><td>Inpatient (protective setting)</td></tr>
<tr><td>Suicidal, homicidal or psychotic</td><td>Inpatient</td></tr>
<tr><td>Unable or unwilling to follow recommendations</td><td>Inpatient</td></tr>
<tr><td>Unstable medical conditions (e.g. diabetes, high blood pressure, pregnancy)</td><td>Relatively strong reasons against outpatient</td></tr>
<tr><td>A supportive person to help</td><td>Not essential for outpatient, but advisable</td></tr></tbody></table></div>`,
      qs: [{ id: "dx6", type: "mc", prompt: "Someone has had a withdrawal seizure before. What does Figure 2-1 suggest?", options: ["Outpatient detox is ideal", "Outpatient detox is generally contraindicated, because seizures tend to recur", "No detox is needed"], answer: 1, explain: "A history of delirium tremens or withdrawal seizures argues against outpatient detox." }] }
  ],
  related: ["d-t45-map", "d-t45-warning", "d-t45-depressants", "a-t45-helper"],
  sources: [T45, { cite: "American Society of Addiction Medicine. (2001). Patient Placement Criteria for the Treatment of Substance-Related Disorders (2nd ed., revised). (As cited in TIP 45; ASAM has since published a 3rd edition, 2013, and a 4th, 2023, from memory.)", find: "asam.org" }, DSM5],
  similar: SIM
},

/* ---------- Reference: warning signs ---------- */
{
  id: "d-t45-warning", theme: "D", cat: "reference", level: 1, ev: "moderate", mins: 10, format: "Reference sheet",
  title: "Withdrawal warning signs: when to get medical help now",
  summary: "The signs TIP 45 says need immediate medical attention, which withdrawals can be dangerous, who's at higher risk, the overdose risk after detox, and how to calm a tense moment.",
  adapted: { ...TIP, note: "Figures 3-2 and 3-3 and safety points from chapters 3–4, in plain language." },
  sections: [
    { h: "Signs that need medical attention now",
      body: `${SAFE}<p>Figure 3-2 lists signs that someone in withdrawal needs <b>immediate medical attention</b>:</p><ul>
<li>A change in mental state: confusion, not making sense, unusually drowsy or hard to wake</li>
<li>Rising anxiety or panic</li><li>Hallucinations: seeing, hearing or feeling things that aren't there</li><li>A seizure</li>
<li>A temperature above 100.4°F (38°C)</li><li>Big rises or falls in blood pressure or heart rate</li><li>Not being able to sleep</li><li>Stomach pain</li><li>Vomiting blood, or black or bloody stools</li>
<li>Pupils that react oddly to light</li><li>Very jumpy reflexes or a rhythmic jerking of the foot (signs of an irritable nervous system and possible seizures)</li></ul>`,
      qs: [{ id: "ws1", type: "checks", prompt: "Signs I'd want to remember (tick to fix them in mind):", options: ["Confusion or hard to wake", "Hallucinations", "Seizure", "Fever over 100.4°F", "Racing heart", "Vomiting blood or black stools", "Rising panic"] }] },
    { h: "Which withdrawals can be dangerous",
      body: `<ul><li><b>Alcohol</b>: can cause seizures and delirium tremens (DTs), which can be fatal. Usually starts 6–24 hours after the last drink.</li>
<li><b>Benzodiazepines and other sedatives</b>: similar dangers; seizures can come without earlier warning signs. The TIP: always taper rather than stop abruptly (unless used only for a few days), and not without medical supervision.</li>
<li><b>GHB</b>: delirium can start within an hour and may be life-threatening.</li>
<li><b>Opioids</b>: miserable but usually not life-threatening in itself. Vomiting and diarrhoea can dehydrate, and the strain can worsen heart disease.</li>
<li><b>Stimulants</b> (cocaine, methamphetamine): rarely physically dangerous, but the crash can bring deep depression and <b>suicidal thoughts</b>, especially after methamphetamine.</li>
<li><b>Cannabis, nicotine, inhalants</b>: uncomfortable, with no major medical complications of withdrawal itself.</li></ul>
<p><b>Higher risk</b> (chapter 4): previous severe withdrawals, seizures or DTs; several past withdrawals, with each one worse than the last (the "kindling" effect; three or four is a significant number); older age; poor health or nutrition; other medical or psychiatric conditions. These people aren't good candidates for non-medical detox.</p>`,
      qs: [{ id: "ws2", type: "mc", prompt: "Which pair can have life-threatening withdrawal?", options: ["Cannabis and nicotine", "Alcohol and benzodiazepines", "Opioids and cannabis"], answer: 1, explain: "Alcohol and sedative withdrawal can cause seizures and delirium; opioid withdrawal is usually not life-threatening in itself." },
        { id: "ws3", type: "mc", prompt: "What is \"kindling\"?", options: ["Withdrawals tending to get worse with each repeat", "Cravings set off by cues", "Mixing two drugs"], answer: 0, explain: "Each withdrawal can make the next one more severe, which is why history matters so much." }] },
    { h: "After detox: lower tolerance, higher overdose risk",
      body: `<p>The TIP warns that people who go from opioid dependence to a drug-free state "are at greater risk of overdose upon relapse": the body loses its tolerance, but the old dose feels normal. With today's fentanyl-contaminated supply (from memory) this matters more than ever. Harm reduction steps: carry naloxone and tell someone where it is; don't use alone; start much lower than before; avoid mixing with alcohol or sedatives. See the <a href="#r-d-hr-plan">harm reduction wellness plan</a>.</p>`,
      qs: [{ id: "ws4", type: "mc", prompt: "Why is overdose risk higher just after opioid detox?", options: ["Detox medications interact with opioids", "Tolerance has dropped, so a former dose can now be too much", "Withdrawal makes the heart weaker"], answer: 1, explain: "Lost tolerance is the main reason; naloxone and not using alone help." }] },
    { h: "If someone you're with is agitated",
      body: `<p>Figure 3-3 is written for staff, but most of it works for anyone trying to calm a tense moment:</p><ul>
<li>Speak softly. Move away from noise and distractions.</li>
<li>Reassure; avoid confrontation, judgement or an angry tone.</li>
<li>Bring in someone the person trusts. Separate them from people egging them on.</li>
<li>Know your own limits and respect them. Make sure neither of you has your exit blocked.</li>
<li>Have a plan for getting help if things escalate.</li></ul>`,
      qs: [{ id: "ws5", type: "line", prompt: "Who I'd call if someone near me showed these signs:" }, { id: "ws6", type: "line", prompt: "Nearest emergency department or urgent care:" }] }
  ],
  related: ["d-t45-table", "d-t45-depressants", "d-hr-plan", "e-crisis-kit"],
  sources: [T45],
  similar: [{ name: "Naloxone and overdose response", where: "Local harm reduction programmes and health departments; your pharmacy" }, ...SIM]
},

/* ---------- Reading guide: alcohol, sedatives, opioids ---------- */
{
  id: "d-t45-depressants", theme: "D", cat: "academic", level: 3, ev: "moderate", mins: 25, format: "Reading guide",
  title: "Reading guide: withdrawal from alcohol, sedatives and opioids (TIP 45, chapter 4)",
  summary: "How alcohol intoxication and withdrawal unfold, why alcohol and sedative withdrawal can be dangerous, what opioid withdrawal is like and how long it lasts, and the TIP's view of detox without medication.",
  adapted: { ...TIP, note: "Chapter 4 (alcohol, opioids, benzodiazepines and other sedative-hypnotics), Figures 4-2 and 4-4. Medication protocols and doses are left out on purpose." },
  sections: [
    { h: "Alcohol intoxication",
      body: `${SAFE}<p>Figure 4-2 links blood alcohol level to what you'd see, with a big caveat: tolerance changes everything, and heavy drinkers may show little at levels that would floor someone else.</p>
<div class="scroll"><table class="stack"><thead><tr><th>Blood alcohol (mg per 100 ml)</th><th>Typical picture</th></tr></thead><tbody>
<tr><td>20–100</td><td>Mood and behaviour changes, reduced coordination, unsafe to drive</td></tr>
<tr><td>101–200</td><td>Slurred speech, trouble walking, impaired thinking and judgement</td></tr>
<tr><td>201–300</td><td>Marked impairment, blackouts, nausea and vomiting</td></tr>
<tr><td>301–400</td><td>Falling body temperature and blood pressure, excessive sleepiness, amnesia</td></tr>
<tr><td>401–800</td><td>Coma; dangerously slow breathing and pulse; death</td></tr></tbody></table></div>
<p>The body clears roughly 10–30 mg per 100 ml an hour, so care for severe intoxication means protecting breathing and circulation until levels fall. Vomiting while sedated risks choking. For agitation, the TIP prefers calm human support to extra medication.</p>`,
      qs: [{ id: "dp1", type: "mc", prompt: "Why can't you read someone's state straight off their blood alcohol level?", options: ["Tests are unreliable", "Tolerance: regular heavy drinkers may show much less at the same level", "Alcohol levels don't change"], answer: 1, explain: "The figure is a rough guide; tolerance shifts every row." }] },
    { h: "Alcohol withdrawal",
      body: `<p>Withdrawal usually starts <b>6–24 hours after the last drink</b>, sometimes while blood alcohol is still high. Mild withdrawal: anxiety, irritability, poor sleep, low appetite. Severe: visible tremor, sweating, pulse over 100, blood pressure over 140/90, nausea, sensitivity to noise and light, brief hallucinations, fever. The most extreme forms are <b>seizures</b> and <b>delirium tremens</b> (severe confusion with trembling), which with swings in temperature, pulse and blood pressure can be fatal. The course is unpredictable: some people improve slowly, some stop abruptly, some start with a seizure.</p>
<p>The best predictors are the last withdrawal and how many there have been: with three or four, severe reactions become much more likely (kindling). Age, health, nutrition and other conditions also raise severity. Clinicians track it with a rating scale, the CIWA-Ar.</p>`,
      qs: [{ id: "dp2", type: "mc", prompt: "When does alcohol withdrawal usually begin?", options: ["Within an hour", "6–24 hours after the last drink", "After about a week"], answer: 1, explain: "And it can begin while blood alcohol is still significant." },
        { id: "dp3", type: "grid", prompt: "Mild or severe alcohol withdrawal?", rows: ["Irritability and poor sleep", "Seizure", "Visible tremor and heavy sweating", "Low appetite", "Hallucinations"], cols: ["Mild", "Severe"], answers: [0, 1, 1, 0, 1] }] },
    { h: "Withdrawal without medication",
      body: `<p>The TIP is cautious here. Managing alcohol withdrawal without medication has no firm evidence base, and no screening can reliably predict who will have life-threatening complications. Non-medical "social detox" is cheap and, for many communities, the only option for uninsured or homeless people; it is far better than withdrawing on the street or in jail. Young, healthy people with no history of withdrawal reactions may do well without medication, but staff must be able to spot danger and call emergency services.</p>
<p>The panel's guidelines for social detox: licensed, alcohol- and drug-free, assessed first by a primary care clinician, staff trained in withdrawal and basic life support, with vital signs monitored. People with past severe or multiple withdrawals, DTs or seizures should not be there. Its comfort measures (support, fluids, food, hygiene, sleep, a substance-free space) are in <a href="#r-e-t45-comfort">comfort basics</a>.</p>
<p>It also corrects a myth: people in opioid withdrawal are often assumed to need hospital, while people in alcohol withdrawal are sometimes refused it, though alcohol withdrawal can kill.</p>`,
      qs: [{ id: "dp4", type: "mc", prompt: "What does the panel say about predicting who'll have dangerous alcohol withdrawal?", options: ["A blood test predicts it reliably", "Current screening can't predict it with confidence", "Only older people are at risk"], answer: 1, explain: "That uncertainty is why the panel prefers 24-hour medical care for alcohol, sedative and opioid withdrawal." }] },
    { h: "Benzodiazepines and other sedatives",
      body: `<p>Sedative intoxication looks like drunkenness: slurred speech, unsteadiness, poor coordination. Benzodiazepines alone rarely kill in overdose, but combined with alcohol or other sedatives they can.</p>
<p>Withdrawal resembles alcohol withdrawal, and <b>seizures may come without warning signs first</b>. Because many people taking benzodiazepines have anxiety disorders, it can be hard to tell withdrawal from returning panic. Older people risk falls and heart attacks. The TIP is unambiguous: benzodiazepines should be <b>tapered, not stopped abruptly</b>, whatever the dose or duration (unless used only a few days), and not without medical supervision. Tapers can take weeks or months, ideally started at a calm time in life, with a flexible schedule that pauses when symptoms flare, frequent contact, and a plan for the underlying anxiety. Cognitive and behavioural techniques for anxiety and sleep can help alongside.</p>`,
      qs: [{ id: "dp5", type: "mc", prompt: "What does the TIP say about stopping benzodiazepines?", options: ["Stop abruptly to get it over with", "Taper gradually, with medical supervision", "Switch to alcohol instead"], answer: 1, explain: "Abrupt stopping risks seizures; tapers may take weeks or months." }] },
    { h: "Opioids",
      body: `<p>All opioids (heroin, morphine, oxycodone, codeine, methadone and others) act on the same receptors, so withdrawal looks similar across them; timing differs:</p><ul>
<li><b>Heroin</b>: starts 8–12 hours after the last dose; subsides within 3–5 days.</li>
<li><b>Methadone</b>: starts 36–48 hours after; peaks around day 3; fades over 3 weeks or more.</li></ul>
<p>Figure 4-4 contrasts the two states, almost mirror images:</p>
<div class="scroll"><table class="stack"><thead><tr><th>Intoxication</th><th>Withdrawal</th></tr></thead><tbody>
<tr><td>Slow pulse, low blood pressure, low temperature</td><td>Fast pulse, high blood pressure, raised temperature</td></tr>
<tr><td>Pinpoint pupils</td><td>Enlarged pupils</td></tr>
<tr><td>Sedation, nodding, slowed movement, slurred speech</td><td>Insomnia, jumpy reflexes, muscle spasms</td></tr>
<tr><td>Euphoria, calm, pain relief</td><td>Anxiety, bone and muscle pain, cramps, nausea, vomiting, diarrhoea</td></tr>
<tr><td></td><td>Sweating, gooseflesh, yawning, tearing, runny nose</td></tr></tbody></table></div>
<p>Untreated withdrawal builds, peaks and then eases on its own. Uncomplicated opioid withdrawal is <b>not life-threatening</b>, though dehydration and heart strain need attention. Opioid dependence often comes with infections (HIV, hepatitis B and C, abscesses), so a full health check is part of good detox. Since 2006, medications such as buprenorphine and methadone are usually offered as ongoing treatment rather than only as a short taper (from memory; see SAMHSA's TIP 63).</p>`,
      qs: [{ id: "dp6", type: "grid", prompt: "Intoxication or withdrawal?", rows: ["Pinpoint pupils", "Gooseflesh and yawning", "Head nodding", "Runny nose and tears", "Slow pulse"], cols: ["Intoxication", "Withdrawal"], answers: [0, 1, 0, 1, 0] },
        { id: "dp7", type: "mc", prompt: "When does heroin withdrawal typically start, and how long does it last?", options: ["8–12 hours; 3–5 days", "36–48 hours; 3 weeks", "Immediately; one day"], answer: 0, explain: "Methadone's longer action delays and stretches withdrawal: 36–48 hours to start, 3 weeks or more to fade." }] },
    { h: "Medication interactions with alcohol",
      body: `<p>The TIP flags some combinations: alcohol with benzodiazepines, barbiturates and other sedatives (dangerous depression of breathing); with certain antibiotics such as metronidazole (flushing, racing heart, nausea); with acetaminophen (liver damage); with diabetes medicines (low blood sugar); and with blood thinners. If you take any regular medication, a pharmacist can check it against your drinking.</p>`,
      qs: [{ id: "dp8", type: "text", prompt: "Anything here I want to ask a doctor or pharmacist about:" }] }
  ],
  related: ["d-t45-warning", "d-t45-table", "d-t45-other", "e-t45-comfort"],
  sources: [T45, { cite: "SAMHSA. (2018, updated). TIP 63: Medications for Opioid Use Disorder. (From memory; check the current edition.)", find: "SAMHSA Store, store.samhsa.gov" }],
  similar: SIM
},

/* ---------- Reading guide: stimulants and other drugs ---------- */
{
  id: "d-t45-other", theme: "D", cat: "academic", level: 3, ev: "moderate", mins: 20, format: "Reading guide",
  title: "Reading guide: stimulants, cannabis, inhalants, steroids and club drugs (TIP 45, chapter 4)",
  summary: "Stimulant crashes and the suicide risk they carry, cannabis withdrawal, inhalants, anabolic steroids, hallucinogens, GHB, MDMA and ketamine, and what the TIP says about acupuncture and herbs.",
  adapted: { ...TIP, note: "Chapter 4 sections on stimulants, inhalants, cannabis, anabolic steroids, club drugs and alternative approaches; Figure 4-7. Medication details left out." },
  sections: [
    { h: "Stimulants",
      body: `${SAFE}<p>Cocaine and amphetamines (including methamphetamine) are intensely rewarding and are often used in binges followed by crashes. Withdrawal is unlike alcohol or opioid withdrawal: usually not medically dangerous, so it has been little treated. Figure 4-7 lists the symptoms: <b>depression, poor concentration, sleeping too much (or too little), slowed movement, fatigue, bigger appetite, anxiety, paranoia, irritability and craving</b>. They often clear in a few days but can last 3–4 weeks, and the ability to feel pleasure may stay blunted for longer.</p>
<p>The TIP's overlooked danger: a profound low that can include <b>suicidal thoughts or attempts</b>, partly physical and partly the shock of seeing a binge's consequences. It tends to be longer and deeper after amphetamines. If that's you or someone near you, call or text 988 (US).</p>`,
      qs: [{ id: "ot1", type: "mc", prompt: "What is the main hidden danger of stimulant withdrawal?", options: ["Seizures", "Deep depression with suicidal thoughts", "High fever"], answer: 1, explain: "Physically it's rarely dangerous, but the crash can bring a dangerous low, especially after methamphetamine." }] },
    { h: "Cannabis",
      body: `<p>The TIP records a change of mind: experts once said there was no cannabis withdrawal; most now accept that heavy users can have one. It starts <b>within 24 hours</b> and may last up to a week. Common symptoms: <b>anxiety, restlessness, irritability, poor sleep and low appetite</b>; less often tremor, sweating, fast heartbeat and stomach upset. There are no medical complications and medication usually isn't needed; the TIP recommends explaining what's happening, taking the complaints seriously, and reassuring that they pass. Cannabis withdrawal has since been added to DSM-5 (from memory). See also the <a href="#r-d-cannabis-safer">cannabis safer-use strategies</a> and <a href="#r-d-stair-step">stair-step reduction plan</a>.</p>`,
      qs: [{ id: "ot2", type: "checks", prompt: "Cannabis withdrawal symptoms I've noticed (if any):", options: ["Irritability", "Anxiety", "Restlessness", "Poor sleep or vivid dreams", "Low appetite", "None"] }] },
    { h: "Inhalants and anabolic steroids",
      body: `<p><b>Inhalants</b> (solvents, aerosols, gases such as butane and nitrous oxide, and nitrites, "poppers"): mostly used by adolescents. Withdrawal is uncommon; when it happens it resembles mild sedative withdrawal and lasts 2–5 days. The bigger concern is damage to the brain, heart, lungs, liver and kidneys, much of which improves with abstinence. Care is mostly supportive: safety, sleep and good food.</p>
<p><b>Anabolic steroids</b>: used mostly to build muscle. Withdrawal can bring craving, fatigue, depression, restlessness, poor appetite, insomnia, low libido and headaches. There's no detox protocol; the aim is to stop, treat side effects, and understand why the person uses them. Distorted body image ("seeing yourself as small and weak") makes stopping hard and may need specialist therapy.</p>`,
      qs: [{ id: "ot3", type: "mc", prompt: "For inhalants, what's the bigger concern than withdrawal?", options: ["Organ and nerve damage from use", "Dangerous seizures in withdrawal", "Long withdrawal lasting months"], answer: 0, explain: "Withdrawal is uncommon and short; the damage from use is the main issue, and much of it improves with abstinence." }] },
    { h: "Club drugs",
      body: `<p>With these, intoxication and overdose are more common problems than withdrawal.</p><ul>
<li><b>Hallucinogens</b> (LSD, mescaline and others): no withdrawal reported. A "bad trip" can bring panic, paranoia and risky misjudgements (people believing they can fly). The TIP's approach: a quiet, low-stimulation place with someone staying close. Some people have lasting effects, such as flashbacks.</li>
<li><b>GHB</b> (and related GBL and 1,4-butanediol): overdose may need help with breathing. In heavy, round-the-clock users, withdrawal can bring delirium <b>within an hour</b>, peaking within 24 hours and lasting up to 14 days, and can be life-threatening. It needs hospital care.</li>
<li><b>MDMA (ecstasy)</b>: overheating, dehydration, and dangerously low sodium from drinking too much water; also muscle breakdown, kidney failure and heart rhythm problems. Heavy use is linked to anxiety, paranoia and memory problems.</li>
<li><b>Ketamine and PCP</b>: intoxication with hallucinations, agitation and sometimes violence; withdrawal can bring depression, craving, hunger and oversleeping.</li></ul>`,
      qs: [{ id: "ot4", type: "grid", prompt: "Match each drug to the TIP's main concern.", rows: ["GHB", "MDMA", "LSD", "Methamphetamine"], cols: ["Overheating and low sodium", "Delirium in withdrawal, possibly fatal", "Bad trips and risky misjudgements", "Deep depression after a binge"], answers: [1, 0, 2, 3] }] },
    { h: "Alternative approaches",
      body: `<p><b>Acupuncture</b>, especially the ear protocol of the National Acupuncture Detoxification Association, is widely used as an add-on. It may reduce craving and help people stay in treatment, perhaps partly through its calming ritual. But it hasn't been well tested in controlled trials, and the TIP says it is <b>not recommended on its own</b> for opioid withdrawal. Sterile needles are essential. Electrical stimulation did no better than placebo in one controlled study, and herbal remedies haven't been tested as a separate factor in any study the TIP knew of.</p>`,
      qs: [{ id: "ot5", type: "mc", prompt: "How does the TIP position acupuncture?", options: ["As a stand-alone opioid detox", "As a possible add-on to conventional treatment", "As harmful"], answer: 1, explain: "Possibly helpful for craving and retention, but not a replacement for medical care." }] }
  ],
  related: ["d-t45-depressants", "d-t45-table", "d-t45-warning", "d-cannabis-risks"],
  sources: [T45, DSM5],
  similar: SIM
},

/* ---------- Reference: at-a-glance table ---------- */
{
  id: "d-t45-table", theme: "D", cat: "reference", level: 2, ev: "moderate", mins: 10, format: "Reference sheet",
  title: "Intoxication and withdrawal at a glance",
  summary: "One table: when withdrawal from each substance usually starts, how long it lasts, what it looks like, and whether it can be dangerous, from TIP 45's text and Appendix B.",
  adapted: { ...TIP, note: "Combines Appendix B with the chapter 4 text and Figures 4-4, 4-7 and 4-9. Where the appendix and the text disagree, both are shown." },
  sections: [
    { h: "The table",
      body: `${SAFE}<div class="scroll"><table class="stack"><thead><tr><th>Substance</th><th>Withdrawal starts</th><th>Usually lasts</th><th>Common signs</th><th>Can withdrawal itself be dangerous?</th></tr></thead><tbody>
<tr><td>Alcohol</td><td>6–24 hours after the last drink</td><td>5–7 days</td><td>Tremor, sweating, fast pulse, anxiety, insomnia, nausea; hallucinations</td><td><b>Yes</b>: seizures, delirium tremens</td></tr>
<tr><td>Benzodiazepines and other sedatives</td><td>Depends on the drug (sooner for short-acting ones; from memory)</td><td>Can be prolonged</td><td>Like alcohol withdrawal; anxiety, distorted perceptions</td><td><b>Yes</b>: seizures, sometimes without warning</td></tr>
<tr><td>GHB</td><td>Within an hour, in heavy round-the-clock users</td><td>Up to 14 days</td><td>Confusion, psychosis, delirium; fast heartbeat</td><td><b>Yes</b></td></tr>
<tr><td>Heroin</td><td>8–12 hours</td><td>3–5 days</td><td>Gooseflesh, yawning, runny nose, cramps, diarrhoea, aches, anxiety</td><td>Rarely; dehydration, heart strain. Overdose risk after</td></tr>
<tr><td>Methadone</td><td>36–48 hours</td><td>Peaks ~day 3; 3+ weeks</td><td>As heroin</td><td>As heroin</td></tr>
<tr><td>Cocaine and amphetamines</td><td>Within hours (crack)</td><td>A few days; up to 3–4 weeks</td><td>Low mood, exhaustion, oversleeping, hunger, irritability, paranoia, craving</td><td>Not physically, but <b>suicidal depression</b> is a real risk</td></tr>
<tr><td>Cannabis</td><td>Within 24 hours</td><td>Up to a week</td><td>Irritability, anxiety, restlessness, poor sleep, low appetite</td><td>No</td></tr>
<tr><td>Nicotine</td><td>Within hours</td><td>Most signs days to weeks; appetite weeks to months</td><td>Low mood, irritability, anxiety, poor concentration, restlessness, hunger</td><td>No</td></tr>
<tr><td>Inhalants</td><td>Uncommon</td><td>2–5 days</td><td>Sedative-like: tremor, irritability, insomnia</td><td>Rarely</td></tr>
<tr><td>Ketamine and PCP</td><td>Not specified</td><td>Not specified</td><td>Depression, craving, hunger, oversleeping</td><td>Intoxication is the bigger danger</td></tr>
<tr><td>Hallucinogens; MDMA</td><td>No withdrawal reported</td><td>–</td><td>–</td><td>Intoxication is the danger (bad trips; overheating, low sodium)</td></tr>
<tr><td>Anabolic steroids</td><td>After abrupt stopping</td><td>Not specified</td><td>Craving, fatigue, depression, insomnia, low libido</td><td>Side effects may need medical care</td></tr></tbody></table></div>
<p class="small muted">Where Appendix B and the chapter text disagree: the appendix puts alcohol withdrawal at "24–48 hours after blood alcohol level drops" (the text says 6–24 hours after the last drink); heroin "within 24 hours" lasting 4–7 days (text: 8–12 hours, 3–5 days); cannabis "may be a few days" to start and "up to several weeks" (text: within 24 hours, up to a week). The table follows the text.</p>`,
      qs: [{ id: "tb1", type: "grid", prompt: "Quick check: when does withdrawal usually start?", rows: ["Alcohol", "Heroin", "Methadone", "Cannabis"], cols: ["8–12 hours", "6–24 hours", "36–48 hours", "Within 24 hours"], answers: [1, 0, 2, 3] },
        { id: "tb2", type: "mc", prompt: "Which withdrawal is not physically dangerous but carries a serious suicide risk?", options: ["Alcohol", "Stimulants", "Cannabis"], answer: 1 }] }
  ],
  related: ["d-t45-warning", "d-t45-depressants", "d-t45-other", "d-t45-nicotine"],
  sources: [T45],
  similar: SIM
},

/* ---------- Worksheet: nicotine ---------- */
{
  id: "d-t45-nicotine", theme: "D", cat: "worksheet", level: 1, ev: "strong", mins: 15, format: "Self-assessment",
  title: "Nicotine: a dependence self-check and the 5 A's turned on yourself",
  summary: "Score yourself on the six-item Fagerström Test, learn what nicotine withdrawal feels like and how long it lasts, then walk yourself through the five steps clinicians use for brief quit advice.",
  adapted: { ...TIP, note: "Chapter 4's nicotine section, Figures 4-9, 4-10 and 4-14, recast for self-use." },
  sections: [
    { h: "Fagerström Test for Nicotine Dependence",
      body: `<p>The standard six-question measure of physical dependence on cigarettes (Heatherton et al., 1991; Figure 4-10). Pick an answer for each, then add up the points in brackets.</p>`,
      qs: [{ id: "fn1", type: "choice", prompt: "1. How soon after waking do you smoke your first cigarette?", options: ["Within 5 minutes (3)", "6–30 minutes (2)", "31–60 minutes (1)", "After 60 minutes (0)"] },
        { id: "fn2", type: "choice", prompt: "2. Is it hard not to smoke where it's forbidden (a library, cinema, place of worship)?", options: ["Yes (1)", "No (0)"] },
        { id: "fn3", type: "choice", prompt: "3. Which cigarette would you hate most to give up?", options: ["The first one in the morning (1)", "Any other (0)"] },
        { id: "fn4", type: "choice", prompt: "4. How many cigarettes a day?", options: ["10 or fewer (0)", "11–20 (1)", "21–30 (2)", "31 or more (3)"] },
        { id: "fn5", type: "choice", prompt: "5. Do you smoke more in the first hours after waking than the rest of the day?", options: ["Yes (1)", "No (0)"] },
        { id: "fn6", type: "choice", prompt: "6. Do you smoke when you're so ill you're in bed most of the day?", options: ["Yes (1)", "No (0)"] },
        { id: "fn7", type: "number", prompt: "My total (0–10):", min: 0, max: 10 }] },
    { h: "What the score means",
      body: `<p>TIP 45 says scores above 7 are consistent with nicotine dependence. Commonly used bands (from memory): 0–2 very low, 3–4 low, 5 medium, 6–7 high, 8–10 very high. A higher score suggests nicotine replacement or other medication will help more. The score measures physical dependence only; habits and rituals (the coffee, the break, something to do with your hands) matter too, which is what the TIP's other questionnaire, the Glover-Nilsson Smoking Behavioral Questionnaire, looks at.</p>
<p class="note small">Correction: TIP 45's printed table scores question 5 as "Yes 1, No 2". In the published test, No scores 0 (Heatherton et al., 1991), as used above.</p>`,
      qs: [{ id: "fn8", type: "text", prompt: "Which of my smoking habits are about the ritual rather than the nicotine?" }] },
    { h: "What withdrawal feels like",
      body: `<p>DSM-IV-TR (Figure 4-9) describes nicotine withdrawal as four or more of these within 24 hours of stopping or cutting down: <b>low or depressed mood; insomnia; irritability, frustration or anger; anxiety; trouble concentrating; restlessness; slower heart rate; more appetite or weight gain</b>. People also report coughing more and wanting sweets. Slower heart rate and light-headedness pass within about 48 hours; hunger can last weeks or months. There are no major medical complications, but strong craving and low mood predict relapse, so plan for them. Stopping smoking can also change blood levels of some psychiatric medications, so tell your prescriber.</p>`,
      qs: [{ id: "fn9", type: "checks", prompt: "Symptoms I've had when I've tried to stop:", options: ["Low mood", "Insomnia", "Irritability or anger", "Anxiety", "Trouble concentrating", "Restlessness", "Hunger or weight gain", "Craving", "Coughing more"] }] },
    { h: "The 5 A's, on yourself",
      body: `<p>The US Public Health Service guideline the TIP cites (Fiore et al., 2000) asks clinicians to give every tobacco user five steps (Figure 4-14). Even brief advice helps: sessions over 10 minutes roughly doubled quit rates (20.1 vs 10.9 percent), and advice from several kinds of professionals helped most. Walk yourself through them:</p>`,
      qs: [{ id: "fn10", type: "line", prompt: "Ask: how much I use now, and when:" },
        { id: "fn11", type: "text", prompt: "Advise: my own clear, personal reason to quit, in one or two sentences:" },
        { id: "fn12", type: "choice", prompt: "Assess: am I willing to try quitting now?", options: ["Yes, within the next month", "Maybe, not yet", "Not now"] },
        { id: "fn13", type: "text", prompt: "Assist: my plan (quit date, support, and asking a pharmacist or doctor about nicotine replacement or other medication):" },
        { id: "fn14", type: "line", prompt: "Arrange: when I'll check in on myself (or with someone) in the first week:" }] }
  ],
  related: ["d-t45-table", "a-t45-stages", "e-cravings", "b-urge-surfing"],
  sources: [T45, { cite: "Heatherton, T. F., Kozlowski, L. T., Frecker, R. C., & Fagerström, K.-O. (1991). The Fagerström Test for Nicotine Dependence: a revision of the Fagerström Tolerance Questionnaire. British Journal of Addiction, 86(9), 1119–1127.", find: "Journal databases; widely reproduced. (Citation from memory.)" },
    { cite: "Fiore, M. C., et al. (2000). Treating Tobacco Use and Dependence: Clinical Practice Guideline. US Public Health Service. (As cited in TIP 45; updated 2008.)", find: "AHRQ and HHS websites" }],
  similar: [{ name: "Quitlines", where: "1-800-QUIT-NOW (US); smokefree.gov" }, ...SIM]
},

/* ---------- Worksheet: stages of change ---------- */
{
  id: "a-t45-stages", theme: "A", cat: "worksheet", level: 1, ev: "moderate", mins: 15, format: "Therapy worksheet",
  title: "Where am I in the stages of change?",
  summary: "Place yourself in the five stages of change, then do the task TIP 45 suggests for that stage. Motivation isn't fixed, and moving back and forth is normal.",
  adapted: { ...TIP, note: "Chapter 3's section on tailoring motivation to the stage of change (Figure 3-5, after DiClemente & Prochaska, 1998), recast for self-use." },
  sections: [
    { h: "The five stages",
      body: `<p>The transtheoretical model sees change as stages, each closer to lasting change. People move back and forth between them, and <b>motivation is not a fixed trait</b>: other people, and you, can influence it. The TIP also notes that confrontational approaches have done poorly, and it doesn't recommend them.</p><dl class="defs">
<dt>Precontemplation</dt><dd>Not considering change. Often unaware it's a problem, or too discouraged; may not have had serious consequences yet.</dd>
<dt>Contemplation</dt><dd>Aware it's a problem and may want to change, but no definite plans in the next 2–6 months. Usually ambivalent: wanting to change and wanting to carry on, side by side.</dd>
<dt>Preparation</dt><dd>Decided to change and getting ready: choosing whether and where to get help, setting goals, telling people.</dd>
<dt>Action</dt><dd>Actively changing habits and surroundings, such as avoiding places and people tied to use; can continue for 3–6 months after stopping.</dd>
<dt>Maintenance</dt><dd>Working to keep the changes going.</dd></dl>`,
      qs: [{ id: "sg1", type: "line", prompt: "The behaviour I'm thinking about:" },
        { id: "sg2", type: "choice", prompt: "Right now I'm mostly in…", options: ["Precontemplation", "Contemplation", "Preparation", "Action", "Maintenance"] },
        { id: "sg3", type: "mc", prompt: "Someone wants to change and also wants to keep using. Which stage does that fit best?", options: ["Precontemplation", "Contemplation", "Maintenance"], answer: 1, explain: "Ambivalence is the hallmark of contemplation, and it's normal." }] },
    { h: "Precontemplation: keep the door open",
      body: `<p>The aim is just to begin considering change. Notice any flicker of ambivalence; the TIP says it's more likely to surface in a crisis, before comfort and denial return.</p>`,
      qs: [{ id: "sg4", type: "text", prompt: "Any moment recently when part of me wondered about this:" }] },
    { h: "Contemplation: weigh it up",
      body: `<p>Use a decisional balance: the good and not-so-good sides of carrying on, and of changing, weighed against each other. Learn how use interacts with your health, work, relationships, parenting and mood. Remember that mixed feelings are expected.</p>`,
      qs: [{ id: "sg5", type: "text", prompt: "What I get from it, and what it costs me:" }, { id: "sg6", type: "text", prompt: "What changing might give me, and what it might cost:" }] },
    { h: "Preparation: make a plan",
      body: `<p>Set goals and strategies, write a plan of action, enlist support, and think about what treatment would involve. If help has a waiting list, plan how to keep your motivation up while you wait. Act quickly while motivation is high. See the <a href="#r-a-action-plan">brief action plan</a>.</p>`,
      qs: [{ id: "sg7", type: "text", prompt: "My first steps, and who I'll tell:" }, { id: "sg8", type: "line", prompt: "If I have to wait for help, how I'll keep going:" }] },
    { h: "Action and maintenance",
      body: `<p>Change habits and surroundings, and keep refining your plan for slips. See <a href="#r-e-cravings">getting through cravings</a> and the <a href="#r-d-hr-plan">harm reduction wellness plan</a>.</p>`,
      qs: [{ id: "sg9", type: "text", prompt: "Changes to my routine or surroundings that are helping, or would:" }] }
  ],
  related: ["a-change-sustain", "a-ask-yourself", "a-action-plan", "a-t45-helper"],
  sources: [T45, { cite: "DiClemente, C. C., & Prochaska, J. O. (1998). Toward a comprehensive, transtheoretical model of change. In W. R. Miller & N. Heather (Eds.), Treating Addictive Behaviors (2nd ed.). Plenum. (As cited in TIP 45.)", find: "Libraries" }],
  similar: [{ name: "TIP 35: Enhancing Motivation for Change in Substance Use Disorder Treatment", where: "SAMHSA Store, store.samhsa.gov" }]
},

/* ---------- Worksheet: finding a helper ---------- */
{
  id: "a-t45-helper", theme: "A", cat: "worksheet", level: 1, ev: "moderate", mins: 15, format: "Therapy worksheet",
  title: "Finding a helper you can work with, and getting to the first appointment",
  summary: "The qualities TIP 45 says matter most in a clinician, as a checklist for choosing a counsellor or helper, plus a plan for actually reaching the first appointment.",
  adapted: { ...TIP, note: "Chapter 3's sections on the therapeutic alliance and linkage to treatment (Figures 3-6 and 3-8), recast for self-use." },
  sections: [
    { h: "Why the relationship matters",
      body: `<p>The therapeutic alliance, the quality of the working relationship, predicts good outcomes across many kinds of therapy (Horvath & Luborsky, 1993, as cited). In substance use treatment, strong alliances go with better results, and readiness to change helps build them. A support network matters too: it predicts whether people stay in treatment.</p>`,
      qs: [{ id: "hp1", type: "checks", prompt: "Figure 3-6: qualities to look for in a helper. Tick the ones that matter most to you.", options: ["Supportive, empathic and nonjudgmental", "Knows when to refer you elsewhere", "Easy to build rapport with", "Talks about confidentiality", "Admits recovery is hard", "Consistent, trustworthy and reliable", "Stays calm when you're upset", "Confident but humble", "Sets limits without a power struggle", "Notices your progress", "Encourages you to say what you think"] },
        { id: "hp2", type: "text", prompt: "Thinking of a helper I've had (or have): which of these were there, and which were missing?" }] },
    { h: "Getting to the first appointment",
      body: `<p>About half of people who book a first treatment appointment don't make it, and another fifth or more miss the second. People are more likely to start when they believe the service will help with their specific problems. Figure 3-8 lists what programmes can do; most of it you can ask for:</p><ul>
<li>How soon can I be seen? (Shorter waits help.)</li><li>What happens at the first session?</li><li>How is my confidentiality protected?</li>
<li>Can I meet the counsellor beforehand?</li><li>Can family or a friend be involved?</li><li>Can you help with housing, work or childcare?</li>
<li>If I miss an appointment, will you call to rebook?</li></ul>`,
      qs: [{ id: "hp3", type: "line", prompt: "Service or person I'm considering:" },
        { id: "hp4", type: "text", prompt: "My questions for them:" },
        { id: "hp5", type: "text", prompt: "What could stop me getting there, and my plan for each (transport, time off, childcare, nerves):" },
        { id: "hp6", type: "line", prompt: "Someone who could come with me or check in after:" }] }
  ],
  related: ["a-t45-stages", "d-t45-domains", "a-oars-selfcheck", "d-t45-detox"],
  sources: [T45, { cite: "Horvath, A. O., & Luborsky, L. (1993). The role of the therapeutic alliance in psychotherapy. Journal of Consulting and Clinical Psychology, 61(4), 561–573. (As cited in TIP 45; details from memory.)", find: "APA PsycNet" }],
  similar: [{ name: "Find treatment", where: "FindTreatment.gov; SAMHSA helpline 1-800-662-4357" }]
},

/* ---------- Worksheet: your own story ---------- */
{
  id: "d-t45-story", theme: "D", cat: "worksheet", level: 1, ev: "practice", mins: 20, format: "Diary prompts",
  title: "Your own story of substance use: what it means to you, your family and community",
  summary: "TIP 45's questions for understanding a person's cultural framework, turned into prompts about how you, your family and your community see your use, what you think caused it, and why now.",
  adapted: { ...TIP, note: "Figure 3-4 (adapted in the TIP from Tang & Bigby, 1996, and Thurman et al., 1995), reworded for self-reflection." },
  sections: [
    { h: "Why these questions",
      body: `<p>The TIP asks clinicians to understand each person's own framework: what they call their situation, how their family and community see it, what they think caused it. It warns against defining anyone by their culture, since over- or under-emphasising race or ethnicity can do harm. The same questions are useful to ask yourself. Answer as many or as few as you like.</p>`,
      qs: [{ id: "st1", type: "line", prompt: "What do I call my situation, in my own words?" },
        { id: "st2", type: "text", prompt: "What do I think caused it, and why do I think it started?" },
        { id: "st3", type: "text", prompt: "Is it a problem for me? How has it changed my life?" }] },
    { h: "Family and community",
      body: `<p>Substance use means different things in different families and communities, and that shapes shame, support and what kind of help feels acceptable.</p>`,
      qs: [{ id: "st4", type: "text", prompt: "How does my family see it? What role have alcohol or drugs played in my family?" },
        { id: "st5", type: "text", prompt: "How does my community see it? Has it changed my standing there?" },
        { id: "st6", type: "text", prompt: "My experiences of the healthcare system, good and bad:" }] },
    { h: "Body, past attempts and now",
      body: `<p>These questions shift from meaning to practicalities.</p>`,
      qs: [{ id: "st7", type: "text", prompt: "What's going on in my body?" },
        { id: "st8", type: "text", prompt: "How have I tried to deal with it before? What worked and what didn't?" },
        { id: "st9", type: "line", prompt: "Any herbal remedies, special foods or practices I use for it:" },
        { id: "st10", type: "text", prompt: "Why now? What concerns or fears do I have, about my situation and about getting help?" },
        { id: "st11", type: "line", prompt: "The language I'd want a helper to use with me:" }] }
  ],
  related: ["d-t45-domains", "a-t45-helper", "a-life-areas", "f-lebenswelt"],
  sources: [T45, { cite: "Tang, T. S., & Bigby, J. (1996); Thurman, P. J., et al. (1995). (Sources of Figure 3-4, as cited in TIP 45; see its bibliography for full references.)", find: "TIP 45, Appendix A" }],
  similar: [{ name: "TIP 59: Improving Cultural Competence", where: "SAMHSA Store, store.samhsa.gov" }]
},

/* ---------- Worksheet: thirteen areas ---------- */
{
  id: "d-t45-domains", theme: "D", cat: "worksheet", level: 2, ev: "practice", mins: 20, format: "Self-assessment",
  title: "Planning for recovery: thirteen areas to take stock of",
  summary: "The areas TIP 45 recommends assessing to plan what comes after detox, from medical needs and relapse history to children, trauma, culture and strengths, as a self-inventory.",
  adapted: { ...TIP, note: "Figure 3-7 and the surrounding text in chapter 3, reworded as a self-inventory." },
  sections: [
    { h: "Take stock",
      body: `<p>Before recommending treatment, the TIP asks staff to look at the whole person. Rate how much each area needs attention in your plan, from 0 (fine as it is) to 2 (needs real attention). Your answers stay on your device or in your private journal.</p>`,
      qs: [{ id: "dm1", type: "grid", prompt: "How much does each area need attention?", rows: ["Medical conditions (infections, chronic illness, pain, pregnancy)", "Readiness to change", "Physical, sensory or mobility needs", "Relapse history and triggers", "How much and how often I use", "Learning, attention or thinking difficulties", "Family and social support, substance-free friends", "Other mental health conditions and medications", "Children in my care", "Trauma, or violence at home", "What has and hasn't worked before", "My cultural identity and what fits it", "Language or communication needs"], cols: ["0: fine", "1: some", "2: real attention"] }] },
    { h: "Strengths and next steps",
      body: `<p>The TIP's list ends with <b>strengths and resources</b>, and they count as much as the problems. Placement decisions also weigh how risky withdrawal would be, whether home is a safe recovery environment, and whether a gender-specific programme would help.</p>`,
      qs: [{ id: "dm2", type: "text", prompt: "My strengths and resources (people, skills, places, habits):" },
        { id: "dm3", type: "text", prompt: "The two areas rated highest, and one step for each:" }] }
  ],
  related: ["d-t45-story", "a-t45-helper", "a-life-areas", "d-hr-plan"],
  sources: [T45],
  similar: [{ name: "Addiction Severity Index; SOCRATES; URICA (instruments listed in TIP 45, Appendix C)", where: "See the TIP's Appendix C for where to get them" }]
},

/* ---------- Self-care: comfort basics ---------- */
{
  id: "e-t45-comfort", theme: "E", cat: "selfcare", level: 1, ev: "moderate", mins: 8, format: "Self-care plan",
  title: "Comfort basics in early recovery (alongside medical care)",
  summary: "The non-medical comforts TIP 45 says help people through withdrawal and early recovery: support, fluids, food, hygiene, sleep and a substance-free space, plus why anxiety in recovery isn't always the enemy.",
  adapted: { ...TIP, note: "Comfort and nutrition points from chapters 3–5, collected as a checklist." },
  sections: [
    { h: "The basics",
      body: `${SAFE}<p>Across substances, the TIP's non-medication care is the same: <b>frequent human support; enough fluids and food; hygiene; sleep; and an alcohol- and drug-free environment</b>. Nutrition matters: deficiencies from heavy use can prolong withdrawal, and withdrawal itself raises the body's needs. For alcohol, rehydration comes first. Dental care and checks for skin problems, injuries and infections belong to good care too.</p>`,
      qs: [{ id: "cb1", type: "checks", prompt: "What I'll line up:", options: ["Someone to check in with daily", "Water and electrolyte drinks", "Easy, regular meals", "A shower and clean clothes", "A sleep routine (no caffeine late, no long naps)", "No alcohol or drugs in the house", "A list of warning signs and who to call"] }] },
    { h: "Keep taking prescribed medication",
      body: `<p>The TIP's general rule: if you've been taking a psychiatric medication <b>as prescribed</b>, keep taking it through withdrawal, and decide about stopping afterwards with your prescriber. Stopping suddenly can cause its own withdrawal or bring symptoms back.</p>`,
      qs: [{ id: "cb2", type: "line", prompt: "Medications I take and who prescribes them:" }] },
    { h: "Not all anxiety is the enemy",
      body: `<p>Chapter 5 makes a point worth keeping: some anxiety in recovery is the discomfort of growth, and it can motivate change. The task is to tell apart anxiety that helps you change from anxiety that stops you functioning; the second deserves treatment. Many low moods and anxieties caused by substances lift within days to weeks of stopping. See <a href="#r-e-please">PLEASE</a>, <a href="#r-e-self-soothe">self-soothe with six senses</a> and <a href="#r-e-sleep-audit">the sleep self-audit</a>.</p>`,
      qs: [{ id: "cb3", type: "text", prompt: "A recent anxious feeling: was it pushing me to grow, or getting in my way?" }] }
  ],
  related: ["d-t45-warning", "e-please", "e-self-soothe", "e-sleep-audit"],
  sources: [T45],
  similar: SIM
},

/* ---------- Reading guide: chapter 5 ---------- */
{
  id: "d-t45-cooccur", theme: "D", cat: "academic", level: 3, ev: "moderate", mins: 20, format: "Reading guide",
  title: "Reading guide: mental health and substance use together (TIP 45, chapter 5)",
  summary: "Why diagnoses wait until after withdrawal, how substance-induced symptoms differ from independent disorders, the case for and against psychiatric medication in recovery, and an outline of the medical half of the chapter.",
  adapted: { ...TIP, note: "Chapter 5 (pp. 121–144), with the psychiatric half summarised and the medical half outlined; Figure 3-3's context from chapter 3. Drug names kept; doses left out." },
  sections: [
    { h: "Wait before diagnosing",
      body: `${DATED}<p>Alcohol and other drugs can mimic almost any psychiatric symptom. So the APA and ASAM guidelines the TIP cites recommend <b>2–4 weeks of abstinence</b> before diagnosing a psychiatric disorder. Symptoms that resolve within days to weeks of stopping are best classed as <b>substance-induced</b>: alcohol-induced depression and anxiety, cocaine-induced mania (hours to days), and hallucinations and delusions from cocaine or PCP (days to weeks). Looking back, people tend to over-report psychiatric symptoms; watching over time, with objective checks, clarifies the picture.</p>`,
      qs: [{ id: "co1", type: "mc", prompt: "Why wait 2–4 weeks before diagnosing depression in someone who has just stopped drinking?", options: ["Insurance rules", "Many substance-induced symptoms clear within that time", "Antidepressants need that long to work"], answer: 1, explain: "If it lifts with abstinence, it was likely substance-induced." }] },
    { h: "Medication: weighing it up",
      body: `<p>The TIP lays out both sides. Against: some medications dull thinking and feeling, while recovery needs clear thinking and access to emotions, and people must unlearn the belief that a substance can "treat" life problems. For: untreated anxiety, mood or thought disorders are powerful relapse triggers, and some clinicians think "no pain, no gain" does more harm than good. The resolution: treat when symptoms persist after a fair effort in treatment, or when they stop the person taking part.</p>
<p>Specifics: keep prescribed medications going through withdrawal; benzodiazepines are generally not recommended for long-term anxiety treatment in people with substance use disorders; antidepressants have low addiction potential. After detox, the first-line treatment for substance use disorders is non-medication (psychosocial) care. Women with substance use disorders have higher rates of depression, anxiety, PTSD and past abuse, so outcomes should be assessed separately by gender.</p>`,
      qs: [{ id: "co2", type: "mc", prompt: "When does the TIP say anxiety in recovery should be treated?", options: ["Always, straight away", "When it persists after a fair effort in treatment, or blocks participation", "Never"], answer: 1 },
        { id: "co3", type: "text", prompt: "Where do I stand on medication and recovery, and why?" }] },
    { h: "Treating both together",
      body: `<p>A person who is actively psychotic, manic, severely depressed or agoraphobic will struggle to take part in substance use treatment, and treating the substance use improves the other condition's course. Effective programmes are long-term and staged, combining skill building, illness management, cultural sensitivity and support for practical goals, with psychotherapy focused first on relapse prevention (Drake et al., 2001, as cited). For more, the TIP points to TIP 42 on co-occurring disorders.</p>`,
      qs: [{ id: "co4", type: "mc", prompt: "What happens to co-occurring mental health symptoms when substance use is treated?", options: ["They usually get worse", "The course of both conditions tends to improve", "Nothing changes"], answer: 1 }] },
    { h: "The medical half (outline)",
      body: `<p>The rest of chapter 5 is a clinician's tour of how heavy use affects each body system and how detox changes as a result: the gut, liver and pancreas (gastritis, cirrhosis, pancreatitis); heart and blood pressure (including cocaine's effect on arteries); blood disorders such as anaemia; lungs and asthma; the nervous system (seizures, Wernicke-Korsakoff syndrome from thiamine deficiency, nerve damage); infections (HIV, hepatitis, endocarditis, skin infections, sexually transmitted infections, tuberculosis); and pain management. Read it in the original if a particular condition applies to you, and ask your doctor about it.</p>`,
      qs: [{ id: "co5", type: "line", prompt: "A condition from this list I want to read up on or ask about:" }] }
  ],
  related: ["d-t45-depressants", "e-t45-comfort", "d-t45-map", "d-t45-detox"],
  sources: [T45, { cite: "Drake, R. E., et al. (2001). (As cited in TIP 45; see its bibliography.)", find: "TIP 45, Appendix A" }, { cite: "SAMHSA. (2005). TIP 42: Substance Abuse Treatment for Persons With Co-Occurring Disorders (revised 2020, from memory).", find: "SAMHSA Store, store.samhsa.gov" }],
  similar: SIM
}
);
/* Point existing resources at the TIP 45 ones. */
for (const [id, add] of [
  ["d-hr-plan", ["d-t45-warning"]], ["e-crisis-kit", ["d-t45-warning"]], ["e-cravings", ["d-t45-nicotine"]],
  ["a-change-sustain", ["a-t45-stages"]], ["a-action-plan", ["a-t45-stages"]], ["a-oars-selfcheck", ["a-t45-helper"]],
  ["a-life-areas", ["d-t45-domains"]], ["d-cannabis-risks", ["d-t45-other"]], ["e-please", ["e-t45-comfort"]]
]) { const r = window.LIB.find(x => x.id === id); if (r) r.related = [...new Set([...(r.related || []), ...add])]; }
}
