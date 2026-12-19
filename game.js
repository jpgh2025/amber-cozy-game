/* Home to the Cozy Cottage v2 — 3 Courses, Cozy Bonus Wheel, Treasure Stars & Speech Bubbles */
(() => {
'use strict';

const CHARS = [
  { id: 'amber',   name: 'Amber',           ring: '#E8786E', soft: '#FFEFE6', img: 'assets/token_amber.png',   lines: ['Yay!', 'So snug!', 'Wheee!', 'Sparkly!'] },
  { id: 'bramble', name: 'Bramble',         ring: '#D6A046', soft: '#FFF4D6', img: 'assets/token_bramble.png', lines: ['Cozy!', 'Hugs!', 'Hooray!', 'Warm & snug!'] },
  { id: 'betty',   name: 'Betty',           ring: '#ECA0BE', soft: '#FFEEF4', img: 'assets/token_betty.png',   lines: ['Boing!', 'Hop hop!', 'Wheee!', 'Yay!'] },
  { id: 'otters',  name: '5 Little Otters', ring: '#6FA8C8', soft: '#E2F2F8', img: 'assets/token_otters.png',  lines: ['Splash!', "Let's glide!", 'Wheee!', 'Five cheers!'] },
];

const FINISH = 31;
const SILLY_MOVES = [
  '🐻 Do a big cozy bear stretch!',
  '🐰 Hop like Betty 3 times!',
  '🦦 Waddle like the 5 little otters!',
  '🐸 Do a giggly frog hop!',
  '🦋 Flap your butterfly wings!',
];

/* ================= 36 EXPANDED ACTION CARDS ================= */
const CARDS = [
  // 10 Classic movement cards
  { t: 'move', n: 1, icon: '🍃', title: 'Little Leaf Step',  text: 'A little leaf floats by. Move forward 1 space.' },
  { t: 'move', n: 1, icon: '🐞', title: 'Ladybug Walk',      text: 'Walk gently like a ladybug. Move forward 1 space.' },
  { t: 'move', n: 2, icon: '🌼', title: 'Flower Hop',        text: 'Hop from flower to flower. Move forward 2 spaces.' },
  { t: 'move', n: 2, icon: '🐝', title: 'Buzzy Bee',         text: 'Bzzz! A friendly bee zooms by. Move forward 2 spaces.' },
  { t: 'move', n: 2, icon: '🐚', title: 'Shell Treasure',    text: 'You found a shiny shell! Move forward 2 spaces.' },
  { t: 'move', n: 3, icon: '🐰', title: 'Bunny Bounce',      text: 'Boing, boing! Bounce like Betty. Move forward 3 spaces.' },
  { t: 'move', n: 3, icon: '⭐', title: 'Star Light',        text: 'A twinkly star lights the trail. Move forward 3 spaces.' },
  { t: 'move', n: 3, icon: '🫐', title: 'Berry Basket',      text: 'Pick a basket of sweet berries. Move forward 3 spaces.' },
  { t: 'move', n: 4, icon: '🍂', title: 'Gentle Breeze',     text: 'A warm breeze carries your leaf boat! Move forward 4 spaces.' },
  { t: 'move', n: 4, icon: '🌈', title: 'Rainbow Path',      text: 'Follow the bright rainbow path! Move forward 4 spaces.' },

  // 8 Living-room silly action cards
  { t: 'move', n: 2, icon: '🐇', title: 'Hop Like Betty',     text: 'Hop like Betty 3 times! Move forward 2 spaces.', play: true },
  { t: 'move', n: 3, icon: '🐻', title: 'Cozy Bear Hug',      text: 'Give someone a cozy bear hug! Move forward 3 spaces.', play: true },
  { t: 'move', n: 2, icon: '🦦', title: 'Otter Waddle',       text: 'Waddle like the 5 little otters! Move forward 2 spaces.', play: true },
  { t: 'move', n: 3, icon: '🌟', title: 'Twinkling Star',     text: 'Stretch up tall like a twinkling star! Move forward 3 spaces.', play: true },
  { t: 'move', n: 2, icon: '🦋', title: 'Butterfly Wings',    text: 'Flap your butterfly wings softly! Move forward 2 spaces.', play: true },
  { t: 'move', n: 2, icon: '🔢', title: 'Count the Otters',   text: 'Count all 5 little otters out loud! Move forward 2 spaces.', play: true },
  { t: 'move', n: 3, icon: '💃', title: 'Happy Little Spin',  text: 'Do one happy little spin! Move forward 3 spaces.', play: true },
  { t: 'move', n: 2, icon: '🐸', title: 'Friendly Ribbit',    text: 'Give a silly frog ribbit! Move forward 2 spaces.', play: true },

  // 5 Kindness / teamwork cards (+1 Star!)
  { t: 'kindness', n: 1, icon: '🏮', title: 'Sharing Lanterns',  text: 'Share your warm light! You and the friend behind move +1 & earn ⭐.' },
  { t: 'kindness', n: 1, icon: '🤝', title: 'Helping Paws',      text: 'Hold hands along the trail! You and a friend move +1 & earn ⭐.' },
  { t: 'kindness', n: 1, icon: '🧺', title: 'Cozy Picnic Share', text: 'Share sweet biscuits! You and the friend behind move +1 & earn ⭐.' },
  { t: 'kindness', n: 1, icon: '✨', title: 'Firefly Friends',   text: 'Everyone shines together! All friends hop +1 & earn ⭐.' , all: true },
  { t: 'kindness', n: 2, icon: '🦦', title: 'Otter Teamwork',    text: 'Teamwork is fun! You move +2 and the friend behind moves +1 & earns ⭐.' },

  // 10 Cozy Vocabulary Word Cards (+1 Star!)
  { t: 'word', n: 2, icon: '🧣', word: 'snug',      title: 'Cozy Word', text: 'Warm, safe, and cozy. Hop forward 2 spaces & earn ⭐!' },
  { t: 'word', n: 2, icon: '⛵', word: 'glide',     title: 'Cozy Word', text: 'Move along smoothly and softly. Hop forward 2 spaces & earn ⭐!' },
  { t: 'word', n: 2, icon: '☀️', word: 'radiant',   title: 'Cozy Word', text: 'Shining with a warm, happy light. Hop forward 2 spaces & earn ⭐!' },
  { t: 'word', n: 2, icon: '🐾', word: 'nimble',    title: 'Cozy Word', text: 'Quick, light, and bouncy on your feet. Hop forward 2 spaces & earn ⭐!' },
  { t: 'word', n: 2, icon: '✨', word: 'shimmer',   title: 'Cozy Word', text: 'Sparkle with a soft, gentle glow. Hop forward 2 spaces & earn ⭐!' },
  { t: 'word', n: 3, icon: '🌟', word: 'splendid',  title: 'Cozy Word', text: 'Wonderful, bright, and extra special! Hop forward 3 spaces & earn ⭐!' },
  { t: 'word', n: 2, icon: '🔭', word: 'marvel',    title: 'Cozy Word', text: 'Look at something with happy wonder. Hop forward 2 spaces & earn ⭐!' },
  { t: 'word', n: 2, icon: '🛏️', word: 'nestle',    title: 'Cozy Word', text: 'Snuggle down soft and close. Hop forward 2 spaces & earn ⭐!' },
  { t: 'word', n: 2, icon: '😊', word: 'cheerful',  title: 'Cozy Word', text: 'Full of bright smiles and giggles. Hop forward 2 spaces & earn ⭐!' },
  { t: 'word', n: 2, icon: '🌸', word: 'delicate',  title: 'Cozy Word', text: 'Soft, tiny, and gentle to touch. Hop forward 2 spaces & earn ⭐!' },

  // 3 Gentle giggly twists
  { t: 'back', n: 1, icon: '💦', title: 'Silly Puddle',      text: 'Splash! Hop back 1 tiny step and give a big giggle!' },
  { t: 'back', n: 1, icon: '🪶', title: 'Tickly Feather',    text: 'Wiggle your nose and step back 1 cozy space!' },
  { t: 'back', n: 1, icon: '🦋', title: 'Butterfly Detour',  text: 'Chase a pretty butterfly 1 step back and earn ⭐!', star: true },
];

/* ================= 6 COZY WHEEL SLICES ================= */
const WHEEL_SLICES = [
  { id: 'hop3',    icon: '🚀', label: '+3 Hop!',      color: '#FFD97D', text: 'Super Hop! Move forward 3 spaces!' },
  { id: 'star2',   icon: '⭐', label: '+2 & Star',    color: '#FFB5C8', text: 'Star Jump! Move forward 2 spaces & earn ⭐!' },
  { id: 'all1',    icon: '🤝', label: 'All +1!',      color: '#B5E6C8', text: 'Kindness Spin! Everyone hops forward 1 space!' },
  { id: 'bonus',   icon: '🃏', label: 'Bonus Card',   color: '#B9DFF5', text: 'Lucky Card! Draw a bonus card right away!' },
  { id: 'dance2',  icon: '💃', label: 'Dance +2',     color: '#DFC5F5', text: 'Silly 3-second dance, then hop forward 2 spaces!' },
  { id: 'stars2',  icon: '🌟', label: '2 Stars +1',   color: '#FFC89B', text: 'Treasure Sparkle! Earn 2 ⭐ and hop forward 1 space!' },
];

/* ================= STATE ================= */
const $ = (id) => document.getElementById(id);
let selectedCourseId = window.COURSES[0].id;
let course = window.COURSES[0];
let playerCount = 3;
let pickedChars = ['amber', 'bramble', 'betty'];
let players = [];
let turn = 0;
let deck = [];
let mode = 'setup'; // setup | draw | wait | wheel | win
let soundOn = true;
let voiceOn = false;
let wheelAngle = 0;
let wheelSpinning = false;
let tokenEls = {};
let forcedCardPredicate = null;
let fwTimer = null;
let sessionId = 0;

/* ================= WEB AUDIO (GENTLE CHIMES) ================= */
let audioCtx = null;
function ensureAudio() {
  if (!soundOn) return null;
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}

function tone(freq, dur = 0.16, type = 'sine', vol = 0.12, delay = 0) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + dur + 0.02);
}

