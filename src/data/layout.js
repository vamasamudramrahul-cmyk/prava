import { at, opt, esc, ctl, outLine } from './helpers.js';

const dashValue = JSON.stringify({ version: 1, grid: { flow: 'vertical', tracks: 6 }, items: [
  { id: 'dash-training', column: 0, row: 0, columnSpan: 3, rowSpan: 2 },
  { id: 'dash-gpus', column: 3, row: 0, columnSpan: 3, rowSpan: 2 },
  { id: 'dash-jobs', column: 0, row: 2, columnSpan: 6, rowSpan: 2 }
] });
const wsValue = JSON.stringify({ version: 1, closed: [], root: { type: 'split', axis: 'horizontal', weights: [1, 2], children: [
  { type: 'group', panels: ['ws-files'], active: 'ws-files' },
  { type: 'group', panels: ['ws-editor', 'ws-notes'], active: 'ws-editor' }
] } });

export const layout = [
  {
    id: 'accordion', tag: 'nve-accordion', name: 'Accordion',
    about: 'An accordion is a stack of headings. Each one opens to show more content, so a long page stays short.',
    when: 'Use it for FAQs and long settings. Do not hide content that most people need.',
    try: 'Open one section, then switch on "One at a time" and open another.',
    controls: [ctl.sel('container', 'Container', ['default', 'flat', 'inset']), ctl.bool('single', 'One at a time'), ctl.bool('disabled', 'Disable last item')],
    variants: [{ label: 'Standard', set: {} }, { label: 'Flat', set: { container: 'flat' } }, { label: 'Inset', set: { container: 'inset' } }],
    states: [],
    render: (s) => `<nve-accordion-group behavior-expand${at('behavior-expand-single', s.single)}${at('container', opt(s.container))} style="width:min(440px,100%)">
  <nve-accordion expanded>
    <nve-accordion-header><h3 nve-text="heading xs medium">What is PRAVA?</h3></nve-accordion-header>
    <nve-accordion-content>A place to learn UI elements by trying them.</nve-accordion-content>
  </nve-accordion>
  <nve-accordion>
    <nve-accordion-header><h3 nve-text="heading xs medium">Is it free?</h3></nve-accordion-header>
    <nve-accordion-content>Yes. Everything here is free to use.</nve-accordion-content>
  </nve-accordion>
  <nve-accordion${at('disabled', s.disabled)}>
    <nve-accordion-header><h3 nve-text="heading xs medium">Can I use it offline?</h3></nve-accordion-header>
    <nve-accordion-content>Not yet.</nve-accordion-content>
  </nve-accordion>
</nve-accordion-group>`,
    do: ['<nve-accordion-group behavior-expand><nve-accordion><nve-accordion-header>How do I reset my password?</nve-accordion-header><nve-accordion-content>Use "Forgot password".</nve-accordion-content></nve-accordion></nve-accordion-group>', 'Question-style headings people can scan.'],
    dont: ['<nve-accordion-group behavior-expand><nve-accordion><nve-accordion-header>Checkout: card number and address</nve-accordion-header><nve-accordion-content>...</nve-accordion-content></nve-accordion></nve-accordion-group>', 'Do not hide the main task behind a click.'],
    a11y: ['Click or tap a heading to open or close it. Headings can be reached with Tab.', 'Put a real heading tag (h2, h3) inside each header, so screen readers can jump between them.', 'Test open and close with only a keyboard in your own app.', 'Do not nest accordions.']
  },
  {
    id: 'card', tag: 'nve-card', name: 'Card',
    about: 'A card groups the facts and actions about one thing, like a project or a person.',
    when: 'Use cards for items people scan in a grid or list. Do not wrap every piece of a page in a card.',
    try: 'Switch off "Show footer" and change the title.',
    controls: [ctl.text('title', 'Title', 'Training run 42'), ctl.text('body', 'Body', 'Finished in 3 hours with no errors.'), ctl.sel('container', 'Container', ['default', 'flat', 'full']), ctl.bool('footer', 'Show footer', true)],
    variants: [{ label: 'Standard', set: {} }, { label: 'Flat', set: { container: 'flat' } }, { label: 'No footer', set: { footer: false } }],
    states: [],
    render: (s) => `<nve-card${at('container', opt(s.container))} style="width:min(300px,100%)">
  <nve-card-header><h3 nve-text="heading sm medium">${esc(s.title)}</h3></nve-card-header>
  <nve-card-content><p nve-text="body">${esc(s.body)}</p></nve-card-content>${s.footer ? `
  <nve-card-footer>
    <div nve-layout="row gap:xs">
      <nve-button container="flat" style="margin-left:auto">Cancel</nve-button>
      <nve-button interaction="emphasis">Open</nve-button>
    </div>
  </nve-card-footer>` : ''}
</nve-card>`,
    do: ['<nve-card style="width:200px"><nve-card-header>Report</nve-card-header><nve-card-content>Ready to download.</nve-card-content></nve-card>', 'One card, one thing.'],
    dont: ['<nve-card style="width:200px"><nve-card-content>Name, price, rating, stock, seller, shipping, returns, size, colour...</nve-card-content></nve-card>', 'Too much in one card. Pick what matters.'],
    a11y: ['A card is just a container. Make one clear heading inside it.', 'If the whole card is a link, use one link, not many.', 'Buttons inside are reached with Tab in reading order.', 'Keep card text short and scannable.']
  },
  {
    id: 'dashboard', tag: 'nve-dashboard', name: 'Dashboard',
    about: 'A dashboard places panels on a grid. People can move and resize the panels, and the layout can be saved.',
    when: 'Use it when people want their own mix of charts and numbers. Give each panel a fixed id so layouts can be restored.',
    try: 'Switch on "Rearrangeable" and drag a panel header.',
    controls: [ctl.bool('rearrangeable', 'Rearrangeable', true), ctl.bool('fullscreenable', 'Full screen button'), ctl.sel('guides', 'Guides', ['auto', 'visible', 'hidden'])],
    variants: [], states: [], gallery: false,
    render: (s) => `<nve-dashboard${at('rearrangeable', s.rearrangeable)}${at('fullscreenable', s.fullscreenable)} guides="${s.guides}" style="height: 360px; width: 100%; min-width: 480px; --row-size: 80px" value='${dashValue}'>
  <nve-dashboard-panel id="dash-training" min-column-span="2" min-row-span="2">
    <nve-dashboard-panel-header>Training</nve-dashboard-panel-header>
    <nve-dashboard-panel-content>78% complete</nve-dashboard-panel-content>
  </nve-dashboard-panel>
  <nve-dashboard-panel id="dash-gpus" min-column-span="2" min-row-span="2">
    <nve-dashboard-panel-header>GPUs</nve-dashboard-panel-header>
    <nve-dashboard-panel-content>8 active</nve-dashboard-panel-content>
  </nve-dashboard-panel>
  <nve-dashboard-panel id="dash-jobs" min-column-span="2" min-row-span="2">
    <nve-dashboard-panel-header>Jobs</nve-dashboard-panel-header>
    <nve-dashboard-panel-content>3 running</nve-dashboard-panel-content>
  </nve-dashboard-panel>
</nve-dashboard>`,
    do: ['<span nve-text="body">Each panel has a clear title and one idea.</span>', 'Panels people can scan in seconds.'],
    dont: ['<span nve-text="body">Twenty panels, all the same size.</span>', 'Nothing stands out. Pick what matters.'],
    a11y: ['Moving panels must also work with the keyboard. Check the rearrange controls.', 'Give every panel a title.', 'Do not depend on colour only in charts.', 'On phones, panels stack in one column.']
  },
  {
    id: 'divider', tag: 'nve-divider', name: 'Divider',
    about: 'A divider is a thin line that separates related groups, in a layout or a menu.',
    when: 'Use it to split content into groups when space alone is not enough. Do not use it between every item.',
    try: 'Change Direction to "vertical".',
    controls: [ctl.sel('orientation', 'Direction', ['horizontal', 'vertical'])],
    variants: [{ label: 'Horizontal', set: { orientation: 'horizontal' } }, { label: 'Vertical', set: { orientation: 'vertical' } }],
    states: [],
    render: (s) => s.orientation === 'vertical'
      ? `<div style="display:flex;align-items:center;gap:12px;height:32px"><span>Left</span><nve-divider orientation="vertical"></nve-divider><span>Right</span></div>`
      : `<div style="display:grid;gap:12px;width:min(240px,100%)"><span>Above</span><nve-divider></nve-divider><span>Below</span></div>`,
    do: ['<div style="display:grid;gap:8px;width:200px"><span>Profile</span><nve-divider></nve-divider><span>Log out</span></div>', 'Separate two different groups.'],
    dont: ['<div style="display:grid;gap:4px;width:200px"><span>A</span><nve-divider></nve-divider><span>B</span><nve-divider></nve-divider><span>C</span><nve-divider></nve-divider><span>D</span></div>', 'Lines everywhere make the page noisy.'],
    a11y: ['A divider is only decoration. Screen readers can skip it.', 'Do not use it to show meaning that is not in the text.', 'Use headings to name the groups.', 'Check that the line has enough contrast.']
  },
  {
    id: 'iframe', tag: 'nve-iframe', name: 'Iframe',
    about: 'An iframe shows a separate page inside your page. This one also copies the theme, so the content matches.',
    when: 'Use it for content you do not fully trust or that must stay isolated. Avoid it for normal page content.',
    try: 'Change the Sandbox choice and read what each one allows.',
    controls: [ctl.sel('sandbox', 'Sandbox', ['allow-scripts', 'none (strict)', 'allow-scripts allow-forms']), ctl.num('height', 'Height (px)', 60, 200, 10, 90)],
    variants: [], states: [], gallery: false,
    render: (s) => `<nve-iframe aria-label="Example isolated content"${s.sandbox.startsWith('none') ? '' : ` sandbox="${s.sandbox}"`} style="width:min(360px,100%);height:${s.height}px">
  <template>
    <p style="font-family:sans-serif">This text lives in its own page.</p>
  </template>
</nve-iframe>`,
    do: ['<span nve-text="body">Show a customer\'s own HTML preview.</span>', 'Isolated content that you do not control.'],
    dont: ['<span nve-text="body">Put your own navigation menu in an iframe.</span>', 'Keyboard focus and sizing get awkward. Use normal layout.'],
    a11y: ['Always set aria-label so people know what the frame holds.', 'Keep the sandbox as strict as you can.', 'Avoid scrollbars inside scrollbars.', 'Test keyboard Tab through the frame.']
  },
  {
    id: 'page', tag: 'nve-page', name: 'Page',
    about: 'A page lays out a whole app screen in named regions: header, sides, main content and footer.',
    when: 'Use it as the frame of an app. Fill only the slots you need.',
    try: 'Switch off "Left panel" to see main content fill the space.',
    controls: [ctl.bool('left', 'Left panel', true), ctl.bool('right', 'Right panel'), ctl.bool('footer', 'Footer')],
    variants: [], states: [], gallery: false,
    render: (s) => `<div style="height:300px;width:100%;min-width:520px;position:relative;overflow:hidden;transform:translateZ(0);border:1px solid var(--nve-ref-border-color)">
<nve-page style="height:100%">
  <nve-page-header slot="header">
    <nve-logo slot="prefix" size="sm" color="brand-green">PR</nve-logo>
    <h2 nve-text="heading sm" slot="prefix">My app</h2>
  </nve-page-header>${s.left ? `
  <nve-page-panel slot="left" size="sm"><nve-page-panel-content>Menu</nve-page-panel-content></nve-page-panel>` : ''}
  <main nve-layout="column gap:sm pad:md">
    <h1 nve-text="heading">Welcome</h1>
    <p nve-text="body">This is the main content.</p>
  </main>${s.right ? `
  <nve-page-panel slot="right" size="sm"><nve-page-panel-content>Details</nve-page-panel-content></nve-page-panel>` : ''}${s.footer ? `
  <nve-page-panel slot="footer"><nve-page-panel-content>Footer</nve-page-panel-content></nve-page-panel>` : ''}
</nve-page>
</div>`,
    do: ['<span nve-text="body">Header on top, menu on the left, content in the middle.</span>', 'A familiar layout people already understand.'],
    dont: ['<span nve-text="body">Filling every slot, all at once.</span>', 'On a phone there is no room left for content.'],
    a11y: ['Use one main element for the main content.', 'Give the page one h1.', 'Make a "Skip to content" link first.', 'On phones, hide side panels behind a button.']
  },
  {
    id: 'page-header', tag: 'nve-page-header', name: 'Page Header',
    about: 'A page header is the bar across the top of every page. It holds the app name, main links and quick actions.',
    when: 'Use it once per app, at the top of every page.',
    try: 'Press a link in the header. The selected one changes.',
    controls: [ctl.text('title', 'App name', 'Infrastructure'), ctl.bool('actions', 'Show action icons', true)],
    variants: [], states: [], gallery: false,
    render: (s) => `<nve-page-header style="width:100%">
  <nve-logo slot="prefix" size="sm" color="brand-green" aria-label="App logo">PR</nve-logo>
  <h2 slot="prefix" nve-text="heading sm">${esc(s.title)}</h2>
  <nve-button selected container="flat"><a href="#">Overview</a></nve-button>
  <nve-button container="flat"><a href="#">Reports</a></nve-button>${s.actions ? `
  <nve-icon-button slot="suffix" container="flat" icon-name="search" aria-label="Search"></nve-icon-button>
  <nve-icon-button slot="suffix" container="flat" icon-name="bell" aria-label="Alerts"></nve-icon-button>` : ''}
</nve-page-header>`,
    setup: (stage) => stage.querySelectorAll('nve-page-header nve-button').forEach((b) => b.addEventListener('click', () => {
      stage.querySelectorAll('nve-page-header nve-button').forEach((x) => { x.selected = false; });
      b.selected = true;
    })),
    do: ['<span nve-text="body">Three to five main links.</span>', 'Short and easy to scan.'],
    dont: ['<span nve-text="body">Fifteen links in one bar.</span>', 'The bar overflows on phones. Use a menu.'],
    a11y: ['Wrap main links in navigation, with a label.', 'Mark the current page with aria-current.', 'Give icon-only buttons an aria-label.', 'On phones, move links into a menu.']
  },
  {
    id: 'panel', tag: 'nve-panel', name: 'Panel',
    about: 'A panel is a side box with a header and content. It can open and close.',
    when: 'Use it for details about a selected item, or for a filter area next to the main content.',
    try: 'Press the close button, then switch "Side" to right.',
    controls: [ctl.text('title', 'Title', 'Details'), ctl.sel('side', 'Side', ['left', 'right']), ctl.bool('closable', 'Close button', true)],
    variants: [], states: [], gallery: false,
    render: (s) => `<nve-panel behavior-expand expanded side="${s.side}"${at('closable', s.closable)} style="width:260px;height:220px">
  <nve-panel-header>
    <div slot="title">${esc(s.title)}</div>
    <div slot="subtitle">Run 42</div>
  </nve-panel-header>
  <nve-panel-content nve-layout="column gap:sm">
    <div nve-layout="column gap:xs"><label nve-text="body sm muted">State</label><nve-badge status="finished">finished</nve-badge></div>
    <div nve-layout="column gap:xs"><label nve-text="body sm muted">Owner</label><span nve-text="label sm">Asha Verma</span></div>
  </nve-panel-content>
</nve-panel>`,
    do: ['<span nve-text="body">Details of the item you picked.</span>', 'Related to what is on the page.'],
    dont: ['<span nve-text="body">A panel that covers the content it explains.</span>', 'It should sit beside the content.'],
    a11y: ['The close button has a name for screen readers.', 'When it closes, move focus back to what opened it.', 'Give the panel a title.', 'On phones, show it as a drawer.']
  },
  {
    id: 'resize-handle', tag: 'nve-resize-handle', name: 'Resize Handle',
    about: 'A resize handle is a draggable bar between two areas. People drag it to give one area more room.',
    when: 'Use it for split views, like a list and a preview. Always add buttons as a keyboard way too.',
    try: 'Drag the bar up or down with a mouse or your finger.',
    controls: [ctl.sel('orientation', 'Direction', ['horizontal', 'vertical'])],
    variants: [], states: [], gallery: false,
    render: (s) => s.orientation === 'vertical'
      ? `<section id="resize-demo" style="display:grid;width:min(300px,100%);height:180px;grid-template-columns:1fr auto 1fr;border:1px solid var(--nve-ref-border-color)">
  <div style="background:hsla(0,0%,65%,0.1)"></div>
  <nve-resize-handle orientation="vertical" min="20" max="260" value="125" step="20" aria-label="Resize panels"></nve-resize-handle>
  <div></div>
</section>${outLine('Size: 125')}`
      : `<section id="resize-demo" style="display:grid;width:min(300px,100%);height:180px;grid-template-rows:1fr auto 1fr;border:1px solid var(--nve-ref-border-color)">
  <div style="background:hsla(0,0%,65%,0.1)"></div>
  <nve-resize-handle min="20" max="160" value="90" step="20" aria-label="Resize panels"></nve-resize-handle>
  <div></div>
</section>${outLine('Size: 90')}`,
    setup: (stage, s) => {
      const handle = stage.querySelector('nve-resize-handle');
      const split = stage.querySelector('#resize-demo');
      const out = stage.querySelector('[data-out]');
      handle.addEventListener('input', (e) => {
        const v = e.target.value;
        if (s.orientation === 'vertical') split.style.gridTemplateColumns = `${v}px auto 1fr`;
        else split.style.gridTemplateRows = `1fr auto ${v}px`;
        out.textContent = `Size: ${v}`;
      });
    },
    do: ['<span nve-text="body">A handle plus "Smaller" and "Larger" buttons.</span>', 'Works for mouse, touch and keyboard.'],
    dont: ['<span nve-text="body">A thin handle only 2 pixels wide.</span>', 'Hard to grab, especially on touch screens.'],
    a11y: ['Dragging works with a mouse or a finger. In our test, the arrow keys did not move this handle, so add other controls too.', 'Offer "Smaller" and "Larger" buttons for keyboard users.', 'Set aria-label, and minimum and maximum sizes so content is never lost.', 'Make the handle easy to grab on touch screens.']
  },
  {
    id: 'toolbar', tag: 'nve-toolbar', name: 'Toolbar',
    about: 'A toolbar groups a row of controls, like buttons and a search box, for working on one thing.',
    when: 'Use it above a table, editor or canvas. Group related controls with dividers.',
    try: 'Set Container to "flat" and Direction to "vertical".',
    controls: [ctl.sel('container', 'Container', ['default', 'flat', 'inset', 'full']), ctl.sel('orientation', 'Direction', ['horizontal', 'vertical'])],
    variants: [{ label: 'Standard', set: {} }, { label: 'Flat', set: { container: 'flat' } }, { label: 'Inset', set: { container: 'inset' } }],
    states: [],
    render: (s) => `<nve-toolbar${at('container', opt(s.container))}${at('orientation', s.orientation === 'vertical' ? 'vertical' : '')}>
  <nve-button><nve-icon name="add"></nve-icon> Create</nve-button>
  <nve-button><nve-icon name="delete"></nve-icon> Delete</nve-button>
  <nve-divider></nve-divider>
  <nve-icon-button icon-name="refresh" aria-label="Refresh"></nve-icon-button>
  <nve-icon-button icon-name="gear" slot="suffix" aria-label="Settings"></nve-icon-button>
</nve-toolbar>`,
    do: ['<nve-toolbar><nve-button>Create</nve-button><nve-divider></nve-divider><nve-icon-button icon-name="refresh" aria-label="Refresh"></nve-icon-button></nve-toolbar>', 'Group related actions with a divider.'],
    dont: ['<nve-toolbar><nve-button>A</nve-button><nve-button>B</nve-button><nve-button>C</nve-button><nve-button>D</nve-button><nve-button>E</nve-button><nve-button>F</nve-button></nve-toolbar>', 'Too many unnamed actions in one row.'],
    a11y: ['Tab moves through the controls in order.', 'Give icon-only buttons an aria-label.', 'Keep the most used actions first.', 'On phones, let the toolbar scroll or wrap.']
  },
  {
    id: 'workspace', tag: 'nve-workspace', name: 'Workspace',
    about: 'A workspace is an area of panels that people can resize, group and rearrange, like the panels in a code editor.',
    when: 'Use it for power tools with many panels. For simple pages, use a page or cards.',
    try: 'Switch on "Rearrangeable" and drag a panel tab.',
    controls: [ctl.bool('resizable', 'Resizable', true), ctl.bool('rearrangeable', 'Rearrangeable', true), ctl.bool('groupable', 'Groupable', true)],
    variants: [], states: [], gallery: false,
    render: (s) => `<nve-workspace${at('resizable', s.resizable)}${at('rearrangeable', s.rearrangeable)}${at('groupable', s.groupable)} style="height:300px;width:100%;min-width:480px" value='${wsValue}'>
  <nve-workspace-panel id="ws-files">
    <nve-workspace-panel-header>Files</nve-workspace-panel-header>
    <nve-workspace-panel-content>readme.md</nve-workspace-panel-content>
  </nve-workspace-panel>
  <nve-workspace-panel id="ws-editor">
    <nve-workspace-panel-header>Editor</nve-workspace-panel-header>
    <nve-workspace-panel-content>Edit here</nve-workspace-panel-content>
  </nve-workspace-panel>
  <nve-workspace-panel id="ws-notes">
    <nve-workspace-panel-header>Notes</nve-workspace-panel-header>
    <nve-workspace-panel-content>Notes here</nve-workspace-panel-content>
  </nve-workspace-panel>
</nve-workspace>`,
    do: ['<span nve-text="body">Give each panel a fixed id so the layout can be saved.</span>', 'Layouts can be restored next time.'],
    dont: ['<span nve-text="body">Use a workspace for a simple form.</span>', 'Too much power for a simple job.'],
    a11y: ['Every move or resize must have a keyboard option.', 'Name each panel with a header.', 'Offer a "reset layout" button.', 'On small screens, show one panel at a time.']
  }
];
