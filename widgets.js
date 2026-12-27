// Small interactive demonstrations used inside lessons. Each takes a container and the element helper.
window.WIDGETS = {
  secretary(box, h) {
    const N = 20; let list, i, best, looked, over, wins = 0, games = 0;
    const face = h('p', {class: 'big', 'aria-live': 'polite'}), info = h('p'), btns = h('div', {class: 'row'}), tally = h('p', {class: 'small'});
    function start() {
      list = Array.from({length: N}, (_, k) => k + 1);
      for (let k = N - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [list[k], list[j]] = [list[j], list[k]]; }
      const scale = 50 + Math.random() * 900; list = list.map(r => ({rank: r, value: Math.round(scale * (1 + r / 7 + Math.random() / 12))}));
      i = 0; best = -1; over = false; show();
    }
    function show() {
      const v = list[i].value, isBest = v > best;
      face.textContent = 'Offer ' + (i + 1) + ' of ' + N + ': $' + v;
      info.textContent = i === 0 ? 'You have nothing to compare it with yet.' : isBest ? 'This is the best so far.' : 'You have seen better.';
      btns.replaceChildren(h('button', {type: 'button', class: 'main', onclick: take}, 'Take it'), i < N - 1 ? h('button', {type: 'button', onclick: next}, 'Pass for good') : '');
    }
    function next() { best = Math.max(best, list[i].value); i++; show(); btns.firstChild.focus(); }
    function take() {
      games++; const r = N + 1 - list[i].rank; if (r === 1) wins++;
      info.textContent = r === 1 ? 'That was the best of the twenty.' : 'It ranked number ' + r + ' of ' + N + '.';
      tally.textContent = 'You have found the best in ' + wins + ' of ' + games + (games === 1 ? ' game.' : ' games.') + ' Looking at 7, then taking the next best-so-far, succeeds about 38 percent of the time.';
      btns.replaceChildren(h('button', {type: 'button', class: 'main', onclick: start}, 'Play again'));
    }
    box.append(h('h3', {}, 'Try to stop on the best offer'), h('p', {}, 'Twenty offers for your bicycle come one at a time. An offer you pass is gone.'), face, info, btns, tally); start();
  },
  queue(box, h) {
    const out = h('p', {class: 'big', 'aria-live': 'polite'}), sub = h('p'), lab = h('span');
    const r = h('input', {type: 'range', min: 50, max: 98, value: 75});
    const f = () => { const u = r.value / 100, w = u / (1 - u); lab.textContent = 'Share of your time already committed: ' + r.value + '%'; out.textContent = 'A one-hour task waits about ' + (w < 10 ? w.toFixed(1) : Math.round(w)) + ' hours'; sub.textContent = 'Add five points to your load and the wait becomes about ' + (u + .05 >= 1 ? 'endless.' : ((u + .05) / (.95 - u)).toFixed(1) + ' hours.'); };
    r.addEventListener('input', f); box.append(h('h3', {}, 'Move your workload'), h('label', {}, lab, r), out, sub, h('p', {class: 'small'}, 'Kingman\'s formula with ordinary variability in both arrivals and task lengths. It is a model of a single queue, not a measurement of you.')); f();
  },
  wason(box, h) {
    const faces = ['E', 'K', '4', '7'], on = new Set(), msg = h('p', {'aria-live': 'polite'}), row = h('div', {class: 'cards'});
    faces.forEach(c => { const b = h('button', {type: 'button', 'aria-pressed': 'false', 'aria-label': 'Card showing ' + c, onclick() { on.has(c) ? on.delete(c) : on.add(c); b.setAttribute('aria-pressed', on.has(c)); }}, c); row.append(b); });
    box.append(h('h3', {}, 'Which cards must you turn?'), h('p', {}, 'Each card has a letter on one side and a number on the other. The rule: if a card has a vowel on one side, it has an even number on the other. Choose only the cards you need to test the rule.'), row,
      h('div', {class: 'row'}, h('button', {type: 'button', class: 'main', onclick() { const k = [...on].sort().join(''); msg.textContent = k === '7E' ? 'Right. E could hide an odd number, and 7 could hide a vowel. Nothing behind K or 4 can break the rule.' : on.has('7') ? 'You found 7, which most people miss. Now ask of each card you chose: what could be on the back that would break the rule?' : 'Not yet. Do not look for cards that could agree with the rule. Look for cards that could break it.'; }}, 'Check')), msg);
  },
  baserate(box, h) {
    const mk = (t, min, max, v, step = 1) => { const s = h('span'), r = h('input', {type: 'range', min, max, value: v, step}); r.addEventListener('input', f); return {r, s, t, el: h('label', {}, s, r)}; };
    const a = mk('People who have it', 1, 50, 1), b = mk('Cases the test catches', 50, 100, 80), c = mk('Healthy people wrongly flagged', 1, 30, 10);
    const grid = h('div', {class: 'people', 'aria-hidden': 'true'}), out = h('p', {class: 'big', 'aria-live': 'polite'}), sub = h('p');
    function f() { [a, b, c].forEach(x => x.s.textContent = x.t + ': ' + x.r.value + '%'); const n = 1000, sick = n * a.r.value / 100, tp = sick * b.r.value / 100, fp = (n - sick) * c.r.value / 100; out.textContent = Math.round(100 * tp / (tp + fp)) + '% of positives are real'; sub.textContent = 'Of 1,000 people, about ' + Math.round(tp) + ' are true positives and ' + Math.round(fp) + ' are false alarms.'; const T = Math.round(tp), F = Math.round(fp); grid.replaceChildren(...Array.from({length: 1000}, (_, i) => h('i', {class: i < T ? 'tp' : i < T + F ? 'fp' : ''}))); }
    box.append(h('h3', {}, 'A thousand people take a test'), a.el, b.el, c.el, out, sub, grid, h('p', {class: 'small'}, 'Red dots have the condition and tested positive. Gold dots are healthy and tested positive.')); f();
  },
  monty(box, h) {
    const msg = h('p', {'aria-live': 'polite'}), row = h('div', {class: 'cards'}), act = h('div', {class: 'row'}), tally = h('p', {class: 'small'}), t = {s: [0, 0], k: [0, 0]}; let car, pick;
    const say = () => tally.textContent = 'Switching: ' + t.s[0] + ' wins in ' + t.s[1] + '. Staying: ' + t.k[0] + ' wins in ' + t.k[1] + '.';
    function start() { car = Math.floor(Math.random() * 3); msg.textContent = 'One door hides a car and two hide goats. Choose a door.'; act.replaceChildren(); row.replaceChildren(...[0, 1, 2].map(i => h('button', {type: 'button', 'aria-label': 'Door ' + (i + 1), onclick() { choose(i); }}, String(i + 1)))); say(); }
    function choose(i) { pick = i; const open = [0, 1, 2].filter(d => d !== pick && d !== car); const o = open[Math.floor(Math.random() * open.length)], other = 3 - pick - o; row.childNodes.forEach((b, k) => { b.disabled = true; b.setAttribute('aria-pressed', k === pick); }); row.childNodes[o].textContent = 'goat'; row.childNodes[o].style.fontSize = '1rem'; msg.textContent = 'The host, who knows where the car is, opens door ' + (o + 1) + '. Do you stay with ' + (pick + 1) + ' or switch to ' + (other + 1) + '?'; act.replaceChildren(h('button', {type: 'button', class: 'main', onclick() { end(other, 's'); }}, 'Switch'), h('button', {type: 'button', onclick() { end(pick, 'k'); }}, 'Stay')); }
    function end(d, k) { const w = d === car; t[k][1]++; if (w) t[k][0]++; msg.textContent = (w ? 'You win the car.' : 'A goat.') + ' It was behind door ' + (car + 1) + '.'; act.replaceChildren(h('button', {type: 'button', class: 'main', onclick: start}, 'Play again'), h('button', {type: 'button', onclick: many}, 'Play 1,000 of each')); say(); }
    function many() { for (let i = 0; i < 1000; i++) { const right = Math.random() < 1 / 3; t.k[1]++; if (right) t.k[0]++; const r2 = Math.random() < 1 / 3; t.s[1]++; if (!r2) t.s[0]++; } say(); }
    box.append(h('h3', {}, 'Stay or switch'), msg, row, act, tally); start();
  },
  kelly(box, h) {
    const s = h('span'), r = h('input', {type: 'range', min: 0, max: 100, step: 5, value: 20}), out = h('p', {class: 'big', 'aria-live': 'polite'}), sub = h('p');
    const money = x => x < .01 ? 'less than 1 cent' : '$' + (x >= 100 ? Math.round(x).toLocaleString('en-US') : x.toFixed(2));
    function f() { const q = r.value / 100, res = []; s.textContent = 'Share of your money staked each time: ' + r.value + '%'; for (let k = 0; k < 1001; k++) { let w = 0; for (let b = 0; b < 100; b++) if (Math.random() < .6) w++; res.push(100 * (1 + q) ** w * (1 - q) ** (100 - w)); } res.sort((x, y) => x - y); out.textContent = 'Typical result: ' + money(res[500]); sub.textContent = 'Middle player of 1,001 who each start with $100 and place 100 bets. The unluckiest tenth end with ' + money(res[100]) + ' or less, and ' + Math.round(res.filter(x => x < 100).length / 10.01) + '% finish below where they started.'; }
    r.addEventListener('input', f); box.append(h('h3', {}, 'Stake too much on a good bet'), h('p', {}, 'You win 60 percent of the time at even money.'), h('label', {}, s, r), out, sub, h('div', {class: 'row'}, h('button', {type: 'button', onclick: f}, 'Run it again'))); f();
  }
};
