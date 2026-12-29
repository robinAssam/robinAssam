// Generates the animated SVGs in assets/, one light and one dark version each.
// Edit the text and numbers below, then run: node scripts/build.mjs
import { writeFileSync, mkdirSync } from 'node:fs';

const NAME = 'Robin Assam';
const LINES = [
  'Knowledge graphs for law and football',
  'Football analytics on event and tracking data',
  'Search systems measured against real test sets',
];

// Every bar is a published result: value / total, straight from the repo READMEs.
const RESULTS = [
  {
    title: 'Match Event Search',
    note: 'Questions answered correctly, out of 31',
    bars: [
      { label: 'LLM parser', value: 30, total: 31, text: '30 / 31' },
      { label: 'Rule-based baseline', value: 19, total: 31, text: '19 / 31', muted: true },
    ],
  },
  {
    title: 'Spearman Pitch Control',
    note: 'Passes that arrived, by control the model gave the passing team (one match)',
    bars: [
      { label: 'Control 0.8 or more', value: 99, total: 100, text: '99%' },
      { label: 'Control 0.4 to 0.6', value: 61, total: 100, text: '61%', muted: true },
    ],
  },
  {
    title: 'Article Relationship Model',
    note: 'Work in progress: articles split into labelled atoms',
    bars: [{ label: 'Articles annotated', value: 30, total: 87, text: '30 / 87' }],
  },
];

const THEMES = {
  light: { ink: '#1f2328', sub: '#59636e', line: '#d1d9e0', track: '#e6eaef', accent: '#1f5fa8', muted: '#8b98a7', ball: '#d1661a', bg: '#ffffff' },
  dark: { ink: '#f0f6fc', sub: '#9198a1', line: '#30363d', track: '#21262d', accent: '#5b9be6', muted: '#6b7785', ball: '#f0883e', bg: '#0d1117' },
};
const FONT = `font-family:'Segoe UI',-apple-system,BlinkMacSystemFont,Helvetica,Arial,sans-serif`;
const W = 840;

function header(t) {
  const H = 250;
  // A passing network on a pitch: the ball follows the ROUTE, node to node.
  const N = [[500, 125], [560, 62], [566, 186], [632, 118], [684, 52], [694, 192], [748, 122], [800, 88]];
  const E = [[0, 1], [0, 2], [1, 3], [2, 3], [1, 4], [2, 5], [3, 4], [3, 5], [3, 6], [4, 6], [5, 6], [6, 7], [4, 7]];
  const ROUTE = [0, 2, 3, 1, 4, 6, 7];
  const slot = 90 / (ROUTE.length - 1);
  const move = ROUTE.map((n, i) => {
    const at = (i * slot).toFixed(1), hold = Math.min(i * slot + 5, 100).toFixed(1);
    return `${at}%,${hold}%{transform:translate(${N[n][0]}px,${N[n][1]}px)}`;
  }).join('');
  const last = N[ROUTE.at(-1)];
  const n = LINES.length, on = 100 / n;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${NAME}. ${LINES.join('. ')}.">
<style>
text{${FONT}}
.role{opacity:0}.role.r0{opacity:1}
.edge{stroke:${t.accent};stroke-opacity:.45;stroke-width:1.5}
.ball{transform:translate(${last[0]}px,${last[1]}px)}
@media (prefers-reduced-motion:no-preference){
.role{animation:role ${n * 4}s infinite both}
${LINES.map((_, i) => `.r${i}{animation-delay:${i * 4}s}`).join('')}
.role.r0{opacity:0}
.edge{stroke-dasharray:1;animation:draw 1.2s ease-out both}
.ball{animation:pass 9s ease-in-out infinite}
}
@keyframes role{0%{opacity:0}3%{opacity:1}${(on - 3).toFixed(1)}%{opacity:1}${on.toFixed(1)}%{opacity:0}100%{opacity:0}}
@keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes pass{${move}100%{transform:translate(${last[0]}px,${last[1]}px)}}
</style>
<g fill="none" stroke="${t.line}" stroke-width="1.5">
<rect x="470" y="16" width="354" height="218"/><path d="M647 16V234"/><circle cx="647" cy="125" r="32"/>
<path d="M470 66h54v118h-54M824 66h-54v118h54"/>
</g>
${E.map(([a, b], i) => `<path class="edge" pathLength="1" style="animation-delay:${(i * 0.08).toFixed(2)}s" d="M${N[a]}L${N[b]}"/>`).join('\n')}
${N.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${t.accent}" stroke="${t.bg}" stroke-width="2.5"/>`).join('\n')}
<circle class="ball" r="5" fill="${t.ball}" stroke="${t.bg}" stroke-width="1.5"/>
<text x="0" y="122" font-size="50" font-weight="600" letter-spacing="-1" fill="${t.ink}">${NAME}</text>
${LINES.map((l, i) => `<text class="role r${i}" x="2" y="160" font-size="19" fill="${t.sub}">${l}</text>`).join('\n')}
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
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${label}">
<style>
text{${FONT}}
.bar{transform-box:fill-box;transform-origin:left}
@media (prefers-reduced-motion:no-preference){.bar{animation:fill 1.4s cubic-bezier(.2,.7,.2,1) both}}
@keyframes fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}
</style>
${out}</svg>\n`;
}

const dir = new URL('../assets/', import.meta.url);
mkdirSync(dir, { recursive: true });
for (const [name, t] of Object.entries(THEMES)) {
  writeFileSync(new URL(`header-${name}.svg`, dir), header(t));
  writeFileSync(new URL(`results-${name}.svg`, dir), results(t));
}
