import { at, opt, esc, ctl, outLine } from './helpers.js';
import { iconNames } from './icon-names.js';
import { I18nService } from '@nvidia-elements/foundations/i18n';

const english = { dragAndDrop: 'drag & drop', or: 'or', browseFiles: 'browse files', maxFileSize: 'max file size', files: 'files' };
export const resetI18n = () => I18nService.update({ ...english });

const TYPO = "@import '@nvidia-elements/styles/typography.css';";
const LAYOUT = "@import '@nvidia-elements/styles/layout.css';";
const THEME = "@import '@nvidia-elements/themes/index.css';";
const box = (n, h) => `<span class="demo-box" style="${h ? `height:${h}px` : ''}">${n}</span>`;
const swatch = (token, label) => `<div class="sw"><span style="background:var(${token})"></span><code>${esc(label || token.replace('--nve-', ''))}</code></div>`;
const hues = ['blue-cobalt', 'blue-indigo', 'blue-sky', 'brand-green', 'gray-denim', 'gray-slate', 'green-grass', 'green-jade', 'green-mint', 'lime-pear', 'orange-pumpkin', 'pink-magenta', 'pink-rose', 'purple-lavender', 'purple-plum', 'purple-violet', 'red-cardinal', 'red-tomato', 'teal-cyan', 'teal-seafoam', 'yellow-amber', 'yellow-nova'];
const strings = {
  English: english,
  Español: { dragAndDrop: 'Arrastra y suelta', or: 'o', browseFiles: 'Buscar archivos', maxFileSize: 'Tamaño máximo', files: 'archivos' },
  Français: { dragAndDrop: 'Glissez-déposez', or: 'ou', browseFiles: 'Parcourir les fichiers', maxFileSize: 'Taille maximale', files: 'fichiers' },
  हिन्दी: { dragAndDrop: 'खींचें और छोड़ें', or: 'या', browseFiles: 'फ़ाइलें चुनें', maxFileSize: 'अधिकतम आकार', files: 'फ़ाइलें' },
  العربية: { dragAndDrop: 'اسحب وأفلت', or: 'أو', browseFiles: 'تصفح الملفات', maxFileSize: 'الحجم الأقصى', files: 'ملفات' }
};
const locales = { English: 'en-US', Español: 'es-ES', Français: 'fr-FR', हिन्दी: 'hi-IN', العربية: 'ar-EG' };

