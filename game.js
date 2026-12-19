/* Home to the Cozy Cottage — TV-friendly board game for Amber */
(() => {
'use strict';

const CHARS = [
  { id: 'amber',   name: 'Amber',          ring: '#E8786E', soft: '#FFEFE6' },
  { id: 'bramble', name: 'Bramble',        ring: '#D6A046', soft: '#FFF4D6' },
  { id: 'betty',   name: 'Betty',          ring: '#ECA0BE', soft: '#FFEEF4' },
  { id: 'otters',  name: '5 Little Otters', ring: '#6FA8C8', soft: '#E2F2F8' },
];
const BW = 1600, BH = 900, FINISH = 31;
const P = [[110,790],[300,790],[490,790],[680,790],[870,790],[1060,790],[1250,790],[1250,620],[1060,620],[870,620],[680,620],[490,620],[300,620],[300,450],[490,450],[680,450],[870,450],[1060,450],[1250,450],[1250,280],[1060,280],[870,280],[680,280],[490,280],[300,280],[300,115],[490,115],[680,115],[870,115],[1060,115],[1250,115],[1470,115]];
// positions above are placeholders; replaced below with the real board coordinates
const POS = [[110, 782], [300, 782], [490, 782], [680, 782], [870, 782], [1060, 782], [1250, 782], [1250, 660], [1060, 660], [870, 660], [680, 660], [490, 660], [300, 660], [300, 500], [490, 500], [680, 500], [870, 500], [1060, 500], [1250, 500], [1250, 340], [1060, 340], [870, 340], [680, 340], [490, 340], [300, 340], [300, 180], [490, 180], [680, 180], [870, 180], [1060, 180], [1250, 180], [1470, 180]];

const SPECIALS = {
  6:  { kind: 'shortcut', to: 9,  icon: '🦋', title: 'Butterfly Shortcut', text: 'Flutter along with the butterflies to space 9!' },
  10: { kind: 'skip',             icon: '🐸', title: 'Pond Dip', text: 'Splash with the friendly frog! Do a silly hop and rest 1 turn.' },
  14: { kind: 'shortcut', to: 17, icon: '🦦', title: 'Otter Slide', text: 'Wheee! Slide down with the otters to space 17!' },
  19: { kind: 'picnic',           icon: '🧺', title: 'Cozy Picnic', text: 'Kindness bonus! {p} and {q} both move forward 1.' },
  23: { kind: 'bonus',            icon: '🏮', title: 'Lantern Bridge', text: 'The lanterns glow! Draw a bonus card.' },
  27: { kind: 'giggle',           icon: '🌳', title: 'Giggle Stump', text: 'Do a silly animal move, then hop forward 2 spaces!' },
};
const SILLY = ['🐻 Do a big bear stretch!', '🐰 Hop like Betty!', '🦦 Waddle like an otter!', '🐸 Do a froggy hop!', '🐦 Flap your wings!'];

const CARDS = [
  { t: 'move', n: 1, icon: '🍃', title: 'Little Leaf Step', text: 'A little leaf floats by. Move forward 1 space.' },
  { t: 'move', n: 1, icon: '🐞', title: 'Ladybug Walk', text: 'Walk slowly like a ladybug. Move forward 1 space.' },
  { t: 'move', n: 2, icon: '🌼', title: 'Flower Hop', text: 'Hop from flower to flower. Move forward 2 spaces.' },
  { t: 'move', n: 2, icon: '🐝', title: 'Buzzy Bee', text: 'Bzzz! A busy bee zooms past. Move forward 2 spaces.' },
  { t: 'move', n: 2, icon: '🐚', title: 'Shell Treasure', text: 'You found a pretty shell! Move forward 2 spaces.' },
  { t: 'move', n: 3, icon: '🐰', title: 'Bunny Bounce', text: 'Boing, boing! Bounce like Betty. Move forward 3 spaces.' },
  { t: 'move', n: 3, icon: '⭐', title: 'Star Light', text: 'A twinkly star lights the path. Move forward 3 spaces.' },
  { t: 'move', n: 3, icon: '🫐', title: 'Berry Basket', text: 'Pick a basket of sweet berries. Move forward 3 spaces.' },
  { t: 'move', n: 4, icon: '🍂', title: 'Gentle Breeze', text: 'A gentle breeze carries your leaf boat! Move forward 4 spaces.' },
  { t: 'move', n: 4, icon: '🌈', title: 'Rainbow Path', text: 'Follow the rainbow path! Move forward 4 spaces.' },
  { t: 'move', n: 2, icon: '🐇', title: 'Hop Like Betty', text: 'Hop like Betty 3 times! Move forward 2 spaces.', play: true },
  { t: 'move', n: 3, icon: '🐻', title: 'Cozy Bear Stretch', text: 'Do a cozy bear stretch, up high! Move forward 3 spaces.', play: true },
  { t: 'move', n: 2, icon: '🦦', title: 'Count the Otters', text: 'Count all 5 little otters out loud! Move forward 2 spaces.', play: true },
  { t: 'move', n: 3, icon: '🧶', title: 'Wiggle Dance', text: 'Do a happy wiggle dance! Move forward 3 spaces.', play: true },
  { t: 'move', n: 1, icon: '🐸', title: 'Froggy Ribbit', text: 'Say “ribbit, ribbit” like the friendly frog! Move forward 1 space.', play: true },
  { t: 'move', n: 4, icon: '🐦', title: 'Birdie Flap', text: 'Flap your wings like a little bird! Move forward 4 spaces.', play: true },
  { t: 'kind', n: 2, icon: '🍪', title: 'Share a Cookie', text: 'Share a warm cookie with a friend! {p} and {q} both move forward 2 spaces.' },
  { t: 'kindall', n: 1, icon: '🤗', title: 'Big Friendly Hug', text: 'Give a friend a big hug! Everyone moves forward 1 space.' },
  { t: 'help', n: 2, icon: '🤝', title: 'Helping Hands', text: 'Help the friend farthest behind! {q} moves forward 2 spaces, and {p} moves forward 1.' },
  { t: 'vocab', n: 2, icon: '🛏️', word: 'Snug', meaning: 'warm, safe and cozy', title: 'Snug', text: 'Snug means warm, safe and cozy. Move forward 2 spaces.' },
  { t: 'vocab', n: 3, icon: '🛶', word: 'Glide', meaning: 'to move along smoothly and softly', title: 'Glide', text: 'Glide means to move along smoothly and softly. Move forward 3 spaces.' },
  { t: 'vocab', n: 3, icon: '🌟', word: 'Radiant', meaning: 'shining with a warm, happy light', title: 'Radiant', text: 'Radiant means shining with a warm, happy light. Move forward 3 spaces.' },
  { t: 'vocab', n: 2, icon: '🐿️', word: 'Nimble', meaning: 'quick and light on your feet', title: 'Nimble', text: 'Nimble means quick and light on your feet. Move forward 2 spaces.' },
  { t: 'vocab', n: 2, icon: '✨', word: 'Shimmer', meaning: 'to shine with soft, tiny sparkles', title: 'Shimmer', text: 'Shimmer means to shine with soft, tiny sparkles. Move forward 2 spaces.' },
  { t: 'vocab', n: 3, icon: '🎉', word: 'Splendid', meaning: 'wonderful and beautiful', title: 'Splendid', text: 'Splendid means wonderful and beautiful. Move forward 3 spaces.' },
  { t: 'back', n: 1, icon: '🐞', title: 'Tickly Ladybug', text: 'A ladybug tickles your nose! Giggle and step back 1 space.' },
  { t: 'rest', icon: '🧦', title: 'Cozy Sock Break', text: 'Time to wiggle your cozy socks! Take a cozy rest this turn, then play on.' },
  { t: 'back', n: 1, icon: '🌸', title: 'Sniff the Flowers', text: 'Stop to sniff the pretty flowers. Take a happy breath and step back 1 space.' },
];
const STYLE = {
  move:    { tag: 'Move',          bg: '#FFF4D6', bd: '#F2C45A', title: '#8A5A3A' },
  kind:    { tag: 'Kindness',      bg: '#FFE9EF', bd: '#F0A0B8', title: '#B5567A' },
  kindall: { tag: 'Kindness',      bg: '#FFE9EF', bd: '#F0A0B8', title: '#B5567A' },
  help:    { tag: 'Teamwork',      bg: '#FFE9EF', bd: '#F0A0B8', title: '#B5567A' },
  vocab:   { tag: 'Cozy Word ⭐',   bg: '#F1EAFC', bd: '#B9A3E3', title: '#7A5AA8' },
  back:    { tag: 'Silly Twist',   bg: '#E8F6EC', bd: '#8CC9A3', title: '#4F8A62' },
  rest:    { tag: 'Cozy Rest',     bg: '#E6F3FB', bd: '#8FC3E0', title: '#4F86A6' },
  special: { tag: 'Trail Surprise', bg: '#FFF0E0', bd: '#F0A868', title: '#B5624A' },
};

const $ = (id) => document.getElementById(id);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const plName = (p) => p.char.name + (p.bot ? ' (helper)' : '');
const spaceName = (i) => i === 0 ? 'Start' : i >= FINISH ? 'the Cozy Cottage' : 'space ' + i;

/* ---------------- sound ---------------- */
let soundOn = true, voiceOn = false, actx = null;
function ac() { if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (actx && actx.state === 'suspended') actx.resume(); return actx; }
function tone(freq, t0, dur, type = 'sine', vol = 0.18) {
  const c = ac(); if (!c || !soundOn) return;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.value = freq;
  const t = c.currentTime + t0;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
}
const sfx = {
  hop: (i = 0) => { tone(520 + i * 40, 0, 0.16, 'sine', 0.16); tone(780 + i * 40, 0.03, 0.12, 'triangle', 0.06); },
  flip: () => { tone(660, 0, 0.12, 'triangle', 0.12); tone(880, 0.08, 0.16, 'triangle', 0.12); },
  sparkle: () => { [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * 0.08, 0.25, 'sine', 0.12)); },
  splash: () => { tone(300, 0, 0.18, 'sine', 0.16); tone(220, 0.1, 0.22, 'sine', 0.14); tone(420, 0.2, 0.18, 'sine', 0.1); },
  giggle: () => { [700, 600, 760, 640, 820].forEach((f, i) => tone(f, i * 0.09, 0.12, 'triangle', 0.12)); },
  kind: () => { tone(523, 0, 0.3, 'sine', 0.14); tone(659, 0.08, 0.3, 'sine', 0.14); tone(784, 0.16, 0.4, 'sine', 0.14); },
  win: () => { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.16, 0.45, 'triangle', 0.16)); },
  click: () => tone(600, 0, 0.08, 'sine', 0.1),
};
function speak(text) {
  if (!voiceOn || !('speechSynthesis' in window)) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/[\p{Emoji_Presentation}\uFE0F]/gu, ''));
    u.rate = 0.88; u.pitch = 1.1; u.lang = 'en-US';
    const vs = speechSynthesis.getVoices();
    const v = vs.find(v => /en[-_](US|GB)/i.test(v.lang) && /female|samantha|karen|google uk english female|zira/i.test(v.name)) || vs.find(v => /^en/i.test(v.lang));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch (e) {}
}

