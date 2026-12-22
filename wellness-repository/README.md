# Wellness hub

A cloud-hosted library of mental wellness resources, built from the handwritten plan
(themes A–D plus sleep, four categories, preparatory → intro → advanced levels, weekly theme mixing).

## What's in it

- **Themes:** A Motivational interviewing · B Metacognition · C Self-compassion · D Harm reduction · E Sleep & mental hygiene · F Values, ethics & meaning · G Learning & attention · H Family & legacy · I Home & domestic care
- **Categories:** academic resources, therapy worksheets, reference sheets & backgrounders, self-care & bioregulation
- **Ratings:** level of rigor (Preparatory, Intro, Advanced) and strength of evidence (Strong, Moderate, Emerging, Theory or practice)
- **Chunked readings:** each academic reading guide is split into parts with comprehension questions between them; mini-lectures (e.g. Neff's three components, fierce and tender self-compassion) pair each part with a short exercise
- **Answerable questions:** multiple choice (with instant feedback), free text, 0–10 scales, a sleep diary that calculates sleep efficiency, and a breathing pacer
- **Linked reference sheets:** e.g. the thinking-traps sheet links each trap to the exercise that works on it
- **Weekly mix:** one resource from four themes each ISO week, starting at the lowest unfinished level
- **Random picker:** toggleable filters for theme, category, level, evidence, "skip finished" and "include community-added"
- **Every resource ends with** the sources it mentions, where to find each one, and where to look for similar resources
- **Rescan and self-correct (every resource):** paste the original text or load a PDF/text file, optionally let Claude search the web, and Claude checks the resource's summary, citations, figures, claims and wording against it. Each finding shows the exact wording, a suggested replacement, confidence and evidence. Editors can apply a fix: it is stored as a correction (`corrections/<resourceId>`, editors-only write) and overlaid on the guide, highlighted, with undo. Wording that can't be matched becomes a visible correction note instead.
- **Home & domestic care** (`library-home.js`): vegetable preparation (University of Kentucky FCS3-106) and ingredient substitution charts (New Mexico State Guide E-131), paraphrased and credited, with doubtful printed amounts flagged.
- **Character sheet** (`classes.js`): one CRPG-style class title per theme, levelled by that theme's points (level 1 at 100 XP, each later level costing 1.5× the one before). The class comes from the theme's ladder; its first word comes from the resources and goals you've actually finished there. Finishing every resource and goal in a theme, at level 1 or higher, earns its capstone title (e.g. "Martha Stewart" for Home & domestic care). Level-ups show in the achievement pop-up.
- **Goals:** your own goals, each filed under a theme, with optional steps, a due date, notes (links become clickable) and a time-sensitive flag. Finishing a goal earns 40 points and each step 10; they count toward the theme's level unlocks. Stored privately as `data/users/<uid>/goals`, included in the check-in digest, and summarised on each theme's lane.
- **Score:** 5 points per question answered, 10 more per multiple-choice answer you get right, 25 / 40 / 60 for finishing a preparatory / intro / advanced resource, 50 per achievement, and for the ongoing family chart 5 per person named, 5 more for a date or place and 5 more for a story. The total shows on the home page and in a counter while you read.
- **Achievements:** 42 badges (33 for starting, steadiness, breadth, depth, reflection and habit, plus one for finishing every resource in each theme that has resources). Earned badges are kept on this device and never taken back.
- **Level locks (per theme A–I):** intro resources open at 150 points earned within that theme, advanced ones at 400. Achievement points don't count toward these. Anything you've already answered or finished stays open, and a level stays open once it has opened. Locked resources still show, with what's needed and your progress.
- **Colours:** the same theme scheme as the Link & PDF Shelf: 15 palettes (each a main hue plus two complements, with every colour derived at fixed lightness so contrast holds), a two-colour version of each, and the original lagoon look; plus a light/dark switch that overrides the host's setting. The A–G theme colours stay fixed. The choice is saved on this device.
- **Contents and links:** the home section bar ends with a tile for each theme (A–I), and the theme progress rows link to their part of the library. The Library opens with a contents list linking every theme and level lane, with counts and a 🔒 on locked levels. Links of the form `#r-<id>~p<n>` open a resource at part *n* (counted from 0). The three reading maps (TIP 45, Dunlosky, Rutgers syllabus) use them to link each entry to the exact part that covers it, and link the original where one exists (DOIs as printed on the syllabus).
- **Notes from Claude:** scheduled check-ins (weekdays about 1:36 PM, weekends about 9:36 AM, Central) read a private digest the page keeps of recent answers (`data/users/<uid>/claude/digest/latest`), leave notes in this panel (`…/claude/notes/<id>`), and send a phone notification only when something the user wrote has a date coming up or just past. "Pause check-ins" sets `…/claude/settings/prefs.paused`, which the check-in honours. Everything stays under the user's private `data/users/<uid>/` path.
- **Add a resource:** a form that saves to the shared library; `## ` starts a section, `? ` a free-text question, `?? Q | a | *right | c` a multiple-choice check

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page layout and styles |
| `app.js` | Rendering, weekly mix, picker, storage, routing |
| `rescan.js` | Rescan/self-correct panel on every resource, PDF reading (pdf.js from cdnjs), correction overlay |
| `origtext.js` | "Original text, annotated" viewer for every resource: the reader supplies the original (paste, PDF/text file, or photos that Claude transcribes); Claude traces each idea in the guide to its passage. The copy and photos stay in the browser (localStorage, IndexedDB), never in the shared database |
| `library-more.js` | Exercises adapted from printed harm reduction handouts (NHRC/LLC, Pat Deegan, Insight Check Tools, Middle Path Counseling), each crediting its original |
| `library-mi.js` | Motivational interviewing and motivation handouts (Wright State Boonshoft, "MI: The Basics, OARS", UW MC7-a educator's guide, Commit to Study LASSI), each crediting its original |
| `library-cbt.js` | Cognitive distortions and imposter fears (NIH OITE Resilient Scientist Workbook II, PA Child Welfare Resource Center Handout #15 reprinting Burns, an untitled Burns-based handout), paraphrased and credited |
| `library-sc.js` | Fierce self-compassion workshop handout and practices (Kristin Neff), and DBT crisis skills STOP and TIPP (university counselling-centre handouts adapted from Perepletchikova & Axelrod and Linehan), paraphrased and credited |
| `library-dbt.js` | DBT distress-tolerance and emotion-regulation handouts (square breathing, self-soothe, ACCEPTS, crisis kit, PLEASE, food and mood, sleep tips, pleasant events, opposite action) and short self-compassion worksheets (University of Arizona CAPS, UT Austin Longhorn Wellness Center, the "Exercise 4" self-compassionate letter), condensed and credited |
| `library-exist.js` | Theme F, existential therapy and philosophy: ACT tombstone exercise (Third Wave Psychotherapy), Lebenswelt exercise (Nelson, ACA–ACC clearinghouse), an existential psychotherapy reading guide, Stanford hands-on existentialism exercises, a reading map from Louis Sass's Rutgers GSAPP syllabus (all 15 classes and appendices), and Seattle University's existential-phenomenological commitments and reading list |
| `library-tip45.js` | SAMHSA TIP 45, *Detoxification and Substance Abuse Treatment* (public domain): a reading map; reading guides on what detox is, withdrawal by substance and co-occurring conditions; withdrawal warning signs and an at-a-glance table; worksheets on stages of change, finding a helper, your own story, thirteen recovery areas and nicotine (Fagerström test, 5 A's); comfort basics. No dosing; safety and dated-terminology notes |
| `library-dunlosky.js` | Theme G: Dunlosky, Rawson, Marsh, Nathan & Willingham (2013), *Improving Students' Learning With Effective Learning Techniques*: an at-a-glance ratings sheet, a reading map with Table 4, reading guides on the high-, moderate- and low-utility techniques, and exercises for self-testing, spacing, why-and-how prompts, interleaving and swapping study habits |
| `library-resilient.js` | NIH OITE *Becoming a Resilient Scientist* Workbooks I, III, IV and V (Sharon Milgram): resilience overview and journal, support group and resources, wellness assessment, wellness collage; emotional intelligence, R.A.B.B.I.T.S. mood tracking, emotional lessons and frustration tolerance; boundaries, assertiveness toolkit, I-statements and saying no; mapping mentors, managing up (conflict and communication styles), preparing hard conversations, and deciding what to do when a mentoring relationship isn't working. (Workbook II is in `library-cbt.js`.) |
| `library-tranche13.js` | Five uploaded PDFs. Seligman, Rashid & Parks (2006), *Positive Psychotherapy*: a reading guide and exercises (three good things, strengths and the gift of time, gratitude and forgiveness letters, satisficing and doors that opened, savouring and active-constructive responding). USC Roybal Institute, *Problem-Solving Therapy* session 2: the seven steps and a two-week check-in (hand exercises left out: unsupported health claims). TCU, *Ideas for Better Communication* (Bartholomew & Simpson, 2005): roadblocks, communication styles, repairing relationships, guide maps. Theme G: UC Davis MIND Institute ADHD treatments by evidence; Lindgren (2021) CBT for adult ADHD; an assessment reflection; skills practice |
| `palette.js` | Colour palettes, the picker and the light/dark switch; loaded in the page head so the chosen colours apply before first paint |
| `library-samhsa2.js` | Five SAMHSA publications (public domain). Advisories on suicide in substance use treatment (warning signs, risk and protective factors, how to ask, Zero Suicide; plus a personal safety plan in the Stanley–Brown format), adolescent screening and treatment (SBIRT, treatment options), and co-occurring disorders (four quadrants, integrated-treatment principles, assessment; plus a biopsychosocial self-reflection). Evidence guides on youth with SED/SMI and substance use (CBT, MDFT, medication) and on employment in recovery (IPS, Therapeutic Workplace; plus a work and recovery plan) |
| `library-family.js` | Theme H, family and legacy, from twelve PDFs on family oral history: the Smithsonian Folklife and Oral History Interviewing Guide (Hunt, 2016), Charlton's *Oral History for Texans* ch. 3 (1985), the Oral History Association's Principles and Best Practices (2009, since superseded), Craig & Callinan's family-interview checklists, NMAAHC's family oral history guide, UCLA's family history outline, StoryCorps Great Questions, Yourtale's questions for grandparents, and Allee's Family History Questionnaire (Texas A&M, 1981). Planning, interviewing, ethics, preservation, sharing and evidence; question lists are summarised and a few questions paraphrased, not copied |
| `familytree.js` | The family chart question type (`tree`) used by `h-family-tree`: an ahnentafel-numbered pedigree chart (3 generations at a time on phones, 4 on wider screens, up to 12 back), an editor per person, a list of other relatives, and its points. Stored as one answer |
| `qtypes.js` | Worksheet question types: checklists, single choice, Yes/Maybe/No and frequency grids, one-line and number fields, spending calculator, repeating logs |

A resource's `theme` field, not the letter in its `id`, decides where it is listed. Some ids keep their original letter after a move (for example `b-observe`, `b-urge-surfing`, `e-cravings`, `e-replace` and `c-wise-mind` are in D; `b-accepts` is in E; `f-tombstone` is in H), because saved answers are keyed by id.

## Storage

When published as a Claude artifact with the `db`, `user` and `sample` (with web search) capabilities, responses are saved to
`data/users/<id>/<resourceId>` (private to each person) and community resources to `resources`
(shared). Without those capabilities, for example when you open `index.html` locally, answers are kept in
the browser's localStorage.

Run locally: `python3 -m http.server` in this folder, then open http://localhost:8000.

Not a substitute for professional care. In the US, call or text 988 in a crisis.