export const foundations = [
  {
    id: 'typography', tag: 'nve-text', imp: TYPO, name: 'Typography',
    about: 'Typography is the set of text styles in Elements: display, heading, body and label. Each comes in a few sizes and weights.',
    when: 'Use the type scale for all text so the site feels the same everywhere. Use real tags (h1 to h6, p) and add nve-text for the look.',
    try: 'Switch Style to "display", then try Weight "bold".',
    controls: [ctl.sel('kind', 'Style', ['heading', 'display', 'body', 'label']), ctl.sel('weight', 'Weight', ['default', 'light', 'medium', 'semibold', 'bold']), ctl.sel('color', 'Color', ['default', 'emphasis', 'muted'])],
    variants: [], states: [],
    render: (s) => `<div nve-layout="column gap:xs">\n${['xl', 'lg', 'default', 'sm', ...(s.kind === 'heading' ? ['xs'] : [])].map((z) => `  <p nve-text="${[s.kind, opt(z), opt(s.weight), opt(s.color)].filter(Boolean).join(' ')}">${s.kind} ${z === 'default' ? 'md' : z}: The quick brown fox</p>`).join('\n')}\n</div>`,
    do: ['<h2 nve-text="heading">Settings</h2>', 'A real h2 with the heading look.'],
    dont: ['<p style="font-size:28px;font-weight:700;margin:0">Settings</p>', 'Hand-made sizes drift apart. Use the scale.'],
    a11y: ['Choose the tag for meaning and nve-text for looks.', 'Do not skip heading levels.', 'Keep body text at the default size or larger on phones.', 'Never use size or weight as the only way to show importance.']
  },
  {
    id: 'iconography', tag: 'nve-icon', name: 'Iconography',
    about: `Elements has ${iconNames.length} built-in icons. Use the name attribute to show one. Search the catalog below.`,
    when: 'Use an icon beside a word, or alone for very familiar actions (with a name for screen readers).',
    try: 'Type "arrow" in Search, then change Size.',
    controls: [ctl.text('q', 'Search icons', ''), ctl.sel('size', 'Size', ['default', 'sm', 'md', 'lg', 'xl']), ctl.sel('status', 'Status', ['default', 'accent', 'success', 'warning', 'danger'])],
    variants: [], states: [],
    render: (s) => {
      const q = String(s.q).trim().toLowerCase();
      const hits = iconNames.filter((n) => n.includes(q));
      return `<div style="width:100%;display:grid;gap:12px"><p class="out">${hits.length} of ${iconNames.length} icons${hits.length > 60 ? ' (showing 60)' : ''}</p><div class="icon-grid">${hits.slice(0, 60).map((n) => `<span class="icon-tile"><nve-icon name="${n}"${at('size', opt(s.size))}${at('status', opt(s.status))}></nve-icon><small>${n}</small></span>`).join('') || '<p class="out">No icon matches.</p>'}</div></div>`;
    },
    do: ['<span style="display:inline-flex;align-items:center;gap:6px"><nve-icon name="download"></nve-icon> Download</span>', 'Icon and word agree.'],
    dont: ['<span style="display:inline-flex;align-items:center;gap:6px"><nve-icon name="lightning-bolt"></nve-icon> Delete</span>', 'The icon says something else.'],
    a11y: ['An icon next to text is decoration. The text is the name.', 'A lone icon needs an aria-label on its button.', 'Do not use colour alone to give meaning.', 'Keep one icon for one meaning across the app.']
  },
  {
    id: 'themes', tag: 'nve-theme', imp: THEME, name: 'Themes',
    about: 'A theme changes colours, size and motion for everything inside it. Set the nve-theme attribute on the page (light or dark), or on one box (compact, high contrast, reduced motion).',
    when: 'Set light or dark on the whole page. Use compact when you need more on screen. High contrast and reduced motion help people who need them.',
    try: 'Switch on Compact and High contrast and watch the same form change. Then press the moon button in the top bar to change the colour of the whole page.',
    controls: [ctl.bool('compact', 'Compact'), ctl.bool('hc', 'High contrast'), ctl.bool('rm', 'Reduced motion')],
    variants: [], states: [],
    render: (s) => `<div nve-theme="root${s.compact ? ' compact' : ''}${s.hc ? ' high-contrast' : ''}${s.rm ? ' reduced-motion' : ''}" style="padding:20px;border-radius:12px;background:var(--nve-sys-layer-canvas-background);color:var(--nve-sys-text-color);display:grid;gap:12px;width:min(340px,100%)">
  <h3 nve-text="heading sm">Themed box</h3>
  <nve-input><label>Name</label><input type="text" value="Asha" /></nve-input>
  <nve-switch><label>Notifications</label><input type="checkbox" checked /></nve-switch>
  <div nve-layout="row gap:xs"><nve-button interaction="emphasis">Save</nve-button><nve-badge status="running">live</nve-badge></div>
</div>`,
    do: ['<div nve-theme="root compact">Set the theme on a wrapper: <nve-button>Compact</nve-button></div>', 'One attribute changes everything inside.'],
    dont: ['<div style="padding:12px;background:#111;color:#eee">Hand-painted dark colours.</div>', 'Fixed colours ignore the theme and the device.'],
    a11y: ['Follow the device setting first (prefers-color-scheme).', 'High contrast helps low-vision users. Test with it on.', 'Reduced motion helps people who feel sick from animation.', 'Never rely on one colour pair. Check contrast in every theme.']
  },
  {
    id: 'design-tokens', tag: 'var(--nve-*)', imp: THEME, name: 'Design Tokens',
    about: 'Design tokens are named values (CSS custom properties) for colour, size and more. Use the name, never the raw value.',
    when: 'Use tokens in your own CSS so your work follows the theme. "sys" tokens have a job (like text colour). "ref" tokens are raw steps.',
    try: 'Change Group and read the token names. Change the theme in the top bar and watch the colours follow.',
    controls: [ctl.sel('group', 'Group', ['layers', 'text', 'support', 'status', 'visualization'])],
    variants: [], states: [],
    render: (s) => {
      const sets = {
        layers: ['canvas', 'shell', 'container', 'overlay', 'popover'].map((n) => `--nve-sys-layer-${n}-background`),
        text: ['color', 'emphasis-color', 'muted-color', 'link-color', 'placeholder-color'].map((n) => `--nve-sys-text-${n}`),
        support: ['accent', 'success', 'warning', 'danger'].map((n) => `--nve-sys-support-${n}-color`),
        status: ['scheduled', 'queued', 'pending', 'running', 'finished', 'failed'].map((n) => `--nve-sys-status-${n}-color`),
        visualization: ['violet', 'rose', 'pumpkin', 'amber', 'grass', 'cyan'].map((n) => `--nve-sys-visualization-categorical-${n}`)
      };
      return `<div class="swatches">${sets[s.group].map((t) => swatch(t)).join('')}</div>`;
    },
    do: ['<span style="color:var(--nve-sys-text-muted-color)">Muted text uses a token.</span>', 'The colour follows light and dark.'],
    dont: ['<span style="color:#777">Muted text uses a fixed grey.</span>', 'It may fail contrast in dark mode.'],
    a11y: ['Tokens are tested pairs. Use text tokens on layer tokens.', 'Do not mix a token with a raw colour for the same job.', 'Status colours always need an icon or word too.', 'Check contrast again if you build your own pairs.']
  },
  {
    id: 'size-and-space', tag: 'var(--nve-ref-size-*)', imp: THEME, name: 'Size and Space',
    about: 'Size, space and radius tokens keep gaps, boxes and corners on one scale. Pick a step instead of typing pixels.',
    when: 'Use space tokens for gaps and padding, size tokens for icons and boxes, and radius tokens for corners.',
    try: 'Switch Kind between size, space and radius. Then turn on Compact in the Themes lesson to see the scale shrink.',
    controls: [ctl.sel('kind', 'Kind', ['space', 'size', 'radius'])],
    variants: [], states: [],
    render: (s) => {
      const sets = { space: ['xxxs', 'xxs', 'xs', 'sm', 'md', 'lg', 'xl', 'xxl', 'xxxl'].map((n) => [`--nve-ref-space-${n}`, `space-${n}`]), size: [50, 100, 200, 300, 400, 600, 800, 1000].map((n) => [`--nve-ref-size-${n}`, `size-${n}`]), radius: ['none', 'xs', 'sm', 'md', 'lg', 'xl', 'full'].map((n) => [`--nve-ref-border-radius-${n}`, `radius-${n}`]) };
      return `<div class="scale">${sets[s.kind].map(([t, l]) => s.kind === 'radius'
        ? `<div class="scale-row"><code>${l}</code><span class="scale-bar" style="width:72px;height:40px;border-radius:var(${t})"></span></div>`
        : `<div class="scale-row"><code>${l}</code><span class="scale-bar" style="width:var(${t});max-width:100%;height:16px"></span></div>`).join('')}</div>`;
    },
    do: ['<div style="display:flex;gap:var(--nve-ref-space-sm)"><span class="demo-box">A</span><span class="demo-box">B</span></div>', 'A space token for the gap.'],
    dont: ['<div style="display:flex;gap:13px"><span class="demo-box">A</span><span class="demo-box">B</span></div>', '13px is not on the scale.'],
    a11y: ['Keep touch targets at least 24 by 24 pixels (44 is better on phones).', 'Leave enough space between targets so fingers do not miss.', 'Compact mode makes targets smaller. Do not use it on touch screens.', 'Scale text with the user\'s settings.']
  },
  {
    id: 'color', tag: 'var(--nve-ref-color-*)', imp: THEME, name: 'Color',
    about: 'Elements has a palette of hues, each with steps from light (100) to dark (1200). Use them through tokens.',
    when: 'Use palette steps for charts, avatars and tags. For text, borders and layers, use the "sys" tokens so themes work.',
    try: 'Pick a few hues and compare the light and dark ends.',
    controls: [ctl.sel('hue', 'Hue', hues, 'blue-cobalt')],
    variants: [], states: [],
    render: (s) => `<div class="swatches">${[100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100, 1200].map((n) => swatch(`--nve-ref-color-${s.hue}-${n}`, `${s.hue}-${n}`)).join('')}</div>`,
    do: ['<nve-tag color="blue-cobalt">Palette colour</nve-tag>', 'Use the named colour.'],
    dont: ['<span style="background:#2a5fd0;color:#fff;padding:2px 8px;border-radius:6px">Hand colour</span>', 'A random blue. It will not match the theme.'],
    a11y: ['Never use colour alone for meaning.', 'Check text contrast, at least 4.5 to 1 for body text.', 'Light steps need dark text. Dark steps need light text.', 'Test charts for colour blindness.']
  },
  {
    id: 'status-colors', tag: 'nve-badge', imp: "import '@nvidia-elements/core/badge/define.js';", name: 'Status',
    about: 'Status colours and icons describe where a task is: queued, running, finished, failed and more. They are the same everywhere in Elements.',
    when: 'Use them for job and workflow states. Always show the word. Colour and icon only help.',
    try: 'Switch on "Show token names".',
    controls: [ctl.bool('tokens', 'Show token names')],
    variants: [], states: [],
    render: (s) => `<div class="status-grid">${['scheduled', 'queued', 'pending', 'starting', 'running', 'restarting', 'stopping', 'finished', 'failed', 'unknown', 'ignored'].map((n) => `<div class="status-row"><nve-badge status="${n}">${n}</nve-badge>${s.tokens ? `<code>--nve-sys-status-${n}-color</code>` : ''}</div>`).join('')}</div>`,
    do: ['<nve-badge status="failed">failed</nve-badge>', 'Word, icon and colour agree.'],
    dont: ['<nve-badge status="failed">ok</nve-badge>', 'The word and the status disagree.'],
    a11y: ['The word is the main signal.', 'Do not use more than one status for one item.', 'Keep the same status names across the app.', 'Colour-blind users read the icon and word.']
  },
  {
    id: 'layers', tag: 'var(--nve-sys-layer-*)', imp: THEME, name: 'Layers',
    about: 'Layers are the stacked surfaces of a page: canvas at the back, then shell, container, overlay and popover. Each has a background and a text colour.',
    when: 'Put cards on a canvas and popovers on top. Use the layer tokens so dark mode keeps the order clear.',
    try: 'Switch the theme with the moon button in the top bar. Each layer keeps its own contrast.',
    controls: [], variants: [], states: [],
    render: () => `<div class="layers" style="background:var(--nve-sys-layer-canvas-background);color:var(--nve-sys-layer-canvas-color)">canvas
  <div style="background:var(--nve-sys-layer-shell-background);color:var(--nve-sys-layer-shell-color)">shell
    <div style="background:var(--nve-sys-layer-container-background);color:var(--nve-sys-layer-container-color)">container
      <div style="background:var(--nve-sys-layer-overlay-background);color:var(--nve-sys-layer-overlay-color)">overlay
        <div style="background:var(--nve-sys-layer-popover-background);color:var(--nve-sys-layer-popover-color)">popover</div>
      </div>
    </div>
  </div>
</div>`,
    do: ['<div style="background:var(--nve-sys-layer-container-background);color:var(--nve-sys-layer-container-color);padding:10px;border:1px solid var(--nve-ref-border-color)">Card on the container layer</div>', 'Paired background and text tokens.'],
    dont: ['<div style="background:var(--nve-sys-layer-container-background);color:#fff;padding:10px">Light text on any layer</div>', 'White text fails on light layers.'],
    a11y: ['Always pair a layer background with its own text colour.', 'Do not rely on shadow alone to show a layer.', 'Keep a clear border for high-contrast mode.', 'Overlays should block interaction with the layers behind them.']
  },
  {
    id: 'animation', tag: 'var(--nve-ref-animation-*)', imp: THEME, name: 'Animation',
    about: 'Animation tokens set how long a movement takes and how it eases. They are short on purpose.',
    when: 'Use a short time (100 to 200 ms) for small changes and longer (300 to 400 ms) for big moves. Respect reduced motion.',
    try: 'Pick 400 and press Play. Then pick 100 and compare.',
    controls: [ctl.sel('ms', 'Duration (ms)', ['100', '150', '200', '250', '300', '400'], '300')],
    variants: [], states: [],
    render: (s) => `<div style="display:grid;gap:12px;width:min(360px,100%)"><div class="track"><span class="ball" style="transition:left var(--nve-ref-animation-duration-${s.ms}) var(--nve-ref-animation-easing-100)"></span></div><div><nve-button data-play>Play</nve-button></div><p class="out">Duration token: --nve-ref-animation-duration-${s.ms}</p></div>`,
    setup: (stage) => {
      const ball = stage.querySelector('.ball');
      let right = false;
      stage.querySelector('[data-play]').addEventListener('click', () => { right = !right; ball.classList.toggle('right', right); });
    },
    do: ['<span nve-text="body">A 200 ms fade for a tooltip.</span>', 'Quick and calm.'],
    dont: ['<span nve-text="body">A 3 second slide for a menu.</span>', 'People wait for the screen.'],
    a11y: ['Turn off non-essential motion when the device asks for reduced motion.', 'Never flash more than three times a second.', 'Do not hide information in an animation people can miss.', 'Keep a still version of every moving signal.']
  },
  {
    id: 'fonts', tag: 'var(--nve-ref-font-*)', imp: THEME, name: 'Fonts',
    about: 'Font tokens set the family, weight and size of text. Elements uses Inter for text and Roboto Mono for code.',
    when: 'Use the text tokens for words and the mono family for code, IDs and numbers that line up.',
    try: 'Change Family to "roboto-mono" and Weight to "bold".',
    controls: [ctl.sel('family', 'Family', ['inter', 'roboto-mono']), ctl.sel('weight', 'Weight', ['light', 'regular', 'medium', 'semibold', 'bold', 'extra-bold'], 'regular')],
    variants: [], states: [],
    render: (s) => `<div style="display:grid;gap:6px">${[600, 500, 400, 300, 200, 100].map((n) => `<span style="font-family:var(--nve-ref-font-family-${s.family});font-weight:var(--nve-ref-font-weight-${s.weight});font-size:var(--nve-ref-font-size-${n})">font-size-${n}: Sphinx of black quartz</span>`).join('')}</div>`,
    do: ['<code style="font-family:var(--nve-ref-font-family-roboto-mono)">run-4821</code>', 'A mono font for IDs.'],
    dont: ['<span style="font-family:\'Comic Sans MS\',cursive">Dashboard</span>', 'A random font breaks the look.'],
    a11y: ['Keep body text at 16px or larger.', 'Use regular or medium weight for long text.', 'Avoid all-caps for long sentences.', 'Let people zoom text without breaking the layout.']
  },
  {
    id: 'layout-horizontal', tag: 'nve-layout', imp: LAYOUT, name: 'Layout: Horizontal',
    about: 'nve-layout="row" puts children in a row. Add gap, align and wrap words to control space and position.',
    when: 'Use it for toolbars, button rows and card strips. It needs no CSS file of your own.',
    try: 'Set Align to "space-between", then switch on Wrap.',
    controls: [ctl.sel('align', 'Align', ['left', 'horizontal-center', 'right', 'space-between', 'space-around', 'space-evenly']), ctl.sel('valign', 'Vertical', ['top', 'vertical-center', 'bottom']), ctl.sel('gap', 'Gap', ['none', 'xxs', 'xs', 'sm', 'md', 'lg'], 'sm'), ctl.bool('wrap', 'Wrap')],
    variants: [], states: [],
    render: (s) => `<div class="layout-frame"><div nve-layout="row gap:${s.gap} align:${s.align} align:${s.valign}${s.wrap ? ' align:wrap' : ''}" style="min-height:140px;width:${s.wrap ? '220px' : '100%'}">
  ${[1, 2, 3, 4, 5].map((n) => box(n, 24 + n * 6)).join('\n  ')}
</div></div>`,
    do: ['<div nve-layout="row gap:sm align:vertical-center"><nve-icon name="bell"></nve-icon><span>Alerts</span></div>', 'A row with a gap and centred items.'],
    dont: ['<div style="display:flex;gap:7px;align-items:center"><nve-icon name="bell"></nve-icon><span>Alerts</span></div>', 'Hand-written flex with a random gap.'],
    a11y: ['Keep the visual order the same as the reading order.', 'Let rows wrap on narrow screens.', 'Do not rely on layout alone to group things. Use headings.', 'Check with the page zoomed to 200%.']
  },
  {
    id: 'layout-vertical', tag: 'nve-layout', imp: LAYOUT, name: 'Layout: Vertical',
    about: 'nve-layout="column" stacks children from top to bottom, with the same gap and align words.',
    when: 'Use it for forms, cards and page sections.',
    try: 'Set Cross align to "stretch-horizontal" to make the boxes fill the width.',
    controls: [ctl.sel('align', 'Align', ['top', 'vertical-center', 'bottom', 'space-between']), ctl.sel('cross', 'Cross align', ['left', 'horizontal-center', 'right', 'stretch-horizontal']), ctl.sel('gap', 'Gap', ['none', 'xxs', 'xs', 'sm', 'md', 'lg'], 'sm')],
    variants: [], states: [],
    render: (s) => `<div class="layout-frame"><div nve-layout="column gap:${s.gap} align:${s.align} align:${s.cross}" style="height:260px;width:100%">
  ${[1, 2, 3].map((n) => box(n, 36)).join('\n  ')}
</div></div>`,
    do: ['<div nve-layout="column gap:xs"><span nve-text="label">Name</span><span nve-text="body">Asha Verma</span></div>', 'Label above value, with a small gap.'],
    dont: ['<div><span>Name</span><br><br><span>Asha Verma</span></div>', 'Line breaks used as spacing.'],
    a11y: ['Reading order equals visual order.', 'Use real headings to start sections.', 'Keep line length under about 70 characters.', 'Test at 200% zoom.']
  },
  {
    id: 'layout-grid', tag: 'nve-layout', imp: LAYOUT, name: 'Layout: Grid',
    about: 'nve-layout="grid" uses a 12-column grid. span-items says how many columns each child takes.',
    when: 'Use it for card galleries and dashboards. A child can also set its own span.',
    try: 'Set Span to 3, then 6, and watch how many fit per row.',
    controls: [ctl.sel('span', 'Span per item', ['2', '3', '4', '6', '12'], '4'), ctl.sel('gap', 'Gap', ['xs', 'sm', 'md', 'lg'], 'sm')],
    variants: [], states: [],
    render: (s) => `<div class="layout-frame"><div nve-layout="grid gap:${s.gap} span-items:${s.span}" style="width:100%">
  ${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<span class="demo-box wide">${n}</span>`).join('\n  ')}