/* ---------------- setup ---------------- */
let playerCount = 3;
let picks = ['amber', 'bramble', 'betty']; // in player order; helper appended for 1 player
const charGrid = $('charGrid');
CHARS.forEach(c => {
  const b = document.createElement('button');
  b.className = 'charCard'; b.dataset.id = c.id;
  b.style.setProperty('--pc', c.ring); b.style.setProperty('--softbg', c.soft);
  b.innerHTML = `<img src="assets/token_${c.id}.png" alt="${c.name}"><span class="nm">${c.name}</span><span class="who hidden"></span>`;
  b.addEventListener('click', () => toggleChar(c.id));
  charGrid.appendChild(b);
});
function toggleChar(id) {
  sfx.click();
  const i = picks.indexOf(id);
  if (i >= 0) picks.splice(i, 1);
  else { if (picks.length >= playerCount) picks.shift(); picks.push(id); }
  renderSetup();
}
function renderSetup() {
  document.querySelectorAll('#countChoices .choice').forEach(b => b.classList.toggle('on', +b.dataset.count === playerCount));
  const need = playerCount;
  $('countHint').textContent = playerCount === 1
    ? 'You play one character, and a friendly helper plays another one.'
    : `Tap ${need} characters, one for each player.`;
  const helper = playerCount === 1 ? CHARS.find(c => !picks.includes(c.id)) : null;
  charGrid.querySelectorAll('.charCard').forEach(b => {
    const id = b.dataset.id, who = b.querySelector('.who');
    const idx = picks.indexOf(id);
    b.classList.toggle('on', idx >= 0);
    b.classList.remove('helper');
    if (idx >= 0) { who.classList.remove('hidden'); who.textContent = playerCount === 1 ? 'You' : 'Player ' + (idx + 1); }
    else if (helper && helper.id === id) { who.classList.remove('hidden'); who.textContent = '🤖 Helper'; b.classList.add('helper', 'on'); }
    else who.classList.add('hidden');
  });
  $('startBtn').disabled = picks.length < playerCount;
}
document.querySelectorAll('#countChoices .choice').forEach(b => b.addEventListener('click', () => {
  sfx.click();
  playerCount = +b.dataset.count;
  if (picks.length > playerCount) picks = picks.slice(picks.length - playerCount);
  while (picks.length < playerCount) { const c = CHARS.find(c => !picks.includes(c.id)); picks.push(c.id); }
  renderSetup();
}));
renderSetup();

