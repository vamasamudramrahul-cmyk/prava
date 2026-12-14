import { at, opt, esc, ctl, outLine, watch } from './helpers.js';

export const actions = [
  {
    id: 'button', tag: 'nve-button', name: 'Button',
    about: 'A button lets a person do something with one click or tap. For example: save, send or delete.',
    when: 'Use a button for an action on the current page, like Save or Open dialog. If the click goes to another page, use a link instead.',
    try: 'Set Look to "destructive", then switch on Disabled.',
    controls: [
      ctl.text('label', 'Text', 'Save changes'),
      ctl.sel('interaction', 'Look', ['default', 'emphasis', 'destructive']),
      ctl.sel('container', 'Shape', ['default', 'flat', 'inline']),
      ctl.sel('size', 'Size', ['default', 'sm', 'md', 'lg']),
      ctl.bool('disabled', 'Disabled'),
      ctl.bool('pressed', 'Pressed')
    ],
    variants: [
      { label: 'Standard', set: {} },
      { label: 'Emphasis', set: { interaction: 'emphasis' } },
      { label: 'Destructive', set: { interaction: 'destructive', label: 'Delete' } },
      { label: 'Flat', set: { container: 'flat' } },
      { label: 'Small', set: { size: 'sm' } },
      { label: 'Large', set: { size: 'lg' } }
    ],
    states: [
      { label: 'Disabled', set: { disabled: true } },
      { label: 'Pressed', set: { pressed: true } }
    ],
    render: (s) => `<nve-button${at('interaction', opt(s.interaction))}${at('container', opt(s.container))}${at('size', opt(s.size))}${at('disabled', s.disabled)}${at('pressed', s.pressed)}>${esc(s.label)}</nve-button>`,
    do: ['<nve-button interaction="emphasis">Save changes</nve-button>', 'Start with a verb. The words say what will happen.'],
    dont: ['<nve-button interaction="emphasis">Click here</nve-button>', '"Click here" says nothing about the result.'],
    a11y: ['Press Enter or Space to use a button.', 'Tab moves focus to the next button. Shift + Tab moves back.', 'The text inside the button is its name for screen readers, so write clear words.', 'A disabled button cannot be focused. Tell people nearby why it is off.']
  },
  {
    id: 'button-group', tag: 'nve-button-group', name: 'Button Group',
    about: 'A button group puts related buttons side by side. It can also let people pick one or many of them.',
    when: 'Use it for a small set of related choices, like Day / Week / Month. Put it in a toolbar. For long lists, use a select.',
    try: 'Set Selection to "multi", then press two buttons. Both stay selected.',
    controls: [
      ctl.sel('select', 'Selection', ['single', 'multi', 'none']),
      ctl.sel('container', 'Shape', ['default', 'flat', 'rounded']),
      ctl.sel('orientation', 'Direction', ['default', 'vertical']),
      ctl.sel('size', 'Size', ['default', 'sm', 'md', 'lg'])
    ],
    variants: [
      { label: 'Single choice', set: { select: 'single' } },
      { label: 'Many choices', set: { select: 'multi' } },
      { label: 'Rounded', set: { container: 'rounded' } },
      { label: 'Vertical', set: { orientation: 'vertical' } }
    ],
    states: [],
    render: (s) => `<nve-button-group${at('behavior-select', opt(s.select === 'none' ? '' : s.select))}${at('container', opt(s.container))}${at('orientation', opt(s.orientation))}${at('size', opt(s.size))}>
  <nve-button selected>Day</nve-button>
  <nve-button>Week</nve-button>
  <nve-button>Month</nve-button>
</nve-button-group>`,
    do: ['<nve-button-group behavior-select="single"><nve-button selected>Day</nve-button><nve-button>Week</nve-button></nve-button-group>', 'Group buttons that belong to one choice.'],
    dont: ['<nve-button-group><nve-button>Save</nve-button><nve-button>Log out</nve-button><nve-button>Zoom</nve-button></nve-button-group>', 'These actions are not related. Keep them apart.'],
    a11y: ['Tab moves into the group. Use the arrow keys or Tab to reach each button.', 'Press Enter or Space to pick a button.', 'Give icon-only buttons an aria-label.', 'Keep the group small. Three to five buttons is easy to scan.']
  },
  {
    id: 'copy-button', tag: 'nve-copy-button', name: 'Copy Button',
    about: 'A copy button puts a piece of text on the clipboard when pressed. It shows a short hint to say it worked.',
    when: 'Use it next to values people often copy: an ID, a command or a link.',
    try: 'Change the Value, press the button, then paste somewhere.',
    controls: [
      ctl.text('value', 'Value to copy', 'npm install @nvidia-elements/core'),
      ctl.sel('container', 'Shape', ['default', 'flat', 'inline']),
      ctl.sel('size', 'Size', ['default', 'sm', 'md', 'lg']),
      ctl.bool('disabled', 'Disabled')
    ],
    variants: [
      { label: 'Standard', set: {} },
      { label: 'Flat', set: { container: 'flat' } },
      { label: 'Small', set: { size: 'sm' } }
    ],
    states: [{ label: 'Disabled', set: { disabled: true } }],
    render: (s) => `<span style="display:inline-flex;align-items:center;gap:8px"><code>${esc(s.value)}</code><nve-copy-button behavior-copy value="${esc(s.value)}" aria-label="Copy command"${at('container', opt(s.container))}${at('size', opt(s.size))}${at('disabled', s.disabled)}></nve-copy-button></span>`,
    do: ['<span style="display:inline-flex;align-items:center;gap:8px"><code>npm install</code><nve-copy-button behavior-copy value="npm install" aria-label="Copy command"></nve-copy-button></span>', 'Place it right beside the value it copies.'],
    dont: ['<nve-copy-button behavior-copy value="secret-123" aria-label="Copy"></nve-copy-button>', 'Alone, nobody knows what it copies.'],
    a11y: ['Press Enter or Space to copy.', 'Always set aria-label. The icon has no visible words.', 'The copy hint is read out to screen reader users.', 'Copying needs a secure page (https) in most browsers.']
  },
  {
    id: 'drag-handle', tag: 'nve-drag-handle', name: 'Drag Handle',
    about: 'A drag handle is a small grip people use to move an item. The app decides what moves where.',
    when: 'Use it on rows or cards that can be re-ordered. Always offer a keyboard way to move them too.',
    try: 'Press the handle with a mouse or the Space key. Watch the line below.',
    controls: [ctl.bool('pressed', 'Pressed'), ctl.bool('disabled', 'Disabled')],
    variants: [],
    states: [{ label: 'Pressed', set: { pressed: true } }, { label: 'Disabled', set: { disabled: true } }],
    render: (s) => `<div style="display:grid;gap:10px;justify-items:start"><span style="display:inline-flex;align-items:center;gap:8px"><nve-drag-handle aria-label="Move Task 1"${at('pressed', s.pressed)}${at('disabled', s.disabled)}></nve-drag-handle> Task 1</span>${outLine('Not pressed yet.')}</div>`,
    setup: (stage) => watch(stage, 'nve-drag-handle', ['click'], (e, t) => `Handle is ${t.pressed ? 'pressed' : 'not pressed'}.`),
    do: ['<span style="display:inline-flex;align-items:center;gap:8px"><nve-drag-handle aria-label="Move Task 1"></nve-drag-handle> Task 1</span>', 'Say which item the handle moves (aria-label).'],
    dont: ['<nve-drag-handle></nve-drag-handle>', 'No label and no item next to it.'],
    a11y: ['Press Space or Enter to pick the item up, then use the arrow keys.', 'Give every handle an aria-label like "Move Task 1".', 'Drag and drop must never be the only way. Add Up and Down buttons.', 'Announce the new position after a move.']
  },
  {
    id: 'icon-button', tag: 'nve-icon-button', name: 'Icon Button',
    about: 'An icon button is a button that shows only a picture. It saves space for common actions.',
    when: 'Use it for well-known actions in tight spaces, like settings or delete. If the icon is not obvious, use a normal button with text.',
    try: 'Change the Icon, then give it an Accessible name that matches.',
    controls: [
      ctl.sel('icon', 'Icon', ['gear', 'add', 'delete', 'download', 'search', 'menu', 'copy', 'refresh']),
      ctl.text('label', 'Accessible name', 'Settings'),
      ctl.sel('interaction', 'Look', ['default', 'emphasis', 'destructive']),
      ctl.sel('container', 'Shape', ['default', 'flat', 'inline']),
      ctl.sel('size', 'Size', ['default', 'sm', 'md', 'lg']),
      ctl.bool('disabled', 'Disabled'),
      ctl.bool('pressed', 'Pressed')
    ],
    variants: [
      { label: 'Standard', set: {} },
      { label: 'Emphasis', set: { interaction: 'emphasis' } },
      { label: 'Destructive', set: { interaction: 'destructive', icon: 'delete', label: 'Delete' } },
      { label: 'Flat', set: { container: 'flat' } }
    ],
    states: [{ label: 'Disabled', set: { disabled: true } }, { label: 'Pressed', set: { pressed: true } }],
    render: (s) => `<nve-icon-button icon-name="${esc(s.icon)}" aria-label="${esc(s.label)}"${at('interaction', opt(s.interaction))}${at('container', opt(s.container))}${at('size', opt(s.size))}${at('disabled', s.disabled)}${at('pressed', s.pressed)}></nve-icon-button>`,
    do: ['<nve-icon-button icon-name="delete" aria-label="Delete file"></nve-icon-button>', 'The trash icon is well known, and the name says what it does.'],
    dont: ['<nve-icon-button icon-name="sparkles"></nve-icon-button>', 'A vague icon with no name. Nobody can guess it.'],
    a11y: ['Press Enter or Space to use it.', 'aria-label is required. Without it, a screen reader says only "button".', 'Make the touch target at least 24 by 24 pixels. Use size "md" or "lg" on phones.', 'Do not use colour alone to show meaning.']
  },
  {
    id: 'sort-button', tag: 'nve-sort-button', name: 'Sort Button',
    about: 'A sort button cycles through three states: none, ascending and descending. It usually sits in a table header.',
    when: 'Use it on a column header when people can sort that column.',
    try: 'Press the button three times and watch the line below change.',
    controls: [ctl.sel('sort', 'Sort', ['none', 'ascending', 'descending']), ctl.bool('disabled', 'Disabled')],
    variants: [{ label: 'None', set: { sort: 'none' } }, { label: 'Ascending', set: { sort: 'ascending' } }, { label: 'Descending', set: { sort: 'descending' } }],
    states: [{ label: 'Disabled', set: { disabled: true } }],
    render: (s) => `<div style="display:grid;gap:10px;justify-items:start"><span style="display:inline-flex;align-items:center;gap:8px"><strong>Name</strong><nve-sort-button sort="${esc(s.sort)}" aria-label="Sort by name"${at('disabled', s.disabled)}></nve-sort-button></span>${outLine('Sort: ' + s.sort)}</div>`,
    setup: (stage) => watch(stage, 'nve-sort-button', ['sort', 'click'], (e, t) => `Sort: ${t.sort}`),
    do: ['<span style="display:inline-flex;align-items:center;gap:8px"><strong>Name</strong><nve-sort-button sort="ascending" aria-label="Sort by name"></nve-sort-button></span>', 'Put it beside the column title.'],
    dont: ['<nve-sort-button></nve-sort-button>', 'No title and no name. What does it sort?'],
    a11y: ['Press Enter or Space to move to the next sort state.', 'Show the current sort in text somewhere too, so it is not only an icon.', 'Name it: "Sort by name".', 'Also sort the data itself. The button only shows the state.']
  }
];