function playCharChime(charId) {
  if (charId === 'amber')   { tone(523.25, .14, 'triangle', .11, 0); tone(659.25, .16, 'triangle', .11, .07); tone(783.99, .18, 'sine', .1, .14); }
  else if (charId === 'bramble') { tone(392.00, .16, 'sine', .12, 0); tone(493.88, .18, 'sine', .11, .08); tone(587.33, .2, 'triangle', .1, .16); }
  else if (charId === 'betty')   { tone(659.25, .12, 'sine', .1, 0); tone(783.99, .14, 'sine', .1, .06); tone(987.77, .18, 'sine', .09, .12); }
  else { [523.25, 587.33, 659.25, 783.99, 880.00].forEach((f, i) => tone(f, .11, 'sine', .09, i * .045)); }
}
function playHopSound(step) { tone(440 + step * 52, .11, 'triangle', .09); }
function playCardFlip() { tone(360, .09, 'sine', .08, 0); tone(540, .12, 'triangle', .09, .05); }
function playStarChime() { tone(783.99, .13, 'sine', .1, 0); tone(1046.5, .22, 'sine', .11, .08); }
function playShortcutWhoosh() { [440, 523, 659, 784, 1046].forEach((f, i) => tone(f, .13, 'triangle', .1, i * .055)); }
function playWheelTick() { tone(620, .045, 'triangle', .08); }
function playFanfare() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
  const times = [0, .11, .22, .34, .50, .62];
  notes.forEach((f, i) => tone(f, i === notes.length - 1 ? .45 : .16, 'triangle', .13, times[i]));
}