/* ---------------- game state ---------------- */
let players = [], turn = 0, busy = false, over = false, deck = [], discard = [];
let tokenEls = {};

function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function drawFromDeck() { if (!deck.length) { deck = shuffle(discard); discard = []; } const c = deck.pop(); discard.push(c); return c; }

function startGame() {
  const chosen = picks.map(id => CHARS.find(c => c.id === id));
  players = chosen.map((c, i) => ({ char: c, pos: 0, skip: false, bot: false, idx: i }));
  if (playerCount === 1) { const h = CHARS.find(c => !picks.includes(c.id)); players.push({ char: h, pos: 0, skip: false, bot: true, idx: 1 }); }
  turn = 0; over = false; busy = false;
  deck = shuffle(CARDS.slice()); discard = [];
  $('setup').classList.add('hidden'); $('game').classList.remove('hidden'); $('win').classList.add('hidden');
  buildTokens();
  setupAmbient();
  boardSvgEl() && boardSvgEl().classList.remove('won');
  showCardBack();
  renderTurn();
  setMsg('<span class="msgText">Press <b>Draw a Card!</b> to begin.</span>');
  setAction('draw');
  focusAction();
  maybeBot();
}
function showSetup() {
  $('win').classList.add('hidden'); $('game').classList.add('hidden'); $('setup').classList.remove('hidden');
  over = true;
  setTimeout(() => $('startBtn').focus(), 50);
}

function buildTokens() {
  const layer = $('tokenLayer'); layer.innerHTML = ''; tokenEls = {};
  players.forEach(p => {
    const d = document.createElement('div'); d.className = 'token';
    d.innerHTML = `<span class="tokBob"><img src="assets/token_${p.char.id}.png" alt="${p.char.name}"></span>` + (p.bot ? '<span class="botTag">🤖</span>' : '');
    layer.appendChild(d); tokenEls[p.char.id] = d;
  });
  layoutTokens(false);
}
function layoutTokens(animate = true) {
  const groups = {};
  players.forEach(p => { (groups[p.pos] = groups[p.pos] || []).push(p); });
  players.forEach(p => {
    const g = groups[p.pos], k = g.indexOf(p), n = g.length;
    let dx = 0, dy = 0;
    if (n === 2) { dx = k === 0 ? -24 : 24; dy = k === 0 ? -14 : 14; }
    else if (n > 2) { const ang = -Math.PI / 2 + (2 * Math.PI * k) / n; dx = Math.cos(ang) * 32; dy = Math.sin(ang) * 32; }
    if (p.pos === 0 && n > 1) { dx *= 0.85; dy *= 0.85; }
    const [x, y] = POS[p.pos];
    const el = tokenEls[p.char.id];
    el.style.transition = animate ? '' : 'none';
    el.style.left = ((x + dx) / BW * 100) + '%';
    el.style.top = ((y + dy) / BH * 100) + '%';
    el.style.zIndex = String(10 + k + (players[turn] === p ? 5 : 0));
    el.classList.toggle('active', players[turn] === p && !over);
  });
}


