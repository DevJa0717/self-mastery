# Working on this course

Purpose: push one learner out of an intellectual rut with rigor, and without scolding. Core question: what are my biggest defects in thinking, gaps in knowledge, and perspectives I may not know exist?

## Content rules
- Lesson format in `content/src/p*.txt`: `# n | title | question | cover image`, then `## id | title | label` (well, mixed, failed, philosophical). Keys: G goal, I idea, E example, O strongest objection, L evidence note, W widget, Q question with `+` right and `-` wrong options, N number question (`prompt | answer | tolerance | unit`), Y why, K opening question, M what a strong answer does, T task, S source (`name | url`), C library ids.
- Every lesson: attempt first, one honest objection, an evidence label, a source you have opened. Never state a figure you did not check. Say so in L if you could not.
- Every library text (kinds `read` and `out`) has a guide in `content/src/guides*.txt`: `@ id`, then B before reading, W how it works, P `exact quotation || comment` (` / ` marks a verse line break), D where readers disagree, A what came of it, R question for a second reading, S `name | url`. The learner asked for real depth here: several paragraphs, not one. The build fails if a quotation is not in the text word for word. Texts in copyright get no long quotations.
- Wrong options must be tempting. Keep all options similar in length: the build fails if the right one stands out. When you change options, check that the Y line still fits them.
- Secular framing. Religious texts are read as philosophy, ethics and literature.
- Balance: Jewish, Islamic, South and East Asian thought carry full weight, alongside European.
- Plain sentences, no em or en dashes, no praise.
- Mirror claims are hypotheses with a kinder reading and a test. No guesses about private life. Never copy `mirror.mjs` into the connector.
- Middle Discourses are our own translations from the Pali. Bhikkhu Sujato's translation asks not to be used in AI projects: link to SuttaCentral, never copy it.
- Conflict, politics and class: describe, give both sides' own words, date anything current, and name the source of each figure. Paths 19 and 20 hold facts as of December 2026 and need a yearly check. Counterintelligence is taught as defense.
- Lesson and item ids are keys in the saved record. Never rename or reuse one.

## Scheduling rule
Pass at 80 percent, review after 7 days, then 30 days, then mastered. A miss returns the next day and starts the ladder again.

## Saved record
Private collection `data/users/<id>`: `l_` lesson, `d_` day, `f_` forecast, `t_` time, `a_` asked a person, `k_` claim, `c_` library item, `q_` problem, `h_` Mirror mark, `g_` gap test, `s_main` settings. Never write to it from a build.
Changes stay in `localStorage` (`sm:docs`) until the account confirms them, and nothing is written before the account's own copy has been read (the platform can take over a minute to answer). Keep it that way: `set` replaces the whole document.

## Publishing
Files: `index.html app.js app.css widgets.js`, `content/*.json`, `content/readings/*`, `img/*`. Not `content/src`, `mcp`, `test` or `tools`. Run both test files first.
App: https://claude.ai/artifact/TQfZp7Wuv4kTxwNBxM6qBY (slug `d5db7a95-9060-4d7e-89d2-e75330ae3d8b`, declares `db`, `user`, `sample`). Republish with patch mode so unchanged files stay.

GitHub Pages: this repository is private and must stay so, because its files and history hold the Mirror notes. The public site lives in `DevJa0717/self-mastery-course`, which gets only the contents of `site/` (made by `tools/pages.mjs`). Never push anything else there. The build fails if Mirror text or the learner's name gets in. Devon chose Pages over Vercel on 2026-12-27, and this split on 2026-12-28.

PDF companions: `tools/pdf.mjs` (see README). Rebuild the PDFs of the paths that changed. Finished copies are in the project's shared folder under `pdf-companions/`. Lessons must start on page 3 so that each stays on one sheet. Look at both sides of a sheet before handing them over: ruled lines once printed through onto the lesson text.