function speak(text) {
  if (!voiceOn || !window.speechSynthesis) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/<[^>]+>/g, ''));
    u.rate = 0.92;
    u.pitch = 1.08;
    window.speechSynthesis.speak(u);
  } catch {}
}

/* ================= SETUP SCREEN ================= */
function renderCourseGrid() {
  const grid = $('courseGrid');
  grid.innerHTML = '';
  window.COURSES.forEach((c) => {
    const btn = document.createElement('button');
    btn.className = 'courseCard ' + c.themeClass + (c.id === selectedCourseId ? ' on' : '');
    btn.dataset.courseId = c.id;
    btn.innerHTML = `
      <span class="coursePickBadge">Selected ✓</span>
      <div class="courseIcon" aria-hidden="true">${c.icon}</div>
      <div class="courseInfo">
        <div class="courseTitle">${c.name}</div>
        <div class="courseDesc">${c.desc}</div>
        <span class="courseFinish">${c.finishIcon} Goal: ${c.finishName}</span>
      </div>`;
    btn.addEventListener('click', () => {
      selectedCourseId = c.id;
      tone(587.33, .1, 'sine', .08);
      renderCourseGrid();
    });
    grid.appendChild(btn);
  });
}

function renderCharGrid() {
  const grid = $('charGrid');
  grid.innerHTML = '';
  CHARS.forEach((ch) => {
    const idx = pickedChars.indexOf(ch.id);
    const btn = document.createElement('button');
    btn.className = 'charCard' + (idx >= 0 ? ' on' : '');
    btn.style.setProperty('--pc', ch.ring);
    btn.style.setProperty('--ps', ch.soft);
    let badge = '';
    if (idx >= 0) {
      badge = (playerCount === 1 && idx === 1) ? 'Helper' : ('P' + (idx + 1));
    }
    btn.innerHTML = `
      ${badge ? `<span class="who">${badge}</span>` : ''}
      <img src="${ch.img}" alt="${ch.name}">
      <span class="nm">${ch.name}</span>`;
    btn.addEventListener('click', () => toggleChar(ch.id));
    grid.appendChild(btn);
  });
}

function neededChars() { return playerCount === 1 ? 2 : playerCount; }

function syncPickedChars() {
  const need = neededChars();
  while (pickedChars.length > need) pickedChars.pop();
  for (const ch of CHARS) {
    if (pickedChars.length >= need) break;
    if (!pickedChars.includes(ch.id)) pickedChars.push(ch.id);
  }
}

function toggleChar(id) {
  const need = neededChars();
  const i = pickedChars.indexOf(id);
  if (i >= 0) {
    if (pickedChars.length > 1) pickedChars.splice(i, 1);
  } else {
    if (pickedChars.length >= need) pickedChars.shift();
    pickedChars.push(id);
  }
  syncPickedChars();
  playCharChime(id);
  renderCharGrid();
}

function initSetup() {
  renderCourseGrid();
  syncPickedChars();
  renderCharGrid();
  document.querySelectorAll('#countChoices .choice').forEach((b) => {
    b.addEventListener('click', () => {
      playerCount = +b.dataset.count;
      document.querySelectorAll('#countChoices .choice').forEach(x => x.classList.toggle('on', x === b));
      syncPickedChars();
      renderCharGrid();
      tone(523.25, .1, 'sine', .08);
    });
  });
  $('startBtn').addEventListener('click', startGame);
}

/* ================= WHEEL SVG BUILDER ================= */
function buildWheelSvg() {
  const svg = $('wheelSvg');
  const cx = 180, cy = 180, r = 172;
  const n = WHEEL_SLICES.length;
  const step = (Math.PI * 2) / n;
  let html = '';
  for (let i = 0; i < n; i++) {
    const a0 = -Math.PI / 2 + i * step - step / 2;
    const a1 = a0 + step;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const sl = WHEEL_SLICES[i];
    html += `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${sl.color}" stroke="#FFFDF6" stroke-width="4"/>`;
    const deg = i * (360 / n);
    html += `<g transform="translate(${cx},${cy}) rotate(${deg})">
      <text x="0" y="-116" text-anchor="middle" font-size="34">${sl.icon}</text>
      <text x="0" y="-82" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="18" fill="#5B3F28">${sl.label}</text>
    </g>`;
  }
  svg.innerHTML = html;
}

/* ================= GAME START & RENDERING ================= */
function shuffleDeck() {
  deck = CARDS.slice();
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
}

function startGame() {
  sessionId++;
  if (fwTimer) { clearInterval(fwTimer); fwTimer = null; }
  course = window.COURSES.find(c => c.id === selectedCourseId) || window.COURSES[0];
  syncPickedChars();
  players = pickedChars.map((cid, idx) => {
    const ch = CHARS.find(c => c.id === cid);
    return {
      char: ch,
      pos: 0,
      stars: 0,
      hops: 0,
      kindness: 0,
      shortcuts: 0,
      skip: false,
      bot: playerCount === 1 && idx === 1,
    };
  });
  turn = 0;
  mode = 'draw';
  shuffleDeck();

  $('setup').classList.add('hidden');
  $('win').classList.add('hidden');
  $('wheelOverlay').classList.add('hidden');
  $('game').classList.remove('hidden');
  $('game').dataset.course = course.id;

  // Update branding & card back
  $('courseBrand').innerHTML = `<span class="brandIcon">${course.icon}</span> <span class="brandText">${course.name}</span>`;
  $('deckEmoji').textContent = course.icon;
  $('cardBackEmoji').textContent = course.icon;

  // Render course SVG
  $('boardHost').innerHTML = course.renderSvg();
  $('floatLayer').innerHTML = '';

  // Create character tokens
  const layer = $('tokenLayer');
  layer.innerHTML = '';
  tokenEls = {};
  players.forEach((p) => {
    const el = document.createElement('div');
    el.className = 'token';
    el.style.setProperty('--pc', p.char.ring);
    el.style.setProperty('--ps', p.char.soft);
    el.innerHTML = `<div class="tokenFrame"><img src="${p.char.img}" alt="${p.char.name}"></div>`;
    layer.appendChild(el);
    tokenEls[p.char.id] = el;
  });

  // Reset card to back
  $('card').classList.remove('flipped');
  layoutTokens();
  updateHud();
  setMsg(`Welcome to ${course.name}! Press <b>Draw a Card!</b> for ${players[0].char.name}.`);
  playCharChime(players[0].char.id);
  $('actionBtn').focus();
}

