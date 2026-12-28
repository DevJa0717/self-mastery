// Builds a printable companion for each path, and one reader with the long texts. No Mirror text goes in.
// Run: node tools/pdf.mjs <output folder> [path numbers or "reader"]. Needs Playwright (PW), pdftotext, and Google Fonts.
import fs from 'node:fs'; import path from 'node:path'; import {execFileSync} from 'node:child_process'; import {createRequire} from 'node:module'; import {fileURLToPath} from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), [out, ...only] = process.argv.slice(2);
if (!out) { console.error('Give an output folder.'); process.exit(1); }
const {chromium} = createRequire(process.env.PW || root + '/')('playwright');
const json = f => JSON.parse(fs.readFileSync(path.join(root, 'content', f), 'utf8'));
const course = json('course.json'), library = Object.fromEntries(json('library.json').map(x => [x.id, x])), guides = json('guides.json'), lessons = Object.fromEntries(course.lessons.map(l => [l.id, l]));
const LONG = 2600;
const LABEL = {well: 'Well supported', mixed: 'Mixed evidence', failed: 'Did not hold up', philosophical: 'An argument, not a finding'};
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const img = id => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(root, 'img', id + '.jpg')).toString('base64');
const RULES = '<i></i>'.repeat(26);
const LETTERS = 'ABCDE';
// The right option is always first in the source, so the order is mixed here. The same question always gets the same order.
function mix(q) {
  let n = 7; for (const c of q.q) n = (n * 31 + c.charCodeAt(0)) >>> 0;
  const order = q.o.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) { n = (n * 1103515245 + 12345) >>> 0; const j = (n >>> 16) % (i + 1); [order[i], order[j]] = [order[j], order[i]]; }
  return {options: order.map(i => q.o[i]), right: LETTERS[order.indexOf(q.a)]};
}

