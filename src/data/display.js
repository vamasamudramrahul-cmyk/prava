import { at, opt, esc, ctl } from './helpers.js';

const colors = ['default', 'red-cardinal', 'gray-slate', 'gray-denim', 'blue-indigo', 'blue-cobalt', 'blue-sky', 'teal-cyan', 'green-mint', 'green-grass', 'yellow-amber', 'orange-pumpkin', 'red-tomato', 'pink-magenta', 'purple-plum', 'purple-violet', 'brand-green'];
const statuses = ['default', 'scheduled', 'queued', 'pending', 'starting', 'running', 'restarting', 'stopping', 'finished', 'failed', 'unknown', 'ignored', 'accent', 'warning', 'success', 'danger'];

const fmt = (id, name, about, when, tryIt, controls, variants, render, doGood, doBad, a11y) => ({
  id, tag: `nve-${id}`, name, about, when, try: tryIt, controls, variants, states: [], render, do: doGood, dont: doBad, a11y
});

export const display = [
  {
    id: 'avatar', tag: 'nve-avatar', name: 'Avatar',
    about: 'An avatar is a small badge for a person or bot. It shows initials, a picture or an icon.',
    when: 'Use it next to a name or message to show who it belongs to.',
    try: 'Change the Color and Size. Switch on "Show icon".',
    controls: [ctl.text('text', 'Initials', 'AV'), ctl.sel('size', 'Size', ['default', 'xs', 'sm', 'md', 'lg']), ctl.sel('color', 'Color', colors), ctl.bool('icon', 'Show icon'), ctl.bool('group', 'Show as group')],
    variants: [{ label: 'Initials', set: {} }, { label: 'Icon', set: { icon: true } }, { label: 'Group', set: { group: true } }, { label: 'Large blue', set: { size: 'lg', color: 'blue-cobalt' } }],
    states: [],
    render: (s) => s.group
      ? `<nve-avatar-group>
  <nve-avatar color="red-cardinal">AV</nve-avatar>
  <nve-avatar color="blue-cobalt">RK</nve-avatar>
  <nve-avatar color="green-grass">SN</nve-avatar>
  <nve-avatar>+3</nve-avatar>
</nve-avatar-group>`
      : `<nve-avatar${at('size', opt(s.size))}${at('color', opt(s.color))} aria-label="${esc(s.text)}">${s.icon ? '<nve-icon name="person"></nve-icon>' : esc(s.text)}</nve-avatar>`,
    do: ['<span style="display:inline-flex;align-items:center;gap:8px"><nve-avatar size="sm" color="blue-cobalt">AV</nve-avatar> Asha Verma</span>', 'Put the person\'s name beside it.'],
    dont: ['<nve-avatar color="blue-cobalt">AVRKSN</nve-avatar>', 'Too many letters. Use two.'],
    a11y: ['An avatar is not interactive by default.', 'Use aria-label or visible text with the full name.', 'Do not rely on colour to tell people apart.', 'If an avatar is a button, make it a real button.']
  },
  {
    id: 'badge', tag: 'nve-badge', name: 'Badge',
    about: 'A badge is a small label that tells the status or category of something nearby.',
    when: 'Use it for states like Running, Failed or New. Keep the word short.',
    try: 'Step through the Status list and watch the icon and colour change.',
    controls: [ctl.text('text', 'Text', 'running'), ctl.sel('status', 'Status', statuses, 'running'), ctl.sel('color', 'Color (instead of status)', colors), ctl.bool('flat', 'Flat'), ctl.bool('emphasis', 'Emphasis')],
    variants: [{ label: 'Running', set: { status: 'running', text: 'running' } }, { label: 'Finished', set: { status: 'finished', text: 'finished' } }, { label: 'Failed', set: { status: 'failed', text: 'failed' } }, { label: 'Warning', set: { status: 'warning', text: 'warning' } }, { label: 'Queued', set: { status: 'queued', text: 'queued' } }],
    states: [],
    render: (s) => `<nve-badge${s.color !== 'default' ? at('color', s.color) : at('status', opt(s.status))}${at('container', s.flat ? 'flat' : '')}${at('prominence', s.emphasis ? 'emphasis' : '')}>${esc(s.text)}</nve-badge>`,
    do: ['<nve-badge status="failed">failed</nve-badge>', 'One clear word. The icon and colour agree with it.'],
    dont: ['<nve-badge status="failed">This job has unfortunately not completed</nve-badge>', 'A sentence does not fit in a badge.'],
    a11y: ['Status is shown with an icon and text, not colour alone.', 'Keep the text visible. Do not hide it.', 'Badges are not interactive. Use a tag if people can press it.', 'Check contrast when you pick custom colours.']
  },
  {
    id: 'chat-message', tag: 'nve-chat-message', name: 'Chat Message',
    about: 'A chat message is a speech bubble for a conversation between people or bots.',
    when: 'Use it for chat, comments and assistant replies. Put the sender\'s avatar before or after the text.',
    try: 'Change Arrow position. Switch on "Mine" to move the bubble to the right.',
    controls: [ctl.text('text', 'Message', 'Your deployment finished. All services are running.'), ctl.sel('arrow', 'Arrow position', ['default', 'top-start', 'top-end', 'bottom-start', 'bottom-end']), ctl.bool('flat', 'Flat'), ctl.bool('mine', 'Mine (right side)')],
    variants: [{ label: 'From the bot', set: {} }, { label: 'From me', set: { mine: true, text: 'Great. Please send me the logs.' } }],
    states: [],
    render: (s) => `<nve-chat-message${at('arrow-position', opt(s.arrow))}${at('container', s.flat ? 'flat' : '')} style="max-width: 320px${s.mine ? '; margin-left: auto' : ''}">
  ${s.mine ? '' : '<nve-avatar slot="prefix" color="gray-denim">AI</nve-avatar>\n  '}${esc(s.text)}${s.mine ? '\n  <nve-avatar slot="suffix" color="green-grass">ME</nve-avatar>' : ''}
</nve-chat-message>`,
    do: ['<nve-chat-message style="max-width:260px"><nve-avatar slot="prefix" color="gray-denim">AI</nve-avatar>Your file is ready.</nve-chat-message>', 'Show who is speaking.'],
    dont: ['<nve-chat-message style="max-width:260px">hello</nve-chat-message>', 'No sender. In a long chat, nobody knows who said it.'],
    a11y: ['Messages are plain text, so screen readers read them in order.', 'Show the sender as text, not only as an avatar.', 'Announce new messages in a live region.', 'Keep a good contrast between text and bubble.']
  },
  {
    id: 'data-grid', tag: 'nve-grid', mod: 'grid', name: 'Data Grid',
    about: 'A data grid is a table with built-in keyboard moves. It shows rows and columns of data.',
    when: 'Use it for lists of items with several facts each. For one or two facts, a simple list is enough.',
    try: 'Switch on "Striped rows". Then click a cell and use the arrow keys to move.',
    controls: [ctl.bool('stripe', 'Striped rows'), ctl.sel('container', 'Container', ['default', 'flat', 'full']), ctl.bool('selected', 'Select second row')],
    variants: [{ label: 'Standard', set: {} }, { label: 'Striped', set: { stripe: true } }, { label: 'Flat', set: { container: 'flat' } }],
    states: [],
    render: (s) => `<nve-grid${at('stripe', s.stripe)}${at('container', opt(s.container))} style="min-width: min(440px, 100%)">
  <nve-grid-header>
    <nve-grid-column>Model</nve-grid-column>
    <nve-grid-column>Status</nve-grid-column>
    <nve-grid-column column-align="end">GPUs</nve-grid-column>
  </nve-grid-header>
  <nve-grid-row>
    <nve-grid-cell>Nemotron</nve-grid-cell>
    <nve-grid-cell><nve-badge status="running">running</nve-badge></nve-grid-cell>
    <nve-grid-cell>8</nve-grid-cell>
  </nve-grid-row>
  <nve-grid-row${at('selected', s.selected)}>
    <nve-grid-cell>Cosmos</nve-grid-cell>
    <nve-grid-cell><nve-badge status="queued">ready</nve-badge></nve-grid-cell>
    <nve-grid-cell>4</nve-grid-cell>
  </nve-grid-row>
  <nve-grid-row>
    <nve-grid-cell>Parakeet</nve-grid-cell>
    <nve-grid-cell><nve-badge status="finished">done</nve-badge></nve-grid-cell>
    <nve-grid-cell>2</nve-grid-cell>
  </nve-grid-row>
</nve-grid>`,
    do: ['<nve-grid><nve-grid-header><nve-grid-column>Name</nve-grid-column><nve-grid-column column-align="end">Count</nve-grid-column></nve-grid-header><nve-grid-row><nve-grid-cell>Apples</nve-grid-cell><nve-grid-cell>12</nve-grid-cell></nve-grid-row></nve-grid>', 'Right-align numbers so they are easy to compare.'],
    dont: ['<nve-grid><nve-grid-header><nve-grid-column>Info</nve-grid-column></nve-grid-header><nve-grid-row><nve-grid-cell>Apples, 12, red, fresh, bin 4</nve-grid-cell></nve-grid-row></nve-grid>', 'Many facts crammed in one cell. Use columns.'],
    a11y: ['Click a cell, then use the arrow keys to move cell to cell.', 'Column titles describe the data below them.', 'Do not show state with colour alone. Badges have words.', 'On small screens, let the table scroll sideways.']
  },
  {
    id: 'dot', tag: 'nve-dot', name: 'Dot',
    about: 'A dot is a tiny marker for a status or a count, placed next to another item.',
    when: 'Use it for "new" or "unread" signs. Add up to two characters for a count.',
    try: 'Type "5" as the count and change Status.',
    controls: [ctl.sel('status', 'Status', ['default', 'accent', 'warning', 'success', 'danger']), ctl.sel('size', 'Size', ['default', 'sm', 'md', 'lg']), ctl.sel('shape', 'Shape', ['circle', 'square']), ctl.text('count', 'Count (max 2 characters)', '')],
    variants: [{ label: 'Plain', set: {} }, { label: 'Accent', set: { status: 'accent' } }, { label: 'Success', set: { status: 'success' } }, { label: 'Warning', set: { status: 'warning' } }, { label: 'Danger', set: { status: 'danger' } }, { label: 'Count', set: { count: '9', status: 'accent' } }],
    states: [],
    render: (s) => `<nve-dot${at('status', opt(s.status))}${at('size', opt(s.size))}${at('shape', opt(s.shape === 'circle' ? '' : s.shape))} aria-label="${s.count ? esc(s.count) + ' new' : 'Status marker'}">${esc(String(s.count).slice(0, 2))}</nve-dot>`,
    do: ['<span style="display:inline-flex;align-items:center;gap:8px">Inbox <nve-dot status="accent" aria-label="3 unread">3</nve-dot></span>', 'The count has a text name for screen readers.'],
    dont: ['<span style="display:inline-flex;align-items:center;gap:8px">Inbox <nve-dot status="danger"></nve-dot></span>', 'A red dot alone. What does it mean?'],
    a11y: ['Give every dot an aria-label that says what it means.', 'Do not use colour alone to show status.', 'Dots are not interactive.', 'Keep counts to two characters.']
  },
  {
    id: 'gauge', tag: 'nve-gauge', name: 'Gauge',
    about: 'A gauge shows one number against its maximum, like how much CPU is used.',
    when: 'Use it for a single live reading. For many values, use a table or a chart.',
    try: 'Set Shape to "half" and Thumb to "needle".',
    controls: [ctl.num('value', 'Value', 0, 100, 1, 66), ctl.sel('status', 'Status', ['default', 'accent', 'success', 'warning', 'danger', 'neutral']), ctl.sel('shape', 'Shape', ['full', 'half']), ctl.sel('thumb', 'Thumb', ['fill', 'dot', 'needle']), ctl.sel('size', 'Size', ['default', 'sm', 'md', 'lg'])],
    variants: [{ label: 'Full ring', set: { shape: 'full' } }, { label: 'Half ring', set: { shape: 'half' } }, { label: 'Needle', set: { shape: 'half', thumb: 'needle' } }, { label: 'Dot', set: { thumb: 'dot' } }],
    states: [{ label: 'Warning', set: { status: 'warning', value: 85 } }, { label: 'Danger', set: { status: 'danger', value: 97 } }],
    render: (s) => `<nve-gauge value="${s.value}"${at('status', opt(s.status))}${at('shape', s.shape === 'half' ? 'half' : '')} thumb="${s.thumb}"${at('size', opt(s.size))} aria-label="CPU use">${s.value}%</nve-gauge>`,
    do: ['<nve-gauge value="72" aria-label="Disk used">72%</nve-gauge>', 'Show the number inside, and name the gauge.'],
    dont: ['<nve-gauge value="72"></nve-gauge>', 'No number and no name. 72 of what?'],
    a11y: ['Set aria-label to say what is measured.', 'Put the value in text inside the gauge.', 'Do not rely on colour for warning levels. Add words.', 'Do not animate a gauge so fast it cannot be read.']
  },
  {
    id: 'icon', tag: 'nve-icon', name: 'Icon',
    about: 'An icon is a small picture from the Elements icon set. Icons can add meaning next to words.',
    when: 'Use an icon with a word, or for very familiar actions. Do not invent your own meanings.',
    try: 'Pick a few icons. Try Direction on the "caret" icon.',
    controls: [ctl.sel('name', 'Icon', ['person', 'gear', 'home', 'bell', 'search', 'star', 'caret', 'arrow', 'check', 'cloud', 'rocketship', 'lock', 'calendar', 'chat-bubble', 'trophy', 'lightbulb']), ctl.sel('size', 'Size', ['default', 'xs', 'sm', 'md', 'lg', 'xl']), ctl.sel('status', 'Status', ['default', 'accent', 'success', 'warning', 'danger']), ctl.sel('direction', 'Direction', ['default', 'up', 'down', 'left', 'right']), ctl.sel('appearance', 'Appearance', ['default', 'outline', 'solid'])],
    variants: [{ label: 'Small', set: { size: 'sm' } }, { label: 'Large', set: { size: 'xl' } }, { label: 'Success', set: { status: 'success', name: 'check' } }, { label: 'Danger', set: { status: 'danger', name: 'bell' } }],
    states: [],
    render: (s) => `<nve-icon name="${s.name}"${at('size', opt(s.size))}${at('status', opt(s.status))}${at('direction', opt(s.direction))}${at('appearance', opt(s.appearance))}></nve-icon>`,
    do: ['<span style="display:inline-flex;align-items:center;gap:6px"><nve-icon name="lock"></nve-icon> Private</span>', 'The icon and the word agree.'],
    dont: ['<span style="display:inline-flex;align-items:center;gap:6px"><nve-icon name="trophy"></nve-icon> Delete</span>', 'The icon does not match the word.'],
    a11y: ['Icons next to text are decoration. Screen readers read the text.', 'A lone icon needs an accessible name. Use aria-label on its button.', 'Do not use colour alone for meaning.', 'Keep icons the same size as nearby text.']
  },
  {
    id: 'logo', tag: 'nve-logo', name: 'Logo',
    about: 'A logo shows the identity of an app or brand as a small square mark.',
    when: 'Use it in the header or on a login page. Give it one or two letters or an image.',
    try: 'Change the Color and the Size.',
    controls: [ctl.text('text', 'Letters', 'PR'), ctl.sel('color', 'Color', colors, 'brand-green'), ctl.sel('size', 'Size', ['default', 'sm', 'md', 'lg'])],
    variants: [{ label: 'Small', set: { size: 'sm' } }, { label: 'Large', set: { size: 'lg' } }, { label: 'Blue', set: { color: 'blue-indigo' } }],
    states: [],
    render: (s) => `<nve-logo aria-label="PRAVA"${at('color', opt(s.color))}${at('size', opt(s.size))}>${esc(s.text)}</nve-logo>`,
    do: ['<span style="display:inline-flex;align-items:center;gap:8px"><nve-logo size="sm" aria-label="PRAVA">PR</nve-logo> PRAVA</span>', 'Pair the mark with the app name.'],
    dont: ['<nve-logo size="sm">Welcome to my long app name</nve-logo>', 'Too much text for a small mark.'],
    a11y: ['Set aria-label with the brand name.', 'If it is a link home, make it a real link.', 'Keep enough contrast between text and background.', 'Do not rely on the logo alone to show where people are.']
  },
  {
    id: 'meter', tag: 'nve-meter', name: 'Meter',
    about: 'A meter shows a value inside a known range, like storage used out of 128 GB.',
    when: 'Use it for amounts that are not a task in progress. For a task that finishes, use a progress bar.',
    try: 'Switch on "Show as group" to see how a stored amount splits into parts.',
    controls: [ctl.num('value', 'Value', 0, 128, 2, 58), ctl.sel('status', 'Status', ['default', 'accent', 'success', 'warning', 'danger']), ctl.bool('group', 'Show as group')],
    variants: [{ label: 'Single', set: {} }, { label: 'Group', set: { group: true } }, { label: 'Warning', set: { status: 'warning', value: 110 } }],
    states: [],
    render: (s) => s.group
      ? `<nve-meter-group aria-label="Storage" style="width:min(320px,100%)">
  <nve-meter value="16" max="128" color="blue-cobalt" aria-label="Apps" aria-valuetext="16 GB of 128 GB"></nve-meter>
  <nve-meter value="24" max="128" color="teal-cyan" aria-label="Media" aria-valuetext="24 GB of 128 GB"></nve-meter>
  <nve-meter value="10" max="128" color="yellow-amber" aria-label="System" aria-valuetext="10 GB of 128 GB"></nve-meter>
</nve-meter-group>`
      : `<nve-meter value="${s.value}" max="128"${at('status', opt(s.status))} aria-label="Storage used" aria-valuetext="${s.value} GB of 128 GB used" style="width:min(320px,100%)"></nve-meter>`,
    do: ['<div style="width:220px"><nve-meter value="58" max="128" aria-label="Storage used" aria-valuetext="58 GB of 128 GB used"></nve-meter><p nve-text="body sm">58 GB of 128 GB used</p></div>', 'Say the amounts in words too.'],
    dont: ['<div style="width:220px"><nve-meter value="58" max="128"></nve-meter></div>', 'No name and no words. A screen reader says almost nothing.'],
    a11y: ['Set aria-label and aria-valuetext, like "58 GB of 128 GB used".', 'Show the numbers in text for everyone.', 'Do not use colour alone to show the level.', 'For a group, name every part.']
  },
  {
    id: 'sparkline', tag: 'nve-sparkline', name: 'Sparkline',
    about: 'A sparkline is a tiny chart with no axes. It shows the shape of data in a small space, like inside a table cell.',
    when: 'Use it to show a trend at a glance. For exact values, use a full chart or a table.',
    try: 'Change the numbers, then switch Mark to "column".',
    controls: [ctl.text('data', 'Numbers (commas)', '14, 18, 17, 20, 19, 24, 21'), ctl.sel('mark', 'Mark', ['line', 'area', 'gradient', 'column', 'winloss']), ctl.sel('interpolation', 'Line style', ['linear', 'smooth', 'step']), ctl.sel('size', 'Size', ['default', 'xs', 'sm', 'md', 'lg', 'xl']), ctl.bool('last', 'Mark last point'), ctl.bool('max', 'Mark highest')],
    variants: [{ label: 'Line', set: { mark: 'line' } }, { label: 'Area', set: { mark: 'area' } }, { label: 'Gradient', set: { mark: 'gradient' } }, { label: 'Column', set: { mark: 'column' } }, { label: 'Win / loss', set: { mark: 'winloss', data: '5, -3, 2, -1, 4, 0, 3' } }],
    states: [],
    render: (s) => {
      const nums = String(s.data).split(/[,\s]+/).map(Number).filter((n) => !Number.isNaN(n));
      return `<nve-sparkline aria-label="Requests over the last week" data="[${nums.join(', ')}]" mark="${s.mark}" interpolation="${s.interpolation}"${at('size', opt(s.size))}${at('denote-last', s.last)}${at('denote-max', s.max)}></nve-sparkline>`;
    },
    do: ['<span style="display:inline-flex;align-items:center;gap:8px">Requests <nve-sparkline aria-label="Requests this week" data="[3,5,4,8,7,9]"></nve-sparkline> <strong>+12%</strong></span>', 'Put the main number beside the trend.'],
    dont: ['<nve-sparkline data="[3,5,4,8,7,9]" size="xl"></nve-sparkline>', 'No name, no number. What does it show?'],
    a11y: ['Set aria-label to describe the trend, like "Requests up this week".', 'Show the latest value as text next to it.', 'Do not rely on colour for good or bad.', 'A sparkline gives the shape only. Offer the data in a table.']
  },
  {
    id: 'tag', tag: 'nve-tag', name: 'Tag',
    about: 'A tag is a small label that groups content by topic. People can press it to filter, or remove it.',
    when: 'Use it for topics, filters and keywords. For a status, use a badge.',
    try: 'Switch on Closable and press the x.',
    controls: [ctl.text('text', 'Text', 'machine-learning'), ctl.sel('color', 'Color', colors), ctl.bool('closable', 'Closable'), ctl.bool('emphasis', 'Emphasis')],
    variants: [{ label: 'Standard', set: {} }, { label: 'Blue', set: { color: 'blue-cobalt' } }, { label: 'Green', set: { color: 'green-grass' } }, { label: 'Closable', set: { closable: true } }],
    states: [],
    render: (s) => `<nve-tag${at('color', opt(s.color))}${at('closable', s.closable)}${at('prominence', s.emphasis ? 'emphasis' : '')}>${esc(s.text)}</nve-tag>`,
    setup: (stage) => {
      const tag = stage.querySelector('nve-tag');
      tag.addEventListener('close', () => { tag.hidden = true; });
    },
    do: ['<div nve-layout="row gap:xs"><nve-tag>python</nve-tag><nve-tag>robotics</nve-tag></div>', 'Short topic words in a row.'],
    dont: ['<nve-tag>A very long phrase that is really a whole sentence</nve-tag>', 'A tag is a keyword, not a sentence.'],
    a11y: ['A tag that can be pressed is a real button. Enter and Space work.', 'The close button has a name that includes the tag text.', 'Do not use colour as the only way to group tags.', 'Keep the text short enough to fit on a phone.']
  },
  fmt('format-bytes', 'Format Bytes', 'Turns a big number of bytes into easy words, like "1.5 MB". It follows the local language.', 'Use it for file sizes and memory. Let it pick the unit, or set one.', 'Change the number and the Unit.',
    [ctl.num('value', 'Bytes', 0, 5000000000, 1000000, 1500000), ctl.sel('display', 'System', ['decimal', 'binary']), ctl.sel('unit', 'Unit', ['auto', 'kb', 'mb', 'gb']), ctl.sel('unitDisplay', 'Unit style', ['short', 'long'])],
    [{ label: 'Decimal (KB = 1000)', set: { display: 'decimal' } }, { label: 'Binary (KiB = 1024)', set: { display: 'binary' } }, { label: 'Long names', set: { unitDisplay: 'long' } }],
    (s) => `<nve-format-bytes${at('display', s.display)}${at('unit', s.unit === 'auto' ? '' : s.unit)}${at('unit-display', s.unitDisplay)}>${s.value}</nve-format-bytes>`,
    ['<nve-format-bytes>1048576</nve-format-bytes>', 'People read "1 MB" faster than 1048576.'], ['<span>1048576 bytes</span>', 'A long number is hard to read.'],
    ['It renders text, so screen readers read it normally.', 'Pick decimal or binary and stay with it across the app.', 'The language comes from the device.', 'Show the unit. A bare number is unclear.']),
  fmt('format-datetime', 'Format Datetime', 'Shows a date and time in a friendly way, in the reader\'s own language and style.', 'Use it whenever you show a date. It saves you from writing your own date code.', 'Change Date style, then try Time style.',
    [ctl.text('date', 'Date (ISO)', '2026-12-13T04:20:17Z'), ctl.sel('dateStyle', 'Date style', ['long', 'full', 'medium', 'short']), ctl.sel('timeStyle', 'Time style', ['none', 'short', 'medium']), ctl.text('locale', 'Language (e.g. en-GB, hi-IN)', '')],
    [{ label: 'Long', set: { dateStyle: 'long' } }, { label: 'Short', set: { dateStyle: 'short' } }, { label: 'With time', set: { timeStyle: 'short' } }],
    (s) => `<nve-format-datetime date-style="${s.dateStyle}"${at('time-style', s.timeStyle === 'none' ? '' : s.timeStyle)}${at('locale', s.locale)}>${esc(s.date)}</nve-format-datetime>`,
    ['<nve-format-datetime date-style="long">2026-12-13T04:20:17Z</nve-format-datetime>', 'Clear for everyone.'], ['<span>12/13/26</span>', 'Is that 13 December or a day 12 of month 13? Be clear.'],
    ['It uses a real time element so machines can read it.', 'Show the time zone when it matters.', 'Prefer words for months: "13 December".', 'Use the same style across the app.']),
  fmt('format-number', 'Format Number', 'Formats numbers with the right commas, currency, percent or short forms like "1.2M".', 'Use it for prices, counts and percentages so they look right in every country.', 'Set Style to "currency" and Currency to "INR".',
    [ctl.text('number', 'Number', '1234567.89'), ctl.sel('style', 'Style', ['decimal', 'currency', 'percent']), ctl.text('currency', 'Currency code', 'USD'), ctl.sel('notation', 'Notation', ['standard', 'compact'])],
    [{ label: 'Plain', set: { style: 'decimal' } }, { label: 'Currency', set: { style: 'currency' } }, { label: 'Percent', set: { style: 'percent', number: '0.42' } }, { label: 'Compact', set: { notation: 'compact' } }],
    (s) => `<nve-format-number${at('format-style', s.style)}${s.style === 'currency' ? at('currency', s.currency) : ''}${at('notation', s.notation === 'standard' ? '' : s.notation)}>${esc(s.number)}</nve-format-number>`,
    ['<nve-format-number format-style="currency" currency="USD">1234.5</nve-format-number>', 'Currency adds the symbol and the right commas.'], ['<span>1234.5 dollars</span>', 'No grouping and an awkward unit.'],
    ['It renders text, so screen readers read it as a number.', 'Always show the currency or unit.', 'Use compact notation only when exact values are not needed.', 'Right-align numbers in tables.']),
  fmt('format-relative-time', 'Format Relative Time', 'Shows how long ago (or how far away) a date is, like "3 days ago".', 'Use it for recent activity, like comments. For old dates, show the real date.', 'Change Days ago, then set Style to "short".',
    [ctl.num('days', 'Days ago', -30, 400, 1, 3), ctl.sel('numeric', 'Numeric', ['always', 'auto']), ctl.sel('style', 'Style', ['long', 'short', 'narrow']), ctl.sel('unit', 'Unit', ['auto', 'day', 'week', 'month', 'year'])],
    [{ label: '3 days ago', set: { days: 3 } }, { label: 'Yesterday (auto)', set: { days: 1, numeric: 'auto' } }, { label: 'A year ago', set: { days: 365 } }],
    (s) => `<nve-format-relative-time${at('numeric', s.numeric)}${at('format-style', s.style)}${at('unit', s.unit === 'auto' ? '' : s.unit)}>${new Date(Date.now() - s.days * 86400000).toISOString()}</nve-format-relative-time>`,
    ['<nve-format-relative-time numeric="auto">2026-12-12T12:00:00Z</nve-format-relative-time>', '"yesterday" is friendlier than "1 day ago".'], ['<span>1670000000 seconds</span>', 'Nobody can read that.'],
    ['It uses a real time element, so the exact date is kept for machines.', 'Also show the full date on hover or in a title.', 'Relative times go stale. The sync setting keeps them fresh.', 'Do not use it for deadlines. Show the date.']),
  fmt('format-truncate', 'Format Truncate', 'Cuts long text with "..." in the start, middle or end. Screen readers still read all of it.', 'Use it for long names, paths and IDs in small spaces. Keep the part people need to see.', 'Drag the Width and switch Position.',
    [ctl.text('text', 'Text', 'training-pipeline-2026-08-05-production'), ctl.sel('position', 'Cut at', ['end', 'center', 'start']), ctl.sel('strategy', 'Strategy', ['character', 'word', 'path']), ctl.num('width', 'Width (px)', 80, 360, 10, 180)],
    [{ label: 'Cut the end', set: { position: 'end' } }, { label: 'Cut the middle', set: { position: 'center' } }, { label: 'Cut the start', set: { position: 'start' } }],
    (s) => `<div style="width:${s.width}px;max-width:100%"><nve-format-truncate position="${s.position}"${at('strategy', s.strategy === 'character' ? '' : s.strategy)}>${esc(s.text)}</nve-format-truncate></div>`,
    ['<div style="width:160px"><nve-format-truncate position="center">report-final-version-2026.pdf</nve-format-truncate></div>', 'Cut the middle of file names. People still see the ending ".pdf".'], ['<div style="width:160px"><nve-format-truncate position="end">report-final-version-2026.pdf</nve-format-truncate></div>', 'The file type is cut off.'],
    ['The full text stays available to screen readers.', 'Show the full text on hover, or in a detail view.', 'Never cut off the only part that tells items apart.', 'On phones, think about wrapping instead.']),
  {
    id: 'list', tag: 'nve-text', mod: 'styles', imp: "@import '@nvidia-elements/styles/typography.css';", name: 'List',
    about: 'List styles give ordered, bulleted and navigation lists the same spacing and type as the rest of Elements. You add one attribute to a normal list.',
    when: 'Use a bulleted list for items in no order, a numbered list for steps, and a navigation list for links.',
    try: 'Change Type to "numbered", then edit the items.',
    controls: [ctl.sel('type', 'Type', ['bulleted', 'numbered', 'navigation']), ctl.text('a', 'Item 1', 'Training'), ctl.text('b', 'Item 2', 'Inference'), ctl.text('c', 'Item 3', 'Evaluation')],
    variants: [{ label: 'Bulleted', set: { type: 'bulleted' } }, { label: 'Numbered', set: { type: 'numbered' } }, { label: 'Navigation', set: { type: 'navigation' } }],
    states: [],
    render: (s) => s.type === 'numbered'
      ? `<ol nve-text="list">\n  <li>${esc(s.a)}</li>\n  <li>${esc(s.b)}</li>\n  <li>${esc(s.c)}</li>\n</ol>`
      : s.type === 'navigation'
        ? `<ul nve-text="list nav">\n  <li><a nve-text="link" href="#" aria-current="page">${esc(s.a)}</a></li>\n  <li><a nve-text="link" href="#">${esc(s.b)}</a></li>\n  <li><a nve-text="link" href="#">${esc(s.c)}</a></li>\n</ul>`
        : `<ul nve-text="list">\n  <li>${esc(s.a)}</li>\n  <li>${esc(s.b)}</li>\n  <li>${esc(s.c)}</li>\n</ul>`,
    do: ['<ol nve-text="list"><li>Open the app</li><li>Press Save</li></ol>', 'Use a numbered list for steps in order.'],
    dont: ['<ul nve-text="list"><li>Open the app</li><li>Press Save</li></ul>', 'Bullets hide the order of steps.'],
    a11y: ['Use real ul, ol and li tags. Screen readers say how many items there are.', 'Mark the current page in a navigation list with aria-current.', 'Keep each item short.', 'Do not fake a list with line breaks.']
  },
  {
    id: 'text', tag: 'nve-text', mod: 'styles', imp: "@import '@nvidia-elements/styles/typography.css';", name: 'Text',
    about: 'Text styles set the size, weight and colour of any text with one attribute. They keep type consistent.',
    when: 'Use them on real heading and paragraph tags: h1-h6 for titles, p for body text.',
    try: 'Set Style to "heading", then change Size and Weight.',
    controls: [ctl.text('text', 'Text', 'Learn one element at a time'), ctl.sel('kind', 'Style', ['body', 'heading', 'display', 'label']), ctl.sel('size', 'Size', ['default', 'sm', 'lg', 'xl']), ctl.sel('weight', 'Weight', ['default', 'light', 'medium', 'semibold', 'bold']), ctl.sel('color', 'Color', ['default', 'emphasis', 'muted'])],
    variants: [{ label: 'Body', set: { kind: 'body' } }, { label: 'Heading', set: { kind: 'heading' } }, { label: 'Label', set: { kind: 'label' } }, { label: 'Muted', set: { color: 'muted' } }],
    states: [],
    render: (s) => {
      const tagName = s.kind === 'display' || s.kind === 'heading' ? 'h2' : 'p';
      return `<${tagName} nve-text="${[s.kind, opt(s.size), opt(s.weight), opt(s.color)].filter(Boolean).join(' ')}">${esc(s.text)}</${tagName}>`;
    },
    do: ['<h2 nve-text="heading">Settings</h2>', 'Use a real h2 tag. The style does not change the meaning.'],
    dont: ['<p nve-text="heading">Settings</p>', 'It looks like a heading but screen readers see a paragraph.'],
    a11y: ['Pick the tag for meaning (h1 to h6, p). Pick nve-text for looks.', 'Do not skip heading levels, like h2 to h4.', 'Muted text still needs enough contrast. Do not use it for key info.', 'Never rely on bold or colour alone to carry meaning.']
  }
];