function posPct(spaceIdx, offsetIdx = 0, totalAtSpace = 1) {
  const [x, y] = course.pos[Math.max(0, Math.min(FINISH, spaceIdx))];
  let ox = 0, oy = 0;
  if (totalAtSpace > 1) {
    const spread = [[-22, -16], [22, -16], [-22, 16], [22, 16]];
    const pair = spread[offsetIdx % spread.length];
    ox = pair[0]; oy = pair[1];
  }
  return { left: ((x + ox) / 1600) * 100, top: ((y + oy) / 900) * 100 };
}

function layoutTokens() {
  const groups = {};
  players.forEach((p) => { (groups[p.pos] = groups[p.pos] || []).push(p); });
  players.forEach((p, idx) => {
    const g = groups[p.pos];
    const slot = g.indexOf(p);
    const { left, top } = posPct(p.pos, slot, g.length);
    const el = tokenEls[p.char.id];
    if (!el) return;
    el.style.left = left + '%';
    el.style.top = top + '%';
    el.classList.toggle('active', idx === turn && mode !== 'win');
  });
}

function updateHud() {
  const cur = players[turn];
  if (!cur) return;
  $('turnCard').style.setProperty('--tc', cur.char.ring);
  $('turnImg').src = cur.char.img;
  $('turnName').textContent = cur.char.name + (cur.bot ? ' (Helper)' : '');
  $('turnStarPill').textContent = '⭐ ' + cur.stars;

  const btn = $('actionBtn');
  if (mode === 'draw') {
    btn.disabled = cur.bot;
    btn.textContent = cur.bot ? `${cur.char.name} is drawing...` : 'Draw a Card! 🃏';
  } else if (mode === 'wait') {
    btn.disabled = true;
    btn.textContent = 'Hopping along... ✨';
  }

  const sc = $('scores');
  sc.innerHTML = '';
  players.forEach((p, idx) => {
    const d = document.createElement('div');
    d.className = 'score' + (idx === turn ? ' on' : '');
    d.style.setProperty('--pc', p.char.ring);
    const shownPos = p.pos >= FINISH ? 'Finish!' : `${p.pos} / 30`;
    d.innerHTML = `
      <img src="${p.char.img}" alt="">
      <div class="scoreInfo">
        <div class="sn">${p.char.name}${p.bot ? ' 🤖' : ''}</div>
        <div class="sp"><span class="st">⭐ ${p.stars}</span><span>${shownPos}</span></div>
      </div>`;
    sc.appendChild(d);
  });
}

function setMsg(html) {
  $('msg').innerHTML = '<span>' + html + '</span>';
  speak(html);
}

/* ================= BOARD ANIMATION EFFECTS ================= */
function addFloat(cls, leftPct, topPct, content, color, ttl = 1350, extraStyles = {}) {
  const el = document.createElement('div');
  el.className = 'float ' + cls;
  el.style.left = leftPct + '%';
  el.style.top = topPct + '%';
  if (color) el.style.setProperty('--fc', color);
  for (const [k, v] of Object.entries(extraStyles)) el.style.setProperty(k, v);
  if (content) el.textContent = content;
  $('floatLayer').appendChild(el);
  setTimeout(() => el.remove(), ttl);
}

function showLandingRing(spaceIdx, color) {
  const { left, top } = posPct(spaceIdx);
  addFloat('ring', left, top, '', color, 650);
}

function showBadge(spaceIdx, text, color) {
  const { left, top } = posPct(spaceIdx);
  addFloat('badge', left, Math.max(8, top - 4), text, color, 1300);
}

function showSpeech(player, text) {
  const { left, top } = posPct(player.pos);
  const line = text || player.char.lines[Math.floor(Math.random() * player.char.lines.length)];
  addFloat('speech', left, Math.max(10, top - 5.5), line, player.char.ring, 1550);
}

function showShortcutTrail(fromIdx, toIdx, icon) {
  const p1 = posPct(fromIdx);
  const p2 = posPct(toIdx);
  const glyphs = [icon, '✨', '🌈', '⭐', '✨'];
  for (let i = 0; i <= 6; i++) {
    const t = i / 6;
    const lx = p1.left + (p2.left - p1.left) * t;
    const ly = p1.top + (p2.top - p1.top) * t - Math.sin(t * Math.PI) * 6;
    setTimeout(() => {
      addFloat('spark', lx, ly, glyphs[i % glyphs.length], null, 950, {
        '--dx': ((Math.random() - 0.5) * 30) + 'px',
        '--dy': (-18 - Math.random() * 24) + 'px',
      });
    }, i * 70);
  }
}

function awardStar(player, count = 1) {
  player.stars += count;
  playStarChime();
  const { left, top } = posPct(player.pos);
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      addFloat('flyStar', left + i * 2, top - 2, '⭐', null, 1200);
    }, i * 160);
  }
  updateHud();
}

function burstCardSparkles(emoji = '✨') {
  const box = $('cardBurst');
  box.innerHTML = '';
  const items = [emoji, '✨', '⭐', '💛', '✦', emoji];
  items.forEach((sym, i) => {
    const el = document.createElement('i');
    el.textContent = sym;
    const ang = (Math.PI * 2 * i) / items.length;
    el.style.setProperty('--bx', Math.round(Math.cos(ang) * 115) + 'px');
    el.style.setProperty('--by', Math.round(Math.sin(ang) * 95) + 'px');
    box.appendChild(el);
  });
  setTimeout(() => { box.innerHTML = ''; }, 820);
}

