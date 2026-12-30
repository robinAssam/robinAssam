// Generates the animated SVGs in assets/, as framed cards in one colour theme.
// They look the same on GitHub's light and dark pages.
// Edit the text and numbers below, then run: node scripts/build.mjs
import { writeFileSync, mkdirSync } from 'node:fs';

const NAME = 'Ahmed Mukhtar';
const ALIAS = 'Robin';
// Two lines while the legal graph shows, then two while the pitch shows.
const LINES = [
  'Knowledge graphs for Dutch statutory law',
  'Legal search tested on real court judgments',
  'Football analytics on event and tracking data',
  'Computer vision from match video to pitch map',
];

// Every bar is a published result: value / total, straight from the repo READMEs.
const RESULTS = [
  {
    title: 'Article Relationship Model',
    note: 'Work in progress: articles split into labelled atoms',
    bars: [{ label: 'Articles annotated', value: 30, total: 87, text: '30 / 87' }],
  },
  {
    title: 'Football Alternative Scenarios',
    note: 'Work in progress: automatic tracking on the first clip, before corrections',
    bars: [
      { label: 'Players within 4 m', value: 99.2, total: 100, text: '99%' },
      { label: 'Ball detected', value: 93, total: 100, text: '93%' },
    ],
  },
  {
    title: 'Match Event Search',
    note: 'Questions answered correctly, out of 31',
    bars: [
      { label: 'LLM parser', value: 30, total: 31, text: '30 / 31' },
      { label: 'Rule-based baseline', value: 19, total: 31, text: '19 / 31', muted: true },
    ],
  },
];

// "Navy and blue", the theme that all three project apps share.
const THEME = {
  bg: '#0b1430', line: '#30427f', track: '#1f2e63', ink: '#eef2ff', sub: '#a5b3dc',
  accent: '#7fa5ff', muted: '#6b7bab', ball: '#f0834f',
};
const FONT = `font-family:'Segoe UI',-apple-system,BlinkMacSystemFont,Helvetica,Arial,sans-serif`;
const W = 840, PAD = 30; // drawing width, and the space between it and the card's edge
const size = H => `viewBox="${-PAD} ${-PAD} ${W + 2 * PAD} ${H + 2 * PAD}" width="${W + 2 * PAD}" height="${H + 2 * PAD}"`;
const card = (t, H) => `<rect x="${1 - PAD}" y="${1 - PAD}" width="${W + 2 * PAD - 2}" height="${H + 2 * PAD - 2}" rx="12" fill="${t.bg}" stroke="${t.line}" stroke-width="1.5"/>`;