</div></div>`,
    do: ['<div nve-layout="grid gap:sm span-items:6"><span class="demo-box wide">A</span><span class="demo-box wide">B</span></div>', 'Two equal columns.'],
    dont: ['<div nve-layout="grid gap:sm span-items:5"><span class="demo-box wide">A</span><span class="demo-box wide">B</span><span class="demo-box wide">C</span></div>', '5 does not divide 12, so a gap is left.'],
    a11y: ['Source order should match the reading order.', 'Do not use the grid to place content out of order.', 'Let columns stack on phones.', 'Use gap, not empty items, for space.']
  },
  {
    id: 'popovers', tag: 'popover', imp: '<!-- Native browser feature: no import needed -->', name: 'Popovers',
    about: 'Popovers are a built-in browser feature. Add the popover attribute to a box and point a button at it with popovertarget. The browser handles the top layer, Escape and click-outside.',
    when: 'Use them for anything that floats above the page: menus, tooltips, dialogs. Elements uses them under the hood.',
    try: 'Open it, click outside to close it (mode "auto"). Then switch to "manual" and notice it stays open.',
    controls: [ctl.sel('mode', 'Mode', ['auto', 'manual'])],
    variants: [], states: [],
    render: (s) => `<nve-button popovertarget="popover-demo">Open popover</nve-button>
