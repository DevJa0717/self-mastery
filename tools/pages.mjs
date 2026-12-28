// Builds the public GitHub Pages edition into site/. It leaves out everything personal.
// Also writes every lesson, text and problem as plain text, so Claude can read them from any device.
import fs from 'node:fs'; import path from 'node:path'; import assert from 'node:assert/strict'; import {fileURLToPath} from 'node:url';
import {DOCS} from '../mcp/lib/tools.mjs'; import {INSTRUCTIONS} from '../mcp/lib/mcp.mjs';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), out = path.join(root, 'site'), base = 'https://devja0717.github.io/self-mastery-course/';
fs.rmSync(out, {recursive: true, force: true}); fs.mkdirSync(out + '/content', {recursive: true}); fs.mkdirSync(out + '/read');
for (const f of ['app.js', 'app.css', 'widgets.js', 'img', 'content/readings', 'content/course.json', 'content/library.json', 'content/guides.json', 'content/challenges.json']) fs.cpSync(path.join(root, f), path.join(out, f), {recursive: true});
fs.writeFileSync(out + '/index.html', fs.readFileSync(root + '/index.html', 'utf8').replace(/<meta name="claude:search"[^>]*>/, '<meta name="robots" content="noindex">'));
const mirror = JSON.parse(fs.readFileSync(root + '/content/mirror.json'));
fs.writeFileSync(out + '/content/mirror.json', JSON.stringify({basis: '', habits: [], views: mirror.views, gap: mirror.gap}));
fs.writeFileSync(out + '/.nojekyll', '');
const file = id => 'read/' + id.replace('/', '-') + '.txt';
for (const d of DOCS) fs.writeFileSync(path.join(out, file(d.id)), d.text());
const teach = INSTRUCTIONS.slice(0, INSTRUCTIONS.indexOf('\nTools:'));
fs.writeFileSync(out + '/llms.txt', `# Self-mastery course\n\n${teach}\n\nA daily session is fifteen minutes: recall something already studied (3), one lesson (7), use it once in a forecast or a restated claim (3), and a short log (2). Then stop.\n\n${['lesson', 'problem', 'library'].map(k => `## ${{lesson: 'Lessons', problem: 'Hard problems', library: 'Library'}[k]}\n${DOCS.filter(d => d.kind === k).map(d => `- [${d.title}](${base}${file(d.id)}): ${d.sub}`).join('\n')}`).join('\n\n')}\n`);
const walk = d => fs.readdirSync(d, {withFileTypes: true}).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : path.join(d, e.name)), files = walk(out);
for (const f of files.filter(f => /\.(json|txt|js|html)$/.test(f))) { const t = fs.readFileSync(f, 'utf8'); for (const x of mirror.habits) assert.ok(!t.includes(x.title) && !t.includes(x.seen), f + ' holds personal text'); assert.ok(!/devon/i.test(t), f + ' holds a name'); }
console.log(files.length + ' files in site/');
