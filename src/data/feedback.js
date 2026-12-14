import { at, opt, esc, ctl, outLine } from './helpers.js';

export const feedback = [
  {
    id: 'alert', tag: 'nve-alert', name: 'Alert',
    about: 'An alert shows a short, important message without stopping what the person is doing.',
    when: 'Use it for messages that stay on the page, like a warning about a limit or a success note after saving.',
    try: 'Change Status to "danger", then switch on Closable and press the close button.',
    controls: [ctl.text('message', 'Message', 'Your changes are saved.'), ctl.sel('status', 'Status', ['default', 'accent', 'warning', 'success', 'danger']), ctl.bool('closable', 'Closable')],
    variants: [{ label: 'Standard', set: {} }, { label: 'Accent', set: { status: 'accent', message: 'A new version is ready.' } }, { label: 'Success', set: { status: 'success' } }, { label: 'Warning', set: { status: 'warning', message: 'You are close to your limit.' } }, { label: 'Danger', set: { status: 'danger', message: 'We could not save your changes.' } }],
    states: [{ label: 'Closable', set: { closable: true } }],
    render: (s) => `<nve-alert-group${at('status', opt(s.status))}>
  <nve-alert${at('closable', s.closable)}>${esc(s.message)}</nve-alert>
</nve-alert-group>`,
    do: ['<nve-alert status="danger">We could not save. Check your internet and try again.</nve-alert>', 'Say what happened and what to do next.'],
    dont: ['<nve-alert status="danger">Error 0x80070057</nve-alert>', 'A code means nothing to most people.'],
    a11y: ['Alerts are read out by screen readers when they appear.', 'Never use colour alone. The status also has an icon and words.', 'Closable alerts have a close button you can reach with Tab.', 'Do not show many alerts at once. Group them.']
  },
  {
    id: 'ghost', tag: 'nve-ghost', name: 'Ghost',
    about: 'A ghost is a see-through copy or preview of something. For example, the shadow of a card while it is being dragged.',
    when: 'Use it to show where an item will land, or to show a faded preview. The app controls its size and position.',
    try: 'Raise Layers to 3 to see a stack of ghosts.',
    controls: [ctl.num('layers', 'Layers', 1, 3, 1, 1)],
    variants: [], states: [],
    render: (s) => `<nve-ghost layers="${s.layers}" style="width: 260px; max-width: 100%; height: 110px">
  <div nve-layout="column gap:xs">
    <strong nve-text="heading">Notes</strong>
    <p nve-text="body">Review the results.</p>
  </div>
</nve-ghost>`,
    do: ['<nve-ghost style="width:200px;height:70px"><span nve-text="body">Task 3</span></nve-ghost>', 'Keep the same size as the real item.'],
    dont: ['<nve-ghost style="width:40px;height:20px"><span nve-text="body">Task 3</span></nve-ghost>', 'Too small. People cannot see where it fits.'],
    a11y: ['A ghost is only a picture. Screen readers need other feedback, like "Task 3 moved to position 2".', 'Do not put buttons inside it.', 'Do not use it as the only sign of a move.', 'Keep contrast high enough to read.']
  },
  {
    id: 'page-loader', tag: 'nve-page-loader', name: 'Page Loader',
    about: 'A page loader covers the whole page with a spinner. The page cannot be used until it goes away.',
    when: 'Use it rarely, only when nothing on the page can work until loading ends. Otherwise show a skeleton or progress bar.',
    try: 'Press the button. The loader hides itself after two seconds.',
    controls: [], variants: [], states: [], gallery: false,
    render: () => `<nve-button id="page-loader-btn">Show loader for 2 seconds</nve-button>
<nve-page-loader hidden>Loading workspace</nve-page-loader>`,
    setup: (stage) => {
      const loader = stage.querySelector('nve-page-loader');
      stage.querySelector('#page-loader-btn').addEventListener('click', () => {
        loader.hidden = false;
        setTimeout(() => { loader.hidden = true; }, 2000);
      });
    },
    do: ['<span nve-text="body">Use for the first load of an app.</span>', 'The first load, when nothing is ready.'],
    dont: ['<span nve-text="body">Use after every button press.</span>', 'It blocks everything. Use a small spinner instead.'],
    a11y: ['Give the loader a short text, like "Loading workspace".', 'Hide it as soon as work is done.', 'Never leave it up with no end. Show an error after a timeout.', 'Keyboard users cannot reach the page behind it, so keep it short.']
  },
  {
    id: 'progress-bar', tag: 'nve-progress-bar', name: 'Progress Bar',
    about: 'A progress bar shows how much of a task is done. Without a value, it shows that work is going on.',
    when: 'Use it when a task has a known length, like an upload. Use no value when the time is unknown.',
    try: 'Drag Value, then switch on "Unknown time".',
    controls: [ctl.num('value', 'Value', 0, 100, 5, 40), ctl.sel('status', 'Status', ['default', 'accent', 'success', 'warning', 'danger']), ctl.bool('indeterminate', 'Unknown time')],
    variants: [{ label: 'Accent', set: { status: 'accent' } }, { label: 'Success', set: { status: 'success', value: 100 } }, { label: 'Warning', set: { status: 'warning', value: 70 } }, { label: 'Danger', set: { status: 'danger', value: 20 } }],
    states: [{ label: 'Unknown time', set: { indeterminate: true } }],
    render: (s) => `<nve-progress-bar aria-label="Upload progress"${s.indeterminate ? '' : ` value="${s.value}"`}${at('status', opt(s.status))} style="width: min(320px, 100%)"></nve-progress-bar>`,
    do: ['<div style="width:240px"><nve-progress-bar aria-label="Upload progress" value="60"></nve-progress-bar><p nve-text="body sm">60% uploaded</p></div>', 'Show the number in words too.'],
    dont: ['<div style="width:240px"><nve-progress-bar value="60"></nve-progress-bar></div>', 'No name and no text. A screen reader says nothing useful.'],
    a11y: ['It uses the native progress element, so screen readers say the percent.', 'Add aria-label to say what is loading.', 'Show the number or time left in text for everyone.', 'Do not rely on colour. Use words like "failed".']
  },
  {
    id: 'progress-dot', tag: 'nve-progress-dot', name: 'Progress Dot',
    about: 'A progress dot is a tiny moving dots indicator. It means "working", with no known end.',
    when: 'Use it beside text, like "Saving...", when a task has an unknown length.',
    try: 'Change Size to "lg".',
    controls: [ctl.sel('size', 'Size', ['sm', 'md', 'lg'], 'md')],
    variants: [{ label: 'Small', set: { size: 'sm' } }, { label: 'Medium', set: { size: 'md' } }, { label: 'Large', set: { size: 'lg' } }],
    states: [],
    render: (s) => `<span style="display:inline-flex;align-items:center;gap:8px"><nve-progress-dot size="${s.size}" aria-label="Saving"></nve-progress-dot> Saving...</span>`,
    do: ['<span style="display:inline-flex;align-items:center;gap:8px"><nve-progress-dot size="sm" aria-label="Saving"></nve-progress-dot> Saving...</span>', 'Pair it with words.'],
    dont: ['<nve-progress-dot size="lg" aria-label="Loading"></nve-progress-dot>', 'Alone, it does not say what is happening.'],
    a11y: ['Set aria-label, for example "Saving".', 'It is decoration for sighted people, so add real words nearby.', 'Motion respects the reduced-motion setting.', 'Remove it when the work is done.']
  },
  {
    id: 'progress-ring', tag: 'nve-progress-ring', name: 'Progress Ring',
    about: 'A progress ring is a round progress indicator. It can spin for unknown waits or fill for a known percent.',
    when: 'Use it in small spaces, like a button or a card corner.',
    try: 'Switch off "Unknown time" and drag Value.',
    controls: [ctl.bool('indeterminate', 'Unknown time', true), ctl.num('value', 'Value', 0, 100, 5, 66), ctl.sel('status', 'Status', ['default', 'accent', 'success', 'warning', 'danger']), ctl.sel('size', 'Size', ['default', 'xs', 'sm', 'md', 'lg', 'xl']), ctl.bool('text', 'Show text inside')],
    variants: [{ label: 'Spinning', set: { indeterminate: true } }, { label: '25%', set: { indeterminate: false, value: 25 } }, { label: '66%', set: { indeterminate: false, value: 66 } }, { label: 'Done', set: { indeterminate: false, value: 100, status: 'success' } }],
    states: [],
    render: (s) => `<nve-progress-ring aria-label="Progress"${s.indeterminate ? '' : ` value="${s.value}"`}${at('status', opt(s.status))}${at('size', opt(s.size))}>${s.text && !s.indeterminate ? s.value + '%' : ''}</nve-progress-ring>`,
    do: ['<nve-progress-ring aria-label="Upload" value="80" size="sm">80%</nve-progress-ring>', 'Show the number for known progress.'],
    dont: ['<nve-progress-ring aria-label="Upload" value="80" size="xl"></nve-progress-ring>', 'A very big ring with no number wastes space.'],
    a11y: ['Set aria-label to say what is loading.', 'Put the percent in text inside or next to the ring.', 'The animation respects reduced motion.', 'Do not rely on colour alone.']
  },
  {
    id: 'pulse', tag: 'nve-pulse', name: 'Pulse',
    about: 'A pulse is a small glowing dot that draws the eye to part of the screen. It is good for tours and first-time tips.',
    when: 'Use it to point at a new feature. Remove it once the person has seen it.',
    try: 'Change Status to "danger" and Size to "lg".',
    controls: [ctl.sel('status', 'Status', ['default', 'accent', 'warning', 'danger']), ctl.sel('size', 'Size', ['default', 'xs', 'sm', 'md', 'lg'])],
    variants: [{ label: 'Standard', set: {} }, { label: 'Accent', set: { status: 'accent' } }, { label: 'Warning', set: { status: 'warning' } }, { label: 'Danger', set: { status: 'danger' } }],
    states: [],
    render: (s) => `<nve-pulse aria-label="New feature"${at('status', opt(s.status))}${at('size', opt(s.size))}></nve-pulse>`,
    do: ['<span style="display:inline-flex;align-items:center;gap:8px"><nve-button size="sm">Reports</nve-button><nve-pulse size="xs" aria-label="New"></nve-pulse></span>', 'Point at one new thing.'],
    dont: ['<span style="display:inline-flex;align-items:center;gap:8px"><nve-pulse aria-label="a"></nve-pulse><nve-pulse aria-label="b"></nve-pulse><nve-pulse aria-label="c"></nve-pulse><nve-pulse aria-label="d"></nve-pulse></span>', 'If everything pulses, nothing stands out.'],
    a11y: ['Motion stops when reduced motion is on.', 'Add aria-label, and also tell people in text what is new.', 'It is not focusable. Do not hide important help behind it.', 'Remove it after it has been seen.']
  },
  {
    id: 'skeleton', tag: 'nve-skeleton', name: 'Skeleton',
    about: 'A skeleton is a grey placeholder shape that shows where content will appear while it loads.',
    when: 'Use it for lists, cards and text that load in a moment. It feels faster than a blank space.',
    try: 'Set Effect to "pulse" and Lines to 5.',
    controls: [ctl.sel('effect', 'Effect', ['shimmer', 'pulse']), ctl.sel('shape', 'Shape', ['default', 'round', 'pill']), ctl.num('lines', 'Lines', 1, 5, 1, 3)],
    variants: [{ label: 'Shimmer', set: { effect: 'shimmer' } }, { label: 'Pulse', set: { effect: 'pulse' } }, { label: 'Pill', set: { shape: 'pill' } }],
    states: [],
    render: (s) => `<div nve-layout="column gap:xs align:stretch" style="width:min(320px,100%)" aria-busy="true">
${[100, 90, 80, 70, 60].slice(0, s.lines).map((w) => `  <nve-skeleton effect="${s.effect}"${at('shape', opt(s.shape))} style="width: ${w}%"></nve-skeleton>`).join('\n')}
</div>`,
    do: ['<div nve-layout="column gap:xs" style="width:220px"><nve-skeleton style="width:60%"></nve-skeleton><nve-skeleton></nve-skeleton></div>', 'Match the shape of the real content.'],
    dont: ['<div style="width:220px"><nve-skeleton style="height:120px"></nve-skeleton></div>', 'One big block. The real content is two lines.'],
    a11y: ['Set aria-busy="true" on the loading area.', 'Remove the skeletons when real content arrives.', 'Tell screen readers when loading is done.', 'Do not leave skeletons for more than a few seconds. Show an error instead.']
  },
  {
    id: 'toast', tag: 'nve-toast', name: 'Toast',
    about: 'A toast is a small message that pops up for a moment and then goes away by itself.',
    when: 'Use it to confirm something quick, like "Saved". Do not use it for errors people must read, or for actions that need a reply.',
    try: 'Press the button. Then change Position and press again.',
    controls: [ctl.text('message', 'Message', 'Changes saved'), ctl.sel('position', 'Position', ['bottom', 'top', 'left', 'right', 'center']), ctl.sel('status', 'Status', ['default', 'success', 'warning', 'danger', 'accent']), ctl.num('timeout', 'Seconds on screen', 1, 8, 1, 3), ctl.bool('closable', 'Closable')],
    variants: [], states: [], gallery: false,
    render: (s) => `<nve-button popovertarget="toast-demo">Show toast</nve-button>
<nve-toast id="toast-demo" position="${s.position}"${at('status', opt(s.status))} close-timeout="${s.timeout * 1000}"${at('closable', s.closable)}>${esc(s.message)}</nve-toast>`,
    do: ['<span nve-text="body">"Saved" or "Message sent"</span>', 'Short and quick to read.'],
    dont: ['<span nve-text="body">"Your card was declined. Enter a new card number below."</span>', 'It disappears before people can act on it.'],
    a11y: ['Screen readers announce the toast when it appears.', 'Do not put buttons or links inside. People cannot reach them in time.', 'Keep it on screen long enough to read, at least a few seconds.', 'Never use a toast as the only place for an important error.']
  }
];
