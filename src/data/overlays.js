import { at, opt, esc, ctl } from './helpers.js';

export const overlays = [
  {
    id: 'dialog', tag: 'nve-dialog', name: 'Dialog',
    about: 'A dialog is a box that opens on top of the page. A modal dialog blocks the page until the person answers.',
    when: 'Use it for a decision or a short task that needs full attention, like "Delete this project?". Do not use it for long forms or simple tips.',
    try: 'Press the button. Close the dialog with Escape. Then switch on "Modal" and open it again.',
    controls: [ctl.text('title', 'Title', 'Delete project?'), ctl.text('body', 'Body', 'This removes the project and all its files.'), ctl.bool('modal', 'Modal', true), ctl.bool('closable', 'Close button', true), ctl.sel('size', 'Size', ['sm', 'md', 'lg', 'default']), ctl.sel('position', 'Position', ['default', 'center', 'top', 'bottom', 'left', 'right'])],
    variants: [], states: [], gallery: false,
    render: (s) => `<nve-button popovertarget="dialog-demo">Open dialog</nve-button>
<nve-dialog id="dialog-demo"${at('modal', s.modal)}${at('closable', s.closable)}${at('size', opt(s.size))}${at('position', opt(s.position))}>
  <nve-dialog-header>
    <h3 nve-text="heading semibold">${esc(s.title)}</h3>
  </nve-dialog-header>
  <p nve-text="body">${esc(s.body)}</p>
  <nve-dialog-footer>
    <nve-button popovertarget="dialog-demo" popovertargetaction="hide">Keep project</nve-button>
    <nve-button interaction="destructive" popovertarget="dialog-demo" popovertargetaction="hide">Delete project</nve-button>
  </nve-dialog-footer>
</nve-dialog>`,
    do: ['<div nve-layout="column gap:xs"><strong nve-text="label">Delete project?</strong><div nve-layout="row gap:xs"><nve-button size="sm">Keep project</nve-button><nve-button size="sm" interaction="destructive">Delete project</nve-button></div></div>', 'A clear question. Buttons say what they do.'],
    dont: ['<div nve-layout="column gap:xs"><strong nve-text="label">Are you sure?</strong><div nve-layout="row gap:xs"><nve-button size="sm">No</nve-button><nve-button size="sm">Yes</nve-button></div></div>', '"Sure about what?" Yes and No are unclear.'],
    a11y: ['Focus moves into the dialog when it opens, and back to the button when it closes.', 'Press Escape to close it.', 'Modal dialogs keep Tab focus inside until closed.', 'Start with a heading so screen readers can tell what the dialog is for.']
  },
  {
    id: 'drawer', tag: 'nve-drawer', name: 'Drawer',
    about: 'A drawer slides in from an edge of the screen. It holds extra content like settings, filters or notes.',
    when: 'Use it for content that belongs to the page but would crowd it. Use a dialog for urgent questions.',
    try: 'Change Position to "right", then open the drawer.',
    controls: [ctl.sel('position', 'Position', ['left', 'right', 'top', 'bottom']), ctl.sel('size', 'Size', ['default', 'sm', 'md', 'lg']), ctl.bool('modal', 'Modal', true), ctl.bool('closable', 'Close button', true)],
    variants: [], states: [], gallery: false,
    render: (s) => `<nve-button popovertarget="drawer-demo">Open drawer</nve-button>
<nve-drawer id="drawer-demo" position="${s.position}"${at('size', opt(s.size))}${at('modal', s.modal)}${at('closable', s.closable)}>
  <nve-drawer-header>
    <h3 nve-text="heading semibold sm">Filters</h3>
  </nve-drawer-header>
  <nve-drawer-content>
    <nve-switch><label>Only my items</label><input type="checkbox" /></nve-switch>
  </nve-drawer-content>
  <nve-drawer-footer>
    <nve-button popovertarget="drawer-demo" popovertargetaction="hide">Done</nve-button>
  </nve-drawer-footer>
</nve-drawer>`,
    do: ['<span nve-text="body">Filters, settings, details of a selected row.</span>', 'Extra content that supports the page.'],
    dont: ['<span nve-text="body">"Your payment failed" in a drawer.</span>', 'Urgent news should not hide off to the side.'],
    a11y: ['Escape closes a modal drawer.', 'Focus moves into the drawer on open and returns to the opener on close.', 'The close button has a name for screen readers.', 'On phones, keep drawers narrow enough to see the page edge.']
  },
  {
    id: 'dropdown', tag: 'nve-dropdown', name: 'Dropdown',
    about: 'A dropdown opens a small floating panel next to a button. It can hold a menu or any other content.',
    when: 'Use it for a short list of actions or a few small controls. For large content, use a drawer or dialog.',
    try: 'Open the dropdown, then press Escape. Change Position to "right".',
    controls: [ctl.sel('position', 'Position', ['bottom', 'top', 'left', 'right']), ctl.sel('alignment', 'Alignment', ['default', 'start', 'center', 'end']), ctl.bool('arrow', 'Arrow'), ctl.bool('closable', 'Close button')],
    variants: [], states: [], gallery: false,
    render: (s) => `<nve-button popovertarget="dropdown-demo">Actions</nve-button>
<nve-dropdown id="dropdown-demo" position="${s.position}"${at('alignment', opt(s.alignment))}${at('arrow', s.arrow)}${at('closable', s.closable)}>
  <nve-menu>
    <nve-menu-item><nve-icon name="edit" slot="prefix"></nve-icon> Rename</nve-menu-item>
    <nve-menu-item><nve-icon name="duplicate" slot="prefix"></nve-icon> Duplicate</nve-menu-item>
    <nve-divider></nve-divider>
    <nve-menu-item status="danger"><nve-icon name="delete" slot="prefix"></nve-icon> Delete</nve-menu-item>
  </nve-menu>
</nve-dropdown>`,
    do: ['<nve-button size="sm">Actions</nve-button>', 'A button whose name hints at what is inside.'],
    dont: ['<nve-button size="sm">...</nve-button>', 'Three dots with no name. Nobody knows what opens.'],
    a11y: ['Press Enter or Space on the button to open it. Escape closes it.', 'Focus moves inside, and back to the button when it closes.', 'Use the Up and Down arrow keys inside a menu.', 'Do not put anything essential only in a dropdown.']
  },
  {
    id: 'dropdown-group', tag: 'nve-dropdown-group', name: 'Dropdown Group',
    about: 'A dropdown group links several dropdowns so they work as one cascading menu (menus that open submenus).',
    when: 'Use it for menus with submenus. Keep it to two levels when you can.',
    try: 'Open the menu, then press "Settings" to open the next level.',
    controls: [], variants: [], states: [], gallery: false,
    render: () => `<nve-button popovertarget="dropdown-group-1">Menu</nve-button>
<nve-dropdown-group>
  <nve-dropdown id="dropdown-group-1">
    <nve-menu>
      <nve-menu-item popovertarget="dropdown-group-2">Settings <nve-icon name="caret" direction="right" size="sm" slot="suffix"></nve-icon></nve-menu-item>
      <nve-menu-item>Help</nve-menu-item>
    </nve-menu>
  </nve-dropdown>
  <nve-dropdown id="dropdown-group-2" position="right">
    <nve-menu>
      <nve-menu-item>Account</nve-menu-item>
      <nve-menu-item>Privacy</nve-menu-item>
    </nve-menu>
  </nve-dropdown>
</nve-dropdown-group>`,
    do: ['<span nve-text="body">Two levels: Settings > Account.</span>', 'Easy to follow with a mouse and keyboard.'],
    dont: ['<span nve-text="body">Five levels of submenus.</span>', 'People get lost. Flatten the menu.'],
    a11y: ['Press Escape to close the menu.', 'Show an arrow icon on items that open submenus.', 'Test every level with a keyboard and on a touch screen.', 'Keep the labels short so each level stays narrow.']
  },
  {
    id: 'notification', tag: 'nve-notification', name: 'Notification',
    about: 'A notification is a short message that slides in to tell people about something new. It does not stop their work.',
    when: 'Use it for updates that arrive on their own, like "Deployment finished". It can have a title and more text than a toast.',
    try: 'Press the button. Then set "Seconds on screen" to 8.',
    controls: [ctl.text('title', 'Title', 'Deployment ready'), ctl.text('body', 'Body', 'The new endpoint is available.'), ctl.sel('position', 'Position', ['top', 'bottom', 'left', 'right']), ctl.sel('status', 'Status', ['default', 'accent', 'success', 'warning', 'danger']), ctl.num('timeout', 'Seconds on screen', 2, 10, 1, 5), ctl.bool('closable', 'Close button', true)],
    variants: [], states: [], gallery: false,
    render: (s) => `<nve-button popovertarget="notification-demo">Show notification</nve-button>
<nve-notification id="notification-demo" position="${s.position}"${at('status', opt(s.status))} close-timeout="${s.timeout * 1000}"${at('closable', s.closable)}>
  <h3 nve-text="label">${esc(s.title)}</h3>
  <p nve-text="body">${esc(s.body)}</p>
</nve-notification>`,
    do: ['<span nve-text="body"><strong>Report ready.</strong> Your monthly report is ready to download.</span>', 'A short title and one useful line.'],
    dont: ['<span nve-text="body"><strong>Update.</strong> Something happened.</span>', 'No detail. People cannot act on it.'],
    a11y: ['Screen readers announce it when it appears.', 'Give people enough time to read it.', 'Keep a way to find it later, because it fades away.', 'Do not use it for errors people must fix.']
  },
  {
    id: 'toggletip', tag: 'nve-toggletip', name: 'Toggletip',
    about: 'A toggletip is a small popup that opens when you press a button. It holds help text and can include links or buttons.',
    when: 'Use it for extra help people may want. If it has only plain text and opens on hover, use a tooltip.',
    try: 'Press the button, then press Escape.',
    controls: [ctl.text('title', 'Title', 'GPU allocation'), ctl.text('body', 'Body', 'Choose a pool that matches the workload.'), ctl.sel('position', 'Position', ['bottom', 'top', 'left', 'right']), ctl.bool('arrow', 'Arrow'), ctl.bool('closable', 'Close button', true)],
    variants: [], states: [], gallery: false,
    render: (s) => `<nve-icon-button popovertarget="toggletip-demo" icon-name="information-circle" aria-label="More about GPU allocation"></nve-icon-button>
<nve-toggletip id="toggletip-demo" position="${s.position}"${at('arrow', s.arrow)}${at('closable', s.closable)}>
  <nve-toggletip-header>${esc(s.title)}</nve-toggletip-header>
  <p nve-text="body">${esc(s.body)}</p>
</nve-toggletip>`,
    do: ['<span nve-text="body">A help icon with a name: "More about billing".</span>', 'The button says what help it opens.'],
    dont: ['<span nve-text="body">Hide the only way to submit the form.</span>', 'Never hide key steps in a popup.'],
    a11y: ['Press Enter or Space on the button to open it. Escape closes it.', 'Unlike tooltips, the content can be reached with the keyboard.', 'Give the button an accessible name.', 'Keep text short.']
  },
  {
    id: 'tooltip', tag: 'nve-tooltip', name: 'Tooltip',
    about: 'A tooltip is a tiny label that shows when you hover or focus an item. It holds plain text only.',
    when: 'Use it to name an icon or add a short hint. Never put links, buttons or important steps in it.',
    try: 'Hover the button, or Tab to it. Change Position.',
    controls: [ctl.text('text', 'Text', 'Copy deployment ID'), ctl.sel('position', 'Position', ['top', 'bottom', 'left', 'right']), ctl.sel('alignment', 'Alignment', ['default', 'start', 'center', 'end']), ctl.num('delay', 'Delay (ms)', 0, 1000, 100, 0)],
    variants: [], states: [], gallery: false,
    render: (s) => `<nve-icon-button id="tooltip-anchor" icon-name="copy" aria-label="Copy"></nve-icon-button>
<nve-tooltip anchor="tooltip-anchor" position="${s.position}"${at('alignment', opt(s.alignment))}${at('open-delay', s.delay ? s.delay : '')}>${esc(s.text)}</nve-tooltip>`,
    do: ['<nve-button size="sm">Copy ID</nve-button>', 'Buttons with clear words do not need a tooltip.'],
    dont: ['<span nve-text="body">A link inside a tooltip.</span>', 'People cannot reach it. Use a toggletip.'],
    a11y: ['The tooltip shows on hover and on keyboard focus.', 'It uses plain text, so screen readers can read it as a description.', 'Escape hides it.', 'Touch screens cannot hover. Do not rely on tooltips for key info.']
  }
];
