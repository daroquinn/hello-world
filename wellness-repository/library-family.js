/* Library, part 13: theme H, family and legacy. Adapted from twelve PDFs on family oral history:
   the Smithsonian Folklife and Oral History Interviewing Guide (Hunt, 2016); Charlton, Oral History for
   Texans, ch. 3 (1985); the Oral History Association's Principles and Best Practices (2009); Craig &
   Callinan's family-interview checklist, equipment list, preservation tips and resource list; the NMAAHC
   family oral history guidelines; UCLA's family history outline; StoryCorps' Great Questions; Yourtale's
   100 questions for grandparents; and Virginia Allee's Family History Questionnaire (Texas A&M, 1981).
   Paraphrased and credited. The question lists are copyrighted, so only a few examples are given in my
   own words; follow the links for the full lists. */
window.LIB = window.LIB || [];
{
const SAFE = `<p class="note small">These are for your own family record and your own learning. Talking about the past can bring up grief, old conflicts or painful history, for you and for the person you're talking with. Let either of you skip anything, take breaks, and stop when it gets heavy.</p>`;
const SI = { title: "The Smithsonian Folklife and Oral History Interviewing Guide", by: "Marjorie Hunt, Smithsonian Center for Folklife and Cultural Heritage", year: 2016, where: "folklife.si.edu (revised edition, © Smithsonian Institution)" };
const CH = { title: "Oral History for Texans, 2nd ed., chapter 3: How to Interview", by: "Thomas L. Charlton, Texas Historical Commission", year: 1985, where: "Texas Historical Commission, Austin (pp. 21–38)" };
const CC = { title: "Oral History Interviewing: Step-by-Step Checklist, Basic Equipment Checklist, Simple Preservation Tips and Additional Resources", by: "Claudia Craig & Gerard Callinan", year: "", where: "the authors' handouts (©), written for family interviews not meant for an archive" };
const S_SI = { cite: "Hunt, M. (2016). The Smithsonian Folklife and Oral History Interviewing Guide (rev. ed.). Washington, DC: Smithsonian Center for Folklife and Cultural Heritage.", find: "Free PDF at folklife.si.edu; the original also has sample release, information, recording-log and photo-log forms." };
const S_CH = { cite: "Charlton, T. L. (1985). Oral History for Texans (2nd ed.), ch. 3, \"How to Interview\". Austin: Texas Historical Commission.", find: "Texas Historical Commission publications (thc.texas.gov); libraries." };
const S_OHA = { cite: "Oral History Association (2009). Principles and Best Practices. Superseded in 2018 by the OHA's \"Principles and Best Practices for Oral History\".", find: "oralhistory.org (look for Principles and Best Practices; read the current 2018 version alongside the 2009 one)." };
const S_CC = { cite: "Craig, C., & Callinan, G. Oral History Interviewing: Step-by-Step Checklist; Basic Equipment Checklist; Simple Preservation Tips; Additional Resources (handouts, ©).", find: "The authors' handouts (Australia). The resource list points to the National Library of Australia, Oral History Australia and Oral History Victoria." };
const S_NM = { cite: "National Museum of African American History and Culture (2021). How to Do a Family Oral History (#APeoplesJourney).", find: "nmaahc.si.edu (search \"family oral history\")." };
const S_UCLA = { cite: "UCLA Library Center for Oral History Research. Family History Sample Outline and Questions.", find: "oralhistory.library.ucla.edu/pages/family_history" };
const S_SC = { cite: "StoryCorps. Great Questions (© StoryCorps).", find: "storycorps.org/participate/great-questions/ (full lists by topic)." };
const S_YT = { cite: "Yourtale team (2026, June 3). 100 questions to ask your grandparents. Yourtale AS, Oslo.", find: "yourtale.com blog. Yourtale sells an AI-assisted memoir service; the questions and method are useful without it." };
const S_AL = { cite: "Allee, V. A Family History Questionnaire. Distributed by J. L. Warren, Texas Agricultural Extension Service, Texas A&M University System (July 1981).", find: "Texas A&M AgriLife Extension; the original has about 160 numbered prompts." };

window.LIB.push(

/* ---------- 0. Ongoing family chart ---------- */
{
  id: "h-family-tree", theme: "H", cat: "worksheet", level: 1, ev: "practice", mins: 30, format: "Ongoing chart",
  title: "Your family chart: an interactive pedigree you can keep adding to",
  summary: "A genealogical chart that grows as you learn: you, your parents, grandparents and further back, plus siblings, children and other relatives. Every person you add earns points.",
  sections: [
    { h: "How the chart works",
      body: `<p>This is an <b>ongoing</b> resource: come back whenever an interview, a document or a conversation turns up a name. Your chart is saved with your other answers, in your private journal.</p>
<ul><li>It's a <b>pedigree chart</b>: you are on the left, and each person's two parents sit to their right. Click a box to fill it in. To go further back, pick someone and press <b>Show their ancestors</b> (or the <b>→</b> beside the right-hand column on wider screens). Phones show three generations at a time; wider screens show four.</li>
<li>Boxes are numbered the way genealogists number ancestors (the <b>ahnentafel</b> system): you are #1, and the parents of person #k are #2k and #2k+1. Traditional charts put fathers on even numbers and mothers on odd ones; here "parent 1" and "parent 2" are just positions, so use whatever fits your family.</li>
<li><b>Other relatives</b> (siblings, children, partners, step and adoptive family) go in the list under the chart.</li>
<li>Dates can be rough: "about 1890", "1920s", "before 1850".</li></ul>
<p><b>Points:</b> 5 for each person you name, 5 more once you add any date or place, and 5 more for a story or memory. They count toward your total and toward unlocking this theme's intro and advanced resources.</p>
<p class="note small">Tips from the guides in this theme: mark family legends as legends, and note where each fact came from (a person, a certificate, a gravestone). Be careful with details about living relatives if you ever share the chart.</p>`,
      qs: [{ id: "ft", type: "tree", prompt: "My family chart" }] },
    { h: "Where to look next",
      body: `<p>When a box stays empty, the other resources here can help: list what you know and who to ask in <a href="#r-h-know-gaps">Start with what you know</a>, then use the <a href="#r-h-question-bank">question pool</a> on a relative. Remember Charlton's warning in <a href="#r-h-evidence">the evidence guide</a>: stories about people from before the teller's own lifetime are passed-down accounts, worth recording and worth checking.</p>`,
      qs: [{ id: "ft2", type: "text", prompt: "The next gap I want to fill, and who or what might fill it:" }] }
  ],
  related: ["h-know-gaps", "h-question-bank", "h-evidence"],
  sources: [S_NM, S_AL, { cite: "Ahnentafel numbering (Eytzinger, 1590; popularised by Stephan Kekulé von Stradonitz, 1898).", find: "Explained in most genealogy guides, e.g. FamilySearch's research wiki." }],
  similar: [{ name: "FamilySearch Family Tree (free, shared)", where: "familysearch.org" }, { name: "Gramps (free, open-source genealogy software that keeps your data on your computer)", where: "gramps-project.org" }, { name: "Smithsonian guide: illustrated family tree annotated with stories", where: "folklife.si.edu" }]
},

/* ---------- 1. What you know and what's missing ---------- */
{
  id: "h-know-gaps", theme: "H", cat: "worksheet", level: 1, ev: "practice", mins: 25, format: "Planning worksheet",
  title: "Start with what you know: names, gaps and the people to ask",
  summary: "Write down what you already know about your family, list what's missing, and pick who to ask first. The first three steps of a family oral history.",
  adapted: { title: "How to Do a Family Oral History", by: "National Museum of African American History and Culture", year: 2021, where: "nmaahc.si.edu", note: "Combined with the heading sheet from Allee's Family History Questionnaire and the Smithsonian guide's 'Getting started'." },
  sections: [
    { h: "Why start here",
      body: `${SAFE}<p>The NMAAHC guide begins before any interview: <b>list what you already know</b>, then <b>list what you don't</b>, then <b>work out which elders hold the answers</b>. The Smithsonian guide adds a fourth question: what is your <b>goal</b>? A clear focus (a recipe, a migration, what your mother's childhood was like) decides whom you ask and what you ask.</p>
<p>Allee's 1981 questionnaire suggests heading your notes with full names, dates and places of birth (and marriage or death) for yourself, your parents, your siblings and your children. It's a quick way to see where the blanks are.</p>`,
      qs: [{ id: "kg1", type: "text", prompt: "My goal: what am I most curious about, or most afraid of losing?" }] },
    { h: "What I know",
      body: `<p>Write down names, dates, places, jobs, moves and stories you've heard. Don't check anything yet; just get it out of your head. Family legends count too: mark them as legends.</p>`,
      qs: [{ id: "kg2", type: "log", prompt: "People I know about", fields: [{ k: "n", label: "Name (and nickname)", type: "text" }, { k: "r", label: "Relation to me", type: "text" }, { k: "w", label: "Born / lived / died (what I know)", type: "text" }, { k: "s", label: "A story or fact about them", type: "textarea" }] }] },
    { h: "What's missing",
      body: `<p>Now list the gaps: a grandparent's maiden name, why the family moved, what a great-aunt did in the war, where a recipe came from, who's in an unlabelled photo.</p>`,
      qs: [{ id: "kg3", type: "text", prompt: "Gaps and questions I'd like answered:" },
        { id: "kg4", type: "checks", prompt: "Things around the house that could help (the NMAAHC and Smithsonian guides both suggest looking first):", options: ["Photo albums and loose photos", "Letters, diaries or address books", "A family Bible or birth, marriage and death records", "Newspaper clippings or obituaries", "Recipes in someone's handwriting", "Heirlooms, tools or keepsakes", "Home movies or old recordings", "Military, immigration or school papers"] }] },
    { h: "Who to ask",
      body: `<p>Think about who knows the most, who is oldest, and who you're comfortable with. The Smithsonian guide suggests doing your <b>first interview with someone you feel at ease with</b>, and listening for leads ("You should ask Aunt Judith about that"). Allee's questionnaire also works for <b>yourself</b>: you are someone's elder too.</p>`,
      qs: [{ id: "kg5", type: "log", prompt: "People to talk to", fields: [{ k: "n", label: "Name", type: "text" }, { k: "k", label: "What they might know", type: "text" }, { k: "d", label: "Contact by", type: "date" }] },
        { id: "kg6", type: "date", prompt: "I'll make the first contact by:" }] }
  ],
  related: ["h-family-tree", "h-question-bank", "h-interview-plan"],
  sources: [S_NM, S_SI, S_AL],
  similar: [{ name: "FamilySearch (free family tree and Memories)", where: "familysearch.org" }, { name: "Library of Congress American Folklife Center, Folklife and Fieldwork", where: "loc.gov/folklife" }]
},

/* ---------- 2. Question bank ---------- */
{
  id: "h-question-bank", theme: "H", cat: "reference", level: 1, ev: "practice", mins: 20, format: "Reference sheet",
  title: "A family history question pool: what to ask, by life stage and topic",
  summary: "How the main guides organise their questions (by life stage, by family folklore, by tender topics), a few examples of each in my words, and how to use a list without reading from it.",
  adapted: { title: "Family History Sample Outline (UCLA); Some Possible Questions (Smithsonian); Great Questions (StoryCorps); 100 questions to ask your grandparents (Yourtale); A Family History Questionnaire (Allee)", by: "Several authors", year: "", where: "the links under Sources", note: "The full lists are copyrighted; this sheet summarises their structure and paraphrases a few questions." },
  sections: [
    { h: "Use the list as a pool, not a script",
      body: `<p>Every guide says the same thing: <b>questions are guideposts</b>. Charlton calls an outline a <i>shopping list</i>: memory doesn't follow its order. Yourtale's method is practical:</p>
<ul><li>Bring <b>6 to 10</b> questions to a sitting. A good answer can take 7 to 10 minutes.</li>
<li>Ask, then <b>stop talking</b> and wait through the silence.</li>
<li>Move from <b>childhood toward reflection</b>; memory warms up that way. Save tender questions for later and end on something warm.</li>
<li>Follow the doors that open ("What was his name?"). Ask about <b>one specific</b> year or holiday rather than "usually".</li>
<li>For people in their nineties, keep sittings short.</li></ul>
<p>The Smithsonian guide prefers questions starting with <b>how, what</b> or <b>why</b> over "did you": "How did you learn your trade?" rather than "Did you like learning your trade?"</p>`,
      qs: [{ id: "qb1", type: "mc", prompt: "Your grandmother starts talking about church before you've reached your questions on school. What do the guides suggest?", options: ["Steer her back to school, since it's next on your list", "Follow her; come back to school later if there's time", "Turn the recorder off until she's back on topic"], answer: 1, explain: "Charlton: don't cut someone off just because another topic comes first on the list. The Smithsonian guide: be ready to detour onto a rich subject." }] },
    { h: "By life stage (UCLA)",
      body: `<p>UCLA's outline runs in four parts:</p>
<ol><li><b>Early childhood and family background</b>: parents and their stories, the community you grew up in, early school, friends and play.</li>
<li><b>Teenage years</b>: changes in the family, school, first jobs, social life.</li>
<li><b>Adulthood</b>: education and work, relationships, raising children (including what heirlooms and values were passed on), hobbies.</li>
<li><b>Overview and evaluation</b>: greatest satisfactions, how the world changed, and big events lived through (the Depression, wars, movements, discrimination, immigration, the first radio, TV or computer).</li></ol>
<p>Allee's 1981 questionnaire covers similar ground in more detail: grandparents; the childhood home; family relations; income and livelihood; holidays and seasons; friends and games; school; getting around; higher education and career; marriage and later life; and philosophy and outlook, ending with counsel for future generations.</p>`,
      qs: [] },
    { h: "Family folklore (Smithsonian)",
      body: `<p>The Smithsonian guide asks about the <b>living traditions</b> a family keeps, not only dates. Its topics, with an example of each in my words:</p>
<ul><li><b>The family name</b> and nicknames: where did they come from? Any naming traditions?</li>
<li><b>Arriving and settling</b>: how did the family come to live here? What did they bring, and what did they leave behind?</li>
<li><b>Languages</b>: which language is used for jokes, prayers or arguments?</li>
<li><b>Stories about parents and grandparents</b>, and <b>courtship stories</b>: how did they meet?</li>
<li><b>Childhood</b>: games, songs, homemade toys, home entertainment.</li>
<li><b>Sayings</b>: the guide's example is a family that calls out a long-ago peddler's name whenever someone interrupts.</li>
<li><b>Holidays, foodways and reunions</b>: who makes the special dish, and what stories go with it?</li>
<li><b>Heirlooms and photo albums</b>: how was this handed down? Who is in this picture?</li>
<li><b>Place and community</b>: can you draw a map of the neighbourhood or farm you grew up on?</li>
<li><b>Skills and traditions</b>: who taught you, how do you judge excellence, and who is learning it now?</li></ul>`,
      qs: [{ id: "qb2", type: "checks", prompt: "Topics I'd like to start with:", options: ["Childhood and the family home", "Parents and grandparents", "Migration and settling", "Courtship and marriage", "Work and making a living", "Holidays, food and recipes", "Heirlooms and photos", "Historical events lived through", "Skills or crafts", "Reflection and advice"] }] },
    { h: "Tender and reflective questions (StoryCorps, NMAAHC)",
      body: `<p>StoryCorps groups its questions by relationship and situation: grandparents, parents, raising children, growing up, love and marriage, work, religion, military service, serious illness, remembering someone who has died, family heritage and justice. Its reflective questions are the ones people remember most. Paraphrased examples:</p>
<ul><li>Who has been most important in your life, and what did they teach you?</li>
<li>What are you proudest of?</li>
<li>How would you like to be remembered?</li>
<li>Is there something you've never told me that you'd like me to know?</li>
<li>If this were our last conversation, what would you want to say?</li></ul>
<p>NMAAHC suggests similar closers and <b>sensory follow-ups</b> (what did it smell like, sound like?). Yourtale marks tender questions as optional: if someone doesn't want to answer, let it go.</p>`,
      qs: [{ id: "qb3", type: "text", prompt: "Draft 6 to 10 questions for a first sitting, from easy to reflective:" }] }
  ],
  related: ["h-know-gaps", "h-interview-craft", "h-life-letter"],
  sources: [S_UCLA, S_SI, S_SC, S_YT, S_AL, S_NM],
  similar: [{ name: "StoryCorps app", where: "storycorps.org (records a guided conversation and can archive it at the Library of Congress)" }, { name: "Library of Congress Veterans History Project", where: "loc.gov/vets" }]
},

/* ---------- 3. Interview craft (reading guide) ---------- */
{
  id: "h-interview-craft", theme: "H", cat: "academic", level: 2, ev: "foundational", mins: 30, format: "Reading guide",
  title: "Reading guide: how to interview (Charlton, Oral History for Texans, ch. 3)",
  summary: "Charlton's six principles of the oral history interview, open and closed questions, the seven probes, and the Smithsonian guide's practical advice for the conversation itself.",
  adapted: { ...CH, note: "Pages 21–31 paraphrased, with practical tips from the Smithsonian guide. The second half of the chapter is in the advanced guide." },
  sections: [
    { h: "Part 1. What an interview is",
      body: `<p>Charlton calls the recording a <b>"trialogue"</b>: the recorder is an invited third party, and it should never be hidden. His six principles:</p>
<ol><li>It's a <b>unique two-way exchange</b>, shaped by both people.</li>
<li>It differs from conversation because its <b>purpose is to preserve</b> history.</li>
<li>It's a <b>creative act</b> that makes a new document that didn't exist before.</li>
<li>It can be <b>autobiographical</b> (a life) or <b>topical</b> (an event, a trade).</li>
<li>It rests on <b>empathy, participation and observation</b>: the interviewer aims to be a near-perfect listener.</li>
<li>It <b>supplements</b> the written record rather than replacing it.</li></ol>
<p>Rapport comes first: explain the purpose, make some small talk, be courteous. The Smithsonian guide adds: seek out what people can tell you about <b>the present</b> too (how traditions have changed), and ask for <b>stories</b>, which carry values and identity even when they aren't strictly factual.</p>`,
      qs: [{ id: "ic1", type: "mc", prompt: "According to Charlton, what sets an oral history interview apart from an ordinary conversation?", options: ["It's always about famous events", "Its aim is to preserve history in a new document", "Only the interviewer speaks freely", "It has to follow a fixed questionnaire"], answer: 1, explain: "The purpose of preservation, and the creation of a new document, are what make it different (principles 2 and 3)." },
        { id: "ic2", type: "mc", prompt: "Is it acceptable to record without the person knowing, if it makes them more relaxed?", options: ["Yes, for family members", "Yes, if you delete it later", "No: the recorder is an invited guest, never a secret one"], answer: 2, explain: "Charlton and the Smithsonian guide both say never to record without the person's knowledge." }] },
    { h: "Part 2. Open and closed questions",
      body: `<p><b>Open questions</b> ("Tell me about…", "What was it like…") give the person room and are the backbone of the interview. <b>Closed questions</b> pin down details: a date, a name, a number. Use them after an open answer to fix what you need.</p>
<p>The Smithsonian guide's tips for the conversation:</p>
<ul><li>Start with something easy, like where they were born and grew up, or a story you've heard them tell.</li>
<li>Avoid yes-or-no questions; follow up with "Could you explain?", "Can you give me an example?", "How did that happen?"</li>
<li>Keep eye contact, nod and smile. <b>Don't interrupt</b>, and don't fear silences.</li>
<li>Use photos, letters, heirlooms and tools to jog memory.</li>
<li>Don't switch the recorder on and off: it suggests some of what they say isn't worth keeping.</li>
<li>Watch for tiredness; one to two hours is usually enough for one session.</li></ul>`,
      qs: [{ id: "ic3", type: "grid", prompt: "Open or closed?", rows: ["What was a school day like for you?", "What year did you move to Houston?", "Tell me about the farm.", "Was your father strict?", "How did you two meet?"], cols: ["Open", "Closed"], answers: [0, 1, 0, 1, 0] }] },
    { h: "Part 3. The seven probes",
      body: `<p>Probes keep an answer going or sharpen it. Charlton (drawing on Gorden's <i>Interviewing</i>) lists seven:</p>
<dl class="defs"><dt>Silence</dt><dd>Wait. A pause often brings more than a new question.</dd>
<dt>Encouragement</dt><dd>"Mm-hm", "I see", a nod: keep going.</dd>
<dt>Immediate elaboration</dt><dd>"Tell me more about that."</dd>
<dt>Immediate clarification</dt><dd>"What do you mean by 'the bottoms'?"</dd>
<dt>Retrospective elaboration</dt><dd>Return later to something said earlier and ask for more.</dd>
<dt>Retrospective clarification</dt><dd>Return later to clear up something unclear.</dd>
<dt>Mutation</dt><dd>Change direction to a new line of questioning.</dd></dl>
<p>Two advanced probes, to use sparingly: <b>recapitulation</b> (ask them to go over a period again, often from the beginning) and the <b>reflective</b> probe (mirror back what they said, as a question).</p>`,
      qs: [{ id: "ic4", type: "mc", prompt: "Twenty minutes ago your uncle mentioned 'the trouble in '68' and moved on. Now there's a lull. Which probe fits?", options: ["Immediate clarification", "Retrospective elaboration", "Mutation", "Encouragement"], answer: 1, explain: "Going back to something said earlier and asking for more is retrospective elaboration." },
        { id: "ic5", type: "mc", prompt: "Which probe is often the most powerful and the hardest for new interviewers?", options: ["Silence", "Mutation", "Recapitulation"], answer: 0, explain: "Charlton, the Smithsonian guide and Yourtale all stress not filling the pause." },
        { id: "ic6", type: "text", prompt: "Which of these probes do I already use in ordinary conversation, and which would I like to practise?" }] }
  ],
  related: ["h-interview-advanced", "h-question-bank", "a-oars-open"],
  sources: [S_CH, S_SI, { cite: "Gorden, R. L. (1975). Interviewing: Strategy, Techniques, and Tactics (rev. ed.). Homewood, IL: Dorsey Press.", find: "Libraries; Charlton's source for the probes and funnels." }],
  similar: [{ name: "Ives, E. D. (1980). The Tape-Recorded Interview", where: "University of Tennessee Press" }, { name: "Southern Oral History Program, A Practical Guide to Oral History", where: "sohp.org" }, { name: "OARS reflective listening (theme A)", where: "In this hub" }]
},

/* ---------- 4. Ethics and consent ---------- */
{
  id: "h-ethics", theme: "H", cat: "academic", level: 2, ev: "foundational", mins: 25, format: "Reading guide",
  title: "Consent, ownership and respect: ethics for family interviews",
  summary: "The Oral History Association's principles (2009), Craig & Callinan's consent steps for a family record, and what a release form covers. Who owns a recording, and what you owe the person who made it with you.",
  adapted: { title: "Principles and Best Practices (2009)", by: "Oral History Association", year: 2009, where: "oralhistory.org (since superseded by the 2018 version)", note: "Combined with Craig & Callinan's step-by-step checklist and the Smithsonian guide's release form." },
  sections: [
    { h: "Part 1. General principles (OHA 2009)",
      body: `<p class="note small">The OHA replaced this document in 2018. The core ideas carry over, but read the current version if you plan to share interviews beyond the family.</p>
<ul><li><b>Informed, voluntary consent.</b> The narrator should know the purpose, the likely uses, and their right to refuse a question or withdraw.</li>
<li><b>Copyright</b> in the recording belongs to the narrator (and interviewer) until they sign it over or license it.</li>
<li><b>Respect</b>: the narrator has equal authority over the story, in their own style and language. Avoid stereotypes and manipulation.</li>
<li><b>Names</b>: narrators are identified by name unless anonymity is agreed.</li>
<li><b>Preservation and access</b> plans should be explained up front.</li>
<li>Use the best equipment you can afford, and <b>don't make promises you can't keep</b>.</li></ul>`,
      qs: [{ id: "et1", type: "mc", prompt: "Under the 2009 principles, who holds copyright in a recorded interview before any release is signed?", options: ["The interviewer alone", "The narrator (with the interviewer), until they assign or license it", "Whoever stores the file"], answer: 1, explain: "Narrators hold copyright until they sign a release or licence." }] },
    { h: "Part 2. Consent for a family record (Craig & Callinan)",
      body: `<p>Craig & Callinan write for interviews that stay in the family. Their consent steps:</p>
<ol><li>At <b>first contact</b>, explain it's a family record and check the person can consent (capacity).</li>
<li>In a <b>preliminary chat</b> (unrecorded), ask about sensitive topics and no-go areas, who will hold the recording, photo or video permission, and mention the consent form.</li>
<li>On the day, sign the form <b>in duplicate</b>, one copy each.</li>
<li>Afterwards, send the transcript for <b>review</b> and explain they can <b>redact</b> anything.</li>
<li>Reconfirm it's a family record. Any other use (a library, a book, online) needs a <b>separate signed agreement</b> and a conversation about copyright and access.</li></ol>
<p>NMAAHC asks for a signed release too, and the Smithsonian guide reminds younger interviewers to involve a parent or guardian.</p>`,
      qs: [{ id: "et2", type: "mc", prompt: "Your aunt agreed to a family recording. A year later you'd like to post a clip online. What do Craig & Callinan advise?", options: ["Fine, since she already agreed to be recorded", "Ask first, and get a separate signed agreement for that use", "Fine if you blur her name"], answer: 1, explain: "Uses beyond the family record need their own agreement." }] },
    { h: "Part 3. What a release covers",
      body: `<p>The Smithsonian's sample release records the project, date, interviewer, file names and narrator, then states the uses agreed to (research, education, publication, exhibition, the web) and that the narrator <b>keeps</b> any copyright or performance rights. It ends with signatures and a space for <b>restrictions</b>: topics to remove, a date before which it can't be heard, or limits on who can access it.</p>
<p>Honour any restriction. In the OHA's words, act in good faith with new technologies too: a recording made for the family can travel far once it's online.</p>`,
      qs: [{ id: "et3", type: "text", prompt: "What would I want to agree with my narrator before recording? (Who keeps copies, who can hear it, anything off-limits.)" }] }
  ],
  related: ["h-interview-plan", "h-after", "h-interview-craft"],
  sources: [S_OHA, S_CC, S_SI, S_NM],
  similar: [{ name: "Oral History Association, Principles and Best Practices for Oral History (2018)", where: "oralhistory.org" }, { name: "Oral History Australia, Guidelines of Ethical Practice", where: "oralhistoryaustralia.org.au" }]
},

/* ---------- 5. Interview planner ---------- */
{
  id: "h-interview-plan", theme: "H", cat: "worksheet", level: 2, ev: "practice", mins: 30, format: "Planning worksheet",
  title: "Plan a family interview: from first contact to the day itself",
  summary: "A step-by-step planner built on Craig & Callinan's checklist and the NMAAHC and Smithsonian guides: contact, preliminary chat, research, equipment, and the day.",
  adapted: { ...CC, note: "Stages 1–6 of the step-by-step checklist, plus their equipment list, with steps from the NMAAHC and Smithsonian guides." },
  sections: [
    { h: "Preparation and first contact",
      body: `${SAFE}<p>Craig & Callinan start with <b>preparation</b>: gather your kit and practise with it, decide the scope and who to ask, do some research, and think about ethics. At <b>first contact</b>, explain that it's a family record, and arrange a short follow-up chat.</p>`,
      qs: [{ id: "ip1", type: "line", prompt: "Who I'll interview, and the scope (a life, a topic, a period):" },
        { id: "ip2", type: "date", prompt: "Date for the preliminary chat:" }] },
    { h: "The preliminary chat",
      body: `<p>An unrecorded chat (the OHA calls it a pre-interview) lets you agree the details. Craig & Callinan's list covers sensitive topics and no-go areas, who will keep the recording, the place, any access needs (hearing, mobility, time of day), photo or video permission, and a heads-up about the consent form.</p>`,
      qs: [{ id: "ip3", type: "checks", prompt: "Agreed in the chat:", options: ["Topics to avoid or approach gently", "Who will keep the recording", "Where we'll meet", "Access needs and best time of day", "Photo or video permission", "Consent form mentioned", "Date and time"] },
        { id: "ip4", type: "text", prompt: "Notes: no-go areas, things to research, objects to ask them to bring out:" }] },
    { h: "Research and an interview guide",
      body: `<p>The NMAAHC guide suggests background research: photos, vital records, clippings, and what was happening in the places and eras they lived through. The Smithsonian guide suggests building the interview <b>like a story</b>, with a beginning, middle and end, and knowing which questions are key without being tied to the list.</p>`,
      qs: [{ id: "ip5", type: "text", prompt: "My guide: three or four topics in order, with a key question for each." }] },
    { h: "Equipment",
      body: `<p>Craig & Callinan's checklist and the Smithsonian's overlap: a charged recorder (a phone works if it's charged and in aeroplane mode), spare battery and memory card, cables and an adaptor, headphones, a microphone if you have one, your question guide, a notebook and pen, two blank consent forms, a camera, water and tissues. The day before: charge everything, clear the memory, do a test recording, pack, and send a reminder.</p>`,
      qs: [{ id: "ip6", type: "checks", prompt: "Packed and tested:", options: ["Recorder or phone, charged", "Spare battery or power bank", "Spare memory card or free space", "Headphones", "Microphone and stand", "Question guide", "Notebook and pen", "Two consent forms", "Camera", "Water and tissues", "Test recording played back"] }] },
    { h: "On the day",
      body: `<p>Greet them, have a cup of tea, and sign the consent forms. Choose the <b>quietest room</b>, ideally with soft furnishings; close windows; put both phones in aeroplane mode; switch off loud clocks, radios and dishwashers. Place the microphone nearer the narrator than yourself.</p>
<p>Start the recording with a spoken label: your name, theirs, the date, the place and the topic (Charlton, the OHA and NMAAHC all suggest this; repeat it after breaks). Check in during the interview and at the end, offer support if something painful came up, take a photo if they agree, and thank them on the recording.</p>`,
      qs: [{ id: "ip7", type: "date", prompt: "Interview date:" },
        { id: "ip8", type: "line", prompt: "My opening label (who, when, where, what):" }] }
  ],
  related: ["h-ethics", "h-after", "h-interview-craft"],
  sources: [S_CC, S_NM, S_SI, S_OHA],
  similar: [{ name: "Oral History Australia, Oral History Handbook (Robertson, 2025)", where: "oralhistoryaustralia.org.au" }, { name: "Baylor University Institute for Oral History, workshop on the web", where: "baylor.edu/oralhistory" }]
},

/* ---------- 6. After the interview ---------- */
{
  id: "h-after", theme: "H", cat: "worksheet", level: 2, ev: "practice", mins: 25, format: "Planning worksheet",
  title: "After the interview: log it, back it up, and keep it for the next generation",
  summary: "Craig & Callinan's eight preservation tips and editing steps, the Smithsonian's audio log and context notes, and a plan for who looks after the recordings when you can't.",
  adapted: { ...CC, note: "Stages 7–8 of the step-by-step checklist and the Simple Preservation Tips, with the Smithsonian guide's 'After the interview' and sample forms." },
  sections: [
    { h: "The same day",
      body: `<p>Craig & Callinan: <b>download the files immediately</b>, label the original <b>MASTER</b> with the date and the narrator's name, and back it up to two or three places, at least one away from home. Store the memory card, write a short summary while it's fresh, and file the signed agreement.</p>
<p>The Smithsonian guide's <b>interview context</b> notes: where and when it took place, background noise, who else was there, key themes, and other documents (photos, clippings).</p>`,
      qs: [{ id: "af1", type: "text", prompt: "Context and summary: where, when, who was there, and the main themes:" }] },
    { h: "An audio log",
      body: `<p>Full transcripts are valuable but slow. The Smithsonian suggests an <b>audio log</b>: a topic-by-topic list with the time each topic starts, and word-for-word transcription only for passages you may want to quote. Tools like Whisper or Otter can make a rough transcript; check it against the recording.</p>`,
      qs: [{ id: "af2", type: "log", prompt: "Audio log", fields: [{ k: "t", label: "Time (mm:ss)", type: "text" }, { k: "c", label: "Topic and contents", type: "textarea" }] }] },
    { h: "Editing and review",
      body: `<p>Work on a copy labelled <b>TO EDIT</b>, never the master. Trim the start and end, transcribe or timestamp, then <b>send the transcript to the narrator</b> and remind them they can remove anything. Make their changes, reconfirm that it's a family record, and send them their final copy. The Smithsonian guide adds a thank-you note, with a copy of the recording if possible.</p>`,
      qs: [{ id: "af3", type: "checks", prompt: "Done so far:", options: ["Master saved and labelled", "Backed up in 2–3 places", "Summary written", "Agreement filed", "Edit copy made", "Log or transcript done", "Sent to narrator for review", "Their changes made", "Final copy and thank-you sent"] }] },
    { h: "A preservation plan",
      body: `<p>Craig & Callinan's tips for keeping recordings at home:</p>
<ol><li>Download straight away and write a summary.</li><li>Label the master with the date and name.</li>
<li>Keep <b>three copies in different places</b>: a computer, a cloud service, a drive kept elsewhere, or a USB stick in a fireproof box.</li>
<li>Protect them with passwords.</li><li>Tell a trusted family member how it's set up.</li>
<li><b>Name a future custodian.</b></li><li>Review regularly, since formats and services change.</li>
<li>Talk with the narrator about their own copy.</li></ol>
<p>The OHA adds: prefer common, non-proprietary file formats, and plan for formats going out of date.</p>`,
      qs: [{ id: "af4", type: "line", prompt: "Where my three copies live:" },
        { id: "af5", type: "line", prompt: "Who will look after them after me:" },
        { id: "af6", type: "date", prompt: "Next check that the files still open:" }] }
  ],
  related: ["h-interview-plan", "h-share", "h-ethics"],
  sources: [S_CC, S_SI, S_OHA, S_NM],
  similar: [{ name: "FamilySearch Memories (free storage for audio, photos and stories)", where: "familysearch.org" }, { name: "Audacity (free audio editor)", where: "audacityteam.org" }]
},

/* ---------- 7. Life letter ---------- */
{
  id: "h-life-letter", theme: "H", cat: "selfcare", level: 1, ev: "practice", mins: 20, format: "Reflective writing",
  title: "Your own story, as a letter to your family",
  summary: "Allee's 1981 method for writing your own family history: a few prompts at a time, short sittings, no need for polish, written as a letter to the people who come after you.",
  adapted: { title: "A Family History Questionnaire", by: "Virginia Allee (distributed by Judith L. Warren, Texas Agricultural Extension Service)", year: 1981, where: "Texas A&M University System", note: "The method is summarised and the prompts are paraphrased and grouped; the original has about 160." },
  sections: [
    { h: "The method",
      body: `<p>Allee wrote her questionnaire as a "mind jogger" for writing your own life or a relative's. Her advice:</p>
<ul><li>Read only a few questions ahead, and <b>skip</b> any that don't spark anything.</li>
<li>Don't aim for a finished composition: notes and fragments are fine.</li>
<li>Work in <b>short periods</b>.</li>
<li>Write it as a <b>letter to your family</b>, to the grandchildren or descendants who will want to know what your life was like.</li></ul>
<p>Pick one block below per sitting.</p>`,
      qs: [{ id: "ll1", type: "line", prompt: "Who I'm writing to:" }] },
    { h: "Where I come from",
      body: `<p>Prompts paraphrased from Allee's sections on grandparents and the childhood home: what you know of your grandparents and how they lived; the house you grew up in, room by room; what the family did for a living and whether money was tight.</p>`,
      qs: [{ id: "ll2", type: "text", prompt: "Dear …, here's where I come from:" }] },
    { h: "Days, seasons and ordinary life",
      body: `<p>From her sections on holidays, friends, school and getting around: a typical day as a child; a holiday you remember in detail; the games you played; how you got to school; what your town looked and sounded like.</p>`,
      qs: [{ id: "ll3", type: "text", prompt: "What ordinary life was like:" }] },
    { h: "Work, love and later life",
      body: `<p>From her sections on career, marriage and later life: how you chose your work; how you met the important people in your life; what surprised you about being an adult.</p>`,
      qs: [{ id: "ll4", type: "text", prompt: "The turns my life took:" }] },
    { h: "What I'd want you to know",
      body: `<p>Allee ends with philosophy and outlook, including counsel for future generations. StoryCorps and NMAAHC ask similar closers: what you're proudest of, how you'd like to be remembered.</p>`,
      qs: [{ id: "ll5", type: "text", prompt: "What I've learned, and what I hope for you:" }] }
  ],
  related: ["h-question-bank", "f-tombstone", "h-cultural-marker"],
  sources: [S_AL, S_SC, S_NM],
  similar: [{ name: "StoryCorps, Great Questions (use them on yourself)", where: "storycorps.org" }, { name: "Margaret Mead's grandparent book (see the Smithsonian guide)", where: "folklife.si.edu" }]
},

/* ---------- 8. Cultural marker ---------- */
{
  id: "h-cultural-marker", theme: "H", cat: "worksheet", level: 1, ev: "practice", mins: 20, format: "Reflection exercise",
  title: "The cultural marker: an object that says where you come from",
  summary: "The Smithsonian guide's cultural marker exercise: choose an heirloom, photo or tool that helps define who you are, write about it, and use it to start a conversation.",
  adapted: { ...SI, note: "The Cultural Marker Exercise from the sample forms, adapted for one person or a family gathering." },
  sections: [
    { h: "Choose your object",
      body: `<p>The exercise asks you to think of an <b>object or photo</b> that helps define who you are or where you're from. The guide's examples: a photograph of your grandparents, an old tool your father used, lace from a wedding dress.</p>`,
      qs: [{ id: "cm1", type: "line", prompt: "My cultural marker:" }] },
    { h: "Write about it",
      body: `<p>Write <b>at least a page</b>: where it came from, who used it, how it reached you, and what it says about your family and culture. The Smithsonian guide's heirloom questions help: why is it valuable to you, how was it handed down, and what stories go with it?</p>`,
      qs: [{ id: "cm2", type: "text", prompt: "What this object means:" }] },
    { h: "Share it",
      body: `<p>In the original exercise, each person presents their object for <b>three minutes</b>, then people pair up and interview each other using the objects as a starting point. You can do this at a family dinner: ask everyone to bring one thing, and record the stories (with permission).</p>
<p>Afterwards, the guide's homework: review what you gathered and think about how to <b>improve your interviewing</b>.</p>`,
      qs: [{ id: "cm3", type: "text", prompt: "Who I'd like to ask about their own marker, and what I'd ask:" }] }
  ],
  related: ["h-share", "h-life-letter", "h-know-gaps"],
  sources: [S_SI],
  similar: [{ name: "Smithsonian Center for Folklife and Cultural Heritage, education resources", where: "folklife.si.edu" }, { name: "Local Learning: The National Network for Folk Arts in Education", where: "locallearningnetwork.org" }]
},

/* ---------- 9. Sharing ---------- */
{
  id: "h-share", theme: "H", cat: "worksheet", level: 2, ev: "practice", mins: 20, format: "Project planner",
  title: "Share what you've gathered: recipe books, treasure chests and grandparent books",
  summary: "The Smithsonian guide's ideas for turning interviews into something a family can keep: a recipe book, an exhibition or heritage box, a scrapbook in Margaret Mead's style, a quilt, a song.",
  adapted: { ...SI, note: "From 'Presenting Your Findings'. Margaret Mead's essay is summarised, not quoted." },
  sections: [
    { h: "Ways to present",
      body: `<p>The simplest option is to index or transcribe the recordings and store them where family can reach them. Beyond that, the guide's ideas:</p>
<ul><li><b>A family recipe book.</b> Its example is a family that recorded their 95-year-old grandmother making her famous coconut cake, from choosing the coconut to serving it, along with her stories, and printed a 43-page booklet.</li>
<li><b>An exhibition</b>: photos and objects with short labels and quotes from your interviews. Or a <b>treasure chest</b> of keepsakes, each with a label, "unpacked" at a gathering, or a <b>heritage box</b> (about 18 × 24 inches) laid out to tell one person's story.</li>
<li><b>A family scrapbook</b> or "grandparent book".</li>
<li>A <b>memory quilt</b>, an illustrated family tree annotated with stories, an essay or a song.</li></ul>`,
      qs: [{ id: "sh1", type: "choice", prompt: "The project that appeals most:", options: ["Recipe book", "Exhibition or treasure chest", "Heritage box", "Scrapbook or grandparent book", "Annotated family tree", "Memory quilt", "Essay, song or podcast"] }] },
    { h: "Margaret Mead's grandparent book",
      body: `<p>The guide reprints part of an essay by anthropologist Margaret Mead (with Rhoda Métraux, 1978). Her ideas, summarised:</p>
<ul><li>Make "grandmother and grandfather books": albums reaching back as far as the oldest member can remember. There's no fixed form: a big loose-leaf binder works.</li>
<li>Hold the first sessions around the biggest table, with the evidence out: the family Bible, marriage lines, passports, address books, luggage tags, letters.</li>
<li>Ask grandparents what <b>their</b> grandparents told them, so a child can feel the reach of four generations.</li>
<li>Don't worry if family legends are romanticised: legends are part of a family's history too.</li>
<li>Stories of mischief and failure make grumpy uncles and strict parents human to children.</li>
<li>Make a timeline that puts family births and marriages beside historical events, so history feels close.</li></ul>`,
      qs: [{ id: "sh2", type: "text", prompt: "What would go in my family's book? Who would I invite to the first session?" },
        { id: "sh3", type: "date", prompt: "A date to start:" }] }
  ],
  related: ["h-after", "h-cultural-marker", "h-life-letter"],
  sources: [S_SI, { cite: "Mead, M., & Métraux, R. (1978). \"Making a grandparent book\", in An Interview with Santa Claus. New York: Walker and Company. Excerpted in the Smithsonian guide.", find: "Libraries; excerpt on pp. 35–39 of the Smithsonian guide." }],
  similar: [{ name: "Zeitlin, Kotkin & Baker (1982). A Celebration of American Family Folklore", where: "Pantheon; libraries" }, { name: "Larry Long, Here I Stand: Elders' Wisdom, Children's Song", where: "Smithsonian Folkways" }]
},

/* ---------- 10. Advanced interviewing ---------- */
{
  id: "h-interview-advanced", theme: "H", cat: "academic", level: 3, ev: "foundational", mins: 30, format: "Reading guide",
  title: "Reading guide: interview strategy, funnels and setting (Charlton, ch. 3, part 2)",
  summary: "Charlton's 25 strategies condensed, funnel and inverted-funnel sequences, and how the setting and the equipment shape what people say.",
  adapted: { ...CH, note: "Pages 27–35 paraphrased; the strategies are grouped rather than numbered." },
  sections: [
    { h: "Part 1. Strategies, grouped",
      body: `<p>Charlton lists 25 strategies. Grouped:</p>
<dl class="defs"><dt>Opening</dt><dd>Start with biography, or with the "obvious" question the person expects. Save sensitive questions until there's rapport.</dd>
<dt>Asking</dt><dd>Brief, broad questions, <b>one at a time</b>, in plain words; awkward phrasing is fine. Avoid <b>leading</b> questions. Ask for physical descriptions, and say "help me understand".</dd>
<dt>Following</dt><dd>Be curious ("tell me more"). Ask the <b>other side</b>: if they've told you the joys, ask about the problems. Probe until memory runs dry: ask for a second and third example, then which mattered most. Ask about their vantage point: were they there, or did they hear about it?</dd>
<dt>Stance</dt><dd>Reassure; don't dispute. Show you've prepared without playing the expert. Allow some rambling. Ask for evaluation: "How important was that in the long run?"</dd>
<dt>Practicalities</dt><dd>Let the recorder run. Sit close enough for eye contact and watch for fatigue. Work from a list of topics, not a rigid script, and use photos and clippings. Interview <b>one person at a time</b>: even one extra person can change the level of trust.</dd>
<dt>Closing</dt><dd>Label the recording at the start (and end). Thank them on the recording. Afterwards, linger a few minutes: it's a good time to ask for another session and to notice letters, diaries or photos worth preserving.</dd></dl>
<p>Underneath all of them: a <b>non-judgemental, open-minded</b> attitude and real appreciation for the person's effort.</p>`,
      qs: [{ id: "ia1", type: "mc", prompt: "Your mother is telling you about her first job and your father keeps adding corrections. What does Charlton suggest?", options: ["Let them argue it out on the recording", "Generally interview one person at a time", "Turn off the recorder until he leaves"], answer: 1, explain: "Strategy 22: a second person in the room can change the level of trust." },
        { id: "ia2", type: "mc", prompt: "Which of these is a leading question?", options: ["What was the mill like to work in?", "The mill was a terrible place to work, wasn't it?", "Tell me about your first day at the mill."], answer: 1, explain: "It supplies the answer you expect; the others leave room for the narrator's view." }] },
    { h: "Part 2. Funnels",
      body: `<p>Probes work best in sequences. A <b>funnel</b> moves from general to specific on one topic, with each question narrower than the last, ending perhaps on a closed question. Charlton's example (paraphrased): why did you go into business, how did you choose it, where did you set up, how did you finance it, how long did the loan take to repay, what was the interest rate?</p>
<p>An <b>inverted funnel</b> moves from specific to general. It suits people who'd rather talk in detail than generalise: start with how many were hurt in a disaster, then who could call for help, then what rescue services existed, then the town's preparedness over the decade before.</p>
<p>Funnels give the interviewer more control over topics. They need some planning, and experienced interviewers use them on the spot.</p>`,
      qs: [{ id: "ia3", type: "mc", prompt: "Your grandfather gives vivid detail but shrugs at broad questions like 'What was the Depression like?' Which sequence fits him?", options: ["Funnel: general to specific", "Inverted funnel: specific to general", "Neither: use only closed questions"], answer: 1, explain: "Inverted funnels suit narrators who prefer detail to generalisation." },
        { id: "ia4", type: "text", prompt: "Write a five-question funnel on one family topic, from broadest to narrowest:" }] },
    { h: "Part 3. Setting and equipment",
      body: `<p>Interview where the person is at ease, usually their home. Comfortable, "soft" rooms (carpets, curtains) help both mood and sound. Charlton notes that some interviewers slow the pace, lower their voice or lean in to invite deeper reflection, and he warns that these carry <b>ethical responsibilities</b>: they must never be used to exploit someone.</p>
<p>Keep equipment unobtrusive and out of the narrator's line of sight. A small clip-on microphone helps people forget it. A table microphone goes on something soft, nearer the narrator if their voice is quieter.</p>`,
      qs: [] }
  ],
  related: ["h-interview-craft", "h-evidence", "h-interview-plan"],
  sources: [S_CH, { cite: "Gorden, R. L. (1975). Interviewing: Strategy, Techniques, and Tactics (rev. ed.), pp. 415–420. Homewood, IL: Dorsey Press.", find: "Libraries." }, { cite: "Brady, J. (1976). The Craft of Interviewing. New York: Vintage Books.", find: "Libraries." }],
  similar: [{ name: "Thompson, P. The Voice of the Past: Oral History", where: "Oxford University Press (several editions)" }, { name: "Baum, W. K. (1969). Oral History for the Local Historical Society", where: "AASLH; libraries" }]
},

/* ---------- 11. Oral history as evidence ---------- */
{
  id: "h-evidence", theme: "H", cat: "academic", level: 3, ev: "foundational", mins: 20, format: "Reading guide",
  title: "Reading guide: how far can you trust a family story? Oral history as evidence",
  summary: "Charlton on memory, 'oral hearsay', and William Moss's five kinds of historical record. How to value a family story for what it is without mistaking it for a document.",
  adapted: { ...CH, note: "Pages 35–37 paraphrased, with the Smithsonian guide's point about stories as human truths." },
  sections: [
    { h: "Part 1. Memory and hearsay",
      body: `<p>Oral history depends on how people perceived events and how well they stored them. Charlton treats all memory as <b>fragile and open to error</b>. Stories about events before the speaker's lifetime (a family's doings four or five generations back) are not eyewitness accounts: he calls them <b>"oral hearsay"</b>, secondary or even tertiary evidence. They still have value, but not as testimony.</p>
<p>He also cautions against over-trusting paper: newspapers, letters, photographs and public records can be biased or wrong too. Oral history may often be <b>as reliable as other primary sources</b>, and every source deserves healthy scepticism.</p>
<p>The Smithsonian guide puts the other side: stories matter not only as facts but because they carry <b>human truths</b>, how people make sense of their lives.</p>`,
      qs: [{ id: "ev1", type: "mc", prompt: "Your grandmother tells you her great-grandfather fought in the Civil War. How would Charlton classify this as evidence?", options: ["Eyewitness oral history", "Oral hearsay: valuable, but secondary or tertiary evidence", "A transactional record"], answer: 1, explain: "Events before the speaker's own life are passed-on accounts, not eyewitness testimony." }] },
    { h: "Part 2. Moss's five kinds of record",
      body: `<p>Charlton borrows William W. Moss's (Smithsonian) classification:</p>
<dl class="defs"><dt>Transactional records</dt><dd>Documents that are what they say: deeds, wills, contracts, laws. Primary evidence that can stand alone. An interview isn't one.</dd>
<dt>Selective records</dt><dd>Partial captures of events as they happened: photographs, recordings of the event itself. An interview isn't one of these either.</dd>
<dt>Recollections</dt><dd>Memories. Those recorded soon after an event can be rich and accurate; those recorded decades later are sifted through a lifetime, and the interviewer's questions themselves shape them.</dd>
<dt>Reflections</dt><dd>What a person now thinks the past meant. Rooted in the present, they may tell you as much about today as about then; rank them low as evidence of what happened.</dd>
<dt>Analyses</dt><dd>Weighing several kinds of evidence to reconstruct what happened. Hard to do live in an interview; best done afterwards, alongside other sources.</dd></dl>
<p>To judge any interview, ask: when, where and under what conditions was it made, by whom, and why?</p>`,
      qs: [{ id: "ev2", type: "grid", prompt: "Which kind of record is each?", rows: ["Your grandfather's will", "A photo of the 1950 family reunion", "'We arrived in 1923 and lived over the shop'", "'Looking back, moving here was the best thing we did'"], cols: ["Transactional", "Selective", "Recollection", "Reflection"], answers: [0, 1, 2, 3] },
        { id: "ev3", type: "text", prompt: "A family story I've always believed: is it recollection, hearsay or legend? How could I check it, and does it matter if it isn't literally true?" }] }
  ],
  related: ["h-interview-advanced", "h-know-gaps", "h-share"],
  sources: [S_CH, { cite: "Moss, W. W. (1977). Oral history: An appreciation. The American Archivist, 40(4), 429–439.", find: "The American Archivist (online archive, SAA)." }, { cite: "Davis, C., Back, K., & MacLean, K. (1977). Oral History: From Tape to Type. Chicago: American Library Association.", find: "Libraries." }, S_SI],
  similar: [{ name: "Portelli, A. \"What makes oral history different\" (in The Oral History Reader)", where: "Routledge; libraries (from memory: check the edition)" }, { name: "Banks, A. (1980). First Person America", where: "Vintage; libraries" }]
},

/* ---------- 12. Shelf ---------- */
{
  id: "h-shelf", theme: "H", cat: "reference", level: 1, ev: "practice", mins: 10, format: "Reference sheet",
  title: "Family oral history: a starter shelf of guides, tools and archives",
  summary: "Where the guides in this theme come from, and where to go next: free guides, ethics codes, transcription and editing tools, and places that will store family recordings.",
  adapted: { ...CC, title: "Additional Resources", note: "Combined with the Smithsonian guide's bibliography and internet resources. Video links on the handout are left out." },
  sections: [
    { h: "Free guides",
      body: `<ul><li><b>Smithsonian Folklife and Oral History Interviewing Guide</b> (folklife.si.edu): the most complete short guide, with sample forms.</li>
<li><b>NMAAHC, How to Do a Family Oral History</b> (nmaahc.si.edu).</li>
<li><b>UCLA Family History Sample Outline</b> (oralhistory.library.ucla.edu).</li>
<li><b>StoryCorps Great Questions</b> (storycorps.org).</li>
<li><b>Library of Congress, Folklife and Fieldwork</b> and the <b>Veterans History Project</b> (loc.gov/folklife).</li>
<li><b>Southern Oral History Program, A Practical Guide to Oral History</b> (sohp.org).</li>
<li>In Australia: the National Library of Australia, Oral History Victoria's community history guide, the Australian War Memorial's guide, and Oral History Australia's handbook (Robertson, 2025).</li>
<li>Boyd, D. A. (2026). <i>Oral History: A Very Brief Introduction</i>. Oxford University Press.</li></ul>`,
      qs: [] },
    { h: "Ethics",
      body: `<ul><li>Oral History Association, Principles and Best Practices (oralhistory.org; the 2018 version replaces 2009).</li>
<li>Oral History Australia, Guidelines of Ethical Practice.</li>
<li>For First Nations family history in Australia, AIATSIS has a family history kit and cultural safety guidance.</li>
<li>The UK Oral History Society has a page for family historians (ohs.org.uk); Craig & Callinan flag it "with a note of caution".</li></ul>`,
      qs: [] },
    { h: "Tools and storage",
      body: `<ul><li><b>Recording</b>: a phone voice-memo app is enough; oralhistorycentre.ca has a guide to recording on a phone. Zencastr records remote conversations.</li>
<li><b>Editing</b>: Audacity (free).</li>
<li><b>Transcription</b>: Whisper (free, runs on your computer), Otter, MacWhisper. Always check the result against the recording.</li>
<li><b>Storage</b>: FamilySearch Memories takes audio free; local libraries and historical societies may accept recordings (that needs a deposit agreement).</li></ul>`,
      qs: [{ id: "sf1", type: "checks", prompt: "Things I'd like to look up:", options: ["Smithsonian guide and forms", "NMAAHC guide", "StoryCorps questions", "OHA 2018 principles", "A transcription tool", "Somewhere to store recordings"] }] }
  ],
  related: ["h-family-tree", "h-know-gaps", "h-ethics"],
  sources: [S_CC, S_SI],
  similar: [{ name: "American Folklore Society", where: "afsnet.org" }, { name: "National Genealogical Society", where: "ngsgenealogy.org" }, { name: "American Association for State and Local History", where: "aaslh.org" }]
}

);
}