const wait = (ms) => new Promise(r => setTimeout(r, ms));

/* ================= TURN ENGINE ================= */
function drawCardData() {
  if (!deck.length) shuffleDeck();
  if (forcedCardPredicate) {
    const idx = deck.findIndex(forcedCardPredicate);
    forcedCardPredicate = null;
    if (idx >= 0) return deck.splice(idx, 1)[0];
  }
  return deck.pop();
}

function renderCard(card) {
  const front = $('cardFront');
  front.className = 'cardFront';
  let tag = 'Move';
  if (card.t === 'word') { front.classList.add('kind-word'); tag = 'Cozy Word · ⭐'; }
  else if (card.t === 'kindness') { front.classList.add('kind-kindness'); tag = 'Kindness · ⭐'; }
  else if (card.play) { front.classList.add('kind-play'); tag = 'Silly Move!'; }
  else if (card.t === 'back') { front.classList.add('kind-back'); tag = 'Giggly Twist'; }

  $('cardTag').textContent = tag;
  $('cardIcon').textContent = card.icon;
  $('cardTitle').textContent = card.title;
  $('cardWord').textContent = card.word ? ('“' + card.word + '”') : '';
  $('cardText').textContent = card.text;
}

async function hopPlayer(player, delta, labelPrefix = '') {
  const steps = Math.abs(delta);
  const dir = delta >= 0 ? 1 : -1;
  const el = tokenEls[player.char.id];

  for (let s = 1; s <= steps; s++) {
    const nextPos = Math.max(0, Math.min(FINISH, player.pos + dir));
    if (nextPos === player.pos) break;
    player.pos = nextPos;
    if (dir > 0) player.hops += 1;
    layoutTokens();
    if (el) {
      el.classList.remove('hop');
      void el.offsetWidth;
      el.classList.add('hop');
    }
    playHopSound(s);
    showLandingRing(player.pos, player.char.ring);
    updateHud();
    await wait(390);
    if (player.pos >= FINISH) break;
  }

  if (labelPrefix) {
    showBadge(player.pos, labelPrefix, player.char.ring);
  }
}

function findBehindFriend(curPlayer) {
  const others = players.filter(p => p !== curPlayer);
  if (!others.length) return null;
  others.sort((a, b) => a.pos - b.pos);
  return others[0];
}

async function takeTurn(isBonus = false) {
  if (mode !== 'draw') return;
  const sid = sessionId;
  const p = players[turn];
  mode = 'wait';
  updateHud();

  // Check if resting this turn
  if (p.skip && !isBonus) {
    p.skip = false;
    setMsg(`${p.char.name} takes a cozy rest this turn and waves hello!`);
    showSpeech(p, 'Cozy rest!');
    playCharChime(p.char.id);
    await wait(1150);
    if (sid !== sessionId) return;
    advanceTurn();
    return;
  }

  // Flip card
  const card = drawCardData();
  $('card').classList.remove('flipped');
  await wait(80);
  renderCard(card);
  playCardFlip();
  $('card').classList.add('flipped');
  burstCardSparkles(card.icon);
  await wait(620);

  // Execute card
  if (card.t === 'move') {
    setMsg(`${p.char.name} drew <b>${card.title}</b> and hopped forward ${card.n}!`);
    await hopPlayer(p, card.n, '+' + card.n + '!');
    showSpeech(p);
  } else if (card.t === 'word') {
    setMsg(`Cozy word <b>${card.word}</b>! ${p.char.name} hopped +${card.n} and earned ⭐!`);
    await hopPlayer(p, card.n, '“' + card.word + '” +' + card.n);
    awardStar(p, 1);
    showSpeech(p, 'So ' + card.word + '!');
  } else if (card.t === 'kindness') {
    p.kindness += 1;
    if (card.all) {
      setMsg(`<b>${card.title}</b>! Every friend hops forward 1 space and earns ⭐!`);
      for (const pl of players) {
        await hopPlayer(pl, 1, 'Kindness +1');
        awardStar(pl, 1);
      }
      showSpeech(p, 'Teamwork!');
    } else {
      const friend = findBehindFriend(p);
      setMsg(`<b>${card.title}</b>! ${p.char.name} and ${friend ? friend.char.name : 'a friend'} move forward & earn ⭐!`);
      await hopPlayer(p, card.n, 'Kindness +' + card.n);
      awardStar(p, 1);
      if (friend) {
        await hopPlayer(friend, 1, 'Friend +1');
        awardStar(friend, 1);
        showSpeech(friend, 'Thank you!');
      }
    }
  } else if (card.t === 'back') {
    setMsg(`${card.title}! ${p.char.name} takes 1 tiny giggly step back.`);
    await hopPlayer(p, -card.n, 'Giggle -1');
    if (card.star) awardStar(p, 1);
    showSpeech(p, 'Hehe!');
  }

  if (sid !== sessionId) return;
  // Check win
  if (checkWin()) return;

  // Check special space on current course
  const sp = course.specials[p.pos];
  if (sp) {
    await wait(350);
    const keepTurn = await handleSpecialSpace(p, sp);
    if (checkWin()) return;
    if (keepTurn) {
      mode = 'draw';
      updateHud();
      if (p.bot) setTimeout(() => takeTurn(true), 750);
      return;
    }
  }

  await wait(450);
  if (sid !== sessionId) return;
  advanceTurn();
}