/* ---------------- v3 animation helpers ---------------- */
const SVGNS = 'http://www.w3.org/2000/svg';
const boardSvgEl = () => document.querySelector('#boardInner svg');
function fxEl(cls, x, y, html, vars = {}) {
  const e = document.createElement('div'); e.className = cls;
  if (html != null) e.innerHTML = html;
  e.style.left = (x / BW * 100) + '%'; e.style.top = (y / BH * 100) + '%';
  for (const k in vars) e.style.setProperty(k, vars[k]);
  $('floatLayer').appendChild(e);
  return e;
}
function later(e, ms) { setTimeout(() => e.remove(), ms); }
function starBurst(x, y, glyphs = ['⭐', '✨', '🌟'], n = 10, spread = 70) {
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * 2 * i) / n + Math.random() * .4, d = spread * (.6 + Math.random() * .6);
    const e = fxEl('fx fxStar', x, y, glyphs[i % glyphs.length], { '--dx': (Math.cos(a) * d).toFixed(0) + 'px', '--dy': (Math.sin(a) * d).toFixed(0) + 'px', '--rot': (Math.random() * 180 - 90).toFixed(0) + 'deg', '--dur': (.8 + Math.random() * .4).toFixed(2) + 's' });
    later(e, 1400);
  }
}
function riseBits(x, y, glyphs, n = 6) {
  for (let i = 0; i < n; i++) {
    const e = fxEl('fx fxRise', x + (Math.random() * 90 - 45), y + 10, glyphs[i % glyphs.length], { '--dx': (Math.random() * 50 - 25).toFixed(0) + 'px', '--delay': (i * .14).toFixed(2) + 's', '--dur': (1.6 + Math.random() * .5).toFixed(2) + 's' });
    later(e, 3200);
  }
}
function splashRings(x, y, n = 3) {
  for (let i = 0; i < n; i++) { const e = fxEl('splashRing', x, y, null, { '--delay': (i * .28).toFixed(2) + 's' }); later(e, 1800 + i * 300); }
}
function landRing(p) {
  const el = tokenEls[p.char.id]; if (!el) return;
  const x = parseFloat(el.style.left) / 100 * BW, y = parseFloat(el.style.top) / 100 * BH;
  const r = fxEl('landRing', x, y + 16); later(r, 700);
  el.classList.remove('land'); void el.offsetWidth; el.classList.add('land');
  setTimeout(() => el.classList.remove('land'), 300);
}
function tokenPoint(p) {
  const el = tokenEls[p.char.id];
  return [parseFloat(el.style.left) / 100 * BW, parseFloat(el.style.top) / 100 * BH];
}
const BADGE_COLORS = { move: '#D98A2B', shortcut: '#D9648F', splash: '#3F8FBF', bonus: '#C9921E', kind: '#C8557F', giggle: '#5E9A55', silly: '#5E9A55' };
function badge(p, text, kind = 'move') {
  const [x, y] = tokenPoint(p);
  const f = document.createElement('div'); f.className = 'float badge'; f.textContent = text;
  f.style.setProperty('--bc', BADGE_COLORS[kind] || BADGE_COLORS.move);
  f.style.left = (x / BW * 100) + '%'; f.style.top = ((y - 46) / BH * 100) + '%';
  $('floatLayer').appendChild(f); setTimeout(() => f.remove(), 1900);
}

/* ambient board life: heart puffs from the cottage chimney + fluttering butterflies in the meadow */
function heartPath(cx, cy, s) {
  return `M${cx},${cy + 4 * s} C${cx - 7 * s},${cy - 1 * s} ${cx - 4 * s},${cy - 7 * s} ${cx},${cy - 3 * s} C${cx + 4 * s},${cy - 7 * s} ${cx + 7 * s},${cy - 1 * s} ${cx},${cy + 4 * s} Z`;
}
function setupAmbient() {
  const svg = boardSvgEl(); if (!svg) return;
  svg.querySelectorAll('.v3amb').forEach(e => e.remove());
  const smoke = svg.querySelector('.smoke');
  if (smoke) {
    for (let i = 0; i < 2; i++) {
      const h = document.createElementNS(SVGNS, 'path');
      h.setAttribute('class', 'sm v3amb v3heart'); h.setAttribute('d', heartPath(46, -124, 1.1));
      h.setAttribute('fill', i ? '#F2A7B8' : '#F4C6CF'); h.style.animationDelay = (i ? 4 : 2.4) + 's'; h.style.opacity = '0';
      smoke.appendChild(h);
    }
  }
}
const easeInOut = (t) => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const qbez = (a, c, b, t) => { const u = 1 - t; return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]; };
const CURVES = { '6-9': [[1250, 782], [1060, 671], [870, 660]], '14-17': [[490, 500], [775, 550], [1060, 500]] };

function floatText(pos, text) {
  const [x, y] = POS[pos];
  const f = document.createElement('div'); f.className = 'float'; f.textContent = text;
  f.style.left = (x / BW * 100) + '%'; f.style.top = ((y - 40) / BH * 100) + '%';
  $('floatLayer').appendChild(f); setTimeout(() => f.remove(), 1700);
}