<div id="popover-demo" popover="${s.mode}" class="pop">
  <p nve-text="body">I float above the page.</p>${s.mode === 'manual' ? '\n  <nve-button size="sm" popovertarget="popover-demo" popovertargetaction="hide">Close</nve-button>' : ''}
</div>`,
    do: ['<span nve-text="body">Use popover="auto" for menus.</span>', 'Clicking outside closes it. No script needed.'],
    dont: ['<span nve-text="body">Fake a popover with z-index: 9999.</span>', 'It can still be hidden behind other layers.'],
    a11y: ['Escape closes an auto popover. Test it.', 'Focus moves with the popover. Keep a visible way back.', 'Name the trigger so screen readers know what it opens.', 'Use a manual popover only if you add a close button.']
  },
  {
    id: 'i18n', tag: 'I18nService', imp: "import { I18nService } from '@nvidia-elements/foundations/i18n';\nI18nService.update({ dragAndDrop: 'Arrastra y suelta' });", name: 'i18n',
    about: 'i18n means internationalization: making the UI work in many languages. Elements formats dates, numbers and times for the locale, and you can replace its built-in words.',
    when: 'Set a locale for formats. Call I18nService.update to change the built-in text, like the words in a dropzone.',
    try: 'Pick Español or العربية and read the dropzone text. The numbers and dates change too.',
    controls: [ctl.sel('lang', 'Language', Object.keys(strings), 'English')],
    variants: [], states: [], gallery: false,
    render: (s) => `<div class="i18n-demo" lang="${locales[s.lang].slice(0, 2)}" dir="${s.lang === 'العربية' ? 'rtl' : 'ltr'}" style="display:grid;gap:12px;width:min(420px,100%)">
  <nve-dropzone name="files" style="--min-height:100px"></nve-dropzone>
  <div nve-layout="row gap:md align:wrap">
    <nve-format-number locale="${locales[s.lang]}" format-style="currency" currency="USD">1234567.5</nve-format-number>
    <nve-format-datetime locale="${locales[s.lang]}" date-style="long">2026-12-13T04:20:17Z</nve-format-datetime>
    <nve-format-relative-time locale="${locales[s.lang]}" numeric="auto">${new Date(Date.now() - 86400000).toISOString()}</nve-format-relative-time>
  </div>
