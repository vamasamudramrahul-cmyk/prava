import { at, opt, esc, ctl, outLine } from './helpers.js';

const treeHtml = (attrs, withSel) => `<nve-tree${attrs}>
  <nve-tree-node expanded>
    Projects
    <nve-tree-node${withSel ? ' selected' : ''}>Website</nve-tree-node>
    <nve-tree-node>Mobile app</nve-tree-node>
    <nve-tree-node>
      Docs
      <nve-tree-node>Guides</nve-tree-node>
      <nve-tree-node>API</nve-tree-node>
    </nve-tree-node>
  </nve-tree-node>
  <nve-tree-node>
    Archive
    <nve-tree-node>2024</nve-tree-node>
    <nve-tree-node>2025</nve-tree-node>
  </nve-tree-node>
</nve-tree>`;

export const navigation = [
  {
    id: 'breadcrumb', tag: 'nve-breadcrumb', name: 'Breadcrumb',
    about: 'A breadcrumb shows where the person is in a site and gives a quick way back up.',
    when: 'Use it on deep pages, like Home > Shoes > Running. Skip it on flat sites with only a few pages.',
    try: 'Raise Levels to 4, then press a link.',
    controls: [ctl.num('levels', 'Levels', 1, 4, 1, 3), ctl.bool('home', 'Home icon')],
    variants: [], states: [],
    render: (s) => {
      const names = ['Home', 'Shoes', 'Running', 'Trail'];
      const links = names.slice(0, s.levels).map((n, i) => (i === 0 && s.home
        ? `  <nve-icon-button icon-name="home" size="sm"><a href="#" target="_self" aria-label="Home"></a></nve-icon-button>`
        : `  <nve-button><a href="#" target="_self">${n}</a></nve-button>`)).join('\n');
      return `<nve-breadcrumb aria-label="You are here">
${links}
  <span>${['Overview', 'All shoes', 'Running shoes', 'Trail shoes'][s.levels - 1]}</span>
</nve-breadcrumb>`;
    },
    do: ['<nve-breadcrumb><nve-button><a href="#">Home</a></nve-button><nve-button><a href="#">Shoes</a></nve-button><span>Running</span></nve-breadcrumb>', 'Last item is plain text. It is the current page.'],
    dont: ['<nve-breadcrumb><nve-button><a href="#">Home</a></nve-button><nve-button><a href="#">Running</a></nve-button><nve-button><a href="#">Running</a></nve-button></nve-breadcrumb>', 'Repeated names and no current page.'],
    a11y: ['Each step is a real link. Tab to move, Enter to follow.', 'Wrap it in navigation and give it a label like "You are here".', 'The current page is text, not a link.', 'Keep the names short so the trail fits on a phone.']
  },
  {
    id: 'menu', tag: 'nve-menu', name: 'Menu',
    about: 'A menu is a list of choices. Each choice runs a command or opens something.',
    when: 'Use it for a short list of actions, often inside a dropdown. For switching page sections, use tabs.',
    try: 'Press an item and read the line below. Switch on Compact.',
    controls: [ctl.bool('compact', 'Compact'), ctl.bool('icons', 'Show icons', true), ctl.bool('disabled', 'Disable last item')],
    variants: [{ label: 'Standard', set: {} }, { label: 'Compact', set: { compact: true } }, { label: 'With icons', set: { icons: true } }],
    states: [{ label: 'Disabled item', set: { disabled: true } }],
    render: (s) => `<div style="display:grid;gap:10px;justify-items:start"><nve-menu${at('density', s.compact ? 'compact' : '')} style="min-width:200px">
  <nve-menu-item>${s.icons ? '<nve-icon name="person" slot="prefix"></nve-icon>' : ''}Profile</nve-menu-item>
  <nve-menu-item>${s.icons ? '<nve-icon name="gear" slot="prefix"></nve-icon>' : ''}Settings</nve-menu-item>
  <nve-menu-item status="danger"${at('disabled', s.disabled)}>${s.icons ? '<nve-icon name="logout" slot="prefix"></nve-icon>' : ''}Log out</nve-menu-item>
</nve-menu>${outLine('Nothing chosen yet.')}</div>`,
    setup: (stage) => {
      const out = stage.querySelector('[data-out]');
      stage.querySelectorAll('nve-menu-item').forEach((item) => item.addEventListener('click', () => { out.textContent = `You chose: ${item.textContent.trim()}`; }));
    },
    do: ['<nve-menu style="min-width:160px"><nve-menu-item>Rename</nve-menu-item><nve-menu-item status="danger">Delete</nve-menu-item></nve-menu>', 'Verbs. Dangerous items marked clearly.'],
    dont: ['<nve-menu style="min-width:160px"><nve-menu-item>Stuff</nve-menu-item><nve-menu-item>More</nve-menu-item></nve-menu>', 'Vague names. People must guess.'],
    a11y: ['Use Up and Down arrows to move. Press Enter or Space to choose.', 'Put the most used items first.', 'Mark dangerous items with words, not only colour.', 'Keep a menu under about seven items. Group longer ones.']
  },
  {
    id: 'pagination', tag: 'nve-pagination', name: 'Pagination',
    about: 'Pagination lets people move through pages of results with next and previous buttons.',
    when: 'Use it for long lists or tables. For a short list, show everything.',
    try: 'Press the next arrow and watch the page number below.',
    controls: [ctl.num('items', 'Total items', 20, 500, 10, 100), ctl.sel('step', 'Items per page', ['10', '20', '25']), ctl.bool('skippable', 'Skip buttons'), ctl.bool('disabled', 'Disabled')],
    variants: [], states: [],
    render: (s) => `<div style="display:grid;gap:10px;justify-items:start"><nve-pagination value="1" items="${s.items}" step="${s.step}"${at('skippable', s.skippable)}${at('disabled', s.disabled)}></nve-pagination>${outLine('Page 1')}</div>`,
    setup: (stage) => {
      const p = stage.querySelector('nve-pagination');
      const out = stage.querySelector('[data-out]');
      p.addEventListener('change', (e) => { out.textContent = `Page ${e.target.value}`; });
    },
    do: ['<nve-pagination value="1" items="60" step="20"></nve-pagination>', 'Tell people how many items there are.'],
    dont: ['<nve-pagination value="1" items="8" step="10"></nve-pagination>', 'Only one page. Remove the pagination.'],
    a11y: ['All buttons work with Tab, Enter and Space.', 'The page input accepts typed numbers.', 'Keep focus in the list area after the page changes.', 'Tell screen readers the new page, for example "Page 2 of 10".']
  },
  {
    id: 'steps', tag: 'nve-steps', name: 'Steps',
    about: 'Steps show the stages of a process, like a checkout. Each step can show if it is done, has an error, or is next.',
    when: 'Use it for ordered workflows with a clear start and end. For unrelated sections, use tabs.',
    try: 'Press "Step 4". Then switch on Vertical.',
    controls: [ctl.bool('vertical', 'Vertical'), ctl.bool('condensed', 'Condensed'), ctl.bool('select', 'Pressable', true)],
    variants: [{ label: 'Horizontal', set: {} }, { label: 'Vertical', set: { vertical: true } }, { label: 'Condensed', set: { condensed: true } }],
    states: [],
    render: (s) => `<nve-steps${at('vertical', s.vertical)}${at('container', s.condensed ? 'condensed' : '')}${at('behavior-select', s.select)}${s.vertical ? ' style="width: 160px"' : ''}>
  <nve-steps-item status="success">Account</nve-steps-item>
  <nve-steps-item status="danger">Address</nve-steps-item>
  <nve-steps-item selected>Payment</nve-steps-item>
  <nve-steps-item status="pending">Review</nve-steps-item>
  <nve-steps-item disabled>Done</nve-steps-item>
</nve-steps>`,
    do: ['<nve-steps><nve-steps-item status="success">Cart</nve-steps-item><nve-steps-item selected>Pay</nve-steps-item><nve-steps-item status="pending">Done</nve-steps-item></nve-steps>', 'Short names, in the order people do them.'],
    dont: ['<nve-steps><nve-steps-item selected>Fill in the form that asks for your details</nve-steps-item><nve-steps-item>Next</nve-steps-item></nve-steps>', 'Long names. Only two steps. Use something simpler.'],
    a11y: ['Press Tab to reach a step, Enter or Space to choose it.', 'Do not use colour alone. Done and error steps also show icons.', 'Say "Step 2 of 4" in text near the steps.', 'Disabled steps cannot be reached yet. Explain how to unlock them.']
  },
  {
    id: 'tabs', tag: 'nve-tabs', name: 'Tabs',
    about: 'Tabs let people switch between views of related content in the same place.',
    when: 'Use tabs for sibling sections, like Overview / Details / Settings. Do not use them for steps in order.',
    try: 'Press "Settings", then use the arrow keys to switch.',
    controls: [ctl.bool('borderless', 'Borderless'), ctl.sel('alignment', 'Tab position', ['top', 'start', 'end'])],
    variants: [{ label: 'With border', set: {} }, { label: 'Borderless', set: { borderless: true } }],
    states: [],
    gallery: false,
    render: (s) => `<nve-tabs-group id="tabs-demo" alignment="${s.alignment}" style="width:min(420px,100%)">
  <nve-tabs${at('borderless', s.borderless)}${s.alignment === 'top' ? '' : ' vertical'}>
    <nve-tabs-item command="--toggle" commandfor="tabs-demo" value="overview">Overview</nve-tabs-item>
    <nve-tabs-item selected command="--toggle" commandfor="tabs-demo" value="details">Details</nve-tabs-item>
    <nve-tabs-item command="--toggle" commandfor="tabs-demo" value="settings">Settings</nve-tabs-item>
  </nve-tabs>
  <div slot="overview" style="padding:12px">Overview content</div>
  <div slot="details" style="padding:12px">Details content</div>
  <div slot="settings" style="padding:12px">Settings content</div>
</nve-tabs-group>`,
    do: ['<nve-tabs><nve-tabs-item selected>Overview</nve-tabs-item><nve-tabs-item>Billing</nve-tabs-item></nve-tabs>', 'Short names for parallel content.'],
    dont: ['<nve-tabs><nve-tabs-item selected>1</nve-tabs-item><nve-tabs-item>Next page</nve-tabs-item><nve-tabs-item>Misc</nve-tabs-item></nve-tabs>', 'Unclear names that mix pages and sections.'],
    a11y: ['Tab moves into the tab list. Arrow keys move between tabs.', 'The selected tab is announced to screen readers.', 'Keep names short so they fit on a phone.', 'Do not hide something important in a tab nobody opens.']
  },
  {
    id: 'tree', tag: 'nve-tree', name: 'Tree View',
    about: 'A tree view shows a list inside a list, like folders and files. Each branch can open and close.',
    when: 'Use it for real hierarchies: files, categories, settings. If the data is flat, use a list.',
    try: 'Open "Docs". Then set Selection to "single" and choose a node.',
    controls: [ctl.sel('selectable', 'Selection', ['none', 'single', 'multi']), ctl.bool('border', 'Border')],
    variants: [{ label: 'Plain', set: {} }, { label: 'Single select', set: { selectable: 'single' } }, { label: 'Multi select', set: { selectable: 'multi' } }],
    states: [],
    render: (s) => `<div style="display:grid;gap:10px;justify-items:start;min-width:220px">${treeHtml(` behavior-expand${s.selectable !== 'none' ? ` behavior-select selectable="${s.selectable}"` : ''}${at('border', s.border)}`, s.selectable !== 'none')}${outLine('')}</div>`,
    setup: (stage) => {
      const t = stage.querySelector('nve-tree');
      const out = stage.querySelector('[data-out]');
      t.addEventListener('select', (e) => { out.textContent = `Selected: ${e.target.textContent.trim().split('\n')[0]}`; });
    },
    do: ['<nve-tree><nve-tree-node>Fruit<nve-tree-node>Apple</nve-tree-node><nve-tree-node>Mango</nve-tree-node></nve-tree-node></nve-tree>', 'Each branch groups related items.'],
    dont: ['<nve-tree><nve-tree-node>Only item</nve-tree-node></nve-tree>', 'A tree with nothing to open is just a list.'],
    a11y: ['Up and Down arrows move between nodes.', 'Test your own tree with only a keyboard before you ship it.', 'Do not nest more than about four levels deep.', 'Show which node is selected with more than colour.']
  }
];