async function hopTo(p, target) {
  // move one space at a time with squash-and-stretch hops and a sparkle ring on each landing
  const dir = target > p.pos ? 1 : -1;
  let i = 0;
  while (p.pos !== target) {
    p.pos += dir;
    layoutTokens(true);
    const el = tokenEls[p.char.id];
    el.classList.remove('hop', 'land'); void el.offsetWidth; el.classList.add('hop');
    sfx.hop(i++);
    renderScores();
    await sleep(340);
    el.classList.remove('hop');
    landRing(p);
    if (p.pos >= FINISH) { const [x, y] = tokenPoint(p); starBurst(x, y, ['⭐', '✨', '🌟', '🎉'], 14, 90); }
    await sleep(90);
  }
}
async function slideTo(p, target, icon) {
  const from = p.pos;
  const curve = CURVES[from + '-' + target];
  const butterfly = from === 6;
  floatText(p.pos, icon);
  const el = tokenEls[p.char.id];
  if (curve) {
    // glide along the dotted shortcut / stream slide, leaving a trail
    el.style.transition = 'none';
    el.classList.add('sliding');
    const dur = 1500, t0 = performance.now();
    let lastTrail = -1;
    await new Promise(resolve => {
      const frame = (now) => {
        const t = Math.min(1, (now - t0) / dur), e = easeInOut(t);
        const [x, y] = qbez(curve[0], curve[1], curve[2], e);
        el.style.left = (x / BW * 100) + '%'; el.style.top = ((y - 10) / BH * 100) + '%';
        if (now - lastTrail > 120 && t < .97) {
          lastTrail = now;
          if (butterfly) { const b = fxEl('fx fxTrail', x + (Math.random() * 30 - 15), y + 14 + Math.random() * 16, ['🦋', '🦋', '✨'][Math.floor(Math.random() * 3)], { '--dx': (Math.random() * 30 - 15).toFixed(0) + 'px', '--dy': (-20 - Math.random() * 25).toFixed(0) + 'px' }); later(b, 950); }
          else { const b = fxEl('fx fxTrail fxBubble', x + (Math.random() * 36 - 18), y - 6 - Math.random() * 14, null, { '--dx': (Math.random() * 20 - 10).toFixed(0) + 'px', '--dy': (-30 - Math.random() * 30).toFixed(0) + 'px', '--dur': '1.1s' }); if (Math.random() < .35) { b.classList.remove('fxBubble'); b.textContent = '💦'; } later(b, 1150); }
        }
        if (t < 1) requestAnimationFrame(frame); else resolve();
      };
      requestAnimationFrame(frame);
    });
    el.classList.remove('sliding');
    p.pos = target;
    layoutTokens(false);
  } else {
    p.pos = target;
    layoutTokens(true);
    await sleep(700);
  }
  sfx.sparkle();
  landRing(p);
  const [x, y] = tokenPoint(p);
  starBurst(x, y, butterfly ? ['🦋', '✨', '🌸'] : ['💦', '🫧', '✨'], 8, 60);
  await sleep(350);
  layoutTokens(true);
}
/* ---------------- cards UI ---------------- */
const cardEl = $('card');
function showCardBack() { cardEl.classList.remove('flipped'); }
function fillCard(c, tagOverride) {
  const st = STYLE[c.t] || STYLE.move;
  const front = $('cardFront');
  front.style.setProperty('--cbg', st.bg); front.style.setProperty('--cbd', st.bd); front.style.setProperty('--ctitle', st.title);
  $('cardTag').textContent = tagOverride || (c.play ? 'Silly Move' : st.tag);
  $('cardIcon').textContent = c.icon;
  if (c.t === 'vocab') { $('cardTitle').textContent = ''; $('cardWord').textContent = c.word; }
  else { $('cardTitle').textContent = c.title; $('cardWord').textContent = ''; }
  $('cardText').textContent = c.shownText || c.text;
}
async function revealCard(c, tagOverride) {
  showCardBack();
  await sleep(260);
  fillCard(c, tagOverride);
  cardEl.classList.add('flipped');
  cardEl.classList.remove('flipPop'); void cardEl.offsetWidth; cardEl.classList.add('flipPop');
  sfx.flip();
  setTimeout(cardBurst, 330);
  await sleep(720);
}
function cardBurst() {
  const zone = $('cardZone');
  zone.querySelectorAll('.cardBurst').forEach(e => e.remove());
  const b = document.createElement('div'); b.className = 'cardBurst'; b.setAttribute('aria-hidden', 'true');
  const glyphs = ['⭐', '✨', '🌟', '💫', '💖', '🌈'];
  const n = 16;
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * 2 * i) / n + Math.random() * .25;
    const rx = 50 + Math.random() * 10, ry = 52 + Math.random() * 8;
    const s = document.createElement('span'); s.textContent = glyphs[i % glyphs.length];
    // percentages are relative to the span itself, so use px based on zone size
    const W = zone.clientWidth || 300, H = zone.clientHeight || 300;
    s.style.setProperty('--dx', (Math.cos(a) * W * rx / 100).toFixed(0) + 'px');
    s.style.setProperty('--dy', (Math.sin(a) * H * ry / 100).toFixed(0) + 'px');
    s.style.setProperty('--delay', (Math.random() * .12).toFixed(2) + 's');
    b.appendChild(s);
  }
  zone.appendChild(b); setTimeout(() => b.remove(), 1400);
  sfx.sparkle();
}
function setMsg(html) { $('msg').innerHTML = html; }

/* action button modes: draw | bonus | next | giggle */
let actionMode = 'draw';
function setAction(mode) {
  actionMode = mode;
  const b = $('actionBtn');
  b.disabled = false; b.classList.remove('glow');
  if (mode === 'draw') { b.textContent = 'Draw a Card!'; b.classList.add('glow'); }
  else if (mode === 'bonus') { b.textContent = '🏮 Draw Bonus Card!'; b.classList.add('glow'); }
  else if (mode === 'giggle') { b.textContent = '🌳 Silly Move! Hop +2'; b.classList.add('glow'); }
  else if (mode === 'next') { b.textContent = 'Next Turn ▶'; }
  else if (mode === 'wait') { b.textContent = '…'; b.disabled = true; }
}
function focusAction() { setTimeout(() => { if (!$('game').classList.contains('hidden') && $('win').classList.contains('hidden')) $('actionBtn').focus(); }, 30); }

function renderTurn() {
  const p = players[turn];
  $('turnImg').src = `assets/token_${p.char.id}.png`;
  $('turnName').textContent = plName(p);
  $('turnBox').style.borderColor = p.char.ring;
  renderScores();
  layoutTokens(true);
}
function renderScores() {
  const box = $('scores'); box.innerHTML = '';
  players.forEach((p, i) => {
    const d = document.createElement('div'); d.className = 'score' + (i === turn && !over ? ' turn' : '');
    d.innerHTML = `<img src="assets/token_${p.char.id}.png" alt=""><span class="sn">${plName(p)}</span>${p.skip ? '<span class="rest" title="resting next turn">💤</span>' : ''}<span class="sp">${p.pos >= FINISH ? '🏡' : p.pos === 0 ? 'Start' : p.pos + ' / 30'}</span>`;
    box.appendChild(d);
  });
}

