/* Three illustrated 30-space SVG courses for Home to the Cozy Cottage v2 */
(() => {
'use strict';

function buildTrailPath(pts) {
  if (!pts.length) return '';
  let d = 'M ' + pts[0][0] + ' ' + pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const mx = (x0 + x1) / 2;
    const my = (y0 + y1) / 2;
    d += ' Q ' + x0 + ' ' + y0 + ', ' + mx + ' ' + my;
  }
  const last = pts[pts.length - 1];
  d += ' L ' + last[0] + ' ' + last[1];
  return d;
}

function shortcutArc(pts, from, to, color, label, curveDir = -1) {
  const [x1, y1] = pts[from];
  const [x2, y2] = pts[to];
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + curveDir * 68;
  return `
    <g class="shortcutArc">
      <path d="M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="7" stroke-dasharray="10 9" stroke-linecap="round" opacity=".88"/>
      <circle cx="${mx}" cy="${my * 0.5 + ((y1+y2)/2)*0.5}" r="16" fill="#FFFDF6" stroke="${color}" stroke-width="3"/>
      <text x="${mx}" y="${my * 0.5 + ((y1+y2)/2)*0.5 + 6}" text-anchor="middle" font-size="16">${label}</text>
    </g>`;
}

function renderStones(course, stonePalette) {
  const { pos, specials, finishIcon, finishName } = course;
  let out = '';

  // Start stone (0)
  const [sx, sy] = pos[0];
  out += `
    <g class="stone startStone" transform="translate(${sx},${sy})" filter="url(#soft)">
      <circle r="44" fill="${stonePalette.startFill}" stroke="${stonePalette.startStroke}" stroke-width="5"/>
      <text y="-4" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="19" fill="${stonePalette.startText}">START</text>
      <text y="19" text-anchor="middle" font-size="20">🌱</text>
    </g>`;

  // Numbered stones 1..30
  for (let i = 1; i <= 30; i++) {
    const [x, y] = pos[i];
    const sp = specials[i];
    const isWheel = sp && sp.kind === 'wheel';
    const fill = sp ? (isWheel ? stonePalette.wheelFill : stonePalette.specialFill) : stonePalette.fills[i % stonePalette.fills.length];
    const stroke = sp ? (isWheel ? stonePalette.wheelStroke : stonePalette.specialStroke) : stonePalette.stroke;
    const numColor = sp ? stonePalette.specialNum : stonePalette.num;
    const r = sp ? 37 : 31;

    out += `<g class="stone ${sp ? 'spStone' : ''}" data-space="${i}" transform="translate(${x},${y})" filter="url(#soft)">`;
    if (isWheel) {
      out += `<circle r="${r + 7}" fill="none" stroke="#FFD86B" stroke-width="3.5" stroke-dasharray="6 6" class="twinkle"/>`;
    }
    out += `<circle r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sp ? 4.5 : 3.5}"/>`;
    if (sp) {
      out += `<text y="-6" text-anchor="middle" font-size="23">${sp.icon}</text>`;
      out += `<text y="20" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="19" fill="${numColor}">${i}</text>`;
      // Tiny readable ribbon label below special space
      out += `<rect x="-56" y="${r + 4}" width="112" height="22" rx="11" fill="${stonePalette.tagBg}" stroke="${stroke}" stroke-width="1.8"/>`;
      out += `<text x="0" y="${r + 19}" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="12.5" fill="${stonePalette.tagText}">${sp.short}</text>`;
    } else {
      out += `<text y="8" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="22" fill="${numColor}">${i}</text>`;
    }
    out += `</g>`;
  }

  // Finish stone (31)
  const [fx, fy] = pos[31];
  out += `
    <g class="stone finishStone" transform="translate(${fx},${fy})" filter="url(#soft)">
      <circle r="54" fill="${stonePalette.finishFill}" stroke="${stonePalette.finishStroke}" stroke-width="5.5"/>
      <circle r="63" fill="none" stroke="#FFD86B" stroke-width="3" stroke-dasharray="7 8" class="twinkle"/>
      <text y="-6" text-anchor="middle" font-size="34">${finishIcon}</text>
      <text y="24" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="17" fill="${stonePalette.finishText}">FINISH</text>
    </g>`;

  return out;
}

/* ================= COURSE 1: COZY COTTAGE MEADOW ================= */
const MEADOW_POS = [
  [115, 790],
  [275, 790], [435, 790], [595, 790], [755, 790], [915, 790], [1075, 790],
  [1240, 755], [1240, 640], [1075, 640], [915, 640], [755, 640], [595, 640],
  [435, 640], [275, 605], [275, 490], [435, 490], [595, 490], [755, 490],
  [915, 490], [1075, 490], [1240, 455], [1240, 340], [1075, 340], [915, 340],
  [755, 340], [595, 340], [435, 305], [435, 190], [645, 190], [855, 190],
  [1455, 195]
];
// Make row 5 evenly spaced right to the cottage!
MEADOW_POS[27] = [310, 295];
MEADOW_POS[28] = [310, 185];
MEADOW_POS[29] = [560, 185];
MEADOW_POS[30] = [820, 185];
// Let's space 25..30 nicely across top row so there's no big gap!
const MEADOW_POS_CLEAN = [
  [115, 792], // 0 Start
  [275, 792], [440, 792], [605, 792], [770, 792], [935, 792], [1100, 792], // 1..6
  [1270, 735], [1270, 635], [1100, 635], [935, 635], [770, 635], [605, 635], // 7..12
  [440, 635], [275, 590], [275, 485], [440, 485], [605, 485], [770, 485], // 13..18
  [935, 485], [1100, 485], [1270, 435], [1270, 335], [1100, 335], [935, 335], // 19..24
  [770, 335], [585, 335], [395, 295], [470, 188], [730, 188], [1000, 188], // 25..30
  [1445, 192] // 31 Finish
];
// Even cleaner 6-per-row spacing for top row!
MEADOW_POS_CLEAN[26] = [580, 335];
MEADOW_POS_CLEAN[27] = [380, 335];
MEADOW_POS_CLEAN[28] = [380, 190];
MEADOW_POS_CLEAN[29] = [660, 190];
MEADOW_POS_CLEAN[30] = [960, 190];
MEADOW_POS_CLEAN[31] = [1435, 195];
// Let's adjust 28..30 to flow right toward 1435: 380 -> 630 -> 880 -> 1140 -> 1435 (wait 28,29,30 is 3 stones before 31).
// Let's put 27 at [380, 265], 28 at [590, 190], 29 at [850, 190], 30 at [1120, 190], 31 at [1435, 195]!
MEADOW_POS_CLEAN[27] = [360, 268];
MEADOW_POS_CLEAN[28] = [585, 190];
MEADOW_POS_CLEAN[29] = [855, 190];
MEADOW_POS_CLEAN[30] = [1130, 190];
MEADOW_POS_CLEAN[31] = [1435, 195];

const COURSE_MEADOW = {
  id: 'meadow',
  name: 'Cozy Cottage Meadow',
  icon: '🏡',
  finishIcon: '🏡',
  finishName: 'Cozy Cottage',
  desc: 'Sunlit meadow, butterflies, otter slide & friendly frog pond.',
  themeClass: 'theme-meadow',
  wheelSpace: 23,
  pos: MEADOW_POS_CLEAN,
  specials: {
    6:  { kind: 'shortcut', to: 9,  icon: '🦋', short: 'Butterfly →9', title: 'Butterfly Shortcut', text: 'Flutter along with the butterflies to space 9!' },
    10: { kind: 'skip',             icon: '🐸', short: 'Frog Pond',    title: 'Friendly Frog Pond', text: 'Splash with the friendly frog! Do a silly hop and rest 1 turn.' },
    14: { kind: 'shortcut', to: 17, icon: '🦦', short: 'Otter →17',    title: 'Otter Slide', text: 'Wheee! Slide along with the 5 little otters to space 17!' },
    19: { kind: 'picnic',           icon: '🧺', short: 'Cozy Picnic',  title: 'Cozy Picnic', text: 'Kindness bonus! {p} and {q} both move +1 and earn a Star!' },
    23: { kind: 'wheel',            icon: '🎡', short: 'Cozy Wheel!',  title: 'Lantern Bridge Wheel', text: 'The lanterns glow! Spin the Cozy Bonus Wheel!' },
    27: { kind: 'giggle',           icon: '🌳', short: 'Giggle +2',    title: 'Giggle Stump', text: 'Do a silly animal move, then hop forward 2 spaces!' },
  },
  renderSvg() {
    const trail = buildTrailPath(this.pos);
    const stones = renderStones(this, {
      startFill: '#BFE6C8', startStroke: '#66A87A', startText: '#2E6640',
      fills: ['#FFFDF6', '#FFF4D6', '#FDEBF2', '#E8F6EC', '#EAF4FC'],
      stroke: '#D8B986', num: '#6B4E35',
      specialFill: '#FFF3C8', specialStroke: '#E89D3C', specialNum: '#7A4614',
      wheelFill: '#FFE79A', wheelStroke: '#E8786E',
      tagBg: '#FFFDF6', tagText: '#6B4828',
      finishFill: '#FFE5B4', finishStroke: '#E07A5F', finishText: '#9C422B',
    });
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900" id="boardSvg">
      <defs>
        <radialGradient id="paper" cx="50%" cy="35%" r="75%"><stop offset="0%" stop-color="#FFFDF7"/><stop offset="100%" stop-color="#F8E9C6"/></radialGradient>
        <linearGradient id="pondWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#BFE9F9"/><stop offset="100%" stop-color="#8FD0EA"/></linearGradient>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#8A6A3A" flood-opacity=".2"/></filter>
      </defs>
      <rect width="1600" height="900" rx="28" fill="url(#paper)"/>
      <rect x="16" y="16" width="1568" height="868" rx="22" fill="none" stroke="#E6D0A3" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round"/>

      <!-- Soft meadow hills -->
      <ellipse cx="260" cy="740" rx="230" ry="70" fill="#E3F1CE" opacity=".6"/>
      <ellipse cx="1180" cy="520" rx="250" ry="62" fill="#E3F1CE" opacity=".55"/>
      <ellipse cx="640" cy="285" rx="280" ry="52" fill="#E3F1CE" opacity=".5"/>
      <ellipse cx="1410" cy="255" rx="165" ry="65" fill="#DCEEC4" opacity=".65"/>

      <!-- Fluffy drifting clouds -->
      <g class="cloudDrift" opacity=".78">
        <g transform="translate(180,82)">
          <ellipse cx="0" cy="8" rx="46" ry="18" fill="#FFFFFF"/>
          <circle cx="-18" cy="-2" r="18" fill="#FFFFFF"/>
          <circle cx="8" cy="-6" r="22" fill="#FFFFFF"/>
        </g>
      </g>
      <g class="cloudDrift c2" opacity=".72">
        <g transform="translate(1220,76)">
          <ellipse cx="0" cy="8" rx="50" ry="18" fill="#FFFFFF"/>
          <circle cx="-16" cy="-4" r="20" fill="#FFFFFF"/>
          <circle cx="14" cy="-2" r="18" fill="#FFFFFF"/>
        </g>
      </g>

      <!-- Header -->
      <text x="800" y="64" font-family="Fredoka, sans-serif" font-weight="700" font-size="48" fill="#B5624A" text-anchor="middle">Cozy Cottage Meadow</text>
      <text x="800" y="96" font-family="Fredoka, sans-serif" font-weight="600" font-size="19" fill="#9A7A55" text-anchor="middle">Course 1 · Follow the sunlit trail home to the Cozy Cottage</text>

      <!-- Friendly Frog Pond landmark near 10 -->
      <g transform="translate(935,710)">
        <ellipse cx="0" cy="0" rx="74" ry="28" fill="url(#pondWater)" stroke="#7BBFD9" stroke-width="3"/>
        <ellipse class="ripple" cx="0" cy="0" rx="46" ry="16" fill="none" stroke="#FFFFFF" stroke-width="2.5" opacity=".7"/>
        <ellipse cx="-26" cy="4" rx="18" ry="8" fill="#7AC588"/>
        <g transform="translate(-26,-4)"><g class="frogHop">
          <ellipse cx="0" cy="0" rx="11" ry="8" fill="#5CB56C"/>
          <circle cx="-4" cy="-7" r="4" fill="#5CB56C"/><circle cx="4" cy="-7" r="4" fill="#5CB56C"/>
          <circle cx="-4" cy="-7" r="1.8" fill="#2E3B2B"/><circle cx="4" cy="-7" r="1.8" fill="#2E3B2B"/>
        </g></g>
      </g>

      <!-- Swaying Lanterns near 23 -->
      <g transform="translate(1155,258)">
        <path d="M -40 0 Q 0 14 40 0" fill="none" stroke="#B58958" stroke-width="3"/>
        <g transform="translate(-18,7)"><g class="lanternSway">
          <ellipse cx="0" cy="15" rx="11" ry="14" fill="#FFD66B" stroke="#E08E36" stroke-width="2.5"/>
          <line x1="0" y1="0" x2="0" y2="4" stroke="#8A5A2B" stroke-width="2"/>
        </g></g>
        <g transform="translate(18,7)"><g class="lanternSway">
          <ellipse cx="0" cy="15" rx="11" ry="14" fill="#F9A8B8" stroke="#D96B82" stroke-width="2.5"/>
          <line x1="0" y1="0" x2="0" y2="4" stroke="#8A5A2B" stroke-width="2"/>
        </g></g>
      </g>

      <!-- Fluttering Butterflies -->
      <g transform="translate(1165,715)">
        <g class="bfly">
          <ellipse class="wing" cx="-10" cy="-6" rx="11" ry="9" fill="#F4A6C8"/>
          <ellipse class="wing" cx="10" cy="-6" rx="11" ry="9" fill="#F4A6C8"/>
          <ellipse class="wing" cx="-8" cy="7" rx="8" ry="7" fill="#C9A7EB"/>
          <ellipse class="wing" cx="8" cy="7" rx="8" ry="7" fill="#C9A7EB"/>
          <ellipse cx="0" cy="0" rx="2.5" ry="11" fill="#6B4A2B"/>
        </g>
      </g>
      <g transform="translate(360,415)">
        <g class="bfly b2">
          <ellipse class="wing" cx="-9" cy="-5" rx="10" ry="8" fill="#FFD470"/>
          <ellipse class="wing" cx="9" cy="-5" rx="10" ry="8" fill="#FFD470"/>
          <ellipse class="wing" cx="-7" cy="6" rx="7" ry="6" fill="#A9DCF2"/>
          <ellipse class="wing" cx="7" cy="6" rx="7" ry="6" fill="#A9DCF2"/>
          <ellipse cx="0" cy="0" rx="2.2" ry="10" fill="#6B4A2B"/>
        </g>
      </g>

      <!-- Cozy Cottage chimney heart puffs behind Finish -->
      <g transform="translate(1485,112)">
        <text class="heartPuff" x="0" y="0" font-size="22" fill="#F08A9B">♥</text>
        <text class="heartPuff p2" x="14" y="6" font-size="18" fill="#F7B76B">♥</text>
      </g>

      <!-- Decorative wildflowers -->
      <g opacity=".85">
        <circle cx="170" cy="540" r="6" fill="#F5A3BE"/><circle cx="170" cy="540" r="2.5" fill="#FBD46A"/>
        <circle cx="1440" cy="540" r="6" fill="#A9D8F0"/><circle cx="1440" cy="540" r="2.5" fill="#FBD46A"/>
        <circle cx="1430" cy="770" r="7" fill="#FBD46A"/><circle cx="1430" cy="770" r="3" fill="#E8786E"/>
        <circle cx="155" cy="310" r="6" fill="#CBB8EA"/><circle cx="155" cy="310" r="2.5" fill="#FFFDF6"/>
      </g>

      <!-- Winding trail -->
      <path d="${trail}" fill="none" stroke="#E8D2A6" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" opacity=".65"/>
      <path d="${trail}" fill="none" stroke="#C99E64" stroke-width="5" stroke-dasharray="10 12" stroke-linecap="round"/>

      <!-- Shortcut arcs -->
      ${shortcutArc(this.pos, 6, 9, '#E88EB2', '🦋', -1)}
      ${shortcutArc(this.pos, 14, 17, '#5FA8CE', '🦦', -1)}

      <!-- Twinkles -->
      <text class="twinkle" x="1350" y="130" font-size="24" fill="#F2B840">✦</text>
      <text class="twinkle t2" x="1515" y="255" font-size="22" fill="#F2B840">✦</text>
      <text class="twinkle t3" x="690" y="130" font-size="18" fill="#E89D3C">✦</text>

      <!-- Stepping stones -->
      ${stones}
    </svg>`;
  }
};

/* ================= COURSE 2: STARLIGHT LANTERN FESTIVAL ================= */
const STARLIGHT_POS = [
  [115, 785], // 0 Start
  [275, 800], [440, 770], [605, 800], [770, 770], [935, 800], [1100, 770], // 1..6
  [1275, 725], [1275, 625], [1100, 645], [935, 615], [770, 645], [605, 615], // 7..12
  [440, 645], [275, 590], [275, 480], [440, 495], [605, 465], [770, 495], // 13..18
  [935, 465], [1100, 495], [1275, 440], [1275, 335], [1100, 355], [935, 325], // 19..24
  [770, 355], [580, 325], [380, 280], [585, 195], [855, 215], [1130, 190], // 25..30
  [1435, 195] // 31 Gingerbread Bakery Finish
];

const COURSE_STARLIGHT = {
  id: 'starlight',
  name: 'Starlight Lantern Festival',
  icon: '🏮',
  finishIcon: '🍪',
  finishName: 'Gingerbread Bakery',
  desc: 'Twilight sky, dancing fireflies, moonbeam bridge & gingerbread bakery.',
  themeClass: 'theme-starlight',
  wheelSpace: 20,
  pos: STARLIGHT_POS,
  specials: {
    5:  { kind: 'shortcut', to: 8,  icon: '✨', short: 'Fireflies →8', title: 'Firefly Shortcut', text: 'Follow the glowing fireflies right up to space 8!' },
    11: { kind: 'skip',             icon: '🦉', short: 'Sleepy Owl',   title: 'Sleepy Owl Perch', text: 'Hoot-hoot! Say a cozy hoot and rest 1 turn.' },
    15: { kind: 'shortcut', to: 18, icon: '🌙', short: 'Moonbeam →18', title: 'Moonbeam Bridge', text: 'Glide softly across the shimmering Moonbeam Bridge to space 18!' },
    20: { kind: 'wheel',            icon: '🎡', short: 'Wishing Well', title: 'Wishing Star Well', text: 'Make a wish and Spin the Cozy Bonus Wheel!' },
    24: { kind: 'allMove',          icon: '🧺', short: 'Star Picnic',  title: 'Starlight Picnic', text: 'Everyone shares warm cocoa! Every friend moves +1 and gets a Star!' },
    27: { kind: 'bonusStar',        icon: '🔔', short: 'Bakery Bell',  title: 'Gingerbread Bell', text: 'Ding-a-ling! Earn a Treasure Star and draw a bonus card!' },
  },
  renderSvg() {
    const trail = buildTrailPath(this.pos);
    const stones = renderStones(this, {
      startFill: '#FFE49E', startStroke: '#F2AE3D', startText: '#6A4010',
      fills: ['#FFF5DA', '#FFECC4', '#F8E8FF', '#FFF3D1', '#E6EEFF'],
      stroke: '#E8B858', num: '#4D3624',
      specialFill: '#FFE49E', specialStroke: '#FF9E5E', specialNum: '#5E2E0C',
      wheelFill: '#FFD873', wheelStroke: '#FF85A1',
      tagBg: '#272E5A', tagText: '#FFE7A3',
      finishFill: '#FFE2B3', finishStroke: '#F59B56', finishText: '#7D3514',
    });
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900" id="boardSvg">
      <defs>
        <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1D234A"/>
          <stop offset="55%" stop-color="#312B5E"/>
          <stop offset="100%" stop-color="#483973"/>
        </linearGradient>
        <radialGradient id="moonHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFE89E" stop-opacity=".55"/>
          <stop offset="100%" stop-color="#FFE89E" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFD470" stop-opacity=".75"/>
          <stop offset="100%" stop-color="#FFD470" stop-opacity="0"/>
        </radialGradient>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#0B0E24" flood-opacity=".45"/></filter>
      </defs>
      <rect width="1600" height="900" rx="28" fill="url(#nightSky)"/>
      <rect x="16" y="16" width="1568" height="868" rx="22" fill="none" stroke="#8C7BC2" stroke-width="3.5" stroke-dasharray="3 12" stroke-linecap="round" opacity=".55"/>

      <!-- Soft twilight hills -->
      <ellipse cx="320" cy="860" rx="420" ry="120" fill="#2A2754" opacity=".7"/>
      <ellipse cx="1220" cy="850" rx="460" ry="130" fill="#26244E" opacity=".7"/>

      <!-- Glowing Crescent Moon -->
      <g transform="translate(165,120)"><g class="moonGlow">
        <circle cx="0" cy="0" r="88" fill="url(#moonHalo)"/>
        <path d="M 10 -42 A 44 44 0 1 0 38 30 A 35 35 0 1 1 10 -42 Z" fill="#FFF0B0"/>
      </g></g>

      <!-- Shooting Star -->
      <g transform="translate(1190,105)"><g class="shootingStar">
        <line x1="0" y1="0" x2="72" y2="-30" stroke="#FFE89E" stroke-width="3.5" stroke-linecap="round" opacity=".85"/>
        <circle cx="0" cy="0" r="4.5" fill="#FFFDF6"/>
      </g></g>

      <!-- Twinkling background stars -->
      <g fill="#FFE89E">
        <text class="twinkle" x="310" y="95" font-size="20">✦</text>
        <text class="twinkle t2" x="455" y="130" font-size="15">★</text>
        <text class="twinkle t3" x="1080" y="100" font-size="18">✦</text>
        <text class="twinkle" x="1310" y="90" font-size="22">✦</text>
        <text class="twinkle t2" x="1505" y="340" font-size="18">★</text>
        <text class="twinkle t3" x="125" y="420" font-size="19">✦</text>
        <text class="twinkle" x="1485" y="610" font-size="18">✦</text>
        <text class="twinkle t2" x="150" y="640" font-size="16">★</text>
      </g>

      <!-- Floating Paper Sky Lanterns -->
      <g transform="translate(210,270)"><g class="skyLantern">
        <circle cx="0" cy="0" r="44" fill="url(#lanternGlow)"/>
        <rect x="-14" y="-19" width="28" height="34" rx="9" fill="#FFBE6B" stroke="#FFE9A8" stroke-width="2.5"/>
        <rect x="-7" y="13" width="14" height="5" rx="2" fill="#E87A3C"/>
      </g></g>
      <g transform="translate(1455,445)"><g class="skyLantern l2">
        <circle cx="0" cy="0" r="46" fill="url(#lanternGlow)"/>
        <rect x="-15" y="-20" width="30" height="36" rx="10" fill="#FFA69E" stroke="#FFE5B8" stroke-width="2.5"/>
        <rect x="-8" y="14" width="16" height="5" rx="2" fill="#D96B52"/>
      </g></g>
      <g transform="translate(1445,745)"><g class="skyLantern l3">
        <circle cx="0" cy="0" r="42" fill="url(#lanternGlow)"/>
        <rect x="-13" y="-17" width="26" height="31" rx="8" fill="#FFD66B" stroke="#FFF4C2" stroke-width="2.5"/>
        <rect x="-6" y="12" width="12" height="5" rx="2" fill="#D98B2B"/>
      </g></g>

      <!-- Dancing Fireflies -->
      <g transform="translate(1030,720)"><g class="firefly"><circle r="6" fill="#FFE875"/><circle r="18" fill="#FFE875" opacity=".32"/></g></g>
      <g transform="translate(1165,700)"><g class="firefly f2"><circle r="5.5" fill="#FFF099"/><circle r="16" fill="#FFF099" opacity=".3"/></g></g>
      <g transform="translate(360,540)"><g class="firefly f3"><circle r="6" fill="#FFE875"/><circle r="17" fill="#FFE875" opacity=".32"/></g></g>
      <g transform="translate(680,415)"><g class="firefly"><circle r="5.5" fill="#A9E6FF"/><circle r="16" fill="#A9E6FF" opacity=".3"/></g></g>

      <!-- Header -->
      <text x="800" y="64" font-family="Fredoka, sans-serif" font-weight="700" font-size="48" fill="#FFE394" text-anchor="middle">Starlight Lantern Festival</text>
      <text x="800" y="96" font-family="Fredoka, sans-serif" font-weight="600" font-size="19" fill="#D9CEF7" text-anchor="middle">Course 2 · Follow the glowing lanterns to the Gingerbread Bakery</text>

      <!-- Winding golden starlight trail -->
      <path d="${trail}" fill="none" stroke="#6E5CA8" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>
      <path d="${trail}" fill="none" stroke="#FFD97D" stroke-width="4.5" stroke-dasharray="9 12" stroke-linecap="round" opacity=".88"/>

      <!-- Shortcut arcs -->
      ${shortcutArc(this.pos, 5, 8, '#FFE070', '✨', -1)}
      ${shortcutArc(this.pos, 15, 18, '#A9D8FF', '🌙', -1)}

      <!-- Stepping stones -->
      ${stones}
    </svg>`;
  }
};

/* ================= COURSE 3: SUNNY PARK STREAM & BEACH ================= */
const STREAM_POS = [
  [115, 790], // 0 Start
  [275, 790], [440, 790], [605, 790], [770, 790], [935, 790], [1100, 790], // 1..6
  [1270, 735], [1270, 635], [1100, 635], [935, 635], [770, 635], [605, 635], // 7..12
  [440, 635], [275, 585], [275, 480], [440, 480], [605, 480], [770, 480], // 13..18
  [935, 480], [1100, 480], [1270, 430], [1270, 330], [1100, 330], [935, 330], // 19..24
  [770, 330], [580, 330], [375, 268], [585, 190], [855, 190], [1130, 190], // 25..30
  [1435, 195] // 31 Sunny Picnic Blanket Finish
];

const COURSE_STREAM = {
  id: 'stream',
  name: 'Sunny Park Stream & Beach',
  icon: '🏖️',
  finishIcon: '🍉',
  finishName: 'Sunny Picnic Blanket',
  desc: 'Sparkling stream, bobbing leaf boats, crab sandcastles & rainbow stones.',
  themeClass: 'theme-stream',
  wheelSpace: 21,
  pos: STREAM_POS,
  specials: {
    6:  { kind: 'shortcut', to: 10, icon: '🍃', short: 'Leaf Boat →10', title: 'Leaf Boat Rapid', text: 'Whoosh! Your little leaf boat glides smoothly to space 10!' },
    12: { kind: 'skipStar',         icon: '🦀', short: 'Sandcastle',    title: 'Sandcastle Stop', text: 'Build a cozy sandcastle with the friendly crab! Rest 1 turn & earn a Star!' },
    16: { kind: 'shortcut', to: 19, icon: '🦦', short: 'Otter →19',     title: '5-Otter Splash Slide', text: 'Splash, giggle, slide! Ride with the 5 little otters to space 19!' },
    21: { kind: 'wheel',            icon: '🎡', short: 'Seashell Wheel',title: 'Shimmering Seashell Cove', text: 'You found a magical cove! Spin the Cozy Bonus Wheel!' },
    25: { kind: 'rainbow',          icon: '🌈', short: 'Rainbow +2',    title: 'Rainbow Stepping Stones', text: 'Sparkly rainbow hop! Jump forward 2 spaces and earn a Star!' },
    28: { kind: 'picnic',           icon: '🍓', short: 'Share Basket',  title: 'Sharing Basket', text: 'Sweet berries for friends! {p} and {q} both move +1 and earn a Star!' },
  },
  renderSvg() {
    const trail = buildTrailPath(this.pos);
    const stones = renderStones(this, {
      startFill: '#BFEBD0', startStroke: '#50A67C', startText: '#235E42',
      fills: ['#FFFDF6', '#FFF5D6', '#E4F7FF', '#FFEFF5', '#EBF9EE'],
      stroke: '#88C4DC', num: '#3B5466',
      specialFill: '#FFF3C4', specialStroke: '#F0984B', specialNum: '#7A4212',
      wheelFill: '#FFE48E', wheelStroke: '#E87898',
      tagBg: '#FFFDF6', tagText: '#3A586E',
      finishFill: '#FFE3B8', finishStroke: '#EB7B6A', finishText: '#963A2C',
    });
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900" id="boardSvg">
      <defs>
        <linearGradient id="skyBeach" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#D9F3FF"/>
          <stop offset="48%" stop-color="#ECFAFF"/>
          <stop offset="100%" stop-color="#FFF2CC"/>
        </linearGradient>
        <linearGradient id="streamBlue" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#9EE0F7"/>
          <stop offset="50%" stop-color="#7CD1F0"/>
          <stop offset="100%" stop-color="#A6E4FA"/>
        </linearGradient>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#4A7A96" flood-opacity=".2"/></filter>
      </defs>
      <rect width="1600" height="900" rx="28" fill="url(#skyBeach)"/>
      <rect x="16" y="16" width="1568" height="868" rx="22" fill="none" stroke="#9BD3EA" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round"/>

      <!-- Smiling Sun in top-left -->
      <g transform="translate(135,105)">
        <g class="sunSpin" opacity=".45">
          <line x1="0" y1="-64" x2="0" y2="64" stroke="#FFD059" stroke-width="7" stroke-linecap="round"/>
          <line x1="-64" y1="0" x2="64" y2="0" stroke="#FFD059" stroke-width="7" stroke-linecap="round"/>
          <line x1="-45" y1="-45" x2="45" y2="45" stroke="#FFD059" stroke-width="7" stroke-linecap="round"/>
          <line x1="45" y1="-45" x2="-45" y2="45" stroke="#FFD059" stroke-width="7" stroke-linecap="round"/>
        </g>
        <circle r="36" fill="#FFE070" stroke="#F7B83B" stroke-width="4"/>
      </g>

      <!-- Sparkling winding park stream across middle -->
      <path d="M 0 560 Q 340 500 680 555 T 1400 540 L 1600 535 L 1600 695 Q 1240 725 840 685 T 0 705 Z" fill="url(#streamBlue)" opacity=".48"/>
      <g class="waveSlide" opacity=".7" stroke="#FFFFFF" stroke-width="3.5" fill="none" stroke-linecap="round">
        <path d="M 140 600 Q 170 590 200 600 T 260 600"/>
        <path d="M 760 565 Q 790 555 820 565 T 880 565"/>
        <path d="M 1340 600 Q 1370 590 1400 600 T 1460 600"/>
        <path d="M 420 690 Q 450 680 480 690 T 540 690"/>
      </g>

      <!-- Sunny sandy beach cove -->
      <ellipse cx="1430" cy="790" rx="220" ry="95" fill="#FBE5A8" opacity=".8"/>
      <ellipse cx="1420" cy="245" rx="165" ry="62" fill="#D4F0C2" opacity=".75"/>

      <!-- Bobbing Leaf Boats -->
      <g transform="translate(1425,575)"><g class="leafBoat">
        <path d="M -26 4 Q 0 20 28 2 Q 0 -10 -26 4 Z" fill="#77C97E" stroke="#4D9E56" stroke-width="2.5"/>
        <path d="M 0 2 L 0 -18 L 15 -4 Z" fill="#FFFDF6" stroke="#E0A858" stroke-width="2"/>
      </g></g>
      <g transform="translate(160,645)"><g class="leafBoat b2">
        <path d="M -22 3 Q 0 16 24 2 Q 0 -8 -22 3 Z" fill="#8CD47E" stroke="#53A358" stroke-width="2.5"/>
        <path d="M 0 2 L 0 -15 L 13 -3 Z" fill="#FFE8A3" stroke="#E09E46" stroke-width="2"/>
      </g></g>

      <!-- Swaying willow fronds at top-right -->
      <g transform="translate(1525,90)" opacity=".78"><g class="willowSway">
        <path d="M 0 0 Q -20 40 -12 85" fill="none" stroke="#6BBF7A" stroke-width="5" stroke-linecap="round"/>
        <path d="M 10 0 Q -4 45 6 92" fill="none" stroke="#85CF8B" stroke-width="4" stroke-linecap="round"/>
      </g></g>

      <!-- Checkered picnic blanket peek behind Finish -->
      <g transform="translate(1380,152) rotate(-6)" opacity=".7">
        <rect x="0" y="0" width="110" height="80" rx="12" fill="#FF9FA8" stroke="#FFFFFF" stroke-width="4"/>
        <rect x="18" y="0" width="22" height="80" fill="#FFFFFF" opacity=".5"/>
        <rect x="64" y="0" width="22" height="80" fill="#FFFFFF" opacity=".5"/>
        <rect x="0" y="24" width="110" height="22" fill="#FFFFFF" opacity=".45"/>
      </g>

      <!-- Seashells & starfish on beach -->
      <text x="1455" y="785" font-size="28" opacity=".85">🐚</text>
      <text x="1370" y="835" font-size="26" opacity=".85">⭐</text>
      <text x="185" y="395" font-size="26" opacity=".8">🌼</text>

      <!-- Header -->
      <text x="800" y="64" font-family="Fredoka, sans-serif" font-weight="700" font-size="48" fill="#2A7296" text-anchor="middle">Sunny Park Stream &amp; Beach</text>
      <text x="800" y="96" font-family="Fredoka, sans-serif" font-weight="600" font-size="19" fill="#5B7E94" text-anchor="middle">Course 3 · Sail leaf boats &amp; hop rainbow stones to the Sunny Picnic Blanket</text>

      <!-- Winding trail -->
      <path d="${trail}" fill="none" stroke="#FFFDF6" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" opacity=".78"/>
      <path d="${trail}" fill="none" stroke="#6EB5D4" stroke-width="5" stroke-dasharray="10 12" stroke-linecap="round"/>

      <!-- Shortcut arcs -->
      ${shortcutArc(this.pos, 6, 10, '#5BB87B', '🍃', -1)}
      ${shortcutArc(this.pos, 16, 19, '#55A8D4', '🦦', -1)}

      <!-- Sparkles -->
      <text class="twinkle" x="880" y="555" font-size="22" fill="#FFFFFF">✦</text>
      <text class="twinkle t2" x="1310" y="135" font-size="24" fill="#F2B840">✦</text>
      <text class="twinkle t3" x="260" y="155" font-size="20" fill="#F2B840">✦</text>

      <!-- Stepping stones -->
      ${stones}
    </svg>`;
  }
};

window.COURSES = [COURSE_MEADOW, COURSE_STARLIGHT, COURSE_STREAM];
})();
