import { dedent } from './data/helpers.js';
import { demoCss, baseCss } from './data/demo-css.js';
import { setupSources, versions } from './data/setup-sources.js';
import { SAMPLE_VIDEO } from './data/media-sample.js';

const CDN = 'https://cdn.jsdelivr.net/npm/@nvidia-elements';
const ESM = 'https://esm.sh/@nvidia-elements';
const mediaDir = (tag) => tag.replace('nve-media-', '');
const WATCH = `// Shows live output under an example.
const watch = (stage, selector, events, fn) => {
  const target = stage.querySelector(selector);
  const out = stage.querySelector('[data-out]');
  if (!target || !out) return;
  events.forEach((ev) => target.addEventListener(ev, (e) => { out.textContent = fn(e, target); }));
};`;

const indent = (text, n) => text.split('\n').map((l) => (l ? ' '.repeat(n) + l : l)).join('\n');

// A complete page that runs when saved as .html and opened in a browser (or VS Code Live Server).
export function htmlFile(el, state) {
  const body = dedent(el.render(state, el.id));
  const used = Object.keys(demoCss).filter((k) => new RegExp(`class="[^"]*\\b${k}\\b|<${k}[ >]`).test(body));
  const css = [baseCss, ...used.map((k) => demoCss[k])].join('\n');
  const needsFoundations = /<nve-(scroll-box|virtual-list|draggable-list)/.test(body);
  const mediaTags = [...new Set(body.match(/<nve-media-[a-z-]+/g) || [])].map((t) => mediaDir(t.slice(1)));
  const extra = [
    needsFoundations && `${CDN}/foundations@${versions.foundations}/dist/bundles/index.js`,
    /<nve-code-/.test(body) && `${CDN}/code@${versions.code}/dist/bundles/index.js`,
    /<nve-viewport/.test(body) && `${CDN}/viewport@${versions.viewport}/dist/bundles/index.js`,
    /<nve-monaco-/.test(body) && `${CDN}/monaco@${versions.monaco}/dist/bundles/index.js`,
    /<nve-markdown/.test(body) && `${ESM}/markdown@${versions.markdown}/markdown/define.js`,
    ...mediaTags.map((d) => `${ESM}/media@${versions.media}/${d}/define.js`)
].filter(Boolean).map((u) => `\n  <script type="module" src="${u}"></script>`).join('');
  const setup = el.standalone || setupSources[`${el.group}:${el.id}`];
  const script = setup
    ? `\n  <script type="module">\n${indent(`${/watch\(/.test(setup) ? WATCH + '\n\n' : ''}const stage = document.getElementById('demo');\nconst s = ${JSON.stringify(state)}; // the settings used in this example\n\n(${setup})(stage, s);`, 4)}\n  </script>`
    : '';
  return `<!doctype html>
<html lang="en" nve-theme="light">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${el.name} - NVIDIA Elements example</title>

  <!-- 1. Theme and text styles from NVIDIA Elements (change nve-theme above to "dark" for dark mode) -->
  <link rel="stylesheet" href="${CDN}/themes@${versions.themes}/dist/fonts/inter.css" />
  <link rel="stylesheet" href="${CDN}/themes@${versions.themes}/dist/index.css" />
  <link rel="stylesheet" href="${CDN}/themes@${versions.themes}/dist/dark.css" />
  <link rel="stylesheet" href="${CDN}/themes@${versions.themes}/dist/compact.css" />
  <link rel="stylesheet" href="${CDN}/themes@${versions.themes}/dist/high-contrast.css" />
  <link rel="stylesheet" href="${CDN}/themes@${versions.themes}/dist/reduced-motion.css" />
  <link rel="stylesheet" href="${CDN}/styles@${versions.styles}/dist/typography.css" />
  <link rel="stylesheet" href="${CDN}/styles@${versions.styles}/dist/layout.css" />${/<nve-monaco-/.test(body) ? `\n  <link rel="stylesheet" href="${CDN}/monaco@${versions.monaco}/dist/bundles/index.css" />` : ''}${/nve-markdown/.test(body) ? `\n  <link rel="stylesheet" href="${CDN}/markdown@${versions.markdown}/dist/styles/index.css" />` : ''}

  <!-- 2. All NVIDIA Elements components (registers every nve-* tag) -->
  <script type="module" src="${CDN}/core@${versions.core}/dist/bundles/index.js"></script>${extra}

  <style>
${indent(css, 4)}
  </style>
</head>
<body>
  <div id="demo">
${indent(body, 4)}
  </div>
${script}${setup && /SAMPLE_VIDEO/.test(setup) ? `\n  <!-- A tiny 5 second sample video, so this page has something to play. Use your own video instead: set the src of the video element. -->\n  <script>window.SAMPLE_VIDEO = '${SAMPLE_VIDEO}';</script>` : ''}
</body>
</html>
`;
}

// The short version for a project that already uses npm and a bundler.
export function npmCode(el, state, importLine) {
  return `${importLine}\n\n${dedent(el.render(state, el.id))}`;
}