/* ---------------- rules helpers ---------------- */
function others(p) { return players.filter(q => q !== p); }
function farthestBehind(p) {
  // the other player with the lowest position (ties: first in turn order)
  const o = others(p).slice().sort((a, b) => a.pos - b.pos);
  return o[0];
}
function friendBehind(p) {
  const behind = others(p).filter(q => q.pos < p.pos).sort((a, b) => b.pos - a.pos);
  return behind[0] || farthestBehind(p);
}
function fillNames(text, p, q) { return text.replace('{p}', p.char.name).replace('{q}', q ? q.char.name : 'a friend'); }

async function moveForward(p, n, trigger = true, badgeKind = 'move') {
  if (n <= 0 || p.pos >= FINISH) return;
  const target = Math.min(FINISH, p.pos + n);
  const moved = target - p.pos;
  await hopTo(p, target);
  if (moved > 0) badge(p, '+' + moved + '!', badgeKind);
  if (p.pos >= FINISH) return;
  if (trigger) await resolveSpace(p);
}
async function moveBack(p, n) {
  const target = Math.max(0, p.pos - n);
  const moved = p.pos - target;
  if (target !== p.pos) { await hopTo(p, target); badge(p, '−' + moved + '!', 'silly'); }
}

async function resolveSpace(p) {
  const sp = SPECIALS[p.pos];
  if (!sp) return;
  const at = p.pos;
  if (sp.kind === 'shortcut') {
    setMsg(`${sp.icon} <b>${sp.title}!</b> ${sp.text}`);
    speak(sp.title + '. ' + sp.text);
    await revealSpecial(sp);
    await slideTo(p, sp.to, sp.icon);
    badge(p, at === 6 ? 'Shortcut!' : 'Wheee!', 'shortcut');
  } else if (sp.kind === 'skip') {
    p.skip = true;
    sfx.splash();
    splashRings(1470, 612, 3);
    { const fp = boardSvgEl() && boardSvgEl().querySelector('.frogHop'); if (fp) { fp.style.animation = 'none'; void fp.getBoundingClientRect(); fp.style.animation = ''; } }
    splashRings(...tokenPoint(p), 2);
    badge(p, 'Splash!', 'splash');
    setMsg(`${sp.icon} <b>${sp.title}!</b> ${p.char.name}: ${sp.text}`);
    speak(sp.title + '. ' + sp.text);
    await revealSpecial(sp);
    renderScores();
  } else if (sp.kind === 'picnic') {
    const q = farthestBehind(p);
    sfx.kind();
    const txt = q ? fillNames(sp.text, p, q) : sp.text;
    setMsg(`${sp.icon} <b>${sp.title}!</b> ${txt}`);
    speak(sp.title + '. ' + txt);
    await revealSpecial({ ...sp, text: txt });
    riseBits(...tokenPoint(p), ['💖', '🍪', '💕', '🧺'], 7);
    badge(p, 'Kindness!', 'kind');
    await moveForward(p, 1, false, 'kind');
    if (q && q.pos < FINISH) { riseBits(...tokenPoint(q), ['💖', '🍪'], 4); await moveForward(q, 1, false, 'kind'); }
    layoutTokens(true);
  } else if (sp.kind === 'bonus') {
    sfx.sparkle();
    lanternShimmer(p);
    setMsg(`${sp.icon} <b>${sp.title}!</b> ${p.char.name}, ${sp.text}`);
    speak(sp.title + '. ' + sp.text);
    await revealSpecial(sp);
    badge(p, 'Bonus!', 'bonus');
    pendingBonus = true;
  } else if (sp.kind === 'giggle') {
    sfx.giggle();
    { const el = tokenEls[p.char.id]; el.classList.remove('giggle'); void el.offsetWidth; el.classList.add('giggle'); setTimeout(() => el.classList.remove('giggle'), 950); }
    starBurst(...tokenPoint(p), ['⭐', '😄', '✨', '🌟'], 12, 80);
    badge(p, 'Hee hee!', 'giggle');
    const silly = SILLY[Math.floor(Math.random() * SILLY.length)];
    setMsg(`${sp.icon} <b>${sp.title}!</b> ${silly} Then hop forward 2 spaces!`);
    speak('Giggle Stump! ' + silly + ' Then hop forward 2 spaces!');
    await revealSpecial({ ...sp, text: silly + ' Then hop forward 2 spaces!' });
    pendingGiggle = true;
  }
}
function lanternShimmer(p) {
  const [x, y] = tokenPoint(p);
  later(fxEl('lanternShimmer', x, y), 1700);
  [[1396, 400], [1446, 416], [1496, 416], [1544, 400]].forEach(([lx, ly], i) => {
    setTimeout(() => later(fxEl('lanternShimmer', lx, ly), 1700), i * 140);
  });
  for (let i = 0; i < 8; i++) {
    setTimeout(() => later(fxEl('fx fxTwinkle', x + Math.random() * 140 - 70, y + Math.random() * 90 - 60, '✦', { '--delay': '0s' }), 1500), i * 90);
  }
}
async function revealSpecial(sp) {
  await revealCard({ t: 'special', icon: sp.icon, title: sp.title, text: sp.text });
}

let pendingBonus = false, pendingGiggle = false;