async function handleSpecialSpace(p, sp) {
  if (sp.kind === 'shortcut') {
    p.shortcuts += 1;
    setMsg(`${sp.icon} <b>${sp.title}</b>! ${p.char.name} zooms ahead to space ${sp.to}!`);
    playShortcutWhoosh();
    showShortcutTrail(p.pos, sp.to, sp.icon);
    showBadge(p.pos, 'Shortcut!', p.char.ring);
    await wait(420);
    p.pos = sp.to;
    layoutTokens();
    showLandingRing(p.pos, p.char.ring);
    showSpeech(p, 'Wheee!');
    updateHud();
    await wait(650);
    return false;
  }
  if (sp.kind === 'skip') {
    p.skip = true;
    setMsg(`${sp.icon} <b>${sp.title}</b>! ${sp.text}`);
    showBadge(p.pos, 'Cozy Rest!', p.char.ring);
    showSpeech(p, 'Splash!');
    await wait(700);
    return false;
  }
  if (sp.kind === 'skipStar') {
    p.skip = true;
    setMsg(`${sp.icon} <b>${sp.title}</b>! ${p.char.name} builds a sandcastle & earns ⭐!`);
    awardStar(p, 1);
    showBadge(p.pos, '⭐ Sandcastle!', p.char.ring);
    showSpeech(p, 'Fun castle!');
    await wait(700);
    return false;
  }
  if (sp.kind === 'picnic') {
    p.kindness += 1;
    const friend = findBehindFriend(p);
    setMsg(`${sp.icon} <b>${sp.title}</b>! ${p.char.name} and ${friend ? friend.char.name : 'a friend'} hop +1 & earn ⭐!`);
    await hopPlayer(p, 1, 'Picnic +1');
    awardStar(p, 1);
    if (friend && friend.pos < FINISH) {
      await hopPlayer(friend, 1, 'Friend +1');
      awardStar(friend, 1);
      showSpeech(friend, 'Yum!');
    }
    return false;
  }
  if (sp.kind === 'allMove') {
    p.kindness += 1;
    setMsg(`${sp.icon} <b>${sp.title}</b>! Every friend moves +1 and earns ⭐!`);
    for (const pl of players) {
      if (pl.pos < FINISH) await hopPlayer(pl, 1, 'Picnic +1');
      awardStar(pl, 1);
    }
    showSpeech(p, 'Hooray!');
    return false;
  }
  if (sp.kind === 'giggle' || sp.kind === 'rainbow') {
    const silly = SILLY_MOVES[Math.floor(Math.random() * SILLY_MOVES.length)];
    setMsg(`${sp.icon} <b>${sp.title}</b>! ${sp.kind === 'rainbow' ? 'Sparkly rainbow hop forward 2 & earn ⭐!' : silly + ' Hop +2!'}`);
    await hopPlayer(p, 2, sp.kind === 'rainbow' ? '🌈 +2!' : 'Giggle +2!');
    if (sp.kind === 'rainbow') awardStar(p, 1);
    showSpeech(p, 'Sparkly!');
    return false;
  }
  if (sp.kind === 'bonusStar') {
    setMsg(`${sp.icon} <b>${sp.title}</b>! ${p.char.name} earns ⭐ and draws a bonus card!`);
    awardStar(p, 1);
    showBadge(p.pos, 'Bonus Card!', p.char.ring);
    showSpeech(p, 'Ding-a-ling!');
    await wait(700);
    return true;
  }
  if (sp.kind === 'wheel') {
    setMsg(`${sp.icon} <b>${sp.title}</b>! Time to Spin the Cozy Wheel!`);
    showBadge(p.pos, 'Cozy Wheel!', p.char.ring);
    await wait(500);
    const bonusAgain = await openCozyWheel(p, sp);
    return bonusAgain;
  }
  return false;
}

/* ================= SPIN THE COZY WHEEL ================= */
function openCozyWheel(player, sp) {
  return new Promise((resolve) => {
    mode = 'wheel';
    wheelSpinning = false;
    $('wheelSpaceBadge').textContent = `🎡 ${sp ? sp.title : 'Cozy Bonus Wheel'}`;
    $('wheelSub').textContent = `${player.char.name} gets a magical bonus spin!`;
    $('wheelResult').innerHTML = player.bot ? `${player.char.name} is spinning the wheel...` : 'Press <b>OK</b> or tap to spin!';
    const btn = $('spinBtn');
    btn.disabled = false;
    btn.textContent = 'Spin the Wheel! 🎡';
    $('wheelSparkles').innerHTML = '';
    $('wheelOverlay').classList.remove('hidden');
    if (!player.bot) btn.focus();

    const doSpin = async () => {
      if (wheelSpinning) return;
      wheelSpinning = true;
      btn.disabled = true;
      btn.textContent = 'Spinning... ✨';

      const sliceIdx = Math.floor(Math.random() * WHEEL_SLICES.length);
      const sliceDeg = 360 / WHEEL_SLICES.length;
      // Rotate so sliceIdx lands right under top pointer (0 deg)
      const targetMod = (360 - sliceIdx * sliceDeg) % 360;
      const curMod = ((wheelAngle % 360) + 360) % 360;
      const delta = 360 * 5 + ((targetMod - curMod + 360) % 360);
      const startAngle = wheelAngle;
      const endAngle = startAngle + delta;
      const duration = 2900;
      const startTime = performance.now();
      let lastTickSlice = Math.floor(startAngle / sliceDeg);

      await new Promise((doneAnim) => {
        function frame(now) {
          const t = Math.min(1, (now - startTime) / duration);
          const ease = 1 - Math.pow(1 - t, 3.2);
          const cur = startAngle + delta * ease;
          $('wheelSpinner').style.transform = `rotate(${cur.toFixed(1)}deg)`;
          const curTickSlice = Math.floor(cur / sliceDeg);
          if (curTickSlice !== lastTickSlice) {
            lastTickSlice = curTickSlice;
            playWheelTick();
          }
          if (t < 1) requestAnimationFrame(frame);
          else { wheelAngle = endAngle; doneAnim(); }
        }
        requestAnimationFrame(frame);
      });

      const won = WHEEL_SLICES[sliceIdx];
      playFanfare();
      // Wheel sparkles
      const spBox = $('wheelSparkles');
      spBox.innerHTML = '';
      ['✨', '⭐', '🌟', won.icon, '✨', '💛', '⭐', '✦'].forEach((sym, i) => {
        const el = document.createElement('i');
        el.textContent = sym;
        const a = (Math.PI * 2 * i) / 8;
        el.style.setProperty('--bx', Math.round(Math.cos(a) * 165) + 'px');
        el.style.setProperty('--by', Math.round(Math.sin(a) * 165) + 'px');
        spBox.appendChild(el);
      });

      $('wheelResult').innerHTML = `<b>${won.icon} ${won.label}</b> — ${won.text}`;
      speak(won.text);
      await wait(1250);
      $('wheelOverlay').classList.add('hidden');
      mode = 'wait';

      let drawAgain = false;
      if (won.id === 'hop3') {
        setMsg(`🎡 Wheel Winner! ${player.char.name} hops forward 3 spaces!`);
        await hopPlayer(player, 3, 'Wheel +3!');
        showSpeech(player, 'Super hop!');
      } else if (won.id === 'star2') {
        setMsg(`🎡 Wheel Winner! ${player.char.name} hops +2 and earns ⭐!`);
        await hopPlayer(player, 2, 'Star +2!');
        awardStar(player, 1);
        showSpeech(player, 'Star jump!');
      } else if (won.id === 'all1') {
        player.kindness += 1;
        setMsg(`🎡 Wheel Winner! Every friend hops forward 1 space together!`);
        for (const pl of players) {
          if (pl.pos < FINISH) await hopPlayer(pl, 1, 'All +1!');
        }
        showSpeech(player, 'Everyone!');
      } else if (won.id === 'bonus') {
        setMsg(`🎡 Wheel Winner! ${player.char.name} gets a Bonus Card!`);
        showSpeech(player, 'Bonus card!');
        drawAgain = true;
      } else if (won.id === 'dance2') {
        setMsg(`🎡 Wheel Winner! Do a silly 3-second dance — ${player.char.name} hops +2!`);
        await hopPlayer(player, 2, 'Dance +2!');
        showSpeech(player, 'Dance time!');
      } else if (won.id === 'stars2') {
        setMsg(`🎡 Wheel Winner! ${player.char.name} earns 2 ⭐ and hops +1!`);
        awardStar(player, 2);
        await hopPlayer(player, 1, '2 ⭐ +1!');
        showSpeech(player, 'So sparkly!');
      }

      btn.removeEventListener('click', doSpin);
      resolve(drawAgain);
    };

    btn.addEventListener('click', doSpin);
    if (player.bot) setTimeout(doSpin, 850);
  });
}

