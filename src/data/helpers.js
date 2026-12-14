// Helpers used by every lesson file.

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// at('size', 'sm')  ->  ' size="sm"'     at('disabled', true) -> ' disabled'
export const at = (name, v) =>
  v === undefined || v === null || v === false || v === '' ? '' : v === true ? ` ${name}` : ` ${name}="${esc(v)}"`;

// Select controls use the word "default" to mean "leave the attribute off".
export const opt = (v) => (v === 'default' ? '' : v);

// Remove the shared left indent from a template string.
export const dedent = (str) => {
  const lines = str.replace(/^\n+|\s+$/g, '').split('\n');
  const indents = lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length);
  const min = indents.length ? Math.min(...indents) : 0;
  return lines.map((l) => l.slice(min)).join('\n');
};

// Controls shown next to a live example.
export const ctl = {
  text: (k, label, v) => ({ k, label, t: 'text', v }),
  sel: (k, label, o, v = o[0]) => ({ k, label, t: 'select', o, v }),
  bool: (k, label, v = false) => ({ k, label, t: 'bool', v }),
  num: (k, label, min, max, step, v) => ({ k, label, t: 'range', min, max, step, v })
};

// Shared controls for every labelled form field.
export const fieldCtls = (label = 'Label', message = 'Helper message') => [
  ctl.text('label', 'Label', label),
  ctl.text('message', 'Message', message),
  ctl.sel('layout', 'Layout', ['default', 'vertical', 'vertical-inline', 'horizontal', 'horizontal-inline']),
  ctl.sel('status', 'Status', ['default', 'error', 'warning', 'success']),
  ctl.bool('disabled', 'Disabled')
];
export const fieldVariants = [
  { label: 'Vertical', set: { layout: 'vertical' } },
  { label: 'Horizontal', set: { layout: 'horizontal' } }
];
export const fieldStates = [
  { label: 'Error', set: { status: 'error', message: 'Something is wrong' } },
  { label: 'Warning', set: { status: 'warning', message: 'Check this value' } },
  { label: 'Success', set: { status: 'success', message: 'Looks good' } },
  { label: 'Disabled', set: { disabled: true } }
];

// <nve-input>-style wrapper: label, one native control, one message.
export const field = (tag, s, input, extra = '') =>
  `<${tag}${at('layout', opt(s.layout))}${at('status', opt(s.status))}${extra}>
  <label>${esc(s.label)}</label>
  ${input}
  <nve-control-message>${esc(s.message)}</nve-control-message>
</${tag}>`;

// Show live output while someone uses an example.
export const watch = (stage, selector, events, fn) => {
  const target = stage.querySelector(selector);
  const out = stage.querySelector('[data-out]');
  if (!target || !out) return;
  events.forEach((ev) => target.addEventListener(ev, (e) => { out.textContent = fn(e, target); }));
};
export const outLine = (text = '') => `<p class="out" data-out aria-live="polite">${esc(text)}</p>`;