async function applyCard(p, card, isBonus = false) {
  const c = { ...card };
  let q = null;
  if (c.t === 'kind') q = friendBehind(p);
  if (c.t === 'help') q = farthestBehind(p);
  c.shownText = fillNames(c.text, p, q);
  await revealCard(c, isBonus ? '🏮 Bonus Card' : undefined);
  setMsg(`<span class="msgWho">${c.icon} ${plName(p)}${isBonus ? ' · bonus card' : ''}</span><span class="msgText">${c.shownText}</span>`);
  speak(c.t === 'vocab' ? c.word + '. ' + c.shownText : c.shownText);
  switch (c.t) {
    case 'move': case 'vocab':
      if (c.t === 'vocab') sfx.sparkle();
      await moveForward(p, c.n);
      break;
    case 'kind':
      sfx.kind();
      badge(p, 'Kindness!', 'kind');
      await moveForward(p, 2, true, 'kind');
      if (q) { riseBits(...tokenPoint(q), ['💖', '🍪'], 3); await moveForward(q, 2, false, 'kind'); }
      break;
    case 'kindall':
      sfx.kind();
      badge(p, 'Kindness!', 'kind');
      for (const pl of players) { if (pl.pos < FINISH) await moveForward(pl, 1, pl === p, 'kind'); }
      break;
    case 'help':
      sfx.kind();
      badge(p, 'Kindness!', 'kind');
      if (q) await moveForward(q, 2, false, 'kind');
      await moveForward(p, 1, true, 'kind');
      break;
    case 'back':
      sfx.giggle();
      floatText(p.pos, '😄 −1');
      await moveBack(p, 1);
      break;
    case 'rest':
      p.skip = true;
      sfx.kind();
      floatText(p.pos, '💤 rest');
      renderScores();
      break;
  }
  layoutTokens(true);
}
const won = (p) => p.pos >= FINISH;

function checkWin() {
  const w = players.find(p => p.pos >= FINISH);
  if (w) { celebrate(w); return true; }
  return false;
}

async function endTurnOrContinue() {
  if (checkWin()) return;
  if (pendingBonus) { pendingBonus = false; setAction(players[turn].bot ? 'wait' : 'bonus'); if (!players[turn].bot) focusAction(); else { await sleep(1400); doBonus(); } return; }
  if (pendingGiggle) { pendingGiggle = false; setAction(players[turn].bot ? 'wait' : 'giggle'); if (!players[turn].bot) focusAction(); else { await sleep(1600); doGiggle(); } return; }
  // wait for Next Turn press
  setAction('next');
  focusAction();
  if (players[turn].bot || nextIsAuto()) { await sleep(2200); if (actionMode === 'next' && !over) nextTurn(); }
}
function nextIsAuto() { return false; }

async function doDraw() {
  if (busy || over) return;
  busy = true; setAction('wait');
  const p = players[turn];
  pendingBonus = false; pendingGiggle = false;
  const card = drawFromDeck();
  await applyCard(p, card);
  busy = false;
  await endTurnOrContinue();
}
async function doBonus() {
  if (busy || over) return;
  busy = true; setAction('wait');
  const p = players[turn];
  const card = drawFromDeck();
  await applyCard(p, card, true);
  busy = false;
  await endTurnOrContinue();
}
async function doGiggle() {
  if (busy || over) return;
  busy = true; setAction('wait');
  const p = players[turn];
  sfx.giggle();
  starBurst(...tokenPoint(p), ['⭐', '✨'], 8, 60);
  await moveForward(p, 2, true, 'giggle');
  busy = false;
  await endTurnOrContinue();
}

async function nextTurn() {
  if (busy || over) return;
  setAction('wait');
  // advance to next player, handling rests
  for (let k = 0; k < players.length * 2 + 1; k++) {
    turn = (turn + 1) % players.length;
    const p = players[turn];
    if (p.skip) {
      p.skip = false;
      renderTurn();
      showCardBack();
      setMsg(`💤 <b>${plName(p)}</b> takes a cozy rest this turn. See you next time!`);
      speak(p.char.name + ' takes a cozy rest this turn.');
      sfx.kind();
      await sleep(1900);
      continue;
    }
    break;
  }
  renderTurn();
  showCardBack();
  const p = players[turn];
  setMsg(`<b>${plName(p)}</b>, it's your turn! Press <b>Draw a Card!</b>`);
  setAction('draw');
  focusAction();
  maybeBot();
}
async function maybeBot() {
  const p = players[turn];
  if (p && p.bot && !over) {
    setMsg(`🤖 <b>${plName(p)}</b> is thinking…`);
    await sleep(1500);
    if (actionMode === 'draw' && players[turn].bot && !over) doDraw();
  }
}

function onAction() {
  ac();
  if (actionMode === 'draw') doDraw();
  else if (actionMode === 'bonus') doBonus();
  else if (actionMode === 'giggle') doGiggle();
  else if (actionMode === 'next') nextTurn();
}
$('actionBtn').addEventListener('click', onAction);
$('cardZone').addEventListener('click', () => { if (actionMode === 'draw' || actionMode === 'bonus') onAction(); });