function advanceTurn() {
  turn = (turn + 1) % players.length;
  mode = 'draw';
  layoutTokens();
  updateHud();
  const next = players[turn];
  playCharChime(next.char.id);
  setMsg(`It is <b>${next.char.name}</b>'s turn! Press <b>Draw a Card!</b>`);
  if (next.bot) {
    setTimeout(() => takeTurn(false), 900);
  } else {
    $('actionBtn').focus();
  }
}

/* ================= WIN & COZY AWARDS ================= */
function checkWin() {
  const winner = players.find(p => p.pos >= FINISH);
  if (!winner) return false;
  celebrate(winner);
  return true;
}

function assignAwards(sortedPlayers, winner) {
  const used = new Set();
  const awards = new Map();
  awards.set(winner.char.id, '🏆 Cozy Trail Winner');
  used.add(winner.char.id);

  // Star Collector
  const rem1 = sortedPlayers.filter(p => !used.has(p.char.id));
  if (rem1.length) {
    const topStar = rem1.slice().sort((a, b) => b.stars - a.stars)[0];
    awards.set(topStar.char.id, '⭐ Star Collector');
    used.add(topStar.char.id);
  }
  // Kindest Friend
  const rem2 = sortedPlayers.filter(p => !used.has(p.char.id));
  if (rem2.length) {
    const topKind = rem2.slice().sort((a, b) => b.kindness - a.kindness)[0];
    awards.set(topKind.char.id, '💛 Kindest Friend');
    used.add(topKind.char.id);
  }
  // Super Hopper / Joyful Explorer
  const rem3 = sortedPlayers.filter(p => !used.has(p.char.id));
  rem3.forEach((p, idx) => {
    awards.set(p.char.id, idx === 0 ? '🐰 Super Hopper' : '🌈 Joyful Explorer');
  });
  return awards;
}

function spawnFirework() {
  const fw = $('fireworks');
  if (!fw || $('win').classList.contains('hidden')) return;
  const burst = document.createElement('div');
  burst.className = 'fwBurst';
  burst.style.left = (12 + Math.random() * 76) + '%';
  burst.style.top = (12 + Math.random() * 45) + '%';
  const icons = ['✨', '⭐', '🌟', '💛', '✦'];
  for (let i = 0; i < 8; i++) {
    const sp = document.createElement('span');
    sp.textContent = icons[i % icons.length];
    const ang = (Math.PI * 2 * i) / 8;
    const dist = 45 + Math.random() * 45;
    sp.style.setProperty('--fx', Math.round(Math.cos(ang) * dist) + 'px');
    sp.style.setProperty('--fy', Math.round(Math.sin(ang) * dist) + 'px');
    burst.appendChild(sp);
  }
  fw.appendChild(burst);
  setTimeout(() => burst.remove(), 1500);
}

