import { at, opt, esc, ctl, outLine } from './helpers.js';

const ALL = "import '@nvidia-elements/core/bundles/index.js';";
const P = (o) => ({ imp: ALL, variants: [], states: [], gallery: false, ...o });
const items = ['Nemotron', 'Cosmos', 'Parakeet', 'Riva', 'Morpheus', 'Isaac'];

export const patterns = [
  P({
    id: 'agent', tag: 'nve-steps', name: 'Agent',
    about: 'An agent screen shows an AI helper at work: the steps it took, its reasoning, and a box to ask for more.',
    when: 'Use it for assistants that run longer tasks. Show progress and let people read the reasoning.',
    try: 'Set State to "working". Then type a request and press Send.',
    controls: [ctl.sel('state', 'State', ['idle', 'working', 'done'], 'working')],
    render: (s) => {
      const st = s.state === 'done' ? ['finished', 'finished', 'finished'] : s.state === 'working' ? ['finished', 'running', 'queued'] : ['queued', 'queued', 'queued'];
      const names = ['Read the files', 'Check the data', 'Write the summary'];
      return `<nve-card style="width:min(520px,100%)">
  <nve-card-header><h3 nve-text="heading sm medium">Research task</h3></nve-card-header>
  <nve-card-content nve-layout="column gap:md">
    <nve-progress-bar aria-label="Task progress" value="${s.state === 'done' ? 100 : s.state === 'working' ? 55 : 0}" status="accent"></nve-progress-bar>
    <ul nve-layout="column gap:xs" style="list-style:none;margin:0;padding:0">${names.map((n, i) => `<li nve-layout="row gap:sm align:vertical-center"><nve-badge status="${st[i]}">${st[i]}</nve-badge><span nve-text="body">${n}</span></li>`).join('')}</ul>
    <nve-accordion-group behavior-expand><nve-accordion><nve-accordion-header><h4 nve-text="label">Show reasoning</h4></nve-accordion-header><nve-accordion-content>I compared the two reports, found three gaps and wrote them down in order.</nve-accordion-content></nve-accordion></nve-accordion-group>
    <div nve-layout="row gap:xs align:bottom"><nve-input style="flex:1"><label for="agent-prompt">Ask the agent</label><input id="agent-prompt" placeholder="Add a chart of the results" /></nve-input><nve-button interaction="emphasis" id="agent-send">Send</nve-button></div>
    ${outLine('')}
  </nve-card-content>
</nve-card>`;
    },
    setup: (stage) => stage.querySelector('#agent-send').addEventListener('click', () => {
      const v = stage.querySelector('#agent-prompt');
      stage.querySelector('[data-out]').textContent = v.value ? `Sent to the agent: "${v.value}"` : 'Type a request first.';
      v.value = '';
    }),
    do: ['<div nve-layout="row gap:xs"><nve-badge status="running">running</nve-badge><span nve-text="body">Checking the data</span></div>', 'Say what the agent is doing now.'],
    dont: ['<div nve-layout="row gap:xs"><nve-progress-dot aria-label="Working"></nve-progress-dot></div>', 'Dots only. People cannot tell what is happening.'],
    a11y: ['Announce step changes in a live region.', 'Keep the Send button reachable with Tab and Enter.', 'Put reasoning behind a heading people can open.', 'Give a way to stop a long task.']
  }),
  P({
    id: 'authentication', tag: 'nve-input', name: 'Authentication',
    about: 'Authentication screens let people prove who they are: a sign-in form, a code step and clear errors.',
    when: 'Use it for sign in, sign up and two-step checks. Keep each screen to one job.',
    try: 'Switch Step to "verify", type a code, then to "locked".',
    controls: [ctl.sel('step', 'Step', ['sign in', 'verify', 'locked'])],
    render: (s) => s.step === 'sign in'
      ? `<nve-card style="width:min(380px,100%)"><nve-card-header><h3 nve-text="heading sm medium">Sign in</h3></nve-card-header><nve-card-content nve-layout="column gap:md">
  <nve-input><label for="auth-email">Email</label><input id="auth-email" type="email" autocomplete="email" /></nve-input>
  <nve-password><label for="auth-pass">Password</label><input id="auth-pass" type="password" autocomplete="current-password" /></nve-password>
  <nve-button interaction="emphasis">Continue</nve-button></nve-card-content></nve-card>`
      : s.step === 'verify'
        ? `<nve-card style="width:min(380px,100%)"><nve-card-header><h3 nve-text="heading sm medium">Enter your code</h3></nve-card-header><nve-card-content nve-layout="column gap:md">
  <p nve-text="body">We sent a 6-digit code to a***@example.com.</p>
  <nve-input><label for="auth-code">Code</label><input id="auth-code" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="123456" /><nve-control-message>The code works for 10 minutes</nve-control-message></nve-input>
  <div nve-layout="row gap:xs"><nve-button interaction="emphasis">Verify</nve-button><nve-button container="flat">Send a new code</nve-button></div></nve-card-content></nve-card>`
        : `<nve-alert-group status="danger" style="width:min(380px,100%)"><nve-alert>Too many tries. Wait 15 minutes, or reset your password.</nve-alert></nve-alert-group>`,
    do: ['<nve-input><label>Code</label><input inputmode="numeric" maxlength="6" autocomplete="one-time-code" /></nve-input>', 'The right keyboard and autofill for codes.'],
    dont: ['<nve-input><label>Code</label><input type="text" /></nve-input>', 'No numeric keyboard, no autofill.'],
    a11y: ['Set autocomplete so password managers and code autofill work.', 'Never block paste in password fields.', 'Say what went wrong without revealing which part was wrong.', 'Move focus to the first field of each new step.']
  }),
  P({
    id: 'browse', tag: 'nve-card', name: 'Browse',
    about: 'A browse screen shows a collection people can scan, sort and page through.',
    when: 'Use it for catalogues and galleries. Add sort and a clear count.',
    try: 'Change Sort to "Z to A" and Layout to "list".',
    controls: [ctl.sel('sort', 'Sort', ['A to Z', 'Z to A']), ctl.sel('layout', 'Layout', ['grid', 'list'])],
    render: (s) => {
      const list = [...items].sort((a, b) => (s.sort === 'A to Z' ? a.localeCompare(b) : b.localeCompare(a)));
      return `<div style="width:100%;display:grid;gap:12px"><div nve-layout="row gap:sm align:vertical-center"><span nve-text="body">${list.length} models</span></div>
<div ${s.layout === 'grid' ? 'nve-layout="grid gap:sm span-items:4"' : 'nve-layout="column gap:sm"'}>${list.map((n, i) => `<nve-card><nve-card-header><h4 nve-text="heading xs medium">${n}</h4></nve-card-header><nve-card-content nve-layout="row gap:xs"><nve-tag>${i % 2 ? 'speech' : 'vision'}</nve-tag><nve-badge status="${i % 3 ? 'finished' : 'running'}">${i % 3 ? 'ready' : 'training'}</nve-badge></nve-card-content></nve-card>`).join('')}</div>
<nve-pagination value="1" items="60" step="6"></nve-pagination></div>`;
    },
    do: ['<span nve-text="body">Show "6 models" and a sort control.</span>', 'People know the size of the list.'],
    dont: ['<span nve-text="body">An endless grid with no count.</span>', 'No sense of how much there is.'],
    a11y: ['Use a real list or headings for each item.', 'Keep sort controls labelled.', 'Tell people when the page changes.', 'Make each card one clear target.']
  }),
  P({
    id: 'chat', tag: 'nve-chat-message', name: 'Chat',
    about: 'A chat screen shows messages in order, with a box to write the next one.',
    when: 'Use it for messaging and AI conversations. Keep the newest message in view.',
    try: 'Type a message and press Send (or Enter).',
    controls: [],
    render: () => `<div style="width:min(440px,100%);display:grid;gap:10px">
<nve-scroll-box aria-label="Conversation" style="height:240px" auto-scroll="follow" id="chat-log"><div nve-layout="column gap:sm pad:sm" id="chat-msgs">
  <nve-chat-message style="max-width:300px"><nve-avatar slot="prefix" color="gray-denim">AI</nve-avatar>Hi! How can I help?</nve-chat-message>
</div></nve-scroll-box>
<div nve-layout="row gap:xs align:bottom"><nve-input style="flex:1"><label for="chat-in">Message</label><input id="chat-in" autocomplete="off" /></nve-input><nve-button interaction="emphasis" id="chat-send">Send</nve-button></div></div>`,
    setup: (stage) => {
      const input = stage.querySelector('#chat-in');
      const box = stage.querySelector('#chat-msgs');
      const send = () => {
        const t = input.value.trim(); if (!t) return;
        box.insertAdjacentHTML('beforeend', `<nve-chat-message style="max-width:300px;margin-left:auto">${t.replace(/</g, '&lt;')}<nve-avatar slot="suffix" color="green-grass">ME</nve-avatar></nve-chat-message>`);
        input.value = '';
        setTimeout(() => box.insertAdjacentHTML('beforeend', `<nve-chat-message style="max-width:300px"><nve-avatar slot="prefix" color="gray-denim">AI</nve-avatar>Got it: "${t.slice(0, 40).replace(/</g, '&lt;')}"</nve-chat-message>`), 500);
      };
      stage.querySelector('#chat-send').addEventListener('click', send);
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') send(); });
    },
    do: ['<nve-chat-message style="max-width:240px"><nve-avatar slot="prefix" color="gray-denim">AI</nve-avatar>Your file is ready.</nve-chat-message>', 'Show who is talking.'],
    dont: ['<nve-chat-message style="max-width:240px">...</nve-chat-message>', 'No sender, no content.'],
    a11y: ['Announce new messages in a live region.', 'Enter sends. Make sure Shift + Enter can add a line when you use a textarea.', 'Keep the newest message in view without stealing focus.', 'Label the message box.']
  }),
  P({
    id: 'code', tag: 'nve-copy-button', name: 'Code',
    about: 'A code view shows a file or command with its name and a copy button.',
    when: 'Use it for commands, config and test output people copy.',
    try: 'Switch Language, then press Copy.',
    controls: [ctl.sel('lang', 'Language', ['javascript', 'html', 'css']), ctl.bool('wrap', 'Wrap long lines')],
    render: (s) => {
      const code = { javascript: "import '@nvidia-elements/core/button/define.js';\nconst btn = document.querySelector('nve-button');\nbtn.addEventListener('click', () => console.log('saved'));", html: '<nve-button interaction="emphasis">Save</nve-button>\n<nve-badge status="finished">done</nve-badge>', css: '.card {\n  padding: var(--nve-ref-space-md);\n  border-radius: var(--nve-ref-border-radius-md);\n}' }[s.lang];
      const file = { javascript: 'main.js', html: 'index.html', css: 'styles.css' }[s.lang];
      return `<div style="width:min(560px,100%);border:1px solid var(--p-line);border-radius:10px;overflow:hidden"><div nve-layout="row gap:sm align:vertical-center" style="padding:8px 12px;border-bottom:1px solid var(--p-line)"><nve-icon name="document"></nve-icon><span nve-text="label" style="flex:1">${file}</span><nve-copy-button behavior-copy value="${esc(code)}" aria-label="Copy ${file}"></nve-copy-button></div><pre tabindex="0" aria-label="Code of ${file}" style="margin:0;padding:12px;overflow:auto;font-size:.85rem;${s.wrap ? 'white-space:pre-wrap' : ''}">${esc(code)}</pre></div>`;
    },
    do: ['<code>npm install</code>', 'Short commands in code style with a copy button.'],
    dont: ['<span nve-text="body">npm install</span>', 'Plain text. Hard to copy exactly.'],
    a11y: ['Make the code block focusable (tabindex 0) so it can scroll with the keyboard.', 'Name the copy button with the file.', 'Do not rely on colour for syntax meaning.', 'Keep a mono font and enough contrast.']
  }),
  P({
    id: 'dashboard', tag: 'nve-gauge', name: 'Dashboard',
    about: 'A dashboard puts the most important numbers on one screen: gauges, trends and statuses.',
    when: 'Use it for monitoring. Show 4 to 8 measures, and let people pick the time range.',
    try: 'Change Range to "30 days" and watch the numbers change.',
    controls: [ctl.sel('range', 'Range', ['24 hours', '7 days', '30 days'])],
    render: (s) => {
      const d = { '24 hours': [62, '[10,14,12,18,16,21,19]', 8, 'running'], '7 days': [71, '[14,12,16,20,18,24,27]', 11, 'running'], '30 days': [48, '[20,18,22,17,19,15,14]', 5, 'failed'] }[s.range];
      return `<div nve-layout="grid gap:sm span-items:6" style="width:100%">
  <nve-card><nve-card-header><h4 nve-text="heading xs medium">GPU use</h4></nve-card-header><nve-card-content nve-layout="row gap:md align:center"><nve-gauge value="${d[0]}" aria-label="GPU use">${d[0]}%</nve-gauge></nve-card-content></nve-card>
  <nve-card><nve-card-header><h4 nve-text="heading xs medium">Requests</h4></nve-card-header><nve-card-content nve-layout="column gap:sm"><nve-sparkline aria-label="Requests over ${esc(s.range)}" data="${d[1]}" mark="area"></nve-sparkline><span nve-text="body">${d[2]}k per hour</span></nve-card-content></nve-card>
  <nve-card><nve-card-header><h4 nve-text="heading xs medium">Storage</h4></nve-card-header><nve-card-content nve-layout="column gap:sm"><nve-meter value="${d[0] + 10}" max="128" aria-label="Storage" aria-valuetext="${d[0] + 10} GB of 128 GB"></nve-meter><span nve-text="body">${d[0] + 10} GB of 128 GB</span></nve-card-content></nve-card>
  <nve-card><nve-card-header><h4 nve-text="heading xs medium">Jobs</h4></nve-card-header><nve-card-content nve-layout="column gap:sm"><nve-badge status="${d[3]}">${d[3]}</nve-badge><span nve-text="body">${d[2] * 3} jobs</span></nve-card-content></nve-card>
</div>`;
    },
    do: ['<nve-meter value="58" max="128" aria-label="Storage" aria-valuetext="58 of 128 GB" style="width:160px"></nve-meter>', 'A number and a name for every measure.'],
    dont: ['<nve-meter value="58" max="128" style="width:160px"></nve-meter>', 'No name and no number.'],
    a11y: ['Give every chart a name and a text value.', 'Do not rely on colour alone for good or bad.', 'Keep the reading order logical.', 'Let people pause auto-refresh.']
  }),
  P({
    id: 'editor', tag: 'nve-toolbar', name: 'Editor',
    about: 'An editor is a place to write or change content, with a toolbar of formatting actions.',
    when: 'Use it for notes, descriptions and rich text. Show a word count and save state.',
    try: 'Select some words and press Bold or Italic. They are wrapped in ** or _.',
    controls: [ctl.bool('readonly', 'Read only')],
    render: (s) => `<div style="width:min(560px,100%);display:grid;gap:8px"><nve-toolbar><nve-icon-button icon-name="bold" aria-label="Bold" id="ed-b"${at('disabled', s.readonly)}></nve-icon-button><nve-icon-button icon-name="italic" aria-label="Italic" id="ed-i"${at('disabled', s.readonly)}></nve-icon-button><nve-divider></nve-divider><nve-icon-button icon-name="list-unordered" aria-label="Bullet list" id="ed-l"${at('disabled', s.readonly)}></nve-icon-button></nve-toolbar>
<nve-textarea><label for="ed-text">Notes</label><textarea id="ed-text" rows="6"${at('readonly', s.readonly)}>Write something about your model here.</textarea></nve-textarea>${outLine('')}</div>`,
    setup: (stage) => {
      const ta = stage.querySelector('#ed-text'); const out = stage.querySelector('[data-out]');
      const count = () => { out.textContent = `${(ta.value.trim().match(/\S+/g) || []).length} words`; };
      const wrap = (a, b = a) => { const { selectionStart: s, selectionEnd: e, value: v } = ta; ta.value = v.slice(0, s) + a + v.slice(s, e) + b + v.slice(e); ta.focus(); ta.setSelectionRange(s + a.length, e + a.length); count(); };
      stage.querySelector('#ed-b').addEventListener('click', () => wrap('**'));
      stage.querySelector('#ed-i').addEventListener('click', () => wrap('_'));
      stage.querySelector('#ed-l').addEventListener('click', () => { ta.value = ta.value.replace(/^/gm, '- '); count(); });
      ta.addEventListener('input', count); count();
    },
    do: ['<nve-toolbar><nve-icon-button icon-name="bold" aria-label="Bold"></nve-icon-button></nve-toolbar>', 'Named icon buttons.'],
    dont: ['<nve-toolbar><nve-icon-button icon-name="bold"></nve-icon-button></nve-toolbar>', 'No name for screen readers.'],
    a11y: ['Name every toolbar button.', 'Keep keyboard shortcuts (Ctrl + B) working.', 'Show the save state in text.', 'Never trap focus inside the editor.']
  }),
  P({
    id: 'empty-states', tag: 'nve-icon', name: 'Empty States',
    about: 'An empty state is what people see when there is nothing to show yet: no data, no results or an error.',
    when: 'Use it to explain why it is empty and what to do next.',
    try: 'Step through the Kind list and compare the messages and actions.',
    controls: [ctl.sel('kind', 'Kind', ['first use', 'no results', 'error', 'no access'])],
    render: (s) => {
      const d = { 'first use': ['inbox', 'No projects yet', 'Create your first project to get started.', ['Create project', 'Learn more']], 'no results': ['search', 'No results', 'Try a shorter word or remove a filter.', ['Clear filters']], error: ['exclamation-triangle', 'We could not load this', 'Check your connection and try again.', ['Try again']], 'no access': ['lock', 'You do not have access', 'Ask the owner to add you.', ['Request access']] }[s.kind];
      return `<div nve-layout="column gap:sm align:horizontal-center" style="text-align:center;padding:24px;max-width:360px"><nve-icon name="${d[0]}" size="xl"></nve-icon><h3 nve-text="heading sm medium">${d[1]}</h3><p nve-text="body muted">${d[2]}</p><div nve-layout="row gap:xs">${d[3].map((b, i) => `<nve-button${i === 0 ? ' interaction="emphasis"' : ''}>${b}</nve-button>`).join('')}</div></div>`;
    },
    do: ['<span nve-text="body"><strong>No projects yet.</strong> Create your first one.</span>', 'Says why and what to do.'],
    dont: ['<span nve-text="body">No data</span>', 'Gives no help.'],
    a11y: ['Use a real heading for the message.', 'Make the main action a button.', 'Do not rely on the icon to explain.', 'Move focus to the message when it replaces a list.']
  }),
  P({
    id: 'heatmap', tag: 'var(--nve-sys-visualization-*)', name: 'Heatmap',
    about: 'A heatmap uses colour to show how big values are in a grid, like load by day and hour.',
    when: 'Use it to spot patterns in a lot of data. Show a legend and offer the numbers.',
    try: 'Switch Palette to "diverging" and hover a cell.',
    controls: [ctl.sel('palette', 'Palette', ['sequential', 'diverging'])],
    render: (s) => {
      const tok = (v) => (s.palette === 'sequential' ? `--nve-sys-visualization-sequential-diverging-virdis-${[100, 200, 300, 400, 500, 600, 700, 800, 900, 1000][v]}` : `--nve-sys-visualization-sequential-diverging-red-green-${[100, 200, 300, 400, 500, 600, 700, 800, 900][Math.min(v, 8)]}`);
      const cells = []; for (let d = 0; d < 7; d++) for (let h = 0; h < 12; h++) { const v = Math.floor((Math.abs(Math.sin(d * 3 + h * 1.7)) * 10)) % 10; cells.push(`<span title="Day ${d + 1}, hour ${h * 2}: ${v * 10}%" style="background:var(${tok(v)})"></span>`); }
      return `<div style="display:grid;gap:8px;width:min(480px,100%)"><div class="heat" role="img" aria-label="Heatmap of load by day and hour. Darker means higher.">${cells.join('')}</div><p class="out">Low → high. Hover a cell for its value.</p></div>`;
    },
    do: ['<span nve-text="body">Add a legend and a table of values.</span>', 'People can read exact numbers.'],
    dont: ['<span nve-text="body">Rainbow colours with no legend.</span>', 'Nobody knows which is high.'],
    a11y: ['Give the heatmap a text description.', 'Offer the same data as a table.', 'Do not rely on hue alone. Use light to dark.', 'Make hover info available on focus too.']
  }),
  P({
    id: 'keyboard-shortcut', tag: 'kbd', name: 'Keyboard Shortcut',
    about: 'Keyboard shortcuts let people work fast. Show the keys next to the action and make them easy to find.',
    when: 'Use them for frequent actions. Never make a shortcut the only way.',
    try: 'Click inside the box, then press "/" to jump to search, or "?" to show the list.',
    controls: [ctl.bool('hints', 'Show hints', true)],
    render: (s) => `<div tabindex="0" class="shortcut-box" aria-label="Shortcut area: press slash to search, question mark for help" style="width:min(420px,100%);display:grid;gap:10px;padding:14px;border:1px solid var(--p-line);border-radius:10px">
  <nve-search><label for="sc-search">Search</label><input id="sc-search" type="search" /></nve-search>
  ${s.hints ? '<p nve-text="body sm muted">Press <kbd>/</kbd> to search, <kbd>?</kbd> for help</p>' : ''}
  <ul data-help hidden nve-layout="column gap:xs" style="margin:0;padding-left:18px"><li><kbd>/</kbd> Search</li><li><kbd>?</kbd> Show this list</li><li><kbd>Esc</kbd> Close</li></ul>${outLine('Click here, then press a key.')}</div>`,
    setup: (stage) => {
      const box = stage.querySelector('.shortcut-box'); const help = stage.querySelector('[data-help]'); const out = stage.querySelector('[data-out]');
      box.addEventListener('keydown', (e) => {
        if (e.target.matches('input') && e.key !== 'Escape') return;
        if (e.key === '/') { e.preventDefault(); stage.querySelector('#sc-search').focus(); out.textContent = 'Search focused.'; }
        if (e.key === '?') { help.hidden = !help.hidden; out.textContent = help.hidden ? 'Help hidden.' : 'Help shown.'; }
        if (e.key === 'Escape') { help.hidden = true; box.focus(); out.textContent = 'Closed.'; }
      });
    },
    do: ['<span nve-text="body">Show <kbd>Ctrl</kbd> + <kbd>S</kbd> next to Save.</span>', 'Keys are visible where they are used.'],
    dont: ['<span nve-text="body">Single letters that fire while typing.</span>', 'They break typing for everyone.'],
    a11y: ['Let people turn off or change single-key shortcuts.', 'Do not clash with browser or screen reader keys.', 'Show a help list for shortcuts.', 'Use a real kbd element for key names.']
  }),
  P({
    id: 'logging', tag: 'nve-badge', name: 'Logging',
    about: 'A log list shows events in time order, each with a level, a time and a message.',
    when: 'Use it for activity, jobs and audit trails. Let people filter by level.',
    try: 'Filter to "error", then press "Add log line".',
    controls: [ctl.sel('level', 'Level', ['all', 'info', 'warning', 'error'])],
    render: (s) => `<div style="width:min(560px,100%);display:grid;gap:8px"><div><nve-button size="sm" id="log-add">Add log line</nve-button></div><nve-scroll-box aria-label="Log" style="height:200px;border:1px solid var(--p-line);border-radius:10px"><ul id="log-list" style="list-style:none;margin:0;padding:8px;display:grid;gap:6px;font-family:ui-monospace,monospace;font-size:.82rem"></ul></nve-scroll-box></div>`,
    setup: (stage, s) => {
      const list = stage.querySelector('#log-list');
      const status = { info: 'running', warning: 'pending', error: 'failed' };
      const add = (level, msg, t) => { if (s.level !== 'all' && s.level !== level) return; list.insertAdjacentHTML('beforeend', `<li nve-layout="row gap:sm align:vertical-center"><span>${t}</span><nve-badge status="${status[level]}">${level}</nve-badge><span>${msg}</span></li>`); };
      [['info', 'Job started', '10:01'], ['info', 'Loaded 4 files', '10:02'], ['warning', 'Slow disk', '10:04'], ['error', 'Out of memory', '10:07'], ['info', 'Job restarted', '10:08']].forEach((r) => add(...r));
      let n = 0; stage.querySelector('#log-add').addEventListener('click', () => { add(['info', 'warning', 'error'][n++ % 3], 'New event ' + n, new Date().toTimeString().slice(0, 5)); list.lastElementChild && list.lastElementChild.scrollIntoView({ block: 'nearest' }); });
    },
    do: ['<span nve-layout="row gap:sm align:vertical-center"><nve-badge status="failed">error</nve-badge><span>Out of memory</span></span>', 'Level in words and colour.'],
    dont: ['<span style="color:red">Out of memory</span>', 'Colour only. No level word.'],
    a11y: ['Show the level in text, not only colour.', 'Make the log area scrollable with the keyboard.', 'Announce new errors politely.', 'Use a mono font for easy scanning.']
  }),
  P({
    id: 'media', tag: 'nve-icon-button', name: 'Media',
    about: 'A media layout puts a picture or video above a set of controls: play, seek, volume. This demo is a mock with no real video. The real media controls ship in their own package.',
    when: 'Use it for video and audio. Always show the time and a way to mute.',
    try: 'Press Play. Move the time slider and the volume.',
    controls: [],
    render: () => `<div style="width:min(480px,100%);border:1px solid var(--p-line);border-radius:12px;overflow:hidden"><div style="aspect-ratio:16/9;background:linear-gradient(135deg,var(--nve-sys-visualization-categorical-violet),var(--nve-sys-visualization-categorical-cyan));display:grid;place-items:center;color:#fff"><nve-icon name="film" size="xl"></nve-icon></div>
<div style="padding:10px;display:grid;gap:6px"><nve-range><label for="md-time">Time <span id="md-t">0:00</span></label><input id="md-time" type="range" min="0" max="120" value="0" /></nve-range>
<nve-toolbar container="flat"><nve-icon-button icon-name="rewind-10" aria-label="Back 10 seconds" id="md-back"></nve-icon-button><nve-icon-button icon-name="play" aria-label="Play" id="md-play"></nve-icon-button><nve-icon-button icon-name="fast-forward-10" aria-label="Forward 10 seconds" id="md-fwd"></nve-icon-button><nve-icon-button icon-name="volume" aria-label="Mute" id="md-mute" slot="suffix"></nve-icon-button><nve-range slot="suffix" style="width:90px"><label for="md-vol" class="sr-only">Volume</label><input id="md-vol" type="range" min="0" max="100" value="60" /></nve-range></nve-toolbar></div></div>`,
    setup: (stage) => {
      const t = stage.querySelector('#md-time'); const lab = stage.querySelector('#md-t'); const play = stage.querySelector('#md-play'); const mute = stage.querySelector('#md-mute');
      let timer = null;
      const fmt = (v) => `${Math.floor(v / 60)}:${String(v % 60).padStart(2, '0')}`;
      const show = () => { lab.textContent = fmt(+t.value); };
      const toggle = () => { if (timer) { clearInterval(timer); timer = null; play.setAttribute('icon-name', 'play'); play.setAttribute('aria-label', 'Play'); } else { play.setAttribute('icon-name', 'pause'); play.setAttribute('aria-label', 'Pause'); timer = setInterval(() => { t.value = +t.value + 1; show(); if (+t.value >= 120) toggle(); }, 1000); } };
      play.addEventListener('click', toggle); t.addEventListener('input', show);
      stage.querySelector('#md-back').addEventListener('click', () => { t.value = Math.max(0, +t.value - 10); show(); });
      stage.querySelector('#md-fwd').addEventListener('click', () => { t.value = Math.min(120, +t.value + 10); show(); });
      let muted = false; mute.addEventListener('click', () => { muted = !muted; mute.setAttribute('icon-name', muted ? 'volume-muted' : 'volume'); mute.setAttribute('aria-label', muted ? 'Unmute' : 'Mute'); });
      stage.addEventListener('DOMNodeRemoved', () => timer && clearInterval(timer));
    },
    do: ['<nve-icon-button icon-name="play" aria-label="Play"></nve-icon-button>', 'A named play button.'],
    dont: ['<nve-icon-button icon-name="play"></nve-icon-button>', 'No name. A screen reader says only "button".'],
    a11y: ['Name every control, and update the name when it toggles.', 'Offer captions and a transcript.', 'Never autoplay with sound.', 'Make the time slider usable with arrow keys.']
  }),
  P({
    id: 'navigation-pattern', tag: 'nve-page-header', name: 'Navigation',
    about: 'A navigation pattern gives people a map of the app: a top bar for main areas and a side menu for the pages inside one.',
    when: 'Use a top bar for 3 to 6 main areas and a side menu for the pages in the current area.',
    try: 'Press Reports in the top bar, then pick a page in the side menu.',
    controls: [ctl.bool('side', 'Show side menu', true)],
    render: (s) => `<div style="width:100%;border:1px solid var(--p-line);border-radius:10px;overflow:hidden"><nve-page-header><h2 slot="prefix" nve-text="heading xs">Infra</h2><nve-button container="flat" selected data-area="Overview">Overview</nve-button><nve-button container="flat" data-area="Reports">Reports</nve-button><nve-button container="flat" data-area="Billing">Billing</nve-button></nve-page-header>
<div style="display:grid;grid-template-columns:${s.side ? '170px 1fr' : '1fr'}">${s.side ? '<nve-menu style="border-right:1px solid var(--p-line)"><nve-menu-item>Summary</nve-menu-item><nve-menu-item>Details</nve-menu-item><nve-menu-item>History</nve-menu-item></nve-menu>' : ''}<main style="padding:16px" nve-layout="column gap:xs"><h3 nve-text="heading sm" data-title>Overview: Summary</h3><p nve-text="body muted">Page content goes here.</p></main></div></div>`,
    setup: (stage) => {
      let area = 'Overview'; let page = 'Summary'; const title = stage.querySelector('[data-title]');
      const upd = () => { title.textContent = `${area}: ${page}`; };
      stage.querySelectorAll('[data-area]').forEach((b) => b.addEventListener('click', () => { area = b.dataset.area; stage.querySelectorAll('[data-area]').forEach((x) => { x.selected = x === b; }); upd(); }));
      stage.querySelectorAll('nve-menu-item').forEach((m) => m.addEventListener('click', () => { page = m.textContent.trim(); upd(); }));
    },
    do: ['<span nve-text="body">Mark the current area as selected.</span>', 'People always know where they are.'],
    dont: ['<span nve-text="body">Twelve items in the top bar.</span>', 'It overflows on phones.'],
    a11y: ['Wrap navigation in a nav with a label.', 'Mark the current page (aria-current).', 'Keep the order stable on every page.', 'On phones, move the menu into a drawer.']
  }),
  P({
    id: 'onboarding', tag: 'nve-steps', name: 'Onboarding',
    about: 'Onboarding guides new people through the first steps, one at a time, with clear progress.',
    when: 'Use it for set-up and first-run tours. Keep each step to one job and let people skip.',
    try: 'Press Next until the last step, then Back.',
    controls: [ctl.bool('vertical', 'Vertical')],
    render: (s) => `<div style="width:min(520px,100%);display:grid;gap:14px"><nve-steps${at('vertical', s.vertical)} ${s.vertical ? 'style="width:160px"' : ''}><nve-steps-item selected>Profile</nve-steps-item><nve-steps-item>Team</nve-steps-item><nve-steps-item>Finish</nve-steps-item></nve-steps><nve-card><nve-card-header><h3 nve-text="heading sm medium" id="ob-title">Step 1 of 3: Profile</h3></nve-card-header><nve-card-content><p nve-text="body" id="ob-text">Tell us your name.</p></nve-card-content><nve-card-footer><div nve-layout="row gap:xs"><nve-button id="ob-back" disabled>Back</nve-button><nve-button interaction="emphasis" id="ob-next">Next</nve-button><nve-button container="flat" style="margin-left:auto">Skip</nve-button></div></nve-card-footer></nve-card></div>`,
    setup: (stage) => {
      const names = [['Profile', 'Tell us your name.'], ['Team', 'Invite your team.'], ['Finish', 'You are ready to go!']];
      let i = 0; const items = stage.querySelectorAll('nve-steps-item');
      const paint = () => { items.forEach((it, k) => { it.selected = k === i; it.status = k < i ? 'success' : ''; }); stage.querySelector('#ob-title').textContent = `Step ${i + 1} of 3: ${names[i][0]}`; stage.querySelector('#ob-text').textContent = names[i][1]; stage.querySelector('#ob-back').toggleAttribute('disabled', i === 0); stage.querySelector('#ob-next').textContent = i === 2 ? 'Done' : 'Next'; };
      stage.querySelector('#ob-next').addEventListener('click', () => { i = Math.min(2, i + 1); paint(); });
      stage.querySelector('#ob-back').addEventListener('click', () => { i = Math.max(0, i - 1); paint(); });
    },
    do: ['<span nve-text="body">"Step 2 of 3" and a Skip button.</span>', 'People know the length and can leave.'],
    dont: ['<span nve-text="body">A 12-step tour with no Skip.</span>', 'People give up.'],
    a11y: ['Say "Step 2 of 3" in text.', 'Move focus to the new step heading.', 'Keep Back and Skip reachable.', 'Do not trap people. Let them leave.']
  }),
  P({
    id: 'panel-pattern', tag: 'nve-panel', name: 'Panel',
    about: 'A panel pattern shows details about the item you picked, right beside the list.',
    when: 'Use it so people keep their place in the list. Let them close the panel.',
    try: 'Pick a model in the list. The panel updates. Then close it.',
    controls: [ctl.sel('side', 'Side', ['right', 'left'])],
    render: (s) => `<div style="display:flex;flex-direction:${s.side === 'right' ? 'row' : 'row-reverse'};gap:12px;width:100%;min-height:220px"><nve-menu style="flex:1;min-width:140px;border:1px solid var(--p-line);border-radius:10px">${items.slice(0, 4).map((n) => `<nve-menu-item data-item="${n}">${n}</nve-menu-item>`).join('')}</nve-menu>
<nve-panel behavior-expand expanded side="${s.side}" closable style="width:240px;border:1px solid var(--p-line);border-radius:10px"><nve-panel-header><div slot="title" id="pn-title">Nemotron</div><div slot="subtitle">Details</div></nve-panel-header><nve-panel-content nve-layout="column gap:sm"><nve-badge status="running" id="pn-badge">running</nve-badge><span nve-text="body" id="pn-text">8 GPUs, 3 jobs.</span></nve-panel-content></nve-panel></div>`,
    setup: (stage) => stage.querySelectorAll('[data-item]').forEach((m, i) => m.addEventListener('click', () => { stage.querySelector('#pn-title').textContent = m.dataset.item; stage.querySelector('#pn-text').textContent = `${(i + 1) * 2} GPUs, ${i + 2} jobs.`; stage.querySelector('#pn-badge').setAttribute('status', ['running', 'queued', 'finished', 'failed'][i]); stage.querySelector('#pn-badge').textContent = ['running', 'queued', 'finished', 'failed'][i]; })),
    do: ['<span nve-text="body">Keep the list visible beside the panel.</span>', 'People keep their place.'],
    dont: ['<span nve-text="body">Cover the list with the panel.</span>', 'People lose context.'],
    a11y: ['Give the close button a name.', 'Return focus to the list item when the panel closes.', 'Announce when the panel content changes.', 'On phones, show the panel as a drawer.']
  }),
  P({
    id: 'responsive', tag: 'container query', imp: '/* CSS - no import needed */\n.wrap { container-type: inline-size; }\n@container (max-width: 420px) { .full { display: none; } }', name: 'Responsive',
    about: 'A responsive pattern adapts to the space it is given, not the whole screen. Container queries let a toolbar swap buttons for a menu when it is narrow.',
    when: 'Use it for components that live in different widths: panels, cards, toolbars.',
    try: 'Drag the Width slider below 420 and watch the buttons collapse into one menu.',
    controls: [ctl.num('width', 'Width (px)', 200, 600, 10, 560)],
    render: (s) => `<div class="resp-wrap" style="width:${s.width}px;max-width:100%"><nve-toolbar><div class="full" nve-layout="row gap:xs"><nve-button>Create</nve-button><nve-button>Edit</nve-button><nve-button>Share</nve-button><nve-button>Delete</nve-button></div><nve-icon-button class="compact" icon-name="more-actions" aria-label="More actions" popovertarget="resp-menu"></nve-icon-button><nve-dropdown id="resp-menu"><nve-menu><nve-menu-item>Create</nve-menu-item><nve-menu-item>Edit</nve-menu-item><nve-menu-item>Share</nve-menu-item><nve-menu-item status="danger">Delete</nve-menu-item></nve-menu></nve-dropdown></nve-toolbar></div>`,
    do: ['<span nve-text="body">Collapse actions into a menu when narrow.</span>', 'Nothing is lost. It just moves.'],
    dont: ['<span nve-text="body">Let buttons overflow off the edge.</span>', 'People cannot reach them.'],
    a11y: ['Keep the same actions in both layouts.', 'Name the overflow button ("More actions").', 'Test at 200% zoom and on a phone.', 'Keep the order of actions the same.']
  }),
  P({
    id: 'search', tag: 'nve-search', name: 'Search',
    about: 'A search pattern lets people type to find things and narrow the results with filters.',
    when: 'Use it above any long list. Show the result count and a way to clear.',
    try: 'Type "ri", then press "speech" to filter the type.',
    controls: [],
    render: () => `<div style="width:min(460px,100%);display:grid;gap:10px"><nve-search><label for="se-q">Search models</label><input id="se-q" type="search" placeholder="Try: ri" /></nve-search>
<nve-button-group behavior-select="single" id="se-type"><nve-button selected data-t="all">All</nve-button><nve-button data-t="speech">speech</nve-button><nve-button data-t="vision">vision</nve-button></nve-button-group>
<p class="out" data-out aria-live="polite"></p><ul id="se-list" style="margin:0;padding-left:18px;display:grid;gap:4px"></ul></div>`,
    setup: (stage) => {
      const data = [['Nemotron', 'speech'], ['Cosmos', 'vision'], ['Parakeet', 'speech'], ['Riva', 'speech'], ['Morpheus', 'vision'], ['Isaac', 'vision'], ['Riffusion', 'vision']];
      let type = 'all'; const q = stage.querySelector('#se-q'); const list = stage.querySelector('#se-list'); const out = stage.querySelector('[data-out]');
      const run = () => { const hits = data.filter(([n, t]) => n.toLowerCase().includes(q.value.toLowerCase()) && (type === 'all' || t === type)); list.innerHTML = hits.map(([n, t]) => `<li>${n} <nve-tag>${t}</nve-tag></li>`).join(''); out.textContent = hits.length ? `${hits.length} results` : 'No results. Try a shorter word.'; };
      q.addEventListener('input', run); stage.querySelectorAll('#se-type nve-button').forEach((b) => b.addEventListener('click', () => { type = b.dataset.t; run(); })); run();
    },
    do: ['<span nve-text="body">"3 results" and a Clear button.</span>', 'People know what happened.'],
    dont: ['<span nve-text="body">A blank list with no message.</span>', 'Looks broken.'],
    a11y: ['Announce the result count (aria-live).', 'Keep the label visible.', 'Make filters reachable with Tab.', 'Do not search on every key if it is slow. Debounce.']
  }),
  P({
    id: 'subheader', tag: 'nve-breadcrumb', name: 'Subheader',
    about: 'A subheader sits under the main header. It shows where you are, the page title, actions and tabs.',
    when: 'Use it on detail pages. Keep actions to one or two.',
    try: 'Switch Actions and Tabs on and off.',
    controls: [ctl.bool('actions', 'Actions', true), ctl.bool('tabs', 'Tabs', true)],
    render: (s) => `<div style="width:100%;display:grid;gap:10px;padding:12px;border:1px solid var(--p-line);border-radius:10px"><nve-breadcrumb aria-label="You are here"><nve-button><a href="#">Models</a></nve-button><span>Nemotron</span></nve-breadcrumb>
<div nve-layout="row gap:sm align:vertical-center"><h3 nve-text="heading sm" style="flex:1">Nemotron</h3>${s.actions ? '<nve-button>Share</nve-button><nve-button interaction="emphasis">Deploy</nve-button>' : ''}</div>${s.tabs ? '<nve-tabs><nve-tabs-item selected>Overview</nve-tabs-item><nve-tabs-item>Usage</nve-tabs-item><nve-tabs-item>Settings</nve-tabs-item></nve-tabs>' : ''}</div>`,
    do: ['<span nve-text="body">Title, one main action, a few tabs.</span>', 'Easy to scan.'],
    dont: ['<span nve-text="body">Six actions and ten tabs.</span>', 'It crowds the page.'],
    a11y: ['Use one h1 for the page title.', 'Mark the current tab.', 'Keep actions named with verbs.', 'Let tabs scroll on phones.']
  }),
  P({
    id: 'trend', tag: 'nve-sparkline', name: 'Trend',
    about: 'A trend shows how a number is changing: a small chart, the value and an up or down sign.',
    when: 'Use it beside key numbers. Say whether up is good.',
    try: 'Change Direction to "down" and see the icon, colour and text change.',
    controls: [ctl.sel('dir', 'Direction', ['up', 'down']), ctl.bool('spark', 'Show chart', true)],
    render: (s) => `<div nve-layout="row gap:md align:vertical-center" style="padding:12px;border:1px solid var(--p-line);border-radius:10px"><div nve-layout="column gap:xxs"><span nve-text="label muted">Requests</span><strong nve-text="heading sm">24.5k</strong></div>${s.spark ? `<nve-sparkline aria-label="Requests ${s.dir === 'up' ? 'rising' : 'falling'} over the week" data="${s.dir === 'up' ? '[10,12,11,15,18,17,22]' : '[22,19,20,15,14,12,10]'}" mark="line" ${s.dir === 'up' ? '' : 'status="danger"'}></nve-sparkline>` : ''}<span nve-layout="row gap:xxs align:vertical-center" style="color:var(--nve-sys-visualization-trend-${s.dir === 'up' ? 'positive' : 'negative'}-color)"><nve-icon name="trend-${s.dir}"></nve-icon><span nve-text="label">${s.dir === 'up' ? '+12%' : '-8%'} this week</span></span></div>`,
    do: ['<span nve-layout="row gap:xxs"><nve-icon name="trend-up"></nve-icon><span>+12% this week</span></span>', 'Icon, number and words.'],
    dont: ['<span style="color:var(--nve-sys-visualization-trend-positive-color)">▲</span>', 'A colour and a symbol with no words.'],
    a11y: ['Say the change in words ("up 12%").', 'Give the chart a text description.', 'Do not rely on green or red alone.', 'Say what period the change covers.']
  })
];
