// Generates README.md + animated SVGs. Edit the palette or copy below, then: node build.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
mkdirSync(join(root, 'assets'), { recursive: true });

const C = {
  bg: '#0C0D0B', panel: '#141612', chip: '#1C1F1A', line: '#2B3311',
  text: '#EEF0E6', mute: '#A8AD9E', lime: '#C8F63C', coral: '#FF8F5E', sky: '#7DD3FC',
};
const SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";
const MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,monospace";
const W = 1000;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const text = (x, y, s, { size = 20, fill = C.text, weight = 400, font = SANS, extra = '' } = {}) =>
  `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${extra}>${esc(s)}</text>`;

function svg(name, h, title, body, css = '', w = W) {
  writeFileSync(join(root, 'assets', `${name}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">
<title>${esc(title)}</title>
<style>
.rise{animation:rise .7s cubic-bezier(.2,.7,.2,1) both}
.pulse{animation:pulse 2s ease-in-out infinite}
@keyframes rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes pulse{50%{opacity:.25}}
${css}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
${body}
</svg>
`);
}

// Card background with a light that travels around the border.
const card = (h, w = W, accent = C.lime, dur = 8) => `
<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="20" fill="${C.panel}" stroke="${C.line}" stroke-width="2"/>
<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="20" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" pathLength="100" stroke-dasharray="12 88">
  <animate attributeName="stroke-dashoffset" from="100" to="0" dur="${dur}s" repeatCount="indefinite"/>
</rect>`;

const heading = (label, accent = C.lime) =>
  `<rect x="40" y="34" width="6" height="28" rx="3" fill="${accent}"/>${text(60, 57, label, { size: 26, weight: 700 })}`;

// Monospace chips laid out left to right.
function chips(labels, x, y, { delay = 0, color = C.text, size = 17 } = {}) {
  let cx = x;
  return labels.map((label, i) => {
    const w = Math.round(label.length * size * 0.6 + 28);
    const out = `<g class="rise" style="animation-delay:${(delay + i * 0.08).toFixed(2)}s"><rect x="${cx}" y="${y}" width="${w}" height="36" rx="18" fill="${C.chip}" stroke="${C.line}"/>${text(cx + w / 2, y + 24, label, { size, font: MONO, fill: color, extra: 'text-anchor="middle"' })}</g>`;
    cx += w + 10;
    return out;
  }).join('');
}

/* ---------- Hero ---------- */
{
  const roles = ['AI & Automation Engineer', 'Python Developer', 'Backend Systems Builder'];
  const size = 26, ch = size * 0.6, dur = roles.length * 4;
  const typed = roles.map((r, i) => {
    const w = r.length * ch, a = i / roles.length, seg = 1 / roles.length;
    const t = [0, a, a + seg * 0.45, a + seg * 0.85, a + seg * 0.98, 1].map((n) => n.toFixed(4));
    if (i === 0) t[1] = '0.0001';
    const anim = (attr, vals) => `<animate attributeName="${attr}" values="${vals.join(';')}" keyTimes="${t.join(';')}" dur="${dur}s" repeatCount="indefinite"/>`;
    return `<clipPath id="t${i}"><rect x="64" y="200" height="44" width="0">${anim('width', [0, 0, w + 2, w + 2, 0, 0])}</rect></clipPath>
<g clip-path="url(#t${i})">${text(64, 230, r, { size, font: MONO, fill: C.lime, extra: `textLength="${w}" lengthAdjust="spacingAndGlyphs"` })}</g>
<rect y="207" width="3" height="28" fill="${C.lime}" opacity="0">${anim('x', [64, 64, 68 + w, 68 + w, 64, 64])}<animate attributeName="opacity" values="0;1;0;0" keyTimes="0;${t[1]};${t[4]};1" calcMode="discrete" dur="${dur}s" repeatCount="indefinite"/></rect>`;
  }).join('\n');

  svg('hero', 360, 'Deekshith H Gatty. Software Engineer: AI and automation, Python, backend systems.', `
<defs>
  <clipPath id="frame"><rect width="${W}" height="360" rx="24"/></clipPath>
  <radialGradient id="g1"><stop offset="0" stop-color="${C.lime}" stop-opacity=".35"/><stop offset="1" stop-color="${C.lime}" stop-opacity="0"/></radialGradient>
  <radialGradient id="g2"><stop offset="0" stop-color="${C.coral}" stop-opacity=".38"/><stop offset="1" stop-color="${C.coral}" stop-opacity="0"/></radialGradient>
  <linearGradient id="name" gradientUnits="userSpaceOnUse" x1="0" x2="500" spreadMethod="reflect">
    <stop offset="0" stop-color="${C.text}"/><stop offset=".55" stop-color="${C.lime}"/><stop offset="1" stop-color="${C.coral}"/>
    <animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="1000 0" dur="7s" repeatCount="indefinite"/>
  </linearGradient>
  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="${C.text}" stroke-opacity=".06"/></pattern>
</defs>
<g clip-path="url(#frame)">
  <rect width="${W}" height="360" fill="${C.bg}"/>
  <rect class="grid" y="-40" width="${W}" height="440" fill="url(#grid)"/>
  <circle class="orb1" cx="820" cy="90" r="260" fill="url(#g1)"/>
  <circle class="orb2" cx="700" cy="330" r="220" fill="url(#g2)"/>
  <g fill="none" stroke="${C.lime}" stroke-opacity=".45">
    <ellipse cx="830" cy="180" rx="120" ry="46" transform="rotate(-25 830 180)"/>
    <ellipse cx="830" cy="180" rx="120" ry="46" transform="rotate(35 830 180)"/>
  </g>
  <circle cx="830" cy="180" r="26" fill="${C.lime}"/>
  <circle class="ring" cx="830" cy="180" r="26" fill="none" stroke="${C.lime}" stroke-width="2"/>
  <circle r="8" fill="${C.coral}"><animateMotion dur="6s" repeatCount="indefinite" path="M721 231C693 172 732 119 830 121S967 188 939 129 828 134 721 231Z"/></circle>
  <circle r="6" fill="${C.sky}"><animateMotion dur="9s" repeatCount="indefinite" path="M732 111a120 46 35 1 0 196 138a120 46 35 1 0 -196 -138Z"/></circle>
</g>
<g class="rise"><circle class="pulse" cx="70" cy="62" r="6" fill="${C.lime}"/>${text(88, 68, 'Open to AI, Backend & Automation roles', { size: 18, fill: C.mute, font: MONO })}</g>
<g class="rise" style="animation-delay:.15s">${text(60, 162, 'Deekshith H Gatty', { size: 62, weight: 800, extra: 'fill="url(#name)" letter-spacing="-1"' }).replace(`fill="${C.text}" `, '')}</g>
${typed}
<g class="rise" style="animation-delay:.4s">${text(64, 296, 'I turn repetitive processes into reliable software.', { size: 21, fill: C.mute })}</g>
`, `.grid{animation:drift 6s linear infinite}@keyframes drift{to{transform:translateY(40px)}}
.orb1{animation:float 9s ease-in-out infinite alternate}.orb2{animation:float 7s ease-in-out infinite alternate-reverse}
@keyframes float{to{transform:translate(-60px,30px)}}
.ring{transform-origin:830px 180px;animation:ring 2.4s ease-out infinite}@keyframes ring{to{transform:scale(2.4);opacity:0}}`);
}

/* ---------- About ---------- */
{
  const rows = [
    ['role', 'Software Engineer @ MicroDegree'],
    ['focus', 'Generative AI, LLM apps, AI agents, automation'],
    ['builds', 'Python automation and backend systems'],
    ['works with', 'APIs, databases, browser & workflow automation'],
    ['runs on', 'AWS, DigitalOcean, Docker, Linux'],
    ['enjoys', 'Debugging production, building reliable AI'],
    ['open to', 'AI Engineering, Backend, Automation Systems'],
  ];
  svg('about', 390, 'About me: ' + rows.map((r) => r.join(': ')).join('. '), `
${card(390)}
<circle cx="40" cy="34" r="7" fill="${C.coral}"/><circle cx="64" cy="34" r="7" fill="#F5C542"/><circle cx="88" cy="34" r="7" fill="${C.lime}"/>
${text(120, 40, '~/about-me', { size: 17, fill: C.mute, font: MONO })}
<path d="M2 62H998" stroke="${C.line}" stroke-width="2"/>
${rows.map(([k, v], i) => `<g class="rise" style="animation-delay:${(0.2 + i * 0.18).toFixed(2)}s">${text(44, 108 + i * 40, k, { size: 19, font: MONO, fill: C.lime })}${text(220, 108 + i * 40, v, { size: 19, font: MONO })}</g>`).join('')}
<rect class="pulse" x="44" y="362" width="11" height="3" fill="${C.lime}"/>
`);
}

/* ---------- Tech stack ---------- */
{
  const groups = [
    ['Languages', C.lime, ['Python', 'JavaScript', 'TypeScript']],
    ['AI & GenAI', C.coral, ['Generative AI', 'LLM Apps', 'OpenAI APIs', 'Prompt Engineering']],
    ['Backend & Data', C.sky, ['APIs', 'Supabase', 'Backend Automation']],
    ['Automation', C.lime, ['Playwright', 'Browser Automation', 'Workflow Automation']],
    ['Cloud & DevOps', C.coral, ['AWS', 'DigitalOcean', 'Docker', 'Linux']],
    ['Tools', C.sky, ['Git', 'GitHub', 'Streamlit']],
  ];
  svg('stack', 420, 'Tech stack. ' + groups.map(([g, , l]) => `${g}: ${l.join(', ')}`).join('. '), `
${card(420, W, C.coral, 10)}${heading('Tech Stack', C.coral)}
${groups.map(([g, color, list], i) => `${text(44, 119 + i * 52, g, { size: 18, weight: 600, fill: color })}${chips(list, 225, 95 + i * 52, { delay: i * 0.15 })}`).join('')}
`);
}

/* ---------- Experience ---------- */
const experienceIntro = 'Developed and maintained web-based platforms and digital experiences supporting learners and internal operations.';
const experiencePoints = [
  'Worked on website interfaces and platform improvements with attention to usability, content organization, and user experience.',
  'Built and updated websites including resources.microdegree.work, portal.microdegree.work',
  'Used Claude and ChatGPT to assist with UI ideas, content structuring, design exploration, and development workflows.',
  'Collaborated with developers and internal teams to implement website changes based on functional and user requirements.',
  'Developed Python-based automation workflows supporting platform operations and communication processes.',
  'Worked with Supabase for database management, data validation, and backend integrations.',
  'Assisted with testing and deployment of web and browser automation solutions using Playwright.',
  'Validated AI-generated content and workflows to improve consistency and user experience.',
  'Troubleshot production issues across cloud-hosted applications and supported reliable platform operations.',
];
{
  const wrap = (str, max) => str.split(' ').reduce((lines, word) => {
    const last = lines.length - 1;
    if (lines[last] && (lines[last] + ' ' + word).length <= max) lines[last] += ' ' + word;
    else lines.push(word);
    return lines;
  }, []);
  const intro = wrap(experienceIntro, 88);
  const top = 166 + intro.length * 28;
  let y = top;
  const items = experiencePoints.map((p, i) => {
    const lines = wrap(p, 86);
    const out = `<g class="rise" style="animation-delay:${(0.2 + i * 0.12).toFixed(2)}s"><circle cx="52" cy="${y - 6}" r="6" fill="${C.panel}" stroke="${C.lime}" stroke-width="2"/>${lines.map((l, j) => text(78, y + j * 26, l, { size: 19, fill: C.mute })).join('')}</g>`;
    y += lines.length * 26 + 14;
    return out;
  }).join('');
  const h = y + 14;
  const path = `M52 ${top - 16}V${h - 34}`;
  svg('experience', h, `Experience: Software Engineer at MicroDegree, March 2025 to present, Mangaluru, India. ${experienceIntro} ${experiencePoints.join(' ')}`, `
${card(h, W, C.lime, 12)}${heading('Experience')}
${text(44, 108, 'Software Engineer · MicroDegree', { size: 23, weight: 700 })}
${text(956, 108, 'Mar 2025 – Present · Mangaluru, India', { size: 17, font: MONO, fill: C.lime, extra: 'text-anchor="end"' })}
${intro.map((l, i) => text(44, 144 + i * 28, l, { size: 19 })).join('')}
<path d="${path}" stroke="${C.line}" stroke-width="2"/>
<circle r="5" fill="${C.coral}"><animateMotion dur="5s" repeatCount="indefinite" path="${path}"/></circle>
${items}
`);
}

/* ---------- Projects ---------- */
const projects = [
  ['project-summarizer', 'Smart Text Summarizer', C.lime,
    'AI-powered text summarization app with prompt engineering and response quality tuning.',
    'LLM processing · OpenAI API integration · Streamlit interface',
    ['Python', 'Streamlit', 'OpenAI API', 'Generative AI']],
  ['project-agriculture', 'Smart Agriculture System (IoT)', C.coral,
    'IoT system that monitors soil and environmental conditions.',
    'Sensor data collection · Accuracy validation · System behavior testing',
    ['IoT', 'Sensors', 'Data Validation']],
  ['project-workflows', 'AI & Automation Workflows', C.sky,
    'Professional work across Python automation, backend integrations and AI workflows.',
    'Browser automation · Cloud-hosted systems',
    ['Python', 'Playwright', 'Supabase', 'AWS SES', 'Docker', 'DigitalOcean', 'APIs']],
];
projects.forEach(([file, title, accent, desc, feats, tech], i) => {
  svg(file, 220, `${title}. ${desc} ${feats}. Built with ${tech.join(', ')}.`, `
<clipPath id="c"><rect width="${W}" height="220" rx="20"/></clipPath>
${card(220, W, accent, 7 + i)}
<linearGradient id="s"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".07"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<g clip-path="url(#c)"><rect class="shine" x="-300" width="220" height="220" fill="url(#s)"/></g>
${text(44, 62, title, { size: 28, weight: 700, fill: accent })}
<text class="nudge" x="956" y="62" font-family="${SANS}" font-size="30" fill="${accent}" text-anchor="end">→</text>
${text(44, 102, desc, { size: 20 })}
${text(44, 134, feats, { size: 18, fill: C.mute })}
${chips(tech, 44, 158, { delay: 0.2, size: 16 })}
`, `.shine{animation:shine ${5 + i}s ease-in-out infinite}@keyframes shine{0%,35%{transform:translateX(0) skewX(-20deg)}80%,100%{transform:translateX(1500px) skewX(-20deg)}}
.nudge{animation:nudge 1.6s ease-in-out infinite}@keyframes nudge{50%{transform:translateX(-10px)}}`);
});

/* ---------- Pipeline + learning ---------- */
{
  const steps = ['AI Apps', 'LLM Workflows', 'Python', 'Integrations', 'Cloud', 'Reliable'];
  const learning = [
    ['Advanced Generative AI', 'LLM App Development', 'AI Agents & Workflows', 'RAG Systems'],
    ['Backend Architecture', 'Cloud Tech', 'Automation Systems', 'AI Dev Tools'],
  ];
  const x = (i) => 40 + i * 156;
  svg('pipeline', 370, `What I like building: ${steps.join(', then ')}. Currently learning: ${learning.flat().join(', ')}.`, `
${card(370, W, C.sky, 9)}${heading('What I Like Building', C.sky)}
<path d="M110 120H890" stroke="${C.line}" stroke-width="3"/>
<path class="flow" d="M110 120H890" stroke="${C.lime}" stroke-width="3" stroke-dasharray="8 14"/>
${steps.map((s, i) => `<g class="node" style="animation-delay:${i * 0.5}s"><rect x="${x(i)}" y="94" width="140" height="52" rx="14" fill="${C.chip}" stroke="${C.lime}"/>${text(x(i) + 70, 126, s, { size: 17, weight: 600, extra: 'text-anchor="middle"' })}</g>`).join('')}
${text(44, 215, 'Currently Learning', { size: 22, weight: 700, fill: C.coral })}
${chips(learning[0], 44, 244, { delay: 0.3 })}
${chips(learning[1], 44, 296, { delay: 0.6 })}
`, `.flow{animation:flow 1s linear infinite}@keyframes flow{to{stroke-dashoffset:-22}}
.node{animation:hop 3s ease-in-out infinite}@keyframes hop{8%{transform:translateY(-8px)}16%{transform:none}}`);
}

/* ---------- Buttons + footer ---------- */
for (const [file, label, fill, ink] of [
  ['btn-repos', 'Explore my repos  →', C.lime, C.bg],
  ['btn-linkedin', 'Connect on LinkedIn  →', C.coral, C.bg],
]) {
  svg(file, 64, label, `
<clipPath id="c"><rect width="300" height="64" rx="32"/></clipPath>
<g clip-path="url(#c)"><rect width="300" height="64" fill="${fill}"/><rect class="shine" x="-90" width="50" height="64" fill="#fff" opacity=".45"/></g>
${text(150, 39, label, { size: 19, weight: 700, fill: ink, extra: 'text-anchor="middle" xml:space="preserve"' })}
`, `.shine{animation:shine 3s ease-in-out infinite}@keyframes shine{0%,40%{transform:translateX(0) skewX(-20deg)}100%{transform:translateX(480px) skewX(-20deg)}}`, 300);
}

{
  const wave = (y, a) => `M0 ${y}` + Array.from({ length: 8 }, () => `q125 ${-a} 250 0t250 0`).join('');
  svg('footer', 160, 'Build useful things. Automate what can be automated. Keep learning.', `
<clipPath id="c"><rect width="${W}" height="160" rx="20"/></clipPath>
<g clip-path="url(#c)"><rect width="${W}" height="160" fill="${C.bg}"/>
<path class="w1" d="${wave(125, 30)}V160H0Z" fill="${C.lime}" opacity=".2"/>
<path class="w2" d="${wave(138, 24)}V160H0Z" fill="${C.coral}" opacity=".3"/></g>
${text(500, 62, 'Build useful things. Automate what can be automated.', { size: 24, weight: 700, extra: 'text-anchor="middle"' })}
${text(500, 98, 'Keep learning.', { size: 24, weight: 700, fill: C.lime, extra: 'text-anchor="middle"' })}
`, `.w1{animation:wave 9s linear infinite}.w2{animation:wave 6s linear infinite}@keyframes wave{to{transform:translateX(-500px)}}`);
}

/* ---------- README ---------- */
const img = (name, alt, width = '100%') => `<img src="./assets/${name}.svg" width="${width}" alt="${esc(alt)}" />`;
const repos = 'https://github.com/Deekshith216?tab=repositories';

writeFileSync(join(root, 'README.md'), `<div align="center">

${img('hero', 'Deekshith H Gatty, Software Engineer: AI and automation, Python, backend systems')}

<a href="${repos}">${img('btn-repos', 'Explore my repositories', '240')}</a>
<a href="https://linkedin.com/in/deekshith-h-gatty-807477205">${img('btn-linkedin', 'Connect on LinkedIn', '240')}</a>

${img('about', 'About me: Software Engineer at MicroDegree, focused on Generative AI, automation and backend systems')}

${img('stack', 'Tech stack: Python, JavaScript, TypeScript, Generative AI, Supabase, Playwright, AWS, DigitalOcean, Docker, Linux and more')}

${img('experience', 'Experience: Software Engineer at MicroDegree, March 2025 to present')}

## Featured Projects

${projects.map(([file, title]) => `<a href="${repos}">${img(file, title)}</a>`).join('\n\n')}

${img('pipeline', 'What I like building and what I am currently learning')}

${img('footer', 'Build useful things. Automate what can be automated. Keep learning.')}

</div>

<details>
<summary><b>📄 Text version</b></summary>

### Deekshith H Gatty
Software Engineer at **MicroDegree** (March 2025 – Present, Mangaluru, India).

${experienceIntro}

${experiencePoints.map((p) => '- ' + p).join('\n')}

Open to opportunities in AI Engineering, Backend Development and Automation Systems Engineering.

**Stack:** Python, JavaScript, TypeScript, Generative AI, LLM applications, OpenAI APIs, Prompt Engineering, APIs, Supabase, Playwright, AWS (SES), DigitalOcean, Docker, Linux, Git, GitHub, Streamlit, Listmonk.

**Projects:**
${projects.map(([, title, , desc]) => `- **${title}**: ${desc}`).join('\n')}

**Currently learning:** Advanced Generative AI, LLM application development, AI agents, RAG systems, backend architecture, cloud technologies, automation systems, AI developer tools.

</details>
`);
console.log('Built README.md and assets/');
