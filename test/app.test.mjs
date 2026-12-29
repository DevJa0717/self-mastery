// Drives the app in a real browser with a stand-in for window.claude. Run: node test/app.test.mjs [screenshot folder]
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import assert from 'node:assert/strict'; import {createRequire} from 'node:module'; import {fileURLToPath} from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), shots = process.argv[2];
const {chromium} = createRequire(process.env.PW || root + '/')('playwright');
const types = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.jpg': 'image/jpeg'};
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404).end(); return; } r.writeHead(200, {'content-type': types[path.extname(f)] || 'text/plain'}).end(fs.readFileSync(f)); }).listen(0);
const url = `http://127.0.0.1:${srv.address().port}/`;
const mock = () => {
  const K = '__db', all = () => JSON.parse(sessionStorage[K] || '{}'), subs = [];
  const snap = () => ({docs: Object.entries(all()).map(([id, d]) => ({id, exists: true, data: () => Object.freeze(d)})), metadata: {fromCache: false}});
  const put = (id, d) => { const a = all(); d ? a[id] = d : delete a[id]; sessionStorage[K] = JSON.stringify(a); subs.forEach(f => f(snap())); };
  const col = {doc: id => ({set: async d => put(id, JSON.parse(JSON.stringify(d))), delete: async () => put(id)}), onSnapshot: f => { subs.push(f); setTimeout(() => f(snap()), 20); }};
  window.claude = {use: async n => n === 'db' ? {collection: () => col} : n === 'user' ? {id: async () => 'u1'} : n === 'sample' ? async (i, o) => { window.__asked = i; o.onText({text: 'Thinking'}); return {text: 'A <b>plain</b> reply.'}; } : null};
};
const b = await chromium.launch({executablePath: process.env.CHROME}); const errors = [];
const course = JSON.parse(fs.readFileSync(root + '/content/course.json')), lib = JSON.parse(fs.readFileSync(root + '/content/library.json')), prob = JSON.parse(fs.readFileSync(root + '/content/challenges.json'));
async function open(width, height, scheme, date) {
  const c = await b.newContext({viewport: {width, height}, colorScheme: scheme, reducedMotion: 'reduce'}); const p = await c.newPage(); p.setDefaultTimeout(4000);
  await p.route(/fonts\.g/, r => r.abort()); if (date) await p.clock.install({time: date});
  p.on('pageerror', e => errors.push(e.message)); p.on('console', m => m.type() === 'error' && !/ERR_FAILED/.test(m.text()) && errors.push(m.text()));
  await p.addInitScript(mock); await p.goto(url); await p.waitForSelector('main h1'); return p;
}
const db = p => p.evaluate(() => JSON.parse(sessionStorage.__db || '{}'));
const go = async (p, h) => { await p.evaluate(x => { location.hash = x; }, h); await p.waitForTimeout(60); };
const fits = async (p, where) => assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'page scrolls sideways at ' + where);
const shot = async (p, n, full) => shots && p.screenshot({path: `${shots}/${n}.png`, fullPage: !!full});