</div>`,
    setup: (stage, s) => { resetI18n(); if (strings[s.lang]) I18nService.update(strings[s.lang]); },
    // The same thing for a plain HTML page (no npm): the words live in a shared global object.
    standalone: `(stage, s) => {
      const strings = ${JSON.stringify(strings)};
      const state = globalThis.NVE_ELEMENTS.state;
      state.i18nRegistry = { ...state.i18nRegistry, ...strings[s.lang] };
      document.dispatchEvent(new CustomEvent('NVE_ELEMENTS_I18N_UPDATE', { detail: state }));
    }`,
    do: ['<nve-format-number locale="de-DE">1234567.5</nve-format-number>', 'Let the browser format numbers for the locale.'],
    dont: ['<span>1,234,567.5</span>', 'Typed by hand. Wrong in many countries.'],
    a11y: ['Set the lang attribute so screen readers use the right voice.', 'Set dir="rtl" for right-to-left languages.', 'Leave room for longer words in other languages.', 'Do not build sentences by joining pieces of text.']
  },
  {
    id: 'visualization', tag: 'var(--nve-sys-visualization-*)', imp: THEME, name: 'Visualization',
    about: 'Visualization tokens are colours for charts. Categorical colours tell groups apart. Sequential and diverging colours show low to high.',
    when: 'Use categorical colours for different groups and sequential colours for amounts. Do not use them for status.',
    try: 'Switch Palette between categorical and sequential, then read what each bar means.',
    controls: [ctl.sel('palette', 'Palette', ['categorical', 'sequential', 'diverging'])],
    variants: [], states: [],
    render: (s) => {
      const cat = ['violet', 'lavender', 'rose', 'red', 'pumpkin', 'amber', 'nova', 'pear', 'grass', 'seafoam', 'cyan', 'slate'].map((n) => `--nve-sys-visualization-categorical-${n}`);
      const seq = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100, 1200].map((n) => `--nve-sys-visualization-sequential-diverging-virdis-${n}`);
      const div = [100, 200, 300, 400, 500, 600, 700, 800, 900].map((n) => `--nve-sys-visualization-sequential-diverging-red-green-${n}`);
      const set = s.palette === 'categorical' ? cat : s.palette === 'sequential' ? seq : div;
      const h = [60, 90, 45, 110, 75, 95, 55, 100, 70, 85, 40, 105];
      return `<div style="display:grid;gap:12px;width:min(460px,100%)"><div class="bars" role="img" aria-label="Sample bar chart using the ${s.palette} palette">${set.map((t, i) => `<span style="height:${h[i]}px;background:var(${t})"></span>`).join('')}</div><div class="swatches">${set.slice(0, 6).map((t) => swatch(t, t.replace('--nve-sys-visualization-', ''))).join('')}</div></div>`;
    },
    do: ['<div class="bars" role="img" aria-label="Two groups"><span style="height:50px;background:var(--nve-sys-visualization-categorical-violet)"></span><span style="height:70px;background:var(--nve-sys-visualization-categorical-amber)"></span></div>', 'Different groups get different colours.'],
    dont: ['<div class="bars" role="img" aria-label="Status"><span style="height:50px;background:var(--nve-sys-status-failed-color)"></span><span style="height:70px;background:var(--nve-sys-status-finished-color)"></span></div>', 'Status colours mean good or bad. Keep them out of charts.'],
    a11y: ['Never use colour alone. Add labels, patterns or a table.', 'Give each chart a text description (aria-label).', 'Test with colour-blind simulation.', 'Offer the data as a table.']
  },
  {
    id: 'view-transitions', tag: 'startViewTransition', imp: '// Browser API. No import needed.\ndocument.startViewTransition(() => updateTheDom());', name: 'View Transitions',
    about: 'View transitions are a browser feature that animates changes between two states of the page. Wrap your change in document.startViewTransition.',
    when: 'Use them to make a layout change feel smooth, like switching a list to a grid. Fall back to a plain change if the browser does not support it.',
    try: 'Press "Change layout" and watch the tiles glide.',
    controls: [], variants: [], states: [], gallery: false,
    render: () => `<div style="display:grid;gap:12px;width:100%"><div><nve-button data-switch>Change layout</nve-button></div>
