// The connector's tools. All are read-only.
import fs from "node:fs";

const D = JSON.parse(fs.readFileSync(new URL("../generated/content.json", import.meta.url), "utf8"));
const LABEL = { well: "well supported", mixed: "mixed evidence", failed: "did not hold up when tested again", philosophical: "an argument, not an empirical finding" };
const int = (v, lo, hi, d) => { const n = Number.parseInt(v, 10); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : d; };
const fold = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const pathOf = (n) => D.paths.find((p) => p.n === n);

function lessonText(l) {
  return [`# ${l.title}`, `Path ${l.path}: ${pathOf(l.path).title}. Evidence: ${LABEL[l.label]}.`, `Goal: ${l.goal}`,
    `## Ask this first, and wait for an attempt\n${l.open}`, `## The idea\n${l.idea.join("\n\n")}`, `## Example\n${l.example}`,
    `## Strongest objection\n${l.objection}`, l.note ? `## How far to trust it\n${l.note}` : "", `## For the tutor: what a strong answer does\n${l.model}`,
    `## Take it outside\n${l.apply}`, `## Sources\n${l.src.map((s) => `- ${s.t}${s.u ? ` ${s.u}` : ""}`).join("\n")}`,
    l.see.length ? `## Alongside this\n${l.see.map((i) => `- library/${i}`).join("\n")}` : ""].filter(Boolean).join("\n\n");
}
function libraryText(x) {
  const r = D.readings[x.id], g = D.guides[x.id];
  return [`# ${x.title}`, `${x.by}. About ${x.min} minutes.`, x.about, `Question: ${x.ask}`, x.credit || "", x.link ? `Link: ${x.link}` : "", g ? `## Before reading\n${g.before.join("\n\n")}` : "", r ? `## Text\n${r.paras.join("\n\n")}\n\n${r.credit}` : "",
    g ? [`## How it works\n${g.works.join("\n\n")}`, g.passages.length ? `## Passages to look at again\n${g.passages.map((p) => `"${p.q}"\n${p.c}`).join("\n\n")}` : "",
      `## Where readers disagree\n${g.debate.join("\n\n")}`, `## What came of it\n${g.after.join("\n\n")}`, `## On a second reading\n${g.again.map((q) => `- ${q}`).join("\n")}`,
      `## Sources for this guide\n${g.src.map((s) => `- ${s.t} ${s.u}`).join("\n")}`].filter(Boolean).join("\n\n") : ""].filter(Boolean).join("\n\n");
}
const problemText = (c, answer) => [`# ${c.title}`, `${c.area}. Difficulty ${c.level} of 3.`, c.ask, `Hint, only if the learner asks: ${c.hint}`,
  answer ? (c.solution ? `## For the tutor: solution\n${c.solution}` : `## For the tutor: judge against\n${c.criteria.map((x) => `- ${x}`).join("\n")}`) : "",
  answer && c.src ? `Sources:\n${c.src.map(([t, u]) => `- ${t}: ${u}`).join("\n")}` : ""].filter(Boolean).join("\n\n");

export const DOCS = [
  ...D.lessons.map((l) => ({ id: `lesson/${l.id}`, kind: "lesson", title: l.title, sub: l.goal, text: () => lessonText(l) })),
  ...D.library.map((x) => ({ id: `library/${x.id}`, kind: "library", title: x.title, sub: `${x.by}. ${x.about}`, text: () => libraryText(x) })),
  ...D.challenges.map((c) => ({ id: `problem/${c.id}`, kind: "problem", title: c.title, sub: c.area, text: () => problemText(c, true) })),
];
DOCS.forEach((d) => { d.f = fold(d.text()); d.ft = fold(`${d.title} ${d.sub}`); });