function header(t) {
  const H = 250;
  // The same eight nodes form two graphs and move between them.
  // LAW: articles 0, 5 and 7 (6:74, 6:163, 6:162) with some of their atoms, taken from
  // the annotations in article-relationship-model. PITCH: a passing network.
  const LAW = [[530, 62], [500, 204], [572, 162], [651, 118], [724, 162], [645, 62], [796, 204], [762, 62]];
  const PITCH = [[500, 125], [560, 62], [566, 186], [632, 118], [684, 52], [694, 192], [748, 122], [800, 88]];
  const ARTICLES = { 0: 'Art. 6:74', 5: 'Art. 6:163', 7: 'Art. 6:162' };
  // own: article to its atom. shared: atoms with a label in common. pass: pitch only.
  const EDGES = [
    [0, 1, 'own'], [0, 2, 'own'], [5, 3, 'own'], [7, 4, 'own'], [7, 6, 'own'],
    [2, 3, 'shared'], [3, 4, 'shared'], [1, 4, 'shared'],
    [1, 3, 'pass'], [2, 5, 'pass'], [3, 6, 'pass'], [4, 6, 'pass'], [5, 6, 'pass'],
  ];
  // Loop in percent: law until A, pitch from B to C, then back to law at 100.
  const LOOP = 26, A = 42, B = 50, C = 92;
  const two = (law, pitch) => `0%,${A}%{${law}}${B}%,${C}%{${pitch}}100%{${law}}`;
  const at = ([x, y]) => `transform:translate(${x}px,${y}px)`;
  // A unit diagonal stretched between two nodes stays attached to both while they move.
  const span = (P, a, b) => `${at(P[a])} scale(${P[b][0] - P[a][0]},${P[b][1] - P[a][1]})`;
  const walk = (P, route, from, to) => route.map((n, i) => {
    const step = (to - from) / (route.length - 1), k = from + i * step;
    const hold = i === route.length - 1 ? '' : `,${(k + step * 0.35).toFixed(1)}%`;
    return `${k.toFixed(1)}%${hold}{${at(P[n])}}`;
  }).join('');
  const half = A / 2;
  const slots = [[0, half], [half, A], [B - 1, B + half], [B + half, C]];
  const line = ([from, to], i) => i === 0
    ? `0%,${to - 2}%{opacity:1}${to}%,97%{opacity:0}100%{opacity:1}`
    : `0%,${from}%{opacity:0}${from + 2}%,${to - 2}%{opacity:1}${to}%,100%{opacity:0}`;
  const style = { own: 'stroke-opacity:.6;stroke-dasharray:4 0', shared: 'stroke-opacity:.9;stroke-dasharray:2 4', pass: 'stroke-opacity:0;stroke-dasharray:4 0' };
  const inPitch = 'stroke-opacity:.5;stroke-dasharray:4 0';
  const node = (P, i, k) => `${at(P[i])} scale(${k})`;
  const scale = i => (i in ARTICLES ? 1.5 : 1);
  return `<svg xmlns="http://www.w3.org/2000/svg" ${size(H)} role="img" aria-label="${NAME} (${ALIAS}). ${LINES.join('. ')}.">
<style>
text{${FONT}}
.role,.pitch{opacity:0}.r0{opacity:1}
.edge{fill:none;stroke:${t.accent};stroke-width:1.5px;vector-effect:non-scaling-stroke}
${EDGES.map(([a, b, k], i) => `.e${i}{${span(LAW, a, b)};${style[k]}}`).join('\n')}
${LAW.map((_, i) => `.n${i}{${node(LAW, i, scale(i))}}`).join('\n')}
.ball{${at(LAW[7])}}
@media (prefers-reduced-motion:no-preference){
.role,.pitch,.law,.edge,.node,.ball{animation-duration:${LOOP}s;animation-iteration-count:infinite;animation-timing-function:ease-in-out}
.pitch{animation-name:pitch}.law{animation-name:law}.ball{animation-name:ball}
${LINES.map((_, i) => `.r${i}{animation-name:r${i}}`).join('')}
${EDGES.map((_, i) => `.e${i}{animation-name:e${i}}`).join('')}
${LAW.map((_, i) => `.n${i}{animation-name:n${i}}`).join('')}
}
@keyframes pitch{${two('opacity:0', 'opacity:1')}}
@keyframes law{0%,${A - 1}%{opacity:1}${A + 3}%,97%{opacity:0}100%{opacity:1}}
${slots.map((s, i) => `@keyframes r${i}{${line(s, i)}}`).join('\n')}
${EDGES.map(([a, b, k], i) => `@keyframes e${i}{${two(`${span(LAW, a, b)};${style[k]}`, `${span(PITCH, a, b)};${inPitch}`)}}`).join('\n')}
${LAW.map((_, i) => `@keyframes n${i}{${two(node(LAW, i, scale(i)), node(PITCH, i, 1))}}`).join('\n')}
@keyframes ball{${walk(LAW, [7, 4, 3, 2, 0], 0, A)}${walk(PITCH, [0, 2, 3, 1, 4, 6, 7], B, C)}100%{${at(LAW[7])}}}
</style>
${card(t, H)}
<g class="pitch" fill="none" stroke="${t.line}" stroke-width="1.5">
<rect x="470" y="16" width="354" height="218"/><path d="M647 16V234"/><circle cx="647" cy="125" r="32"/>
<path d="M470 66h54v118h-54M824 66h-54v118h54"/>
</g>
${EDGES.map((_, i) => `<path class="edge e${i}" d="M0 0L1 1"/>`).join('\n')}
${LAW.map((_, i) => `<circle class="node n${i}" r="7" fill="${t.accent}" stroke="${t.bg}" stroke-width="2.5"/>`).join('\n')}
<circle class="ball" r="5" fill="${t.ball}" stroke="${t.bg}" stroke-width="1.5"/>
<g class="law" text-anchor="middle">
${Object.entries(ARTICLES).map(([i, l]) => `<text x="${LAW[i][0]}" y="${LAW[i][1] - 24}" font-size="17" font-weight="600" fill="${t.ink}">${l}</text>`).join('\n')}
<text x="651" y="152" font-size="15" fill="${t.sub}">damage</text>
<text x="651" y="202" font-size="15" fill="${t.sub}">attribution</text>
</g>
<text x="0" y="108" font-size="50" font-weight="600" letter-spacing="-1" fill="${t.ink}">${NAME}</text>
<text x="2" y="142" font-size="25" fill="${t.accent}">${ALIAS}</text>
${LINES.map((l, i) => `<text class="role r${i}" x="2" y="178" font-size="19" fill="${t.sub}">${l}</text>`).join('\n')}
</svg>\n`;
}

function results(t) {
  const X = 200, BW = 530;
  let y = 24, i = 0, out = '';
  RESULTS.forEach((g, gi) => {
    if (gi) { out += `<path d="M0 ${y - 4}H${W}" stroke="${t.line}"/>\n`; y += 30; }
    out += `<text x="0" y="${y}" font-size="19" font-weight="600" fill="${t.ink}">${g.title}</text>\n`;
    out += `<text x="0" y="${y + 24}" font-size="16" fill="${t.sub}">${g.note}</text>\n`;
    y += 56;
    for (const b of g.bars) {
      const w = (BW * b.value / b.total).toFixed(1), c = b.muted ? t.muted : t.accent;
      out += `<text x="0" y="${y + 5}" font-size="16" fill="${t.ink}">${b.label}</text>
<rect x="${X}" y="${y - 6}" width="${BW}" height="12" rx="3" fill="${t.track}"/>
<rect class="bar" style="animation-delay:${(0.2 + i++ * 0.15).toFixed(2)}s" x="${X}" y="${y - 6}" width="${w}" height="12" rx="3" fill="${c}"/>
<text x="${W}" y="${y + 6}" font-size="17" font-weight="600" text-anchor="end" fill="${t.ink}">${b.text}</text>\n`;
      y += 32;
    }
    y += 6;
  });
  const H = y - 12;
  const label = RESULTS.map(g => `${g.title}, ${g.note}: ${g.bars.map(b => `${b.label} ${b.text}`).join(', ')}`).join('. ');
  return `<svg xmlns="http://www.w3.org/2000/svg" ${size(H)} role="img" aria-label="${label}">
<style>
text{${FONT}}
.bar{transform-box:fill-box;transform-origin:left}
@media (prefers-reduced-motion:no-preference){.bar{animation:fill 1.4s cubic-bezier(.2,.7,.2,1) both}}
@keyframes fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}
</style>
${card(t, H)}
${out}</svg>\n`;
}

const dir = new URL('../assets/', import.meta.url);
mkdirSync(dir, { recursive: true });
writeFileSync(new URL('header.svg', dir), header(THEME));
writeFileSync(new URL('results.svg', dir), results(THEME));