function celebrate(winner) {
  mode = 'win';
  playFanfare();
  $('winImg').src = winner.char.img;
  $('winTitle').textContent = `${winner.char.name} reached the ${course.finishName}!`;
  $('winSub').textContent = 'Welcome home! Everyone gets a cozy award! 🎉';

  const order = players.slice().sort((a, b) => (b.pos - a.pos) || (b.stars - a.stars));
  const medals = ['🥇', '🥈', '🥉', '🏅'];
  const awards = assignAwards(order, winner);
  const rank = $('ranking');
  rank.innerHTML = '';
  order.forEach((p, idx) => {
    const li = document.createElement('li');
    if (idx === 0) li.className = 'first';
    const posLabel = p.pos >= FINISH ? 'Finish!' : `${p.pos} / 30`;
    li.innerHTML = `
      <span class="rMedal">${medals[idx] || '🏅'}</span>
      <img class="rAvatar" src="${p.char.img}" alt="">
      <div class="rMain">
        <span class="rName">${p.char.name}</span>
        <span class="rAward">${awards.get(p.char.id)}</span>
      </div>
      <div class="rMeta">
        <span class="rStars">⭐ ${p.stars}</span>
        <span class="rPos">${posLabel}</span>
      </div>`;
    rank.appendChild(li);
  });

  // Confetti
  const conf = $('confetti');
  conf.innerHTML = '';
  const cols = ['#F6B3C6', '#FBD46A', '#CBB8EA', '#A9D8F0', '#B9E3C6', '#F7B93E'];
  const glyphs = ['★', '✦', '✨', '⭐'];
  for (let i = 0; i < 42; i++) {
    const el = document.createElement('i');
    el.style.left = (Math.random() * 100) + 'vw';
    el.style.animationDelay = (-Math.random() * 3.5).toFixed(2) + 's';
    el.style.animationDuration = (2.8 + Math.random() * 2.2).toFixed(2) + 's';
    if (i % 3 === 0) {
      el.className = 'star';
      el.textContent = glyphs[i % glyphs.length];
      el.style.setProperty('--sc', cols[i % cols.length]);
    } else {
      el.style.background = cols[i % cols.length];
    }
    conf.appendChild(el);
  }

  // Fireworks
  $('fireworks').innerHTML = '';
  spawnFirework();
  if (fwTimer) clearInterval(fwTimer);
  fwTimer = setInterval(spawnFirework, 1100);

  const wt = tokenEls[winner.char.id];
  if (wt) wt.classList.add('cheer');
  $('win').classList.remove('hidden');
  speak(`${winner.char.name} reached the ${course.finishName}! Hooray!`);
  $('againBtn').focus();
}

/* ================= CONTROLS & TV REMOTE ================= */
function setSound(on) {
  soundOn = on;
  $('soundBtn').setAttribute('aria-pressed', String(on));
  $('soundBtn').innerHTML = (on ? '🔊' : '🔇') + ' <span>Sound</span>';
}
function setVoice(on) {
  voiceOn = on;
  $('voiceBtn').setAttribute('aria-pressed', String(on));
  $('voiceBtn').innerHTML = (on ? '🗣️' : '🔈') + ' <span>Read aloud</span>';
}
function toggleFs() {
  try {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  } catch {}
}
function goSetup() {
  sessionId++;
  if (fwTimer) { clearInterval(fwTimer); fwTimer = null; }
  mode = 'setup';
  $('game').classList.add('hidden');
  $('win').classList.add('hidden');
  $('wheelOverlay').classList.add('hidden');
  $('setup').classList.remove('hidden');
  $('startBtn').focus();
}

function focusables() {
  const root = !$('wheelOverlay').classList.contains('hidden') ? $('wheelOverlay')
    : !$('win').classList.contains('hidden') ? $('win')
    : !$('setup').classList.contains('hidden') ? $('setup')
    : $('game');
  return [...root.querySelectorAll('button:not(:disabled)')].filter(el => el.offsetParent !== null);
}

document.addEventListener('keydown', (e) => {
  const k = e.key;
  if (k === 'm' || k === 'M') { setSound(!soundOn); return; }
  if (k === 'v' || k === 'V') { setVoice(!voiceOn); return; }
  if (k === 'f' || k === 'F') { toggleFs(); return; }

  const arrows = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
  if (arrows[k]) {
    const list = focusables();
    if (!list.length) return;
    e.preventDefault();
    let i = list.indexOf(document.activeElement);
    i = (i + arrows[k] + list.length) % list.length;
    list[i].focus();
    return;
  }

  if (k === 'Enter' || k === ' ') {
    if (!$('wheelOverlay').classList.contains('hidden')) {
      e.preventDefault();
      $('spinBtn').click();
      return;
    }
    if (mode === 'draw' && document.activeElement === document.body) {
      e.preventDefault();
      takeTurn(false);
      return;
    }
    if (mode === 'draw' && document.activeElement === $('actionBtn')) {
      e.preventDefault();
      takeTurn(false);
      return;
    }
  }
});

/* ================= WIRE BUTTONS & BOOT ================= */
$('actionBtn').addEventListener('click', () => takeTurn(false));
$('soundBtn').addEventListener('click', () => setSound(!soundOn));
$('voiceBtn').addEventListener('click', () => setVoice(!voiceOn));
$('fsBtn').addEventListener('click', toggleFs);
$('newBtn').addEventListener('click', goSetup);
$('againBtn').addEventListener('click', startGame);
$('winSetupBtn').addEventListener('click', goSetup);

buildWheelSvg();
initSetup();

/* Test hooks for automated visual verification */
window.__game = {
  get mode() { return mode; },
  get turn() { return turn; },
  get course() { return course; },
  get players() { return players; },
  selectCourse(id) { selectedCourseId = id; renderCourseGrid(); },
  start() { startGame(); },
  goSetup() { goSetup(); },
  place(playerIdx, spaceIdx) {
    if (players[playerIdx]) {
      players[playerIdx].pos = spaceIdx;
      layoutTokens();
      updateHud();
    }
  },
  forceCard(fn) { forcedCardPredicate = fn; },
  triggerWheel() {
    const p = players[turn];
    const sp = course.specials[course.wheelSpace] || { title: 'Cozy Bonus Wheel' };
    openCozyWheel(p, sp).then(() => { mode = 'draw'; updateHud(); });
    return true;
  },
  triggerWin() {
    players[0].pos = FINISH;
    players[0].stars = Math.max(players[0].stars, 3);
    if (players[1]) { players[1].pos = 24; players[1].stars = 4; }
    if (players[2]) { players[2].pos = 18; players[2].stars = 2; players[2].kindness = 2; }
    layoutTokens();
    celebrate(players[0]);
  }
};
})();