<div class="vt list" data-vt>${[1, 2, 3, 4].map((n) => `<span class="demo-box wide" style="view-transition-name:tile-${n}">${n}</span>`).join('')}</div>${outLine('')}</div>`,
    setup: (stage) => {
      const wrap = stage.querySelector('[data-vt]');
      const out = stage.querySelector('[data-out]');
      stage.querySelector('[data-switch]').addEventListener('click', () => {
        const change = () => wrap.classList.toggle('list');
        if (document.startViewTransition) { document.startViewTransition(change); out.textContent = 'Using a view transition.'; }
        else { change(); out.textContent = 'This browser has no view transitions. The change happens at once.'; }
      });
    },
    do: ['<span nve-text="body">Check for startViewTransition first.</span>', 'The page still works without it.'],
    dont: ['<span nve-text="body">Call startViewTransition with no check.</span>', 'It throws an error in older browsers.'],
    a11y: ['Respect reduced motion. Skip the transition when it is on.', 'Keep focus on the same control after the change.', 'Do not hide content during the transition.', 'Keep transitions under half a second.']
  },
  {
    id: 'draggable-list', tag: 'nve-draggable-list', imp: "import '@nvidia-elements/foundations/draggable-list/define.js';", name: 'Draggable List',
    about: 'A draggable list lets people re-order items by dragging. You listen for the drop event and move the item.',
    when: 'Use it for ranked lists, task order and settings that have an order. Always add keyboard controls too.',
    try: 'Drag "Train model" above "Prepare data". Read the line below.',
    controls: [ctl.sel('orientation', 'Direction', ['vertical', 'horizontal']), ctl.bool('disabled', 'Disabled')],
    variants: [], states: [], gallery: false,
    render: (s) => `<div style="display:grid;gap:10px"><nve-draggable-list orientation="${s.orientation}"${at('disabled', s.disabled)} style="${s.orientation === 'vertical' ? 'max-width:240px' : 'max-width:100%'}">
  ${['Prepare data', 'Train model', 'Evaluate model'].map((t) => `<div nve-layout="row gap:sm align:vertical-center"><nve-drag-handle aria-label="Move ${t.toLowerCase()}"></nve-drag-handle><span nve-text="body">${t}</span></div>`).join('\n  ')}