{ // A first week, in one browser, with the clock moved forward.
  const p = await open(390, 844, 'light', new Date('2026-12-28T09:00:00')); await shot(p, 'begin-390', 1);
  await p.click('text=Begin >> nth=-1'); assert.match(await p.textContent('form [role=alert]'), /Name one thing/);
  await p.fill('#cut', 'Scrolling before breakfast'); await p.click('form button.main'); assert.ok((await db(p)).s_main.start === '2026-12-28');
  await p.click('text=Start fifteen minutes'); await p.waitForSelector('.steps'); await shot(p, 'today-390', 1);
  await p.fill('form input >> nth=0', 'I will finish the outline'); await p.click('text=Record the forecast'); assert.ok((await db(p))['d_2026-12-28'].used);
  await p.click('.step a.btn'); await p.waitForSelector('article'); assert.equal(await p.locator('text=The idea').count(), 0, 'lesson is hidden before an attempt');
  await shot(p, 'attempt-390'); await p.fill('textarea', 'too short'); await p.click('text=Commit to this answer'); assert.equal(await p.locator('h2:text("The idea")').count(), 0);
  await p.fill('textarea', 'I think the value per hour falls when I have met the rubric and am only polishing sentences for myself.'); await p.click('text=Commit to this answer'); await p.waitForSelector('h2:text("The idea")');
  const id = course.paths[0].lessons[0], l = course.lessons.find(x => x.id === id);
  const answer = async right => { for (let i = 0; i < l.q.length; i++) { await p.waitForTimeout(30); const t = await p.locator('.lesson h2:text("Practice") + div h3').first().textContent(); const q = l.q.find(x => x.q.replace(/\*\*/g, '') === t); if (q.o) await p.locator('.opts button', {hasText: q.o[right ? q.a : (q.a + 1) % q.o.length].replace(/\*\*/g, '')}).first().click(); else { await p.fill('input[inputmode=decimal]', String(right ? q.n : q.n + q.tol * 5 + 9)); await p.click('button:text-is("Check")'); } await p.click(i < l.q.length - 1 ? 'text=Next question' : 'text=See the result'); } };
  await answer(true); let r = (await db(p))['l_' + id]; assert.equal(r.stage, 1); assert.equal(r.due, '2027-01-04');
  await answerAgain(); async function answerAgain() { await p.click('text=Go again'); await answer(false); assert.equal((await db(p))['l_' + id].stage, 1, 'repeating practice does not change the review plan'); }
  await p.locator('textarea').last().fill('It falls after section three, because the next hour is worth more on my statistics work.'); await p.click('text=Save and compare'); await p.waitForSelector('text=What a strong answer does');
  await p.click('text=Ask Claude to examine'); await p.waitForFunction(() => document.body.textContent.includes('A <b>plain</b> reply.')); await shot(p, 'lesson-390', 1); await fits(p, 'lesson 390');
  await go(p, 'today'); const inputs = p.locator('.step >> nth=3').locator('input'); await inputs.nth(0).fill('Outline'); await inputs.nth(1).fill('60'); await inputs.nth(2).fill('90'); await inputs.nth(3).fill('fine'); await p.click('text=Finish for today'); assert.match(await p.textContent('.step [role=alert]'), /ten things/);
  await inputs.nth(3).fill('restless'); await p.click('text=Finish for today'); await p.waitForSelector('text=Done for today');
  const jump = async d => { await p.clock.setSystemTime(new Date(d + 'T09:00:00')); await p.reload(); await p.waitForSelector('main h1'); };
  const reviewOnce = async (recall) => { await go(p, 'today'); if (await p.locator('text=Start fifteen minutes').count()) await p.click('text=Start fifteen minutes'); await p.locator('.step textarea').first().fill('The next hour should go where it earns more'); await p.click('text=Compare'); await p.click(recall ? 'text=I had it' : 'text=It was gone'); await p.waitForTimeout(30); const s = p.locator('.step').first(), t = await s.locator('h3').nth(1).textContent(), q = l.q.find(x => x.q.replace(/\*\*/g, '') === t); if (q.o) await s.locator('.opts button', {hasText: q.o[q.a].replace(/\*\*/g, '')}).first().click(); else { await s.locator('input[inputmode=decimal]').fill(String(q.n)); await s.locator('button:text-is("Check")').click(); } await p.waitForTimeout(60); return (await db(p))['l_' + id]; };
  await jump('2027-01-04'); r = await reviewOnce(true); assert.equal(r.stage, 2); assert.equal(r.due, '2027-02-03');
  await jump('2027-02-03'); r = await reviewOnce(false); assert.equal(r.stage, 0); assert.equal(r.due, '2027-02-04');
  await jump('2027-02-04'); r = await reviewOnce(true); assert.equal(r.stage, 1);
  await jump('2027-02-11'); r = await reviewOnce(true); assert.equal(r.stage, 2);
  await jump('2027-03-15'); r = await reviewOnce(true); assert.equal(r.stage, 3, 'mastered'); assert.equal(await p.locator('text=Eight weeks').count(), 1, 'eight-week check appears');
  await jump('2027-03-21'); await p.click('text=Start fifteen minutes'); await p.waitForSelector('text=Score your forecasts'); await p.click('text=It happened'); assert.equal((await db(p))[Object.keys(await db(p)).find(k => k.startsWith('f_'))].res, 1); await shot(p, 'sunday-390', 1); await fits(p, 'sunday');
  await go(p, 'logbook'); await shot(p, 'logbook-390', 1); for (const t of ['Time', 'People', 'Feelings', 'Claims']) { await p.click(`.tabs button:text-is("${t}")`); await fits(p, t); }
  await go(p, 'gaps'); for (let i = 0; i < 40 && await p.locator('text=How sure are you?').count(); i++) { await p.locator('.opts button').first().click(); await p.click('text=70%'); await p.click('button.main'); } await p.waitForSelector('text=What you found'); await go(p, 'mirror'); await p.locator('summary').first().click(); await shot(p, 'mirror-390', 1); await fits(p, 'mirror');
  await go(p, 'problem-root2'); await p.fill('textarea', 'Suppose a over b is in lowest terms. Then a squared is two b squared so a is even, write a equals two c, so b is even too, contradiction with lowest terms here.'); await p.click('text=Show the solution'); await p.waitForSelector('h3:text("A solution")'); await shot(p, 'problem-390', 1);
}
{ // The account answers late, holds an older record, and refuses the first write. Nothing written meanwhile may be lost.
  const c = await b.newContext({viewport: {width: 390, height: 844}}), p = await c.newPage(); p.setDefaultTimeout(4000); await p.route(/fonts\.g/, r => r.abort()); p.on('pageerror', e => errors.push(e.message));
  await p.clock.install({time: new Date('2026-12-28T09:00:00')});
  await p.addInitScript(() => {
    const K = '__acc', all = () => JSON.parse(localStorage[K]); let refuse = 1, cb;
    localStorage[K] ||= JSON.stringify({s_main: {k: 'settings', start: '2026-12-01', cut: 'Old'}, l_x: {k: 'lesson', stage: 2, due: '2027-01-20', last: '2026-12-20'}, l_y: {k: 'lesson', stage: 2}});
    const snap = fromCache => ({docs: fromCache ? [] : Object.entries(all()).map(([id, d]) => ({id, data: () => Object.freeze(d)})), metadata: {fromCache}});
    const write = async (id, d) => { window.__writes = (window.__writes || 0) + 1; if (!window.__sure) window.__early = true; if (refuse-- > 0) throw {code: 'unavailable'}; const a = all(); d ? a[id] = d : delete a[id]; localStorage[K] = JSON.stringify(a); cb(snap(false)); };
    const db = {collection: () => ({doc: id => ({set: d => window.__hang ? new Promise(() => {}) : write(id, JSON.parse(JSON.stringify(d))), delete: () => write(id)}), onSnapshot: f => { cb = f; f(snap(true)); window.__answer = () => { window.__sure = true; f(snap(false)); }; }})};
    const wait = new Promise(r => { window.__connect = r; });
    if (!localStorage.__seeded) { localStorage.__seeded = 1; localStorage['sm:docs'] = JSON.stringify([['l_x', {k: 'lesson', stage: 1, due: '2027-01-04', last: '2026-12-28', open: 'my words'}], ['l_y', {k: 'lesson', stage: 0, due: '2026-12-29'}], ['f_1', {q: 'late', due: '2027-01-09', p: 60}]]); } // work from an earlier day that stayed on the device
    window.claude = {use: n => n === 'db' ? wait.then(() => db) : n === 'user' ? wait.then(() => ({id: async () => 'u1'})) : Promise.resolve(null)};
  });
  await p.goto(url); await p.waitForFunction(() => window.__connect); await p.waitForTimeout(200); await p.clock.runFor(10500); await p.waitForSelector('main h1');
  assert.match(await p.locator('body').textContent(), /has not answered yet/);
  await p.click('text=Begin >> nth=-1').catch(() => {}); await p.fill('#cut', 'New'); await p.click('form button.main'); // written while the account is still silent
  await p.evaluate(() => window.__connect()); await p.waitForFunction(() => window.__answer); assert.ok(!await p.evaluate(() => window.__writes), 'no write before the account has been read');
  await p.evaluate(() => window.__answer()); await p.waitForTimeout(100); await p.clock.runFor(6000); await p.waitForTimeout(200);
  const acc = await p.evaluate(() => JSON.parse(localStorage.__acc));
  assert.equal(acc.s_main.start, '2026-12-01'); assert.equal(acc.s_main.cut, 'New'); assert.equal(acc.l_x.stage, 2); assert.equal(acc.l_x.due, '2027-01-20'); assert.equal(acc.l_x.open, 'my words'); assert.equal(acc.l_y.stage, 0, 'a miss still counts'); assert.equal(acc.f_1.q, 'late');
  assert.ok(!await p.evaluate(() => window.__early)); assert.equal(await p.evaluate(() => localStorage.getItem('sm:docs')), null, 'device copy is cleared once the account has everything');
  await p.evaluate(() => { window.__hang = 1; }); await go(p, 'problem-root2'); await p.fill('textarea', 'cut off'); await p.click('text=Save for later'); await p.reload(); await p.waitForFunction(() => window.__connect); await p.evaluate(() => window.__connect()); await p.waitForFunction(() => window.__answer); await p.evaluate(() => window.__answer()); await p.waitForTimeout(100); await p.clock.runFor(6000); await p.waitForTimeout(200);
  assert.equal(await p.evaluate(() => JSON.parse(localStorage.__acc).q_root2?.text), 'cut off', 'a save cut off by closing the page is sent next time');
}
for (const [w, hh, s] of [[360, 740, 'dark'], [700, 900, 'light'], [1280, 860, 'dark'], [1280, 860, 'light']]) { // Every page fits, and every image loads.
  const p = await open(w, hh, s); if (w >= 1280) await shot(p, `begin-${w}-${s}`); const pages = ['paths', 'problems', 'library', 'mirror', 'logbook', ...course.paths.map(x => 'path-' + x.n), ...(w === 360 ? [...course.lessons.map(x => 'lesson-' + x.id), ...lib.map(x => 'item-' + x.id), ...prob.map(x => 'problem-' + x.id)] : ['lesson-wason', 'item-birds', 'item-avot'])];
  for (const h of pages) { await go(p, h); if (/^lesson/.test(h)) await p.click('text=know where to start'); await fits(p, h + ' ' + w); assert.equal(await p.locator('text=That page is not here').count(), 0, h); }
  for (const h of ['paths', 'library', 'path-8', 'lesson-wason', 'item-birds', 'item-avot', 'mirror']) { await go(p, h); await p.waitForTimeout(150); await shot(p, `${h}-${w}-${s}`); }
  await go(p, 'library'); await p.evaluate(() => scrollTo(0, 1e5)); await p.waitForTimeout(400);
}
await b.close(); srv.close(); assert.deepEqual(errors, []); console.log('All app checks passed');
