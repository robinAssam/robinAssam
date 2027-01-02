// Generates the animated SVGs in assets/, as framed cards in one colour theme.
// They look the same on GitHub's light and dark pages.
// Edit the text below, then run: node scripts/build.mjs
import { writeFileSync, mkdirSync } from 'node:fs';

const NAME = 'Ahmed Assam';
const ALIAS = 'Robin';
// Two lines while the legal graph shows, then two while the pitch shows.
const LINES = [
  'Knowledge graphs for Dutch statutory law',
  'Legal search tested on real court judgments',
  'Football analytics on tracking data',
  'Computer vision from match video to pitch map',
];

// How each project works, in four steps. Each step: icon, title, explanation.
const FLOWS = [
  {
    title: 'Article Relationship Model',
    steps: [
      ['text', 'Law text', 'Official Civil Code'],
      ['atoms', 'Atoms', 'One legal meaning each'],
      ['graph', 'Graph', 'Shared labels, references'],
      ['ranked', 'Ranked articles', 'With the reason for each'],
    ],
  },
  {
    title: 'Football Alternative Scenarios',
    steps: [
      ['video', 'Match video', 'One wide camera'],
      ['track', 'Tracking', 'Players and ball'],
      ['pitch', '2D pitch', 'Positions in metres'],
      ['passes', 'Compared passes', 'Safety and worth'],
    ],
  },
];

// "Ink and gold", the default theme of the Article Relationship Model's app.
const THEME = {
  bg: '#0f0e0d', panel: '#1a1816', line: '#3b3731', ink: '#fafaf9', sub: '#aaa69e',
  accent: '#dcb878', ball: '#5f9be0',
};
const FONT = `font-family:'Segoe UI',-apple-system,BlinkMacSystemFont,Helvetica,Arial,sans-serif`;
const SERIF = `font-family:Georgia,'Times New Roman',serif`;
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
<text x="0" y="108" font-size="50" style="${SERIF}" fill="${t.ink}">${NAME}</text>
<text x="2" y="142" font-size="25" fill="${t.accent}">${ALIAS}</text>
${LINES.map((l, i) => `<text class="role r${i}" x="2" y="178" font-size="19" fill="${t.sub}">${l}</text>`).join('\n')}
</svg>\n`;
}

// Each icon is drawn in a 44 by 32 box. f: filled, d: dotted, b: in the second colour.
const ICONS = {
  text: '<path d="M6 2h32v28H6zM12 10h20M12 16h20M12 22h12"/>',
  atoms: '<rect x="2" y="2" width="40" height="7" rx="3.5"/><rect x="2" y="12.5" width="26" height="7" rx="3.5"/><rect x="2" y="23" width="33" height="7" rx="3.5"/>',
  graph: '<path class="d" d="M8 25L22 6L37 22M8 25L37 22"/><circle class="f" cx="22" cy="6" r="5"/><circle class="f" cx="8" cy="25" r="4"/><circle class="f" cx="37" cy="22" r="4"/>',
  ranked: '<path stroke-width="6" d="M2 5H42"/><path stroke-width="6" stroke-opacity=".55" d="M2 16H24"/><path stroke-width="6" stroke-opacity=".3" d="M2 27H15"/>',
  video: '<rect x="2" y="3" width="40" height="26" rx="3"/><path class="f" d="M18 10l10 6l-10 6z"/>',
  track: '<path d="M2 9V2h7M35 2h7v7M42 23v7h-7M9 30H2v-7"/><circle class="f" cx="22" cy="10" r="3.5"/><path d="M15 24c0-10 14-10 14 0"/>',
  pitch: '<path d="M2 2h40v28H2zM22 2v28M2 9h7v14H2M42 9h-7v14h7"/><circle cx="22" cy="16" r="5"/>',
  passes: '<path class="d" d="M8 25L38 27"/><path d="M8 25L32 7"/><circle class="f" cx="8" cy="25" r="4"/><circle class="f" cx="34" cy="6" r="4"/><circle class="b" cx="39" cy="27" r="3"/>',
};

function flows(t) {
  const BW = 186, GAP = (W - 4 * BW) / 3, BH = 118, ROW = 176, LOOP = 8;
  const H = ROW * FLOWS.length - 20;
  const rows = FLOWS.map((f, r) => {
    const y = r * ROW;
    const boxes = f.steps.map(([icon, title, note], i) => {
      const x = i * (BW + GAP);
      const arrow = i ? `<path class="arrow" d="M${x - GAP + 5} ${y + 34 + BH / 2}h${GAP - 11}m-5 -5l5 5l-5 5"/>\n` : '';
      return `${arrow}<rect class="box" style="animation-delay:${i * LOOP / 4}s" x="${x}" y="${y + 34}" width="${BW}" height="${BH}" rx="9"/>
<g class="icon" transform="translate(${x + 16} ${y + 50})">${ICONS[icon]}</g>
<text x="${x + 16}" y="${y + 110}" font-size="18" font-weight="600" fill="${t.ink}">${title}</text>
<text x="${x + 16}" y="${y + 133}" font-size="14" fill="${t.sub}">${note}</text>`;
    });
    return `<text x="0" y="${y + 17}" font-size="20" style="${SERIF}" fill="${t.ink}">${f.title}</text>\n${boxes.join('\n')}`;
  });
  const label = FLOWS.map(f => `${f.title}: ${f.steps.map(([, a, b]) => `${a} (${b})`).join(', then ')}`).join('. ');
  return `<svg xmlns="http://www.w3.org/2000/svg" ${size(H)} role="img" aria-label="${label}.">
<style>
text{${FONT}}
.box{fill:${t.panel};stroke:${t.line};stroke-width:1.5}
.icon{fill:none;stroke:${t.accent};stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.f{fill:${t.accent}}.b{fill:${t.ball};stroke:${t.ball}}.d{stroke-dasharray:1 5}
.arrow{fill:none;stroke:${t.sub};stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
@media (prefers-reduced-motion:no-preference){.box{animation:step ${LOOP}s ease-in-out infinite}}
@keyframes step{0%{stroke:${t.line}}6%,22%{stroke:${t.accent}}32%,100%{stroke:${t.line}}}
</style>
${card(t, H)}
${rows.join('\n')}
</svg>\n`;
}

const dir = new URL('../assets/', import.meta.url);
mkdirSync(dir, { recursive: true });
writeFileSync(new URL('header.svg', dir), header(THEME));
writeFileSync(new URL('how-they-work.svg', dir), flows(THEME));