function search({ query, kind, limit }) {
  const terms = fold(query || "").split(/[^\p{L}\p{N}]+/u).filter((t) => t.length > 1);
  if (!terms.length) throw new Error("query is required");
  const hits = DOCS.filter((d) => !kind || d.kind === kind).map((d) => {
    let score = 0, found = 0;
    for (const t of terms) { const n = d.f.split(t).length - 1, inTitle = d.ft.includes(t); if (n || inTitle) found++; score += (inTitle ? 8 : 0) + (n ? 1 + Math.log2(n) : 0); }
    return { d, found, score };
  }).filter((h) => h.found).sort((a, b) => b.found - a.found || b.score - a.score).slice(0, int(limit, 1, 30, 8));
  return hits.length ? hits.map(({ d }) => `- ${d.id}: ${d.title}. ${d.sub}`).join("\n") : "Nothing found. Try one broader word, or list_course.";
}
function fetchDoc({ id, offset, max_chars }) {
  const d = DOCS.find((x) => x.id === id) || DOCS.find((x) => x.id.split("/")[1] === id);
  if (!d) throw new Error(`No document "${id}". Use search or list_course for ids.`);
  const t = d.text(), from = int(offset, 0, t.length, 0), n = int(max_chars, 500, 60000, 20000), cut = t.slice(from, from + n);
  return cut + (from + n < t.length ? `\n\n[Cut at ${from + n} of ${t.length} characters. Call again with offset ${from + n}.]` : "");
}
function listCourse({ path }) {
  const ps = path ? [pathOf(int(path, 1, 99, 0))].filter(Boolean) : D.paths;
  if (!ps.length) throw new Error(`No such path. Paths: ${D.paths.map((p) => p.n).join(", ")}`);
  const body = ps.map((p) => `## Path ${p.n}: ${p.title}\n${p.about}\n${p.lessons.map((i) => { const l = D.lessons.find((x) => x.id === i); return `- lesson/${i}: ${l.title}`; }).join("\n")}`).join("\n\n");
  if (path) return body;
  return `${body}\n\n## Hard problems\n${D.challenges.map((c) => `- problem/${c.id}: ${c.title} (${c.area}, ${c.level}/3)`).join("\n")}\n\n## Library\n${D.library.map((x) => `- library/${x.id}: ${x.title}, ${x.by}`).join("\n")}`;
}
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const mix = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);
function item(l, q) {
  if (q.o) { const o = mix(q.o.map((t, i) => [t, i])); return `[${l.title}, lesson/${l.id}]\n${q.q}\n${o.map(([t], i) => `${"ABCD"[i]}. ${t}`).join("\n")}\nFor the tutor: ${"ABCD"[o.findIndex((x) => x[1] === q.a)]}. ${q.why}`; }
  return `[${l.title}, lesson/${l.id}]\n${q.q}\nFor the tutor: ${q.n} ${q.unit || ""} (accept within ${q.tol}). ${q.why}`;
}
function practice({ path, lesson, count }) {
  const id = String(lesson || "").replace("lesson/", "");
  const pool = D.lessons.filter((l) => (!path || l.path === int(path, 1, 99, 0)) && (!id || l.id === id)).flatMap((l) => l.q.map((q) => [l, q]));
  if (!pool.length) throw new Error("No questions match. Use list_course for path numbers and lesson ids.");
  return `Ask one at a time. Have the learner say how sure they are before you give the answer.\n\n${mix(pool).slice(0, int(count, 1, 20, 5)).map(([l, q], i) => `${i + 1}. ${item(l, q)}`).join("\n\n")}`;
}
function daily({ lesson, path }) {
  const id = String(lesson || "").replace("lesson/", ""), l = id ? D.lessons.find((x) => x.id === id) : pick(D.lessons.filter((x) => !path || x.path === int(path, 1, 99, 0)));
  if (!l) throw new Error("No such lesson or path. Use list_course.");
  const old = mix(D.lessons.filter((x) => x !== l)).slice(0, 3);
  return `A fifteen-minute session. Stop at fifteen minutes even if it is unfinished.\n\n# Minutes 0 to 3: recall\nAsk which of these the learner has already studied, and use only those. If none, skip to the lesson.\n${old.map((x) => `- ${x.title}: ${x.open}\n  For the tutor: ${x.model}`).join("\n")}\n\n# Minutes 3 to 10: one lesson\n${lessonText(l)}\n\n# Minutes 10 to 13: use it\nAsk for one forecast with a percentage and a date, or one claim restated no stronger than its evidence.\n\n# Minutes 13 to 15: write it down\nPlanned and actual minutes for today's main task, one precise feeling word (not good, bad, fine, stressed or tired), and where in the body it is.`;
}
function hard({ id, kind, with_answer }) {
  const k = String(id || "").replace("problem/", ""), c = k ? D.challenges.find((x) => x.id === k) : pick(D.challenges.filter((x) => !kind || x.kind === kind));
  if (!c) throw new Error("No such problem. Use list_course.");
  return `problem/${c.id}\n\n${problemText(c, with_answer)}${with_answer ? "" : "\n\nWait for a written attempt. Then call again with this id and with_answer true to check it."}`;
}

const S = (properties, required = []) => ({ type: "object", properties, required, additionalProperties: false });
const str = (description, x = {}) => ({ type: "string", description, ...x }), num = (description) => ({ type: "integer", description });
export const TOOLS = [
  { name: "daily_session", title: "Fifteen-minute session", description: "Build one complete 15-minute study session: recall, one lesson, one application, one log entry. Leave both arguments out for a random lesson.", inputSchema: S({ lesson: str("Lesson id"), path: num("Path number") }), run: daily },
  { name: "search", title: "Search the course", description: "Search lessons, library texts and hard problems. Returns ids for fetch.", inputSchema: S({ query: str("Words to look for"), kind: str("Limit to one kind", { enum: ["lesson", "library", "problem"] }), limit: num("Results, 1 to 30") }, ["query"]), run: search },
  { name: "fetch", title: "Open a lesson, text or problem", description: "Full content of one item by id, such as lesson/wason or library/avot.", inputSchema: S({ id: str("Id from search or list_course"), offset: num("Start character"), max_chars: num("Most characters to return") }, ["id"]), run: fetchDoc },
  { name: "list_course", title: "Course contents", description: "All paths, lessons, hard problems and library items with their ids, or one path.", inputSchema: S({ path: num("Path number") }), run: listCourse },
  { name: "practice_items", title: "Practice questions", description: "Mixed practice questions with answers for the tutor.", inputSchema: S({ path: num("Path number"), lesson: str("Lesson id"), count: num("How many, 1 to 20") }), run: practice },
  { name: "hard_problem", title: "Hard problem", description: "A proof, puzzle or short essay with no multiple choice. The solution comes only when with_answer is true.", inputSchema: S({ id: str("Problem id"), kind: str("proof or essay", { enum: ["proof", "essay"] }), with_answer: { type: "boolean", description: "Include the solution or criteria" } }), run: hard },
];
export async function callTool(name, args) {
  const t = TOOLS.find((x) => x.name === name);
  if (!t) throw Object.assign(new Error(`Unknown tool: ${name}`), { code: -32602 });
  return t.run(args || {});
}