</nve-draggable-list>${outLine('Order: Prepare data, Train model, Evaluate model')}</div>`,
    setup: (stage) => {
      const list = stage.querySelector('nve-draggable-list');
      const out = stage.querySelector('[data-out]');
      list.addEventListener('draggable-drop', (e) => {
        const { source, target, placement } = e.detail;
        target.insertAdjacentElement(placement === 'after' ? 'afterend' : 'beforebegin', source);
        out.textContent = 'Order: ' + [...list.children].map((c) => c.textContent.trim()).join(', ');
      });
    },
    do: ['<span nve-text="body">A drag handle plus Up / Down buttons.</span>', 'Works for mouse, touch and keyboard.'],
    dont: ['<span nve-text="body">Drag only, no other way.</span>', 'Keyboard users are locked out.'],
    a11y: ['Give every handle an aria-label with the item name.', 'Offer Up and Down buttons as a keyboard way.', 'Announce the new position after a move.', 'Make the handle big enough to grab on touch screens.']
  },
  {
    id: 'scroll-box', tag: 'nve-scroll-box', imp: "import '@nvidia-elements/foundations/scroll-box/define.js';", name: 'Scroll Box',
    about: 'A scroll box is a scrolling area with nicer scrollbars. It can show shadows at the edges and keep up with new content.',
    when: 'Use it for panels, logs and chat that scroll inside a page. Give it a fixed height.',
    try: 'Switch on "Scroll shadow" and scroll the text.',
    controls: [ctl.sel('orientation', 'Direction', ['vertical', 'horizontal', 'both']), ctl.bool('shadow', 'Scroll shadow', true)],
    variants: [], states: [], gallery: false,
    render: (s) => `<nve-scroll-box aria-label="Activity" orientation="${s.orientation}"${at('scroll-shadow', s.shadow)} style="height:12rem;width:min(420px,100%)">
  <div nve-layout="column gap:md pad:md" style="height:24rem;width:${s.orientation === 'vertical' ? 'auto' : '40rem'}">
    <p nve-text="body">Training activity and resource allocation</p>
    <p nve-text="body">Review training jobs across the cluster and inspect resource allocation for each workload.</p>
    <p nve-text="body">The panel keeps its size while the app supplies the content.</p>
    <p nve-text="body">Scroll to reach the content beyond the edge.</p>
  </div>