const css = `
@page{size:Letter;margin:.7in .75in .75in}
@page cover{margin:0}
*{box-sizing:border-box}
html{-webkit-print-color-adjust:exact}
body{margin:0;color:#14262d;font:400 10.4pt/1.5 "Literata","Noto Serif Hebrew","Amiri","Noto Serif TC",serif}
p,h1,h2,h3{margin:0}
h1,h2,h3{font-weight:500;line-height:1.2;text-wrap:balance}
a{color:#1b5a72;text-decoration:none}
.sans{font-family:"Hanken Grotesk",sans-serif;font-size:8.8pt;line-height:1.45;color:#4b6069}
.cover{page:cover;height:11in;display:flex;flex-direction:column;background:#1f5468;color:#f2f7f8}
.cover img{width:100%;height:6.6in;object-fit:cover;object-position:50% 35%}
.cover div{padding:.55in .75in;display:grid;gap:.16in}
.cover h1{font-size:36pt;letter-spacing:-.015em}
.cover p{font-size:14pt;max-width:32em;color:#dfeaee}
.cover .sans{color:#c3d8df;font-size:9pt}
.page{break-before:page}
.toc{list-style:none;padding:0;margin:.2in 0 0;columns:2;column-gap:.4in}
.toc li{display:flex;break-inside:avoid;justify-content:space-between;gap:1em;padding:.055in 0;border-bottom:1px solid #cdd6de}
.toc a{color:inherit}
.how{display:grid;gap:.07in;background:#eef1f8;padding:.18in .22in;border-radius:6px;margin-top:.2in}
.attempt{break-before:page;width:7in;height:9.5in;display:flex;flex-direction:column}
.attempt header{display:flex;justify-content:space-between;gap:1em;margin-bottom:.14in}
.attempt h1,.text>h1,.back>h1,.look h1{font-size:23pt;letter-spacing:-.01em}
.goal{color:#4b6069;font-size:11.5pt;margin-top:.06in}
.ask{background:#dcdaf0;border-radius:6px;padding:.17in .22in;margin:.2in 0 .05in;font-size:12.5pt;line-height:1.45}
.lines{flex:1;min-height:.6in;overflow:hidden}
.lines i{display:block;height:.32in;border-bottom:1px solid #b9c5cd}
.lines.after{flex:0 0 1.62in}
.attempt h3{margin-top:.2in;font-size:11.5pt}
.lesson{break-before:page;width:7in;display:grid;gap:.12in;align-content:start}
.lesson h2{font-size:13pt;margin-bottom:.03in}
.lesson section>p+p{margin-top:.07in}
.quiz{display:grid;gap:.1in}
.quiz>div{break-inside:avoid}
.quiz ol{list-style:upper-alpha;margin:.03in 0 0;padding-left:1.7em}
.quiz ol li::marker{color:#4b6069}
.quiz .n{font-weight:600}
.do{background:#eef1f8;border-radius:6px;padding:.13in .18in;break-inside:avoid;display:grid;gap:.05in}
.text{break-before:page}
.text .body{margin-top:.2in;font-size:11pt;line-height:1.6}
.text .body p{white-space:pre-line;margin-bottom:.11in;orphans:3;widows:3}
.text .body .ch{font-weight:600;margin-top:.2in;break-after:avoid}
.text .body.verse p{break-inside:avoid}
.guide{margin-top:.2in}
.body+.guide{border-top:1px solid #b9c5cd;margin-top:.3in}
.guide h2{font-size:13pt;margin:.2in 0 .06in;break-after:avoid}
.guide p{margin-bottom:.08in;orphans:3;widows:3}
.guide blockquote{margin:.1in 0 .05in;padding:.1in .16in;background:#eef1f8;border-radius:6px;white-space:pre-line;break-inside:avoid;break-after:avoid}
.guide li{margin-bottom:.05in}
.look{break-before:page;width:7in;height:9.5in;display:flex;flex-direction:column;gap:.1in}
.look img{max-width:100%;max-height:5.6in;object-fit:contain;align-self:center;margin:.08in 0}
.back{break-before:page}
.back h2{font-size:12pt;margin:.17in 0 .04in;break-after:avoid}
.back p{font-size:9.6pt;margin-bottom:.045in;break-inside:avoid}
`;
const fonts = 'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600&family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,500;0,7..72,600;1,7..72,400&family=Noto+Serif+Hebrew:wght@400;600&family=Amiri:wght@400;700&family=Noto+Serif+TC:wght@400;600&display=block';
const isHead = p => /^(CHAPTER|[IVX]+\.?$)/.test(p) || p.length < 60 && /^[A-Z][A-Z ,'-]{3,}(, by .+)?$/.test(p);
const cover = (image, title, about) => `<section class="cover"><img src="${img(image)}" alt=""><div><h1>${esc(title)}</h1><p>${esc(about)}</p><p class="sans">Self-mastery course, printed companion. Picture: ${esc(library[image].title)}, ${esc(library[image].by)}.</p></div></section>`;
const mark = (key, pages) => `<span class="sans">${pages[key] || ''}</span>`;
const paras = a => a.map(t => `<p>${rich(t)}</p>`).join('');
const text = (id, key) => {
  const x = library[id], g = guides[id], r = x.kind === 'read' ? json(`readings/${id}.json`) : null;
  const body = r ? `<div class="body${r.verse ? ' verse' : ''}">${r.paras.map(p => `<p dir="auto"${isHead(p) ? ' class="ch"' : ''}>${esc(p.replace(/_/g, ''))}</p>`).join('')}</div>` : '';
  const after = `<div class="guide"><h2>How it works</h2>${paras(g.works)}${g.passages.length ? '<h2>Passages to look at again</h2>' + g.passages.map(p => `<blockquote>${esc(p.q)}</blockquote><p>${rich(p.c)}</p>`).join('') : ''}<h2>Where readers disagree</h2>${paras(g.debate)}<h2>What came of it</h2>${paras(g.after)}<h2>On a second reading</h2><ul>${g.again.map(q => `<li>${esc(q)}</li>`).join('')}</ul><p class="sans">Sources for this guide: ${g.src.map(s => `<a href="${esc(s.u)}">${esc(s.t)}</a>`).join('; ')}.</p></div>`;
  return `<section class="text" id="${key}"><h1>${esc(x.title)}</h1><p class="sans">${r ? `${esc(r.author || x.by)}. ${esc(r.credit)}.` : `${esc(x.by)}. The text is under copyright or too long to print here, so this is a guide to read beside it.${x.link ? ` <a href="${esc(x.link)}">Find the text</a>.` : ''}`}</p><div class="guide"><h2>Before you read</h2>${paras(g.before)}</div><p class="ask">${esc(x.ask)}</p>${body}${after}</section>`;
};
const look = (id, key) => { const x = library[id]; return `<section class="look" id="${key}"><h1>${esc(x.title)}</h1><p class="sans">${esc(x.by)}. Look for ${x.min} minutes before you write. Notes on the work are at the back.</p><img src="${img(id)}" alt=""><p class="ask">${esc(x.ask)}</p><div class="lines">${RULES}</div></section>`; };

function pathBook(p) {
  const ls = p.lessons.map(id => lessons[id]), see = [...new Set(ls.flatMap(l => l.see || []))].map(id => library[id]);
  const reads = see.filter(x => x.kind === 'read' || x.kind === 'out'), short = reads.filter(x => !(x.words > LONG)), long = reads.filter(x => x.words > LONG), looks = see.filter(x => x.kind === 'look'), quiz = ls.map(l => l.q.map(q => q.o ? mix(q) : null));
  const entries = [...ls.map((l, i) => ['L' + i, `${i + 1}. ${l.title}`]), ...short.map(x => ['R' + x.id, x.title]), ...looks.map(x => ['P' + x.id, x.title]), ['KEY', 'Answers, notes and sources']];
  const html = pages => cover(p.img, p.title, p.about)
    + `<section class="page"><h1 style="font-size:20pt">Contents</h1><ol class="toc">${entries.map(([k, t]) => `<li><a href="#${k}">${esc(t)}</a>${mark(k, pages)}</li>`).join('')}</ol>
<div class="how"><p><strong>How to use this.</strong> Each lesson is one sheet when printed on both sides. Write your answer on the front before you turn it over. Then read the back, try the questions, and return to the front to write what you would change.</p><p>Tick the first box when you pass the questions. Try them again after 7 days, and once more after 30. One lesson in a sitting is enough.</p>${long.length ? `<p>Longer texts for this path are in the companion reader: ${long.map(x => esc(x.title)).join('; ')}.</p>` : ''}</div></section>`
    + ls.map((l, i) => `<section class="attempt" id="L${i}"><header class="sans"><span>${esc(p.title)}, lesson ${i + 1}</span><span>&#9744; Passed&ensp; &#9744; After 7 days&ensp; &#9744; After 30 days</span></header><h1>${esc(l.title)}</h1><p class="goal">${rich(l.goal)}</p><p class="ask">${rich(l.open)}</p><div class="lines">${RULES}</div><h3>After the lesson: what would you change, and what would you keep?</h3><div class="lines after">${RULES}</div></section>
<section class="lesson"><section><h2>The idea</h2>${l.idea.map(x => `<p>${rich(x)}</p>`).join('')}</section><section><h2>An example</h2><p>${rich(l.example)}</p></section><section><h2>The strongest objection</h2><p>${rich(l.objection)}</p></section><p class="sans"><strong>${LABEL[l.label]}.</strong> ${rich(l.note || '')}</p>
<section class="quiz"><h2>Practice</h2>${l.q.map((q, j) => `<div><p class="n">${j + 1}. ${rich(q.q)}</p>${q.o ? `<ol>${quiz[i][j].options.map(o => `<li>${rich(o)}</li>`).join('')}</ol>` : `<p>Your answer: ______________ ${esc(q.unit)}</p>`}</div>`).join('')}</section>
<div class="do"><p><strong>Measure your answer.</strong> ${rich(l.model)}</p><p><strong>Do this.</strong> ${rich(l.apply)}</p></div></section>`).join('')
    + short.map(x => text(x.id, 'R' + x.id)).join('') + looks.map(x => look(x.id, 'P' + x.id)).join('')
    + `<section class="back" id="KEY"><h1>Answers, notes and sources</h1>${ls.map((l, i) => `<h2>${i + 1}. ${esc(l.title)}</h2>${l.q.map((q, j) => `<p><strong>${j + 1}. ${q.o ? quiz[i][j].right : esc(q.n) + ' ' + esc(q.unit)}.</strong> ${rich(q.why)}</p>`).join('')}<p class="sans">Sources: ${l.src.map(s => `<a href="${esc(s.u)}">${esc(s.t)}</a>`).join('; ')}.</p>`).join('')}${looks.length ? '<h2>About the pictures</h2>' + looks.map(x => `<p><strong>${esc(x.title)}.</strong> ${rich(x.about)} <span class="sans">${esc(x.credit)}.</span></p>`).join('') : ''}</section>`;
  return {name: `${String(course.paths.indexOf(p) + 1).padStart(2, '0')} ${p.title}`, title: p.title, html, entries, sheets: ls.length};
}
function reader() {
  const long = Object.values(library).filter(x => x.kind === 'read' && x.words > LONG), entries = long.map(x => ['R' + x.id, `${x.title}, ${x.by}`]);
  return {name: `${course.paths.length + 1} Companion reader`, title: 'Companion reader', entries, html: pages => cover('oldtrees', 'Companion reader', 'The longer texts of the course, complete.') + `<section class="page"><h1 style="font-size:20pt">Contents</h1><ol class="toc">${entries.map(([k, t]) => `<li><a href="#${k}">${esc(t)}</a>${mark(k, pages)}</li>`).join('')}</ol></section>` + long.map(x => text(x.id, 'R' + x.id)).join('')};
}

fs.mkdirSync(out, {recursive: true});
const books = [...course.paths.map(p => [String(p.n), () => pathBook(p)]), ['reader', reader]].filter(([k]) => !only.length || only.includes(k)).map(([, f]) => f());
const browser = await chromium.launch({executablePath: process.env.CHROME});
async function make(book) {
  const page = await browser.newPage(), file = path.join(out, book.name + '.pdf');
  const print = async pages => {
    await page.setContent(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${esc(book.title)}</title><link rel="stylesheet" href="${fonts}"><style>${css}</style></head><body>${book.html(pages)}</body></html>`, {waitUntil: 'load'});
    if (!await page.evaluate(async () => { await document.fonts.ready; return document.fonts.check('12px Literata'); })) throw Error('The fonts did not load');
    // Keep only the ruled lines that fit. Hidden overflow would still be printed, on the next page.
    await page.evaluate(() => { for (const e of document.querySelectorAll('.lines')) { const n = Math.floor(e.clientHeight / (.32 * 96) + .02); [...e.children].slice(n).forEach(x => x.remove()); } });
    // Set each lesson as large as will fit on one side of the sheet.
    await page.evaluate(() => { for (const e of document.querySelectorAll('.lesson')) for (let pt = 11.8; pt >= 9; pt -= .2) { e.style.fontSize = pt + 'pt'; if (e.offsetHeight <= 9.45 * 96) break; } });
    await page.pdf({path: file, preferCSSPageSize: true, printBackground: true, outline: true, tagged: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: `<div style="width:100%;padding:0 .75in;font:8px sans-serif;color:#4b6069;display:flex;justify-content:space-between"><span>${esc(book.title)}</span><span class="pageNumber"></span></div>`});
    return execFileSync('pdftotext', ['-layout', file, '-'], {encoding: 'utf8', maxBuffer: 1e8}).split('\f').slice(0, -1).map(t => t.replace(/\s+/g, ' '));
  };
  // The first pass finds where each part starts. The second prints the page numbers in the contents.
  const first = await print({}), pages = {}; let at = 2;
  for (const [k, t] of book.entries) {
    const want = k[0] === 'L' ? `, lesson ${+k.slice(1) + 1} ` : k === 'KEY' ? 'Answers, notes and sources' : library[k.slice(1)].title.slice(0, 24);
    while (at < first.length && !first[at].slice(0, 160).includes(want)) at++;
    if (at === first.length) throw Error(book.name + ': no page found for ' + t);
    pages[k] = at + 1;
  }
  const n = (await print(pages)).length;
  if (book.sheets && pages.L0 !== 3) throw Error(book.name + ': the lessons must begin on page 3, so that each is one sheet');
  for (let i = 1; i < (book.sheets || 0); i++) if (pages['L' + i] - pages['L' + (i - 1)] !== 2) console.log(`  ${book.title}, lesson ${i} takes ${pages['L' + i] - pages['L' + (i - 1)]} pages`);
  if (n !== first.length) throw Error(book.name + ': the page count changed between passes');
  console.log(`${book.name}: ${n} pages, ${(fs.statSync(file).size / 1e6).toFixed(1)} MB`); await page.close();
}
for (let i = 0; i < books.length; i += 3) await Promise.all(books.slice(i, i + 3).map(make));
await browser.close();
