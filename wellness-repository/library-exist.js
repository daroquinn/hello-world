/* Library, part 9: theme F, existential psychotherapy and philosophy. Adapted from printed handouts:
   ACT Tombstone Exercise (Third Wave Psychotherapy), the Lebenswelt Experiential Exercise (ACA-ACC
   clearinghouse), an "Elements of Change" chapter on existential psychotherapy, a Stanford course's
   hands-on exercises, and Louis Sass's Rutgers GSAPP syllabus. Paraphrased and credited; claims marked
   "from memory" need checking. */
window.LIB = window.LIB || [];
{
const SAFE = `<p class="note small">These are reflection exercises for your own learning, not therapy. Questions about death, freedom and meaning can stir up grief, anxiety or despair; stop if an exercise starts to feel heavy. If a sense of pointlessness lasts for weeks, or you think about ending your life, please talk to someone: call or text 988 (US).</p>`;
const YALOM = { cite: "Yalom, I. D. (1980). Existential Psychotherapy. Basic Books.", find: "Libraries and bookshops." };
const COOPER = { cite: "Cooper, M. (2003). Existential Therapies. London: Sage. (A second edition appeared in 2017.)", find: "Libraries; the key text on the Rutgers syllabus." };
const VDZ = { cite: "van Deurzen, E. (2012). Existential Counselling & Psychotherapy in Practice (3rd ed.). London: Sage.", find: "Libraries. (The four-worlds model is set out here; edition details from memory.)" };
const VOS = { cite: "Vos, J., Craig, M., & Cooper, M. (2015). Existential therapies: A meta-analysis of their effects on psychological outcomes. Journal of Consulting and Clinical Psychology, 83(1), 115–128.", find: "APA PsycNet. (Listed on the Rutgers syllabus, dated 2014, the year it appeared online.)" };
const STAN = { title: "Hands-on Exercises (sessions 1–8)", by: "A Stanford University course on existentialism (course and instructor not shown on the printout)", year: 2012, where: "Printed course web page, © Stanford University 2012, from a site with Readings, Audio and Exercises pages", note: "Written as weekly homework for a philosophy class; framed here for personal reflection." };

window.LIB.push(

/* ---------- Worksheet: ACT tombstone ---------- */
{
  id: "f-tombstone", theme: "H", cat: "worksheet", level: 1, ev: "practice", mins: 15, format: "Therapy worksheet",
  title: "The tombstone exercise: what do you want your life to stand for?",
  summary: "Write two epitaphs: one for a life spent controlling and avoiding, one for a life lived by what matters to you. Then choose.",
  adapted: { title: "Acceptance and Commitment Therapy: Tombstone Exercise", by: "Seaghan Coleman, LCSW, Third Wave Psychotherapy", year: 2015, where: "ThirdWavePsychotherapy.net (spelled \"Pyschotherapy\" on the handout); the handout says \"permission granted to copy freely for client use\"" },
  sections: [
    { h: "Two stones",
      body: `${SAFE}<p>This exercise asks what you want your life to stand for. You'll write two short epitaphs. The first is about the things you try to <b>control or avoid</b>. The second is about what's <b>truly important</b> to you. Use your own name, or \"they\", whichever feels right.</p>`,
      qs: [] },
    { h: "The left stone: control and avoidance",
      body: `<p>Write what your stone would say if your life were judged by what you managed to avoid or keep under control. The handout's examples are things like someone who was never embarrassed, or who always did everything in the right order.</p>
<p>ACT teachers sometimes call these \"dead person's goals\": a dead person can never feel embarrassed or anxious, so they'd achieve them better than you. (The idea is often traced to Ogden Lindsley's \"dead man test\"; from memory.)</p>`,
      qs: [{ id: "tb1", type: "line", prompt: "Here lies…" },
        { id: "tb2", type: "text", prompt: "They (what they avoided, controlled, or never let happen):" }] },
    { h: "The right stone: what matters",
      body: `<p>Now write what you'd want it to say if your life were judged by what you cared about and did. The handout's examples: someone who spent a lot of time listening to the music they loved, or who stayed true to their passions.</p>`,
      qs: [{ id: "tb3", type: "line", prompt: "Here lies…" },
        { id: "tb4", type: "text", prompt: "They (what they loved, gave, stood for, made time for):" }] },
    { h: "Reflect on both",
      body: `<p>In ACT, values are directions you can keep moving in, not boxes to tick. Notice that the left stone is mostly about feelings you don't want to have, and the right one is about what you'd actually do. To turn this into practice, try <a href="#r-c-needs">living by your core values</a>.</p>`,
      qs: [{ id: "tb5", type: "choice", prompt: "Which would I prefer my tombstone to say?", options: ["The left one", "The right one", "Some of each", "I'm not sure yet"] },
        { id: "tb6", type: "text", prompt: "How much of my week goes to the left stone, and how much to the right?" },
        { id: "tb7", type: "line", prompt: "One thing I'll do this week that belongs on the right stone:" }] }
  ],
  related: ["c-needs", "h-life-letter", "f-exist-ethics"],
  sources: [
    { cite: "Coleman, S. (2015). Acceptance and Commitment Therapy: Tombstone Exercise [Handout]. Third Wave Psychotherapy.", find: "ThirdWavePsychotherapy.net (as printed on the handout)." },
    { cite: "Hayes, S. C., Strosahl, K. D., & Wilson, K. G. (2012). Acceptance and Commitment Therapy: The Process and Practice of Mindful Change (2nd ed.). Guilford Press.", find: "Libraries." },
    { cite: "A-Tjak, J. G. L., et al. (2015). A meta-analysis of the efficacy of acceptance and commitment therapy for clinically relevant mental and physical health problems. Psychotherapy and Psychosomatics, 84(1), 30–36.", find: "Karger; PubMed. (Cited from memory; it tests ACT as a whole, not this exercise.)" }],
  similar: [{ name: "Russ Harris, The Happiness Trap (values and committed action for a general reader)", where: "Libraries and bookshops; thehappinesstrap.com" },
    { name: "Writing your own eulogy or obituary (a common values exercise)", where: "Search \"eulogy exercise values\"" }]
},

/* ---------- Worksheet: Lebenswelt ---------- */
{
  id: "f-lebenswelt", theme: "F", cat: "worksheet", level: 2, ev: "practice", mins: 40, format: "Experiential exercise",
  title: "Map your lived world (Lebenswelt)",
  summary: "Free-associate your likes, people, values and beliefs, sort them into the four existential worlds, step into someone else's world, then come home and notice what shifted.",
  adapted: { title: "The Lebenswelt Experiential Exercise", by: "Jessica A. Nelson, PhD, MFT (Assistant Professor, Counseling, University of Bridgeport)", where: "ACA–ACC Creative Interventions and Activities Clearinghouse: counseling.org/knowledge-center/clearinghouses", note: "Written as a 40–60 minute group exercise with sticky notes on a classroom wall, for teaching existential theory to counselling students. Adapted here for one person." },
  sections: [
    { h: "Your lived world",
      body: `${SAFE}<p><b>Lebenswelt</b>, \"lived world\" or \"lifeworld\", is a term from Edmund Husserl's phenomenology: the world as you actually experience it, before any theory about it. The original exercise has a group write one response per sticky note, cover a wall with them, then visit each other's walls.</p>
<p>On your own: grab a stack of sticky notes or slips of paper, or use the boxes below. Answer quickly, without censoring. A word, a phrase or a doodle per item is enough.</p>`,
      qs: [] },
    { h: "Free-associate",
      body: `<p>Go through the prompts at an easy pace. They're the handout's, lightly grouped.</p>`,
      qs: [{ id: "lw1", type: "text", prompt: "My favourite things / things I dislike or can't stand:" },
        { id: "lw2", type: "text", prompt: "My favourite people (partner, family, friends, co-workers, people I admire from afar) and people I don't like:" },
        { id: "lw3", type: "text", prompt: "What I value: roles (parent, sibling, carer…), work, security, drive, achievement, cherished objects, faith or spirituality, freedom, equality…" },
        { id: "lw4", type: "text", prompt: "Who am I? Traits; gender, ethnicity, age; fears, hopes, dreams, goals; the good and bad things I tell myself; what makes me unique:" },
        { id: "lw5", type: "text", prompt: "What I believe about people: good, bad, a blank slate? What makes someone good or bad? How do others see me?" },
        { id: "lw6", type: "text", prompt: "What I believe about the world: dangerous or safe, chaos or peace or beauty; politics, freedom, nationality; what it should be like; what makes it good or bad:" }] },
    { h: "Sort into four worlds",
      body: `<p>Existential therapists describe four interwoven dimensions of a lived world (see the <a href="#r-f-existential">existential psychotherapy reading guide</a>):</p>
<dl class="defs"><dt>Umwelt: the physical world</dt><dd>Body, health, surroundings, possessions, nature, mortality.</dd>
<dt>Mitwelt: the social world</dt><dd>Other people, culture, class, belonging and rejection.</dd>
<dt>Eigenwelt: the personal world</dt><dd>How you relate to yourself: identity, character, strengths and weaknesses.</dd>
<dt>Überwelt: the spiritual or ideological world</dt><dd>Beliefs, ideals, a philosophy of life, what you'd live or die for.</dd></dl>
<p class="small muted">Ludwig Binswanger named the first three; Emmy van Deurzen added the Überwelt (from memory). The handout links its steps to these terms in its own way, pairing your personal world with the Überwelt and the return home with the Eigenwelt; here they're used in van Deurzen's sense.</p>`,
      qs: [{ id: "lw7", type: "grid", prompt: "Which world does each item mostly belong to?", explain: "Possessions and the body are physical; relationships and belonging are social; self-talk and identity are personal; beliefs about humanity and life's purpose are spiritual.",
          rows: ["My grandmother's watch", "I tell myself I'm not good enough", "My best friend", "People are basically good", "My body needs more sleep", "Feeling left out at work", "My faith, or my philosophy of life"],
          cols: ["Umwelt", "Mitwelt", "Eigenwelt", "Überwelt"], answers: [0, 2, 1, 3, 0, 1, 3] },
        { id: "lw8", type: "text", prompt: "Looking at my own items: which world is crowded, and which is sparse?" }] },
    { h: "Step into another person's world",
      body: `<p>In the group version, you move to the wall of someone you don't know well. This is the Mitwelt step: you're now in the lived world of the \"other\". Then you edit anything on their wall that doesn't fit your own values, likes and beliefs.</p>
<p>On your own, pick one: swap lists with a willing friend; or imagine the lived world of someone you know only a little, or whose views differ from yours, and sketch their answers to a few prompts. Be fair to them. The point is to notice your urge to edit, not to win.</p>`,
      qs: [{ id: "lw9", type: "text", prompt: "Whose world did I step into, and what's on it?" },
        { id: "lw10", type: "text", prompt: "What did I want to cross out or rewrite, and why?" }] },
    { h: "Come home",
      body: `<p>Return to your own list and write down your thoughts and feelings about what you wanted to edit. In the group version, these notes go in the gaps <i>between</i> people's walls, building one individual world inside a larger shared one.</p>
<p>The handout's closing points, paraphrased: your own world feels comfortable and familiar; fitting into someone else's takes effort and can feel wrong, but we try to make it fit to ease the tension and fit in; and those in-between notes stand for surface reactions to that tension, which can keep people, families and whole societies stuck in either/or thinking.</p>`,
      qs: [{ id: "lw11", type: "text", prompt: "What did it feel like to come back to my own world?" },
        { id: "lw12", type: "text", prompt: "Where in my life do I bend to fit in, to ease tension?" },
        { id: "lw13", type: "text", prompt: "One either/or belief about people or the world that might be both/and:" }] },
    { h: "Why it's built this way",
      body: `<p>The handout grounds the exercise in Kolb's experiential learning cycle: a <b>concrete experience</b>, then <b>reflective observation</b> (noticing where experience and understanding don't match), then <b>abstract conceptualisation</b> (a new or revised idea), then <b>active experimentation</b> (trying it out in the world). No one stage teaches much on its own; learning comes from going round the whole cycle, starting anywhere.</p>
<p class="small muted">The handout cites Kolb (1974). The book usually cited is Kolb's <i>Experiential Learning</i> (1984), with an earlier paper by Kolb and Fry (from memory). The handout also notes that group use needs informed consent and a facilitator ready to help with strong feelings.</p>`,
      qs: [{ id: "lw14", type: "mc", prompt: "In Kolb's cycle, what comes after reflective observation?", options: ["Concrete experience", "Abstract conceptualisation", "Active experimentation"], answer: 1, explain: "Experience, reflect, conceptualise, experiment, then round again." },
        { id: "lw15", type: "line", prompt: "Active experimentation: one thing I'll try in the world because of this map:" }] }
  ],
  related: ["f-existential", "b-backstory", "f-exist-freedom"],
  sources: [
    { cite: "Nelson, J. A. (n.d.). The Lebenswelt Experiential Exercise. ACA–ACC Creative Interventions and Activities Clearinghouse. American Counseling Association and Association for Creativity in Counseling.", find: "counseling.org/knowledge-center/clearinghouses (as printed on the handout)." },
    { cite: "Kolb, D. A. (1984). Experiential Learning: Experience as the Source of Learning and Development. Prentice Hall.", find: "Libraries. (The handout cites Kolb, 1974.)" },
    VDZ],
  similar: [{ name: "Association for Creativity in Counseling: more creative interventions", where: "creativecounselor.org" },
    { name: "Ecomaps and social atom diagrams (other ways to map a lived world)", where: "Search the terms in counselling textbooks" }]
},

/* ---------- Reading guide: existential psychotherapy ---------- */
{
  id: "f-existential", theme: "F", cat: "academic", level: 2, ev: "moderate", mins: 30, format: "Reading guide",
  title: "Reading guide: existential psychotherapy, its roots and its four worlds",
  summary: "A chunked reading of a training chapter: Yalom's four givens, the philosophers behind existential therapy, its view of the mind, and the four dimensions of existence, with checks and notes on where the text oversimplifies.",
  adapted: { title: "Elements of Change, 5. Existential Psychotherapy (5.1 Background; 5.2 View of the Human Mind; 5.3 Four Worlds)", by: "Author not shown on the pages photographed", where: "Printed training text, pages 1–6; the title page wasn't included", note: "The four-worlds section closely follows Emmy van Deurzen's model. Where the chapter's history is debatable, a note says so." },
  sections: [
    { h: "The four givens",
      body: `<p>Existential psychotherapy is a philosophical approach. It holds that inner conflict comes from facing the <b>givens of existence</b>. Irvin Yalom named four, also called <b>ultimate concerns</b>:</p>
<ul><li><b>Death</b>: it's inevitable.</li><li><b>Freedom</b>, and the responsibility that comes with it.</li><li><b>Existential isolation</b>: however close we get, there's a gap between any two people's experience. Yalom distinguished this from everyday loneliness.</li><li><b>Meaninglessness</b>: the universe hands us no ready-made meaning.</li></ul>
<p>The British School treats the givens as predictable tensions and paradoxes across four dimensions of existence: physical, social, personal and spiritual (part 5).</p>`,
      qs: [{ id: "ex1", type: "mc", prompt: "Which of these is NOT one of Yalom's four givens?", options: ["Death", "Freedom", "Isolation", "Guilt", "Meaninglessness"], answer: 3, explain: "Guilt belongs to Frankl's tragic triad (pain, guilt, death), not Yalom's four." },
        { id: "ex2", type: "choice", prompt: "Which given do I bump into most these days?", options: ["Death", "Freedom and responsibility", "Isolation", "Meaninglessness"] }] },
    { h: "The philosophers",
      body: `<p>Two movements fed existential therapy: <b>existential philosophy</b> and <b>phenomenology</b>.</p>
<ul><li><b>Søren Kierkegaard</b> attacked conformist religion and the so-called objectivity of science as ways of dodging the anxiety of existing. Truth, for him, is found subjectively, by the individual in action, and takes the courage to live with passion and commitment.</li>
<li><b>Friedrich Nietzsche</b> declared \"God is dead\" and asked people to re-evaluate their values and choose their own standards. The chapter credits him with introducing freedom, choice, responsibility and courage as existential themes.</li>
<li><b>Edmund Husserl</b>'s phenomenology gave the method: set aside (\"bracket\") assumptions so you can meet experience afresh, and <i>describe</i> it rather than explain it.</li>
<li><b>Martin Heidegger</b> applied this to the meaning of being: being-in-the-world, time, space, death and relatedness, and interpretation (hermeneutics) that tries to understand how a person experiences something, rather than fitting it to a theory.</li>
<li><b>Jean-Paul Sartre</b> added emotions, imagination, and the person's place in a social and political world. Others: Jaspers, Tillich, Buber, Gadamer, Camus, Marcel, Ricoeur, Merleau-Ponty, de Beauvoir, Lévinas.</li></ul>
<p class="note small">Where the chapter simplifies: Nietzsche is summarised as urging people to \"discover their free will\" and live by their own desires, but he was sceptical of free will in the usual sense; and freedom and responsibility were hardly new themes. Read this part as a sketch.</p>`,
      qs: [{ id: "ex3", type: "mc", prompt: "Phenomenological \"bracketing\" means…", options: ["Grouping people into personality types", "Setting assumptions aside to describe experience freshly", "Interpreting experience through a fixed theory"], answer: 1, explain: "Husserl's aim was to describe what shows up in experience, not explain it away." },
        { id: "ex4", type: "grid", prompt: "Match the thinker to the idea.", explain: "Kierkegaard: subjective truth. Nietzsche: revaluing values. Husserl: bracketing. Heidegger: being-in-the-world.",
          rows: ["Bracket assumptions and describe", "Truth is found subjectively, in how you live", "Being-in-the-world, time and death", "Re-evaluate values after \"the death of God\""],
          cols: ["Kierkegaard", "Nietzsche", "Husserl", "Heidegger"], answers: [2, 0, 3, 1] }] },
    { h: "From philosophy to therapy",
      body: `<p>Early in the twentieth century some therapists turned to phenomenology. The chapter names <b>Otto Rank</b>, who broke with Freud in the mid-1920s, as the first existential therapist (others give that title to Ludwig Binswanger or Medard Boss, so treat it as one view). <b>Ludwig Binswanger</b> brought existential ideas to his patients at the Kreuzlingen sanatorium in Switzerland. English translations in the 1940s–50s, and émigrés such as the theologian <b>Paul Tillich</b>, spread these ideas in the US, where <b>Rollo May</b> kept them alive and helped shape a distinct American form of the therapy.</p>`,
      qs: [{ id: "ex5", type: "mc", prompt: "Who helped keep existential ideas alive in American therapy?", options: ["Rollo May", "B. F. Skinner", "Aaron Beck"], answer: 0, explain: "May's writing was central to existential-humanistic therapy in the US." }] },
    { h: "The existential view of the mind",
      body: `<p>Existential therapy starts from a paradox: we're fundamentally alone, yet we long to connect and to matter to each other. Realising we can't rely on others for validation brings anxiety, because validation has to come from within.</p>
<p>Views on psychological problems vary. For theorists aligned with Yalom, problems come from refusing, or being unable, to face the <b>normal anxiety</b> of the givens. Others reject the idea of mental illness altogether and see every way of being as a way of choosing to live, with therapy helping a person accept their feelings rather than treat them as faults. (This is a minority position, associated with the anti-psychiatry of the 1960s.)</p>
<p>Everyone is free to choose how to be, but freedom often goes unused: change is hard, and it can seem safer not to make decisions you'll be responsible for. Some never notice they have alternatives. The existential ideal is to face these anxieties head-on: take the helm, choose new meanings rather than arrest the feeling of meaninglessness, and live by building, loving and creating. A strictly Sartrean approach cares little about the past and focuses on choices now and ahead.</p>`,
      qs: [{ id: "ex6", type: "mc", prompt: "For Yalom-aligned theorists, psychological problems mainly come from…", options: ["Unconscious childhood conflicts", "Avoiding the normal anxiety of life's givens", "Faulty brain chemistry"], answer: 1, explain: "The anxiety itself is normal; the trouble lies in the ways we flee it." },
        { id: "ex7", type: "text", prompt: "A decision I've been putting off so I won't be responsible for it:" }] },
    { h: "Four worlds",
      body: `<p>Existential thinkers avoid typing people. Instead they map the levels of experience everyone faces. Each dimension stretches between what we <b>aspire</b> to and what we <b>fear</b>:</p>
<dl class="defs"><dt>Physical (Umwelt)</dt><dd>Body, surroundings, weather, objects, health, illness, mortality. The struggle: mastering nature (technology, sport) versus accepting its limits (ecology, old age). Security from health and wealth turns out to be temporary, and accepting limits can bring relief.</dd>
<dt>Social (Mitwelt)</dt><dd>Others, culture, class and race. Love to hate, co-operation to competition; acceptance versus rejection, belonging versus isolation. Some withdraw, some chase acceptance by conforming, some try to lead fashions or gain power. Sooner or later everyone meets failure and aloneness.</dd>
<dt>Psychological (Eigenwelt)</dt><dd>Your relationship with yourself: character, past, possibilities. The search for identity, a sense of being substantial, is shaken by events that bring confusion. Polarity: activity (self-affirmation) versus passivity (surrender).</dd>
<dt>Spiritual (Überwelt)</dt><dd>The unknown, ideals, a philosophy of life. Meaning comes from putting the pieces together, through religion or in a personal way. Tensions: purpose versus absurdity, hope versus despair. People create values in search of something worth living or dying for, and must face the possibility of nothingness.</dd></dl>
<p>Map your own with the <a href="#r-f-lebenswelt">lived world exercise</a>.</p>`,
      qs: [{ id: "ex8", type: "grid", prompt: "Which dimension does each tension belong to?", explain: "Mastery versus limits is physical; belonging versus isolation is social; activity versus passivity is psychological; purpose versus absurdity is spiritual.",
          rows: ["Belonging versus isolation", "Purpose versus absurdity", "Mastering nature versus accepting limits", "Self-affirmation versus surrender", "Hope versus despair"],
          cols: ["Physical", "Social", "Psychological", "Spiritual"], answers: [1, 3, 0, 2, 3] },
        { id: "ex9", type: "scale", prompt: "Physical: how settled do I feel with my body and its limits?", min: 0, max: 10, lo: "Not at all", hi: "Very" },
        { id: "ex10", type: "scale", prompt: "Social: how much do I feel I belong?", min: 0, max: 10, lo: "Not at all", hi: "Very" },
        { id: "ex11", type: "scale", prompt: "Psychological: how solid is my sense of who I am?", min: 0, max: 10, lo: "Not at all", hi: "Very" },
        { id: "ex12", type: "scale", prompt: "Spiritual: how much purpose do I feel?", min: 0, max: 10, lo: "Not at all", hi: "Very" }] },
    { h: "What the research says",
      body: `<p>Not in the chapter. A meta-analysis of existential therapies (Vos, Craig &amp; Cooper, 2015, on the Rutgers syllabus) found the clearest benefits for meaning-centred approaches, especially on meaning in life, with smaller and less certain effects for other existential therapies (summary from memory). Much existential work has been studied through case reports rather than trials. See the <a href="#r-f-reading-map">reading map</a> for more.</p>`,
      qs: [{ id: "ex13", type: "text", prompt: "In my own words, the one idea from this chapter I most want to remember:" }] }
  ],
  related: ["f-lebenswelt", "f-exist-freedom", "f-reading-map"],
  sources: [
    { cite: "Elements of Change, chapter 5: Existential Psychotherapy (training text; author and publisher not shown on the pages photographed).", find: "Your printed copy; search the chapter title." },
    YALOM, VDZ, COOPER, VOS],
  similar: [{ name: "Emmy van Deurzen, Everyday Mysteries (a fuller account of existential thinkers and the four worlds)", where: "Libraries" },
    { name: "Irvin Yalom, Staring at the Sun (death anxiety for a general reader)", where: "Libraries and bookshops" }]
},

/* ---------- Worksheet: existential exercises I ---------- */
{
  id: "f-exist-ethics", theme: "F", cat: "worksheet", level: 3, ev: "practice", mins: 30, format: "Philosophical exercises",
  title: "Existential exercises I: admiration, the origins of your morals, and life as a work of art",
  summary: "Three philosophy-class exercises: admiring someone for a quality you think is wrong, tracing where one of your morals came from, and judging your day by its beauty rather than its morality.",
  adapted: { ...STAN, note: STAN.note + " Sessions 1, 3 and 4 here; sessions 2, 6, 7 and 8 are in part II." },
  sections: [
    { h: "Admiration and immorality",
      body: `${SAFE}<p>Think of someone with a quality you consider immoral, whom you nevertheless admire, and worse, whose admirable side comes <i>from</i> that very quality, even though it clashes with your own ethics.</p>
<p>Philosophers have argued over this. Susan Wolf's essay \"Moral Saints\" (1982) suggests a perfectly moral life might squeeze out other things worth admiring (from memory).</p>`,
      qs: [{ id: "ee1", type: "line", prompt: "The person:" },
        { id: "ee2", type: "text", prompt: "What do I admire or respect about them? What quality, what value, earns that despite my moral judgement?" },
        { id: "ee3", type: "text", prompt: "Why isn't this quality an ethical value? Would I want everyone to have it?" }] },
    { h: "The genealogy of one of your morals",
      body: `<p>Nietzsche's <i>On the Genealogy of Morality</i> (1887) asked where our moral values came from, and whether knowing their history changes how we hold them. Pick a moral value you endorse and try it yourself. Inventing a plausible history is fine; this is a thought experiment.</p>`,
      qs: [{ id: "ee4", type: "line", prompt: "A moral value I hold:" },
        { id: "ee5", type: "text", prompt: "Imagine its predecessors: what came before it, and what might it have grown out of?" },
        { id: "ee6", type: "text", prompt: "Did it become a value because it was socially useful? If not, why not?" },
        { id: "ee7", type: "text", prompt: "Does seeing it this way change the value for me?" }] },
    { h: "Your life is a work of art",
      body: `<p>First, think of two things you'd most like to change about yourself morally, and two things you're glad of in your moral character. Then put them away: they are <i>not</i> part of this exercise. The point is to look at your life with a different measure.</p>
<p>At the end of a day, look at it through Nietzsche's <b>eternal return</b>: if you had to live this day again and again forever, which two things seem <i>least</i> like a beautiful life, and which two seem <i>most</i> like one? Choose without regard to morality. In <i>The Gay Science</i> (§299) Nietzsche asks how we can make things beautiful, attractive and desirable to us when they are not; he suggested learning from artists.</p>`,
      qs: [{ id: "ee8", type: "log", prompt: "Eternal-return review", fields: [{ k: "d", label: "Date", type: "date" }, { k: "most", label: "Most like a beautiful life", type: "textarea" }, { k: "least", label: "Least like a beautiful life", type: "textarea" }, { k: "why", label: "What makes them beautiful, or not?", type: "text" }] },
        { id: "ee9", type: "text", prompt: "What would happen if I did more of the beautiful things, or only things like them? Advantages and problems:" }] }
  ],
  related: ["f-exist-freedom", "f-existential"],
  sources: [
    { cite: "Hands-on Exercises, sessions 1–8. Course web page. © Stanford University, 2012.", find: "Your printed copy." },
    { cite: "Nietzsche, F. (1882/1887). The Gay Science (aph. 299 and 341). Trans. W. Kaufmann (1974). Vintage.", find: "Libraries; older translations are public domain." },
    { cite: "Nietzsche, F. (1887). On the Genealogy of Morality.", find: "Libraries; Cambridge Texts in the History of Philosophy edition." },
    { cite: "Wolf, S. (1982). Moral saints. The Journal of Philosophy, 79(8), 419–439.", find: "JSTOR. (Cited from memory.)" }],
  similar: [{ name: "Stanford Encyclopedia of Philosophy: Friedrich Nietzsche", where: "plato.stanford.edu" },
    { name: "Philosophy as a way of life (Pierre Hadot) for spiritual exercises in ancient philosophy", where: "Hadot, P. (1995). Philosophy as a Way of Life. Blackwell" }]
},

/* ---------- Worksheet: existential exercises II ---------- */
{
  id: "f-exist-freedom", theme: "F", cat: "worksheet", level: 3, ev: "practice", mins: 35, format: "Philosophical exercises",
  title: "Existential exercises II: subjective truth, absurdity, freedom and other people",
  summary: "Four exercises from Kierkegaard, Camus and Sartre: make a truth your own, put on \"absurdity goggles\", feel the weight of being condemned to freedom, and see how much you need others to be who you are.",
  adapted: { ...STAN, note: STAN.note + " Sessions 2, 6, 7 and 8 here; session 5 had no homework." },
  sections: [
    { h: "Before you start",
      body: `${SAFE}<p>Two of these exercises deliberately stir unsettling feelings: seeing things as meaningless, and turning up the anguish of choice. Do them on a steady day. If you tend to ruminate or feel low, skip those parts or keep them short; the reflection matters more than the intensity.</p>`,
      qs: [] },
    { h: "Make an objective truth subjective",
      body: `<p>Kierkegaard held that \"truth is subjectivity\": what matters most is not whether a statement is true in general, but how you live in relation to it (<i>Concluding Unscientific Postscript</i>, 1846). Try converting these statements into truths about how you live them. The handout's asides hint at the puzzles:</p>
<ul><li>2 + 2 = 4 (impossible? silly?)</li><li>I am happy (already subjective!)</li><li>I am biking to work (just mindfulness?)</li><li>I am a [teacher, etc.]</li><li>I am a citizen [of the USA, etc.]</li><li>I am [xx] years old; I am a [daughter, brother, partner…]</li></ul>`,
      qs: [{ id: "ef1", type: "text", prompt: "Pick two statements. What happens when I try to make each one a truth about how I live?" },
        { id: "ef2", type: "text", prompt: "Which one resisted, and why?" }] },
    { h: "Absurdity goggles",
      body: `<p>Look at three non-human things or happenings (a cloud, a traffic light, a pigeon) in a way that strips away their meaning, until you see them as having none of their own.</p>
<p>Then the human version. \"Men, too, secrete the inhuman\" is Camus, in <i>The Myth of Sisyphus</i> (1942), describing how a man talking behind a glass phone booth, his gestures seen but not heard, can suddenly look absurd (from memory; the handout gives only an anthology page number).</p>`,
      qs: [{ id: "ef3", type: "text", prompt: "The three things I picked, the meanings I had to strip away, and what was left:" },
        { id: "ef4", type: "text", prompt: "Three examples of human behaviour I can \"see\" as absurd. How are they different from the first three?" }] },
    { h: "Condemned to freedom",
      body: `<p>Sartre said we are \"condemned to be free\": we didn't choose to exist, but once here we're responsible for everything we do, with no fixed human nature or outside authority to hide behind (<i>Existentialism Is a Humanism</i>, 1946). The weight of choosing is what he called anguish.</p>`,
      qs: [{ id: "ef5", type: "text", prompt: "Concretely, when do I most feel free?" },
        { id: "ef6", type: "text", prompt: "Think of the weight of an important decision. What causes it? Does it match Sartre's account of being condemned to choose?" },
        { id: "ef7", type: "text", prompt: "Try intensifying a few unimportant decisions. Can I make myself feel anguish about them? What do I have to think about to turn the feeling up? Is it useful to do so?" }] },
    { h: "(Hell is) other people",
      body: `<p>In Sartre's play <i>No Exit</i> (1944), three people, Garcin, Inez and Estelle, find that hell is being stuck in a room together, each trapped by needing the other two to define them. For Sartre, <b>bad faith</b> is fleeing our freedom; part of it, the handout says, is needing others not only to blame our faults on but also to take credit for our virtues.</p>`,
      qs: [{ id: "ef8", type: "text", prompt: "Who do I need in order to go on being who I am? How much does that depend on them acting a certain way?" },
        { id: "ef9", type: "text", prompt: "Two things I really like about myself. Force yourself to see each virtue as coming entirely from someone else. Who is this Other?" },
        { id: "ef10", type: "choice", prompt: "Does the virtue come from them like an inheritance, or do I need them to practise it, like a dance partner?", options: ["An inheritance", "A dance partner", "Both", "Neither"] }] }
  ],
  related: ["f-exist-ethics", "f-existential", "f-lebenswelt"],
  sources: [
    { cite: "Hands-on Exercises, sessions 1–8. Course web page. © Stanford University, 2012.", find: "Your printed copy." },
    { cite: "Sartre, J.-P. (1946/2007). Existentialism Is a Humanism. Trans. C. Macomber. Yale University Press.", find: "Libraries." },
    { cite: "Sartre, J.-P. (1944). No Exit (Huis clos). In No Exit and Three Other Plays. Vintage.", find: "Libraries." },
    { cite: "Camus, A. (1942). The Myth of Sisyphus. Trans. J. O'Brien. Vintage.", find: "Libraries." },
    { cite: "Kierkegaard, S. (1846). Concluding Unscientific Postscript to Philosophical Fragments.", find: "Libraries; Princeton Kierkegaard's Writings edition." }],
  similar: [{ name: "Sartre, \"Patterns of bad faith\" and \"The existence of others\" (on the Rutgers reading map)", where: "Being and Nothingness (1943)" },
    { name: "Sarah Bakewell, At the Existentialist Café (a readable history)", where: "Libraries and bookshops" }]
},

/* ---------- Academic: reading map from the Rutgers syllabus ---------- */
{
  id: "f-reading-map", theme: "F", cat: "academic", level: 3, ev: "practice", mins: 40, format: "Reading list",
  title: "Reading map: existential, phenomenological and humanistic psychotherapy (Rutgers syllabus)",
  summary: "The readings, videos and films from all fifteen classes of a graduate course, from existential schools through phenomenological psychopathology to culture, plus the syllabus's reference shelf, with quick checks and a space to plan your own reading.",
  adapted: { title: "Existential, Phenomenological, & Humanistic Psychotherapy [EPHum] syllabus, Spring 2022 (last worked on Jan 9, 2022)", by: "Louis Sass, GSAPP, Rutgers University", year: 2022, where: "Course syllabus; the readings themselves are on the course's Canvas site, so find them through a library", note: "All 16 pages photographed. The syllabus labels two parts \"Part Five\" (phenomenology, and multicultural issues); here they're parts five and six. Video links are named but not copied, since IDs transcribed from a photo can be wrong; search the titles. DOIs are linked as the syllabus prints them; if one doesn't resolve, search the title." },
  sections: [
    { h: "The course in brief",
      body: `<p>A graduate clinical psychology course on existential, phenomenological and humanistic approaches, with an emphasis on existential-humanistic therapy, existential analysis, and phenomenological approaches to treating severe mental illness, plus cultural issues. The final paper reconsiders a case through at least two frameworks (Yalom, Schneider, Spinelli, van Deurzen, Cohn, Laing, Frankl).</p>
<dl class="defs"><dt>Phenomenological focus</dt><dd>Time, space, causality, self-experience, intersubjectivity.</dd><dt>Existential focus</dt><dd>Freedom, mortality, Angst.</dd></dl>
<p>Key text: Cooper, M. (2003). <i>Existential Therapies</i>. Sage. Chapters are noted below.</p>
<p><b>Why the course exists</b> (from its rationale, paraphrased): more than other approaches, existential and humanistic therapies stress meaning and a person's worldview. Phenomenology adds attention to implicit, \"pre-reflective\" experience: the lived body, cultural horizons, feelings of inauthenticity, anomie, bodily alienation, abandonment and cultural dislocation. The syllabus notes a revival of existential therapy in the UK and US, the influence of these ideas on third-wave CBT and relational psychodynamic therapy, and the roots of \"embodied and embedded\" (4E) cognitive science in Husserl, Merleau-Ponty and Heidegger.</p>
<p class="note small">Parts five and six use films, plays, poems and first-person accounts of psychosis, delusions and suicidal depression. Read those with care, and skip them on a hard day.</p>
<p class="small"><b>In this app:</b> <a href="#r-f-existential">the reading guide to existential psychotherapy</a> covers the field in brief; <a href="#r-f-seattle">core commitments and a starter shelf</a> is a gentler way in.</p>`,
      qs: [{ id: "rm1", type: "choice", prompt: "Where would I like to start?", options: ["Overview (Cooper ch. 1–2)", "Sartre", "Logotherapy and American existential-humanistic therapy", "The British school", "Heidegger and Daseinsanalysis", "Phenomenology and psychopathology", "Culture and critical phenomenology"] }] },
    { h: "Part one: overview",
      body: `<p><b>Readings</b></p><ul>
<li>Cooper, ch. 1: Introduction: the rich tapestry of existential therapies (pp. 1–5).</li>
<li>Cooper, ch. 2: Existential philosophy: an introduction (pp. 6–34).</li>
<li>Shahar, G., &amp; Schiller, M. (2016). A conqueror by stealth: Introduction to the special issue on humanism, existentialism, and psychotherapy integration. <i>Journal of Psychotherapy Integration, 26</i>(1), 1–4. <a href="https://doi.org/10.1037/int0000024" target="_blank" rel="noopener">doi:10.1037/int0000024</a></li>
<li>Literary text: Hemingway, \"A Clean, Well-Lighted Place\" (in <i>Winner Take Nothing</i>, 1933), a four-page story in an existential, nihilistic mood.</li></ul>
<p><b>In class:</b> videos of Carl Rogers on the origins of his approach, Abraham Maslow speaking, and one on the psychology of conformity (Becker, Kierkegaard, Emerson).</p>
<p class="small"><b>In this app:</b> <a href="#r-f-existential~p1">the philosophers</a> in the existential psychotherapy guide, and <a href="#r-f-seattle~p0">what the existential-phenomenological approach stands for</a>, which places it beside Rogers and humanistic therapy.</p>`,
      qs: [] },
    { h: "Part two: Sartre",
      body: `<p><b>Class 2: freedom and existential humanism</b></p><ul>
<li>Spinelli, E. (2007). <i>Practising Existential Psychotherapy: The Relational World</i>. Sage. Ch. 1 (pp. 7–30).</li>
<li>Sartre, excerpt from <i>Nausea</i> (1938), on confronting the absurd.</li>
<li>Sartre, \"Patterns of bad faith\", from <i>Being and Nothingness</i> (1943).</li>
<li>Recommended: \"The origin of nothingness\" (<i>Being and Nothingness</i>, pp. 21–41); Dostoevsky, \"The Grand Inquisitor\" (<i>The Brothers Karamazov</i>), on ambivalence about freedom.</li></ul>
<p><b>Class 3: existential psychoanalysis</b></p><ul>
<li>Sartre, \"The existence of others\" (on \"the look\") and \"Quality as a revelation of being\" (on \"the viscous\").</li>
<li>Lacan, \"The mirror stage as formative of the I function\" (<i>Écrits</i>).</li>
<li>Anzaldúa, G., \"Border arte: Nepantla, el lugar de la frontera\", in <i>The Gloria Anzaldúa Reader</i> (2009).</li>
<li>Recommended: Phillips, J. (1988). Bad faith and psychopathology. <i>Journal of Phenomenological Psychology, 19</i>(2), 117–146; Nagel (1969), \"Sexual perversion\"; Barthelme, \"A Shower of Gold\" (a parody of existentialism); Cannon, B. (1991). <i>Sartre and Psychoanalysis</i>.</li></ul>
<p class="small"><b>In this app:</b> Sartre in <a href="#r-f-existential~p1">the philosophers</a> and <a href="#r-f-existential~p3">the existential view of the mind</a>; try his ideas in <a href="#r-f-exist-freedom~p3">condemned to freedom</a> and <a href="#r-f-exist-freedom~p4">(hell is) other people</a>, which takes up bad faith.</p>`,
      qs: [{ id: "rm2", type: "mc", prompt: "Which Sartre concept describes fleeing from your own freedom?", options: ["The look", "Bad faith", "Nothingness"], answer: 1, explain: "Bad faith is self-deception about our freedom and responsibility." }] },
    { h: "Part three: existential and existential-humanistic therapy",
      body: `<p><b>Class 4: R. D. Laing</b></p><ul>
<li>Cooper, ch. 6: R. D. Laing: meeting without masks (pp. 91–106).</li>
<li>Laing, R. D. (1960). <i>The Divided Self</i>. Penguin. Ch. 1 (pp. 27–35), 4, 5, 6.</li>
<li>Recommended: Crossley, N. (1998). R. D. Laing and the British anti-psychiatry movement. <i>Social Science &amp; Medicine, 47</i>(7), 877–889; Laing &amp; Cooper (1964), <i>Reason and Violence</i>.</li></ul>
<p><b>Class 5: logotherapy and American existential-humanistic therapy</b></p><ul>
<li>Cooper, ch. 4: Logotherapy: healing through meaning (pp. 51–62); ch. 5: The American existential-humanistic approach (pp. 63–90).</li>
<li>Videos: Kirk Schneider on his approach; Viktor Frankl, \"Self-actualization is not the goal\" and \"Finding meaning in difficult times\"; Rollo May on existential psychotherapy; Irvin Yalom on inpatient group therapy. A possible guest lecture on meaning-centred psychotherapy for people with cancer.</li>
<li>Recommended: Schneider (2011), existential-humanistic psychotherapies, in Messer &amp; Gurman (Eds.), <i>Essential Psychotherapies</i>; Schneider (1998), existential processes, in Greenberg, Watson &amp; Lietaer (Eds.), <i>Handbook of Experiential Psychotherapy</i>; May &amp; Yalom (2005), existential psychotherapy, in Corsini &amp; Wedding (Eds.), <i>Current Psychotherapies</i>.</li>
<li>Research reviews: Angus, L., Watson, J. C., Elliott, R., Schneider, K., &amp; Timulak, L. (2015). Humanistic psychotherapy research 1990–2015. <i>Psychotherapy Research, 25</i>(3), 330–347. <a href="https://doi.org/10.1080/10503307.2014.989290" target="_blank" rel="noopener">doi:10.1080/10503307.2014.989290</a>; Vos, J., Craig, M., &amp; Cooper, M. (2015). Existential therapies: a meta-analysis. <i>Journal of Consulting and Clinical Psychology, 83</i>(1), 115–128.</li></ul>
<p><b>Class 6: the British school of existential analysis</b></p><ul>
<li>Cooper, ch. 7: The British school of existential analysis: the new frontier (pp. 107–128); review ch. 2 (pp. 17–30).</li>
<li>Videos: Emmy van Deurzen, \"On Existential Therapy\"; Ernesto Spinelli, \"Existential Therapy: a Personal Reflection on its Defining Features\".</li>
<li>Begin Heidegger, <i>Being and Time</i> (Stambaugh trans., SUNY 1996): pp. 30–34 (phenomenology), 59–67 (being-in-the-world), 88–94 (spatiality), 335–338 (temporality of spatiality).</li>
<li>Films: <i>Wings of Desire</i> (Wenders, 1988) on care and distance; <i>La Jetée</i> (Marker, 1962) on time and memory.</li></ul>
<p class="small"><b>In this app:</b> Yalom's <a href="#r-f-existential~p0">four givens</a>; May, Binswanger and Boss in <a href="#r-f-existential~p2">from philosophy to therapy</a>; van Deurzen's <a href="#r-f-existential~p4">four worlds</a>, which you can try in <a href="#r-f-lebenswelt">map your lived world</a>; the Vos, Craig &amp; Cooper meta-analysis in <a href="#r-f-existential~p5">what the research says</a>; Frankl, May and Yalom on <a href="#r-f-seattle~p2">the starter shelf</a>.</p>`,
      qs: [{ id: "rm3", type: "grid", prompt: "Match each figure to the school Cooper's chapters place them in.", explain: "Frankl: logotherapy (ch. 4). May, Yalom, Schneider: American existential-humanistic (ch. 5). Laing (ch. 6). van Deurzen and Spinelli: the British school (ch. 7). Binswanger and Boss: Daseinsanalysis (ch. 3).",
          rows: ["Emmy van Deurzen, Ernesto Spinelli", "Viktor Frankl", "Ludwig Binswanger, Medard Boss", "Rollo May, Irvin Yalom, Kirk Schneider", "R. D. Laing"],
          cols: ["Daseinsanalysis", "Logotherapy", "American existential-humanistic", "Laing", "British school"], answers: [4, 1, 0, 2, 3] }] },
    { h: "Part four: Heidegger and existential analysis",
      body: `<p><b>Class 7: Heidegger and Daseinsanalytic therapy</b></p><ul>
<li><i>Being and Time</i>: pp. 126–134 (attunement, fear), 314–317 (fear and Angst), 169–178 (Angst as disclosedness).</li>
<li>Cooper, ch. 3: Daseinsanalysis: foundations for an existential therapy (pp. 35–50).</li>
<li>Major, R., Whelton, W., &amp; Duff, C. (2016). Secure your buffers or stare at the sun? Terror management theory and psychotherapy integration. <i>Journal of Psychotherapy Integration, 26</i>, 22–35. <a href="https://doi.org/10.1037/a0039631" target="_blank" rel="noopener">doi:10.1037/a0039631</a></li>
<li>Videos: Sheldon Solomon on terror management theory; Hubert Dreyfus on Heidegger's Dasein; William Barrett interviewed by Bryan Magee (1977).</li>
<li>Recommended: Sass, L. (1990). The \"truth-taking stare\": a Heideggerian interpretation of a schizophrenic world. <i>Journal of Phenomenological Psychology, 21</i>, 121–149; Sechehaye (Ed.), <i>Autobiography of a Schizophrenic Girl</i>; film <i>Hiroshima mon amour</i> (Resnais, 1959).</li></ul>
<p><b>Class 8: Heidegger and existential phenomenology</b></p><ul>
<li><i>Being and Time</i>: pp. 118–122 (everyday self and \"the They\"), 231–240 (death).</li>
<li>Rilke, the eighth <i>Duino Elegy</i> (the animal's \"Open\" versus the human world).</li>
<li>Cooper, ch. 8: Brief existential therapies (pp. 129–137); ch. 9: Dimensions of existential therapeutic practice (pp. 138–146); ch. 10: The challenge of change (pp. 147–151).</li>
<li>In class: a demonstration of existential-phenomenological therapy by Alfred Längle, a colleague of Frankl's, with a client who was adopted and never felt loved by his adoptive mother; discussion of Rilke in relation to Heidegger.</li>
<li>Recommended: Tolstoy, \"The Death of Ivan Ilyich\" (1886), on mortality; the film <i>A Single Man</i> (Tom Ford, from Christopher Isherwood's 1964 novel; the syllabus dates it 2004, but it came out in 2009); background video of Erik Craig on the Daseinsanalytic approach.</li></ul>
<p class="small"><b>In this app:</b> Heidegger in <a href="#r-f-existential~p1">the philosophers</a>; Binswanger, Boss and Daseinsanalysis in <a href="#r-f-existential~p2">from philosophy to therapy</a>; death among <a href="#r-f-existential~p0">the four givens</a>; mortality turned into a values exercise in <a href="#r-f-tombstone">the tombstone exercise</a>.</p>`,
      qs: [{ id: "rm4", type: "mc", prompt: "Terror management theory studies…", options: ["How awareness of death shapes behaviour and beliefs", "How to manage panic attacks", "Political terrorism"], answer: 0, explain: "TMT tests, experimentally, how reminders of mortality push people to defend their worldviews and self-esteem." }] },
    { h: "Part five: phenomenology and psychopathology",
      body: `<p><b>Class 9: feelings of being</b></p><ul>
<li>Ratcliffe, M. (2005). The feeling of being. <i>Journal of Consciousness Studies, 12</i>, 43–60.</li>
<li>Fuchs, T. (2019). The interactive phenomenal field and the life space: a sketch of an ecological concept of psychotherapy. <i>Psychopathology, 52</i>, 67–74.</li>
<li>Literary example: Beckett, <i>Murphy</i> (1938), ch. 6 (pp. 107–113).</li>
<li>In class: Terrence Malick's <i>The Tree of Life</i> (2011); Malick studied Heidegger. Video: Kirk Schneider on awe in therapy, \"Psychotherapy and the Mystery of Being\".</li>
<li>Recommended: Sass, L. (1992). Heidegger, schizophrenia, and the ontological difference. <i>Philosophical Psychology, 5</i>, 109–132; Gingerich (1987), \"Heidegger and the Aztecs\", in Swann &amp; Krupat (Eds.), <i>Recovering the Word</i>; Musil, \"The Perfecting of a Love\" (1911), contrasted with Woolf's <i>To the Lighthouse</i>.</li></ul>
<p><b>Class 10: phenomenological psychotherapy, empathy and understanding</b></p><ul>
<li>Englander, M. (2019). Empathy training from a phenomenological perspective. <i>Journal of Phenomenological Psychology, 50</i>, 42–59.</li>
<li>Sass, L. (2022). Subjectivity, schizophrenia, and the self: an introduction to phenomenological psychopathology. In Slife, Yanchar &amp; Richardson (Eds.), <i>Routledge International Handbook of Theoretical and Philosophical Psychology</i>.</li>
<li>In class: \"Husserl and the Adventure of Phenomenology\" (a 12-minute lecture); the EAWE interview; first-person passages by Elyn Saks and Antonin Artaud.</li>
<li>Recommended: Nordgaard, Sass &amp; Parnas (2013), The psychiatric interview: validity, structure, and subjectivity, <i>European Archives of Psychiatry and Clinical Neuroscience, 263</i>, 353–364; Englander (2014), The practice of phenomenological empathy, <i>Journal of Phenomenological Psychology, 45</i>, 5–26; Ratcliffe (2012), Phenomenology as a form of empathy, <i>Inquiry, 55</i>(5), 473–495; Masterpasqua (2016), Mindfulness, mentalizing, humanism: a transtheoretical convergence, <i>Journal of Psychotherapy Integration, 26</i>, 5–10, <a href="https://doi.org/10.1037/a0039635" target="_blank" rel="noopener">doi:10.1037/a0039635</a>.</li>
<li>Background: Ellenberger (1958), a clinical introduction to psychiatric phenomenology and existential analysis, in May, Angel &amp; Ellenberger (Eds.), <i>Existence</i>; Parnas et al. (2005), EASE: Examination of Anomalous Self-Experience, <i>Psychopathology, 38</i>(5), 236–258; Sass et al. (2017), EAWE: Examination of Anomalous World Experience, <i>Psychopathology, 50</i>(1), 10–54.</li></ul>
<p><b>Class 11: schizophrenia, language and psychotherapy</b></p><ul>
<li>Sass, L., &amp; Pienkos, E. (2015). Beyond words: linguistic experience in melancholia, mania, and schizophrenia. <i>Phenomenology and the Cognitive Sciences, 14</i>(3), 475–495. <a href="https://doi.org/10.1007/s11097-013-9340-0" target="_blank" rel="noopener">doi:10.1007/s11097-013-9340-0</a></li>
<li>Lander, N., &amp; Nahon, D. (2005). <i>The Integrity Model of Existential Psychotherapy in Working with the \"Difficult Patient\"</i>. Routledge. Ch. 9 (pp. 136–146).</li>
<li>Davidson, L., history of the peer support movement (webinar slides).</li>
<li>Recommended: Sass (2017), \"Languages of inwardness\", ch. 6 of <i>Madness and Modernism</i> (revised ed.); Steven Millhauser, \"The History of a Disturbance\" (<i>New Yorker</i>, 2007). Background: Sass (2021), Everywhere and nowhere, <i>Critical Inquiry</i>; Sass, Husserl, Heidegger, and the paradox of subjectivity, <i>Continental Philosophy Review</i>.</li></ul>
<p><b>Class 12: delusions and their treatment</b></p><ul>
<li>Sass &amp; Pienkos (2013), Delusions: the phenomenological approach, in Fulford et al. (Eds.), <i>Oxford Handbook of Philosophy of Psychiatry</i>, pp. 632–657.</li>
<li>Sass (2019), Three dangers: phenomenological reflections on the psychotherapy of psychosis, <i>Psychopathology, 52</i>, 126–134.</li>
<li>Škodlar &amp; Henriksen (2019), Toward a phenomenological psychotherapy for schizophrenia, <i>Psychopathology, 52</i>, 117–125. <a href="https://doi.org/10.1159/000500163" target="_blank" rel="noopener">doi:10.1159/000500163</a></li>
<li>Cohn, H. (1997). <i>Existential Thought and Therapeutic Practice</i>. Sage. Ch. 11, Withdrawal and delusion (pp. 105–118).</li>
<li>Recommended: Feyaerts et al. (2021), Delusions beyond beliefs, <i>Lancet Psychiatry</i>; Sass &amp; Byrom (2015), Self-disturbance and the bizarre, <i>Psychopathology, 48</i>, 1–8. Background: Škodlar et al. (2013), a clinical-phenomenological critique of CBT for schizophrenia, <i>Psychopathology, 46</i>, 249–265; Nelson et al. (2020), Improving treatments for psychotic disorders, <i>Psychosis</i>, <a href="https://doi.org/10.1080/17522439.2020.1742200" target="_blank" rel="noopener">doi:10.1080/17522439.2020.1742200</a>; Sass (2014), Explanation and description in phenomenological psychopathology, <i>Journal of Psychopathology, 20</i>, 366–376.</li></ul>
<p><b>Class 13: mood disorders and other conditions</b></p><ul>
<li>Ratcliffe, M. (2018). Interpersonal structure of depression. <i>Psychoanalytic Psychotherapy</i>. (The volume and page numbers on the syllabus look garbled; search the title.)</li>
<li>Røseth, I., &amp; Bongaardt, R. (2018). A phenomenological understanding of post-partum depression and its treatment. In Englander (Ed.), <i>Phenomenology and the Social Context of Psychiatry</i>, pp. 121–136.</li>
<li>Lander &amp; Nahon, ch. 8, Working with post-traumatic stress (pp. 126–135). (The syllabus spells the second author \"Hahon\" here.)</li>
<li>In class: excerpts from Lars von Trier's <i>Melancholia</i>, compared with <i>Last Year at Marienbad</i>; Sylvia Plath's poem \"Lorelei\".</li>
<li>Recommended: Shahar &amp; Govrin (2017), Psychodynamizing and existentializing cognitive-behavioral interventions: the case of behavioral activation, <i>Psychotherapy, 54</i>(3), 267–272, <a href="https://doi.org/10.1037/pst0000115" target="_blank" rel="noopener">doi:10.1037/pst0000115</a> (behavioural activation is the idea behind <a href="#r-e-pleasant">pleasant events</a>); Sarah Kane, <i>4.48 Psychosis</i>; Lander &amp; Nahon ch. 6, on antisocial personality; Sass &amp; Pienkos (2013), Space, time, and atmosphere, <i>Journal of Consciousness Studies, 20</i>, 131–152; Fuchs (2005), Corporealized and disembodied minds, <i>Philosophy, Psychiatry &amp; Psychology, 12</i>, 95–107.</li></ul>
<p class="small"><b>In this app:</b> Husserl's lived world in <a href="#r-f-lebenswelt~p0">map your lived world</a>, and a taste of phenomenological empathy in <a href="#r-f-lebenswelt~p3">step into another person's world</a>.</p>`,
      qs: [{ id: "rm7", type: "mc", prompt: "Ratcliffe's \"existential feelings\" are…", options: ["Emotions about a specific event, like grief over a loss", "Background bodily feelings that shape how the whole world shows up, such as belonging or estrangement", "Philosophical beliefs about existence"], answer: 1, explain: "They're pre-reflective: not about one thing, but the frame in which everything appears (real or unreal, familiar or strange)." },
        { id: "rm8", type: "mc", prompt: "On the syllabus, EASE and EAWE are…", options: ["Rating scales for depression", "Interviews examining anomalous self-experience and anomalous world experience", "Brief existential therapies"], answer: 1, explain: "Examination of Anomalous Self-Experience (Parnas et al., 2005) and Examination of Anomalous World Experience (Sass et al., 2017)." }] },
    { h: "Part six: culture, critical phenomenology and conclusion",
      body: `<p><b>Class 14: multicultural dimensions of treatment</b></p><ul>
<li>Hoffman, L., Granger, N., Jr., &amp; Mansilla, M. (2016). Multiculturalism and meaning in existential and positive psychology. In Russo-Netzer, Schulenberg &amp; Batthyany (Eds.), <i>Clinical Perspectives on Meaning</i>, pp. 111–130. Springer. <a href="https://doi.org/10.1007/978-3-319-41397-6_6" target="_blank" rel="noopener">doi:10.1007/978-3-319-41397-6_6</a></li>
<li>Lander &amp; Nahon, ch. 10, Working with cultural diversity (pp. 147–156).</li>
<li>Zahavi &amp; Loidolt, \"Critical phenomenology\" (submitted at the time; largely on Frantz Fanon).</li>
<li>Anzaldúa, \"Creativity and switching modes of consciousness\" and \"Metaphors in the tradition of the shaman\", in <i>The Gloria Anzaldúa Reader</i> (2009).</li>
<li>Video: Mick Cooper comparing existential, humanistic and CBT approaches; a short video summary of Fanon's <i>Black Skin, White Masks</i>.</li>
<li>Recommended: Sanchez (2020), Mexican existentialism, in Sanchez (Ed.), <i>Latin American and Latinx Philosophy</i>; Fanon, <i>Black Skin, White Masks</i> (Philcox trans., 2008); Luxon (2021), Fanon's psychiatric hospital as a waystation to freedom, <i>Theory, Culture &amp; Society</i>, <a href="https://doi.org/10.1177/0263276420981612" target="_blank" rel="noopener">doi:10.1177/0263276420981612</a>; Robcis (2020), Frantz Fanon, institutional psychotherapy, and the decolonization of psychiatry, <i>Journal of the History of Ideas, 81</i>(2), 303–325.</li>
<li>Background: Fanon, <i>Decolonizing Madness</i> (Gibson, ed., 2014) or <i>Alienation and Freedom</i> (Khalfa &amp; Young, eds., 2018); Beneduce (2014), afterword on Fanon and critical ethnopsychiatry; Weiss, Murphy &amp; Salamon (Eds.) (2020), <i>50 Concepts for a Critical Phenomenology</i>.</li></ul>
<p><b>Class 15: indigenous psychology; conclusion</b></p><ul>
<li>Sass, L. (2021). \"A flaw in the great diamond of the world\": reflections on subjectivity and the enterprise of psychology. <i>The Humanistic Psychologist</i>.</li>
<li>Sass, L., &amp; Alvarez, E. Metaphor, magic, and mental disorder: poetics and ontology in Mexican (Purépecha) curanderismo. <i>Transcultural Psychiatry</i> (in press at the time).</li>
<li>Recommended: Cohn ch. 3, Existential psychotherapy and psychoanalysis; Spinelli ch. 2, The worldview; Maffie, \"Philosophy without Europe\". Background: Ortega, M. (2016). <i>In-Between: Latina Feminist Phenomenology, Multiplicity, and the Self</i>. SUNY Press.</li></ul>
<p class="small"><b>In this app:</b> The social and cultural world in <a href="#r-f-existential~p4">four worlds</a> and in <a href="#r-f-lebenswelt~p2">sorting your own world into four</a>.</p>`,
      qs: [{ id: "rm9", type: "text", prompt: "Which cultural or critical perspective is missing from what I've read so far, and what's one reading here that could fill it?" }] },
    { h: "The syllabus's reference shelf",
      body: `<p><b>More of <i>Being and Time</i></b> (Stambaugh pages): 49–55 and 139–144 (understanding and interpretation); 178–183 (care); 186–196 (Dasein, worldliness, reality); 326–335 (taking care versus theoretical discovery); 397–398 (Dasein and the meaning of being).</p>
<dl class="defs">
<dt>Phenomenological philosophy</dt><dd>Moran, D. (2000). <i>Introduction to Phenomenology</i>. Routledge (especially ch. 6, 7 and 11, on Heidegger and Sartre).</dd>
<dt>Phenomenological psychopathology</dt><dd>Stanghellini, Broome, Raballo et al. (Eds.) (2019). <i>The Oxford Handbook of Phenomenological Psychopathology</i>. OUP.</dd>
<dt>Phenomenological approaches to therapy</dt><dd>Special issue of <i>Psychopathology, 52</i>(2), 2019, eds. Fuchs, Messas &amp; Stanghellini, <a href="https://doi.org/10.1159/000502266" target="_blank" rel="noopener">doi:10.1159/000502266</a>; Pérez-Álvarez et al. (2011), New life for schizophrenia psychotherapy in the light of phenomenology, <i>Clinical Psychology &amp; Psychotherapy, 18</i>, 187–201, <a href="https://doi.org/10.1002/cpp.716" target="_blank" rel="noopener">doi:10.1002/cpp.716</a>.</dd>
<dt>Existential psychotherapy</dt><dd>Spinelli (2007); du Plock, S. (Ed.) (1997), <i>Case Studies in Existential Psychotherapy and Counselling</i>, Wiley (twelve British-school therapists; see Milton, du Plock and Goldenberg); the twice-yearly journal <i>Existential Analysis</i>.</dd>
<dt>Humanistic psychotherapy</dt><dd>Cain, Keenan &amp; Rubin (Eds.) (2016). <i>Humanistic Psychotherapies: Handbook of Research and Practice</i> (2nd ed.). APA Books.</dd>
<dt>Existential-humanistic psychotherapy</dt><dd>Schneider, K. J., &amp; Krug, O. T. (2010). <i>Existential–Humanistic Therapy</i>. APA.</dd>
<dt>Brief existential therapy</dt><dd>Bugental (1995), Preliminary sketches for a short-term existential-humanistic therapy, in Schneider &amp; May (Eds.), <i>The Psychology of Existence</i>; Strasser, F., &amp; Strasser, A. (1997). <i>Existential Time-Limited Therapy</i>. Wiley.</dd>
<dt>Person-centred counselling</dt><dd>Tolan, J. (2017). <i>Skills in Person-Centred Counselling</i> (3rd ed.). Sage.</dd>
<dt>Integration</dt><dd>The 2016 special issue of the <i>Journal of Psychotherapy Integration, 26</i>(1), on humanism, existentialism and psychotherapy integration (the appendix prints the first editor as \"Ghahar\"; it's Shahar, as in part one).</dd></dl>
<p class="small"><b>In this app:</b> <a href="#r-f-seattle~p2">A starter shelf</a> and <a href="#r-f-seattle~p3">the extended list</a> from the Seattle existential-phenomenological programme.</p>`,
      qs: [] },
    { h: "Plan your reading",
      body: `<p>Cooper's <i>Existential Therapies</i> is the spine: about 150 pages that cover every school here. A realistic route is Cooper ch. 1–2, then the chapter for whichever school draws you, then one primary text. The <a href="#r-f-existential">existential psychotherapy reading guide</a> is a gentler starting point.</p>`,
      qs: [{ id: "rm5", type: "checks", prompt: "Readings I want to get hold of:", options: ["Cooper, Existential Therapies", "Spinelli, Practising Existential Psychotherapy", "Laing, The Divided Self", "Yalom, Existential Psychotherapy", "Sartre, Being and Nothingness (excerpts)", "Heidegger, Being and Time (excerpts)", "Vos et al. (2015) meta-analysis", "Angus et al. (2015) research review", "Ratcliffe (2005), The feeling of being", "Moran, Introduction to Phenomenology", "Oxford Handbook of Phenomenological Psychopathology", "Fanon, Black Skin, White Masks", "Cohn, Existential Thought and Therapeutic Practice"] },
        { id: "rm6", type: "text", prompt: "My reading plan, and where I'll find each item (library, interlibrary loan, PsycNet):" }] }
  ],
  related: ["f-existential", "f-exist-freedom", "f-lebenswelt"],
  sources: [
    { cite: "Sass, L. (2022). Existential, Phenomenological, & Humanistic Psychotherapy [EPHum]: Syllabus, Spring 2022. Graduate School of Applied and Professional Psychology, Rutgers University.", find: "Your printed copy; course materials are on Rutgers' Canvas, not public." },
    COOPER,
    { cite: "Spinelli, E. (2007). Practising Existential Psychotherapy: The Relational World. London: Sage.", find: "Libraries." },
    VOS,
    { cite: "Ratcliffe, M. (2005). The feeling of being. Journal of Consciousness Studies, 12(8–10), 43–60.", find: "Ingenta Connect; author versions online. (Issue numbers from memory; volume and pages as printed.)" },
    { cite: "Parnas, J., Møller, P., Kircher, T., Thalbitzer, J., Jansson, L., Handest, P., & Zahavi, D. (2005). EASE: Examination of Anomalous Self-Experience. Psychopathology, 38(5), 236–258.", find: "Karger; PubMed. (The syllabus lists the first six authors and \"et al.\"; the seventh is from memory.)" },
    { cite: "Moran, D. (2000). Introduction to Phenomenology. London: Routledge.", find: "Libraries." },
    { cite: "Angus, L., Watson, J. C., Elliott, R., Schneider, K., & Timulak, L. (2015). Humanistic psychotherapy research 1990–2015: From methodological innovation to evidence-supported treatment outcomes and beyond. Psychotherapy Research, 25(3), 330–347. https://doi.org/10.1080/10503307.2014.989290", find: "Taylor & Francis; PubMed (PMID 25517088, as printed)." }],
  similar: [{ name: "Society for Existential Analysis (UK): journal Existential Analysis", where: "Search the society's name" },
    { name: "Existential-Humanistic Institute (Kirk Schneider and colleagues)", where: "Search the institute's name" }]
},

/* ---------- Reference: Seattle University existential-phenomenological approach ---------- */
{
  id: "f-seattle", theme: "F", cat: "reference", level: 1, ev: "practice", mins: 15, format: "Reference sheet",
  title: "Existential-phenomenological therapy: core commitments and a starter shelf",
  summary: "What one existential-phenomenological training programme says the approach stands for, a way to apply its lens to yourself, and its suggested reading, from five starter books to the classics.",
  adapted: { title: "Existential-Phenomenological Psychology (MA in Psychology) and Suggested Reading List", by: "Department of Psychology, Seattle University", where: "Seattle University website (printed); search \"Seattle University existential-phenomenological psychology\"", note: "Printed web pages. Some pages of the extended reading list weren't photographed, so that list is partial here." },
  sections: [
    { h: "What the approach stands for",
      body: `<p>The programme describes existential phenomenology as a deeply humanistic set of approaches that resists reading the human condition through narrow technical lenses. It grounds therapy in an in-depth, embodied and historical understanding of human existence, and rejects reductionistic views of people. Its focus is the <b>meanings</b> we make, the <b>values</b> we invest in and uphold, and the <b>choices</b> reflected in what we understand and do.</p>
<p>Its stated commitments, paraphrased:</p><ul>
<li><b>People in their own terms.</b> Clients are understood not simply as patients with a diagnosis, but in their full uniqueness, dignity and humanity.</li>
<li><b>Context.</b> Psychological illness and health arise within family, community, systems of power, culture and history, and practice should reflect that.</li>
<li><b>Setting aside pre-judgements.</b> Phenomenology helps therapists notice and bracket theoretical assumptions, biases and blind spots, such as seeing clients as clusters of symptoms to be handled with checklists and scripted interventions.</li>
<li><b>Listening for meaning.</b> Appreciating each person's situation, needs and perspectives helps them create richer meanings and deepen their relationships.</li>
<li><b>Not detached technicians.</b> Good therapists are responsibly committed, with humility, warmth and compassion.</li>
<li><b>Wider human sciences.</b> Anthropology, social medicine, post-colonial, feminist, queer and critical race theory inform work on cultural identity and difference.</li>
<li><b>Not defined by circumstances.</b> Though lives can be deeply affected by trauma or exclusion, people need not be limited to or defined by those forces.</li></ul>
<p>It names Husserl, Levinas, Buber, de Beauvoir, Frankl, Gadamer, Rogers, May and Yalom among its inspirations.</p>`,
      qs: [{ id: "se1", type: "mc", prompt: "In this approach, setting aside pre-judgements mainly helps a therapist to…", options: ["Reach a diagnosis faster", "See the person's own situation and meanings more clearly", "Avoid having any opinions at all"], answer: 1, explain: "Bracketing isn't having no views; it's noticing them so they don't crowd out what the person is actually living." },
        { id: "se2", type: "choice", prompt: "The commitment I'd most want from someone helping me:", options: ["Understanding me in my own terms", "Seeing my context", "Setting aside assumptions", "Helping me find richer meanings", "Warmth and humility", "Attention to culture and identity", "Not being defined by what happened to me"] }] },
    { h: "Turn the lens on yourself",
      body: `<p>You can use the same stance on yourself. Take a label you use for yourself (\"lazy\", \"anxious\", \"a mess\"), then describe the same thing phenomenologically: what it's like from the inside, in what context, and what it means to you. Compare the <a href="#r-c-sc-science">self-compassion</a> idea of common humanity, and the <a href="#r-b-observe">describe, don't judge</a> skill.</p>`,
      qs: [{ id: "se3", type: "line", prompt: "A label I use for myself:" },
        { id: "se4", type: "text", prompt: "The fuller description: what it's like, when and where it happens, what pressures surround it, and what it means to me:" },
        { id: "se5", type: "text", prompt: "Something about me this label leaves out:" }] },
    { h: "A starter shelf",
      body: `<p>The programme's five suggested places to begin:</p><ul>
<li>Frankl, V. <i>Man's Search for Meaning</i>. Various editions.</li>
<li>May, R. (1983). <i>The Discovery of Being: Writings in Existential Psychology</i>. Norton.</li>
<li>Rogers, C. (1961). <i>On Becoming a Person: A Therapist's View of Psychotherapy</i>. Various editions.</li>
<li>Yalom, I. (1980). <i>Existential Psychotherapy</i>. Basic Books.</li>
<li>Yalom, I. D. (2001). <i>The Gift of Therapy: An Open Letter to a New Generation of Therapists and Their Patients</i>. HarperCollins.</li></ul>`,
      qs: [] },
    { h: "The extended list (partial)",
      body: `<p>On the extended list, * marks an overview of existential phenomenology and ** a text often used in courses. Some pages weren't photographed.</p>
<dl class="defs">
<dt>Key readings</dt><dd>Barrett, W. (1978). <i>The Illusion of Technique</i> (meaning in a technological civilisation); Barrett, W. (1958). <i>Irrational Man</i> (existentialism in historical context); Kunz, G. (1998). <i>The Paradox of Power and Weakness: Levinas and an Alternative Paradigm for Psychology</i>. SUNY; May, R. (1979). <i>The Meaning of Anxiety</i> (2nd ed.); Rogers, C. (1951). <i>Client-Centered Therapy</i>; Valle, R. S., &amp; Halling, S. (1989). <i>Existential-Phenomenological Perspectives in Psychology</i>. Plenum; van den Berg, J. H. (1972). <i>A Different Existence</i>. Duquesne (an introduction to phenomenological psychopathology).</dd>
<dt>Other introductions</dt><dd>Becker, C. S. (1992). <i>Living and Relating: An Introduction to Phenomenology</i>. Sage; Friedman, M. (Ed.) (1973). <i>The Worlds of Existentialism</i>; Gantt &amp; Williams (Eds.) (2002). <i>Psychology for the Other: Levinas and the Practice of Psychology</i>; Giorgi, A. (1970). <i>Psychology as a Human Science</i>; Giorgi et al. (Eds.). <i>Duquesne Studies in Phenomenological Psychology</i>, vols. I–IV; May, R. (1967). <i>Psychology and the Human Dilemma</i>; Moran, D. (2000). <i>Introduction to Phenomenology</i>; Spinelli, E. (1989). <i>The Interpreted World</i>; Stewart &amp; Mickunas (1990). <i>Exploring Phenomenology</i> (2nd ed.).</dd>
<dt>Classic philosophy</dt><dd>Boss, <i>Psychoanalysis and Daseinsanalysis</i>; Buber, <i>I and Thou</i> and <i>The Knowledge of Man</i>; Foucault, <i>Madness and Civilization</i>; Gadamer, <i>Truth and Method</i>**; Husserl, \"Philosophy as a Rigorous Science\" (in Lauer, <i>Edmund Husserl: Phenomenology and the Crisis of Philosophy</i>) and <i>Ideas</i> (Kersten trans.); Heidegger, <i>Being and Time</i>** (Stambaugh trans.); Kierkegaard, <i>Works of Love</i> and <i>The Sickness Unto Death</i>; Levinas, <i>Ethics and Infinity</i>** and <i>Totality and Infinity</i>**; Merleau-Ponty, <i>Phenomenology of Perception</i> (\"difficult, but extremely penetrating\") and <i>The Primacy of Perception</i>**; Ricoeur, <i>Freedom and Nature</i> and <i>Freud and Philosophy</i>; Sartre, <i>Being and Nothingness</i>; Scheler, <i>The Nature of Sympathy</i>; Van Dusen, <i>The Natural Depth in Man</i>.</dd>
<dt>Clinical psychology and psychotherapy</dt><dd>Binswanger, <i>Being-in-the-World</i> (Needleman trans.); Bugental, <i>The Art of the Psychotherapist</i>; Cushman, <i>Constructing the Self, Constructing America</i>*; Davidson, L. (2003). <i>Living Outside Mental Illness: Qualitative Studies of Recovery in Schizophrenia</i>; Fierman (Ed.), <i>Effective Psychotherapy: The Contributions of Hellmuth Kaiser</i>; Fischer, C. T. <i>Individualizing Psychological Assessment</i> (phenomenological assessment); Friedman, M. (1985). <i>The Healing Dialogue in Psychotherapy</i>; Gendlin, E. T. (1986). <i>Let Your Body Interpret Your Dreams</i>; Hycner, R. (1991). <i>Between Person and Person</i>; Kaplan, B. (1965). <i>The Inner World of Mental Illness</i> (first-hand accounts); Kopp, S. (1976). <i>If You Meet the Buddha on the Road, Kill Him</i>; Laing, <i>The Divided Self</i> and <i>The Politics of Experience</i>; Rank, O. <i>Will Therapy</i>; Richardson, Fowers &amp; Guignon (1999). <i>Re-envisioning Psychology</i>.</dd>
<dt>Specific topics and qualitative research</dt><dd>Coles, R. (1967–1978). <i>Children of Crisis</i>, vols. 1–5; Dahlberg, Drew &amp; Nyström (2001). <i>Reflective Lifeworld Research</i>; Egendorf, A. (1985). <i>Healing from the War: Trauma and Transformation after Vietnam</i>; Eiseley, L. (1962). <i>The Immense Journey</i>; Giorgi, A. (1985). <i>Phenomenology and Psychological Research</i>. Duquesne; Henry, J. (1965). <i>Culture Against Man</i> and (1973) <i>Pathways to Madness</i>; James, W. <i>The Varieties of Religious Experience</i>; Kafka, F. <i>Letter to His Father</i>; Karlsson, G. (1995). <i>Psychological Qualitative Research from a Phenomenological Perspective</i>; Knowles, R. T. (1986). <i>Human Development and Human Possibility: Erikson in the Light of Heidegger</i>; Kuhn, T. (1962). <i>The Structure of Scientific Revolutions</i> (\"important for understanding scientism\"); Lewis, C. S. <i>A Grief Observed</i>; Lifton, R. (1983). <i>The Life of the Self</i>; May, R. (1994). <i>The Courage to Create</i>; May, R. (1979). <i>The Meaning of Anxiety</i>*; Mayeroff, M. (1972). <i>On Caring</i>; Murray, E. L. (Ed.) (1987). <i>Imagination and Phenomenological Psychology</i>; Richards, M. C. (1964). <i>Centering in Pottery, Poetry, and the Person</i>; Romanyshyn, R. (1989). <i>Technology as Symptom and Dream</i>; Rubin, L. (1977). <i>Worlds of Pain</i> and (1981) <i>Women of a Certain Age: The Midlife Search for Self</i>; Sass, L. A. (1992). <i>Madness and Modernism</i>; Smith, J. A. (Ed.) (2003). <i>Qualitative Psychology: A Practical Guide to Research Methods</i>. Sage; Valle, R. S. (Ed.) (1998). <i>Phenomenological Inquiry in Psychology: Existential and Transpersonal Dimensions</i>; von Eckartsberg, R. (1986). <i>Life-World Experience</i>; Willig, C. (2001). <i>Introducing Qualitative Research in Psychology</i> (\"a good primer\"; the list misprints it as \"Quantitative\"); Zimmer, H. (1957). <i>The King and the Corpse</i>.</dd>
<dt>Existentialism in literature</dt><dd>Camus, <i>The Stranger</i> and <i>The Plague</i>; Ibsen, <i>Peer Gynt</i> and <i>The Wild Duck</i>; Sartre, <i>Nausea</i>; Tolstoy, <i>The Death of Ivan Ilyich</i>; Wallant, E. L., <i>The Children at the Gate</i> and <i>The Tenants of Moonbloom</i>.</dd>
<dt>Journals</dt><dd><i>Contemporary Psychoanalysis</i>; <i>Journal of Phenomenological Psychology</i>; <i>Methods: A Journal for Human Science</i>; <i>Phenomenology and Pedagogy</i>; <i>The Humanistic Psychologist</i>.</dd></dl>
<p>For course-by-course readings, see the <a href="#r-f-reading-map">Rutgers reading map</a>.</p>`,
      qs: [{ id: "se6", type: "checks", prompt: "Books I'd like to read:", options: ["Frankl, Man's Search for Meaning", "May, The Discovery of Being", "Rogers, On Becoming a Person", "Yalom, Existential Psychotherapy", "Yalom, The Gift of Therapy", "Barrett, Irrational Man", "Kopp, If You Meet the Buddha on the Road", "Buber, I and Thou", "Moran, Introduction to Phenomenology", "Davidson, Living Outside Mental Illness", "Lewis, A Grief Observed", "Mayeroff, On Caring", "Camus, The Plague", "Tolstoy, The Death of Ivan Ilyich"] }] }
  ],
  related: ["f-reading-map", "f-existential", "f-lebenswelt"],
  sources: [
    { cite: "Seattle University, Department of Psychology. Existential-Phenomenological Psychology; Suggested Reading List [Web pages].", find: "seattleu.edu (search the programme name)." },
    { cite: "Yalom, I. D. (1980). Existential Psychotherapy. Basic Books.", find: "Libraries and bookshops." },
    { cite: "Rogers, C. R. (1961). On Becoming a Person: A Therapist's View of Psychotherapy. Houghton Mifflin.", find: "Libraries and bookshops." }],
  similar: [{ name: "Duquesne University's tradition of phenomenological psychology (Giorgi and colleagues)", where: "Search \"Duquesne phenomenological psychology\"" },
    { name: "Irvin Yalom, The Gift of Therapy (short chapters, readable for non-clinicians)", where: "Libraries and bookshops" }]
}
);

/* Cross-links from earlier entries. */
for (const [id, add] of [["f-reading-map", ["f-seattle"]], ["f-existential", ["f-seattle"]]]) {
  const r = window.LIB.find(x => x.id === id);
  if (r) r.related = [...new Set([...(r.related || []), ...add])];
}
}