/* ---------------- win ---------------- */
function celebrate(w) {
  over = true;
  const wi = $('winImg');
  if (!wi.parentElement.classList.contains('winImgWrap')) {
    const wrap = document.createElement('span'); wrap.className = 'winImgWrap';
    wi.parentNode.insertBefore(wrap, wi); wrap.appendChild(wi);
    const halo = document.createElement('span'); halo.className = 'winHalo'; halo.setAttribute('aria-hidden', 'true'); wrap.insertBefore(halo, wi);
  }
  const ws = document.querySelector('.winStars');
  if (ws && !ws.querySelector('span')) { ws.innerHTML = ws.textContent.trim().split(/\s+/).map(t => `<span>${t}</span>`).join(' '); }
  sfx.win();
  speak(w.char.name + ' reached the Cozy Cottage! Welcome home! Everyone cheers, hooray!');
  $('winImg').src = `assets/token_${w.char.id}.png`;
  $('winTitle').textContent = `${w.char.name} reached the Cozy Cottage!`;
  const order = players.slice().sort((a, b) => b.pos - a.pos);
  const medals = ['🥇', '🥈', '🥉', '🏅'];
  $('ranking').innerHTML = order.map((p, i) => `<li><span>${medals[i]}</span><img src="assets/token_${p.char.id}.png" alt=""><span>${plName(p)}</span><span style="margin-left:auto">${p.pos >= FINISH ? '🏡 Home!' : spaceName(p.pos)}</span></li>`).join('');
  const conf = $('confetti'); conf.innerHTML = '';
  const cols = ['#F6B3C6', '#FBD46A', '#CBB8EA', '#A9D8F0', '#B9E3C6', '#F7B93E'];
  const starGlyphs = ['★', '✦', '✨', '⭐'];
  for (let i = 0; i < 130; i++) {
    const e = document.createElement('i');
    e.style.left = Math.random() * 100 + 'vw';
    if (i % 4 === 3) { e.className = 'star'; e.textContent = starGlyphs[(i >> 2) % starGlyphs.length]; e.style.setProperty('--sc', cols[i % cols.length]); }
    else { e.style.background = cols[i % cols.length]; if (i % 3 === 0) e.style.borderRadius = '50%'; }
    e.style.animationDuration = (3 + Math.random() * 3.5) + 's'; e.style.animationDelay = (Math.random() * 4) + 's';
    e.style.animationIterationCount = 'infinite';
    conf.appendChild(e);
  }
  const svg = boardSvgEl(); if (svg) svg.classList.add('won');
  const wt = tokenEls[w.char.id]; if (wt) wt.classList.add('cheer');
  cottageStars();
  layoutTokens(true);
  renderScores();
  setTimeout(() => { $('win').classList.remove('hidden'); $('againBtn').focus(); }, 900);
}
function cottageStars() {
  const spots = [[1470, 120], [1400, 170], [1545, 165], [1380, 90], [1560, 100], [1470, 250], [1330, 200], [1565, 230]];
  spots.forEach(([x, y], i) => {
    setTimeout(() => later(fxEl('fx fxTwinkle', x, y, i % 2 ? '✨' : '⭐', { '--dur': '1.6s' }), 1700), i * 120);
  });
  let k = 0;
  const iv = setInterval(() => {
    if ($('win').classList.contains('hidden') || ++k > 14) { clearInterval(iv); return; }
    const [x, y] = spots[Math.floor(Math.random() * spots.length)];
    later(fxEl('fx fxTwinkle', x + Math.random() * 30 - 15, y + Math.random() * 20 - 10, '✨', { '--dur': '1.6s' }), 1700);
  }, 700);
}
$('againBtn').addEventListener('click', () => { startGame(); });
$('winSetupBtn').addEventListener('click', showSetup);
$('startBtn').addEventListener('click', () => { ac(); if (picks.length >= playerCount) startGame(); });
$('newBtn').addEventListener('click', showSetup);

/* ---------------- toggles ---------------- */
function setSound(on) { soundOn = on; $('soundBtn').setAttribute('aria-pressed', on); $('soundBtn').innerHTML = (on ? '🔊' : '🔇') + ' <span>Sound</span>'; if (on) sfx.click(); }
function setVoice(on) { voiceOn = on; $('voiceBtn').setAttribute('aria-pressed', on); $('voiceBtn').innerHTML = (on ? '🗣️' : '🔈') + ' <span>Read aloud</span>'; if (!on && 'speechSynthesis' in window) speechSynthesis.cancel(); else speak('Read aloud is on.'); }
function toggleFs() { try { if (!document.fullscreenElement) document.documentElement.requestFullscreen?.(); else document.exitFullscreen?.(); } catch (e) {} }
$('soundBtn').addEventListener('click', () => setSound(!soundOn));
$('voiceBtn').addEventListener('click', () => setVoice(!voiceOn));
$('fsBtn').addEventListener('click', toggleFs);

/* ---------------- keyboard / TV remote ---------------- */
document.addEventListener('keydown', (e) => {
  const k = e.key;
  if (k === 'm' || k === 'M') { setSound(!soundOn); return; }
  if (k === 'v' || k === 'V') { setVoice(!voiceOn); return; }
  if (k === 'f' || k === 'F') { toggleFs(); return; }
  const arrows = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
  if (k in arrows) {
    const list = focusables();
    if (!list.length) return;
    let i = list.indexOf(document.activeElement);
    i = i < 0 ? 0 : (i + arrows[k] + list.length) % list.length;
    list[i].focus(); e.preventDefault(); return;
  }
  if (k === 'Enter' || k === ' ' || k === 'Spacebar') {
    const a = document.activeElement;
    if (!$('game').classList.contains('hidden') && $('win').classList.contains('hidden')) {
      // On the game screen the main action always answers OK, unless a top-bar tool is focused.
      if (a && a.classList.contains('tool')) return;
      e.preventDefault(); onAction(); return;
    }
  }
});
function focusables() {
  const root = !$('win').classList.contains('hidden') ? $('win') : !$('setup').classList.contains('hidden') ? $('setup') : $('game');
  return [...root.querySelectorAll('button')].filter(b => !b.disabled && b.offsetParent !== null);
}

// keep focus visible on TV: refocus action after any click elsewhere
document.addEventListener('click', () => { ac(); });

setTimeout(() => { if (!$('setup').classList.contains('hidden')) $('startBtn').focus(); }, 100);

// debug/testing hook
window.__game = { get players() { return players; }, get turn() { return turn; }, get mode() { return actionMode; }, POS, SPECIALS, CARDS,
  place(i, pos) { players[i].pos = pos; layoutTokens(false); renderScores(); } };
})();
