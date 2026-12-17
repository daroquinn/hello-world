# Mental wellness depository

A cloud-hosted library of mental wellness resources, built from the handwritten plan
(themes A–D plus sleep, four categories, preparatory → intro → advanced levels, weekly theme mixing).

## What's in it

- **Themes:** A Motivational interviewing · B Metacognition · C Self-compassion · D Harm reduction · E Sleep & mental hygiene
- **Categories:** academic resources, therapy worksheets, reference sheets & backgrounders, self-care & bioregulation
- **Ratings:** level of rigor (Preparatory, Intro, Advanced) and strength of evidence (Strong, Moderate, Emerging, Theory or practice)
- **Chunked readings:** each academic reading guide is split into parts with comprehension questions between them; mini-lectures (e.g. Neff's three components, fierce and tender self-compassion) pair each part with a short exercise
- **Answerable questions:** multiple choice (with instant feedback), free text, 0–10 scales, a sleep diary that calculates sleep efficiency, and a breathing pacer
- **Linked reference sheets:** e.g. the thinking-traps sheet links each trap to the exercise that works on it
- **Weekly mix:** one resource from four themes each ISO week, starting at the lowest unfinished level
- **Random picker:** toggleable filters for theme, category, level, evidence, "skip finished" and "include community-added"
- **Every resource ends with** the sources it mentions, where to find each one, and where to look for similar resources
- **Add a resource:** a form that saves to the shared library; `## ` starts a section, `? ` a free-text question, `?? Q | a | *right | c` a multiple-choice check

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page layout and styles |
| `app.js` | Rendering, weekly mix, picker, storage, routing |
| `library-ab.js`, `library-cde.js` | The curated resources (plain data; edit or add entries here) |

## Storage

When published as a Claude artifact with the `db` and `user` capabilities, responses are saved to
`data/users/<id>/<resourceId>` (private to each person) and community resources to `resources`
(shared). Without those capabilities, for example when you open `index.html` locally, answers are kept in
the browser's localStorage.

Run locally: `python3 -m http.server` in this folder, then open http://localhost:8000.

Not a substitute for professional care. In the US, call or text 988 in a crisis.