</nve-scroll-box>`,
    do: ['<span nve-text="body">Give it aria-label and a fixed height.</span>', 'People know what scrolls and how far.'],
    dont: ['<span nve-text="body">Nest scroll areas inside each other.</span>', 'Hard to use on touch screens.'],
    a11y: ['It can take focus, so keyboard users can scroll with the arrow keys.', 'Always set aria-label.', 'Do not hide key actions inside a scroll area.', 'Avoid scroll areas inside scroll areas.']
  },
  {
    id: 'virtual-list', tag: 'nve-virtual-list', imp: "import '@nvidia-elements/foundations/virtual-list/define.js';", name: 'Virtual List',
    about: 'A virtual list shows only the rows on screen, so a list of 10,000 items stays fast. You draw the rows when it says the range changed.',
    when: 'Use it for very long lists. For short lists, a normal list is simpler.',
    try: 'Scroll fast to the bottom. Change Items to 100000 and scroll again.',
    controls: [ctl.sel('count', 'Items', ['100', '10000', '100000'], '10000'), ctl.num('height', 'Row height (px)', 28, 64, 4, 44)],
    variants: [], states: [], gallery: false,
    render: (s) => `<div style="display:grid;gap:8px;width:min(420px,100%)"><nve-virtual-list item-count="${s.count}" item-height="${s.height}" style="--scroll-height:300px"></nve-virtual-list>${outLine('')}</div>`,
    setup: async (stage, s) => {
      const list = stage.querySelector('nve-virtual-list');
      const out = stage.querySelector('[data-out]');
      const draw = (range) => { list.innerHTML = Array.from({ length: range.end - range.start }, (_, i) => `<div style="height:${s.height}px;display:flex;align-items:center;padding:0 12px;box-sizing:border-box">Item ${range.start + i + 1}</div>`).join(''); out.textContent = `Drawn rows: ${range.start + 1} to ${range.end} of ${s.count}`; };
      await list.updateComplete;
      if (!list.isConnected) return;
      list.addEventListener('virtual-change', (e) => e.detail && draw(e.detail));
      if (list.range) draw(list.range);
    },
    do: ['<span nve-text="body">Fixed row height, simple rows.</span>', 'Fast and predictable.'],
    dont: ['<span nve-text="body">Use it for 20 items.</span>', 'No gain, extra work.'],
    a11y: ['Offscreen rows are not in the page, so tell screen readers the total (aria-setsize).', 'Keep a search or jump-to so people can reach an item quickly.', 'Keep rows a steady height.', 'Test with the keyboard and a screen reader.']
  }
];
