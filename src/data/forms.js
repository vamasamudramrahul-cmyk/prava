import { at, opt, esc, ctl, fieldCtls, fieldVariants, fieldStates, field, watch, outLine } from './helpers.js';

// Most form fields share the same shape: label + native input + message.
const simple = ({ id, mod, name, about, when, tryIt, input, extra = [], a11y, doGood, doBad, label = 'Label', message = 'Helper message', setup }) => ({
  id, mod, tag: `nve-${id}`, name, about, when, try: tryIt,
  controls: [...fieldCtls(label, message), ...extra],
  variants: fieldVariants,
  states: fieldStates,
  render: (s) => field(`nve-${id}`, s, input(s)),
  setup,
  do: doGood, dont: doBad, a11y
});

const typed = (id, name, type, about, when, tryIt, label, extraA11y = [], goodVal = '') =>
  simple({
    id, name, about, when, tryIt, label,
    input: (s) => `<input type="${type}"${at('value', goodVal)}${at('disabled', s.disabled)} />`,
    doGood: [`<nve-${id}><label>${label}</label><input type="${type}" /></nve-${id}>`, 'Use the real native input type. Phones then show the right picker.'],
    doBad: [`<nve-input><label>${label}</label><input type="text" placeholder="type the ${type} by hand" /></nve-input>`, 'A plain text box makes people guess the format.'],
    a11y: ['Tab moves focus into the field. The browser picker opens with Space, Enter or the arrow keys.', 'Always keep a visible label. Do not rely on placeholder text.', 'Use the native type so the browser handles the date or time in the person\'s language.', ...extraA11y]
  });

export const forms = [
  {
    id: 'checkbox', tag: 'nve-checkbox', name: 'Checkbox',
    about: 'A checkbox is an on or off choice. People can tick as many boxes as they like.',
    when: 'Use checkboxes for independent yes/no choices or when many answers can be true at once. For one choice out of many, use radio buttons.',
    try: 'Switch on "Show as group" and tick two boxes at once.',
    controls: [ctl.text('label', 'Label', 'Email me updates'), ctl.bool('checked', 'Checked'), ctl.bool('disabled', 'Disabled'), ctl.bool('group', 'Show as group'), ctl.sel('status', 'Status', ['default', 'error', 'success'])],
    variants: [{ label: 'Single', set: {} }, { label: 'Group', set: { group: true } }],
    states: [{ label: 'Checked', set: { checked: true } }, { label: 'Disabled', set: { disabled: true } }, { label: 'Error', set: { status: 'error' } }],
    render: (s) => s.group
      ? `<nve-checkbox-group>
  <label>Notify me by</label>
  <nve-checkbox${at('status', opt(s.status))}><label>Email</label><input type="checkbox"${at('checked', s.checked)}${at('disabled', s.disabled)} /></nve-checkbox>
  <nve-checkbox><label>Text message</label><input type="checkbox"${at('disabled', s.disabled)} /></nve-checkbox>
  <nve-checkbox><label>Push alert</label><input type="checkbox"${at('disabled', s.disabled)} /></nve-checkbox>
</nve-checkbox-group>`
      : `<nve-checkbox${at('status', opt(s.status))}>
  <label>${esc(s.label)}</label>
  <input type="checkbox"${at('checked', s.checked)}${at('disabled', s.disabled)} />
</nve-checkbox>`,
    do: ['<nve-checkbox><label>I agree to the terms</label><input type="checkbox" /></nve-checkbox>', 'The label says what a tick means.'],
    dont: ['<nve-checkbox><label>Do not not send no emails</label><input type="checkbox" /></nve-checkbox>', 'A double negative confuses people.'],
    a11y: ['Press Space to tick or untick.', 'Tab moves to the next box.', 'Keep the label next to the box. Clicking the label also toggles it.', 'Do not use colour alone to show an error. Add a message.']
  },
  typed('color', 'Color', 'color', 'A color field lets people choose a colour with the browser\'s own colour picker.', 'Use it when you need a colour value, like a theme or label colour.', 'Press the swatch and pick a new colour.', 'Pick a colour', ['Say the colour name in text too. A swatch alone is hard for colour-blind people.'], '#5b4bdb'),
  {
    id: 'combobox', tag: 'nve-combobox', name: 'Combobox',
    about: 'A combobox is a text box with a list of suggestions. People can type to narrow the list.',
    when: 'Use it when there are many options and typing is faster than scrolling. For fewer than about seven options, use a select.',
    try: 'Type "pr" and pick a suggestion with the arrow keys.',
    controls: [...fieldCtls('Filter by', 'Start typing'), ctl.bool('create', 'Allow new values')],
    variants: fieldVariants,
    states: fieldStates,
    render: (s) => field('nve-combobox', s, `<input type="search"${at('disabled', s.disabled)} />
  <datalist>
    <option value="status"></option>
    <option value="priority"></option>
    <option value="date"></option>
    <option value="session"></option>
    <option value="configuration"></option>
  </datalist>`, at('behavior-create', s.create)),
    do: ['<nve-combobox><label>Country</label><input type="search" /><datalist><option value="India"></option><option value="Japan"></option></datalist></nve-combobox>', 'Good for long lists, like countries.'],
    dont: ['<nve-combobox><label>Yes or no</label><input type="search" /><datalist><option value="Yes"></option><option value="No"></option></datalist></nve-combobox>', 'Two options only. Use a switch or radio buttons.'],
    a11y: ['Type to filter. Use Down and Up arrows to move through suggestions.', 'Press Enter to pick the highlighted suggestion. Press Escape to close the list.', 'Keep a visible label.', 'Tell people when no suggestions match.']
  },
  simple({
    id: 'control', mod: 'forms', name: 'Control',
    about: 'A control wraps any form input with its label and message. It handles layout and links them for screen readers.',
    when: 'Use it when you build your own input, or wrap a native input that has no special Elements version.',
    tryIt: 'Change Layout to "horizontal" and see the label move beside the input.',
    label: 'Your name', message: 'We use it on your receipt.',
    input: (s) => `<input type="text"${at('disabled', s.disabled)} />`,
    doGood: ['<nve-control><label>Your name</label><input type="text" /><nve-control-message>Shown on your receipt</nve-control-message></nve-control>', 'Label first, a short helpful message last.'],
    doBad: ['<nve-control><input type="text" placeholder="Your name" /></nve-control>', 'No label. Placeholder text vanishes while typing.'],
    a11y: ['The label is linked to the input. Clicking the label focuses the input.', 'Messages are linked too, so screen readers read them with the field.', 'Tab moves focus into the input.', 'Write errors that say how to fix the problem.']
  }),
  {
    id: 'dropzone', tag: 'nve-dropzone', name: 'Dropzone',
    about: 'A dropzone lets people drop files onto it or click to choose files from their device.',
    when: 'Use it in upload forms. Set the file types and the size limit so people know what is allowed.',
    try: 'Click the box and pick a file. Its name shows below.',
    controls: [ctl.sel('accept', 'Accept', ['any file', 'images', 'PDF only']), ctl.bool('disabled', 'Disabled')],
    variants: [{ label: 'Any file', set: { accept: 'any file' } }, { label: 'Images only', set: { accept: 'images' } }],
    states: [{ label: 'Disabled', set: { disabled: true } }],
    gallery: false,
    render: (s) => `<div style="display:grid;gap:10px;max-width:420px"><nve-dropzone name="files" style="--min-height:140px"${at('accept', s.accept === 'images' ? 'image/*' : s.accept === 'PDF only' ? 'application/pdf' : '')}${at('disabled', s.disabled)}></nve-dropzone>${outLine('No file chosen yet.')}</div>`,
    setup: (stage) => watch(stage, 'nve-dropzone', ['change'], (e, t) => {
      const files = (e.detail && e.detail.length ? e.detail : (t.value || []));
      const list = Array.from(files || []).map((f) => f.name).join(', ');
      return list ? `Chosen: ${list}` : 'No file chosen yet.';
    }),
    do: ['<nve-dropzone name="files" style="--min-height:90px" accept="image/*"></nve-dropzone>', 'Limit the file type. The browser then hides other files.'],
    dont: ['<nve-dropzone name="files" style="--min-height:90px"></nve-dropzone>', 'Nothing says what is allowed. Add the file types and size nearby.'],
    a11y: ['Click or tap the dropzone to open the file picker. Check that it works with a keyboard in your own app.', 'Never make drag and drop the only way to add files.', 'Say the allowed types and size in text.', 'Tell people when a file is rejected, and why.']
  },
  simple({
    id: 'file', name: 'File',
    about: 'A file field opens the device\'s file picker. People choose one or more files.',
    when: 'Use it to collect a file in a form. For drag and drop, use the dropzone.',
    tryIt: 'Press "Choose file" and pick any file.',
    label: 'Upload your photo', message: 'JPG or PNG, up to 5 MB',
    input: (s) => `<input type="file"${at('disabled', s.disabled)} />`,
    doGood: ['<nve-file><label>Resume</label><input type="file" accept=".pdf" /><nve-control-message>PDF, up to 5 MB</nve-control-message></nve-file>', 'Say what type and size are allowed.'],
    doBad: ['<nve-file><label>File</label><input type="file" /></nve-file>', 'Which file? What type? Be specific.'],
    a11y: ['Use Tab to reach the field, then Enter or Space to open the picker.', 'Keep the label and message visible.', 'Say the allowed types before people try.', 'Show the chosen file name after picking.']
  }),
  {
    id: 'input', tag: 'nve-input', name: 'Input',
    about: 'An input is a box for one line of text, like a name or an email.',
    when: 'Use it for short text. For several lines, use a textarea. For passwords, use the password field.',
    try: 'Switch on "Required", clear the text, then click outside the box.',
    controls: [...fieldCtls('Full name', 'As written on your ID'), ctl.text('placeholder', 'Placeholder', 'Type here'), ctl.bool('required', 'Required'), ctl.bool('rounded', 'Rounded'), ctl.bool('flat', 'Flat container')],
    variants: [...fieldVariants, { label: 'Rounded', set: { rounded: true } }, { label: 'Flat', set: { flat: true } }],
    states: fieldStates,
    render: (s) => `<nve-input${at('layout', opt(s.layout))}${at('status', opt(s.status))}${at('rounded', s.rounded)}${at('container', s.flat ? 'flat' : '')}>
  <label>${esc(s.label)}</label>
  <input type="text" name="name"${at('placeholder', s.placeholder)}${at('required', s.required)}${at('disabled', s.disabled)} />
  <nve-control-message>${esc(s.message)}</nve-control-message>${s.required ? '\n  <nve-control-message error="valueMissing">This field is required</nve-control-message>' : ''}
</nve-input>`,
    do: ['<nve-input><label>Email</label><input type="email" /><nve-control-message>We never share it</nve-control-message></nve-input>', 'A clear label, the right type, a short helper.'],
    dont: ['<nve-input><input type="text" placeholder="Enter your email address here" /></nve-input>', 'No label. The hint disappears when typing.'],
    a11y: ['Tab moves into the box. Type as normal.', 'The label must be visible and tied to the input.', 'Use the right type (email, tel, url) for the right phone keyboard.', 'Link errors to the field so screen readers read them.']
  },
  {
    id: 'input-group', mod: 'input', tag: 'nve-input-group', name: 'Input Group',
    about: 'An input group joins related inputs and buttons into one field. For example: "https://" + a name + ".com".',
    when: 'Use it when two or more controls work together on one task, like a web address or a price range.',
    try: 'Change the label, then type a name in the middle box.',
    controls: [ctl.text('label', 'Label', 'Website'), ctl.text('message', 'Message', 'Your public address')],
    variants: [], states: [],
    render: (s) => `<nve-input-group>
  <label>${esc(s.label)}</label>
  <nve-select style="width: 130px">
    <select aria-label="protocol">
      <option>https://</option>
      <option>http://</option>
    </select>
  </nve-select>
  <nve-input>
    <input placeholder="example" type="url" aria-label="host" />
    <nve-button container="flat" readonly>.com</nve-button>
  </nve-input>
  <nve-control-message>${esc(s.message)}</nve-control-message>
</nve-input-group>`,
    do: ['<nve-input-group><label>Price</label><nve-select style="width:90px"><select aria-label="currency"><option>USD</option><option>INR</option></select></nve-select><nve-input><input type="number" aria-label="amount" /></nve-input></nve-input-group>', 'The currency and the amount belong together.'],
    dont: ['<nve-input-group><label>Misc</label><nve-input><input aria-label="name" /></nve-input><nve-input><input type="date" aria-label="date" /></nve-input></nve-input-group>', 'These two fields are not one task. Keep them apart.'],
    a11y: ['Tab moves through each control in order.', 'Give every inner control an aria-label, because the group label covers all of them.', 'Keep the group short, two or three parts.', 'Check the group on a narrow phone screen.']
  },
  {
    id: 'joystick', tag: 'nve-joystick', name: 'Joystick',
    about: 'A joystick picks a direction and strength with one pointer or the arrow keys. It gives an x and y value.',
    when: 'Use it for controls like moving a camera or a robot. The app turns the value into real movement.',
    try: 'Drag the stick with a mouse or finger and watch the value.',
    controls: [ctl.sel('size', 'Size', ['md', 'sm', 'lg']), ctl.sel('constraint', 'Shape', ['circle', 'square', 'horizontal', 'vertical']), ctl.sel('release', 'On release', ['center', 'hold']), ctl.bool('opacity', 'See-through'), ctl.bool('disabled', 'Disabled')],
    variants: [{ label: 'Circle', set: { constraint: 'circle' } }, { label: 'Square', set: { constraint: 'square' } }, { label: 'Horizontal', set: { constraint: 'horizontal' } }, { label: 'Vertical', set: { constraint: 'vertical' } }],
    states: [{ label: 'Hold position', set: { release: 'hold' } }, { label: 'Disabled', set: { disabled: true } }],
    render: (s) => `<div style="display:grid;gap:10px;justify-items:center"><nve-joystick aria-label="Move the camera" size="${s.size}" constraint="${s.constraint}" release="${s.release}"${at('opacity', s.opacity)}${at('disabled', s.disabled)}></nve-joystick>${outLine('Value: not moved yet')}</div>`,
    setup: (stage) => watch(stage, 'nve-joystick', ['input', 'change'], (e, t) => `Value: ${t.value}`),
    do: ['<nve-joystick aria-label="Move the camera" size="sm"></nve-joystick>', 'Name what it controls.'],
    dont: ['<nve-joystick size="sm"></nve-joystick>', 'No name. Nobody knows what moves.'],
    a11y: ['Set aria-label to say what it controls.', 'Check the arrow keys in your own app. Keyboard control is a setting you can tune (keyboard-step).', 'Offer other ways to do the same job, like buttons.', 'The announce setting can read out the new value politely.']
  },
  typed('password', 'Password', 'password', 'A password field hides what is typed. A button lets people show or hide it.', 'Use it for passwords and secret codes. Let people reveal the text to check for typos.', 'Press the eye icon to show the password.', 'Password', ['Set autocomplete so password managers can help.'], '123456'),
  {
    id: 'preferences-input', tag: 'nve-preferences-input', name: 'Preferences Input',
    about: 'A preferences input is a ready-made panel for appearance choices: colour scheme, size and reduced motion.',
    when: 'Use it in a settings page when people should choose how the app looks.',
    try: 'Change a choice and read the value below.',
    controls: [],
    variants: [], states: [], gallery: false,
    render: () => `<div style="display:grid;gap:10px;max-width:360px"><nve-preferences-input name="theme" value='{ "color-scheme": "dark", "scale": "compact", "reduced-motion": "true" }'></nve-preferences-input>${outLine('Change something to see the value.')}</div>`,
    setup: (stage) => watch(stage, 'nve-preferences-input', ['change', 'input'], (e, t) => `Value: ${t.value}`),
    do: ['<nve-preferences-input name="theme" value=\'{ "color-scheme": "light" }\'></nve-preferences-input>', 'Keep it in a settings area.'],
    dont: ['<span>Pick a theme: <nve-preferences-input name="theme"></nve-preferences-input></span>', 'Do not hide it in the middle of a sentence. Give it room.'],
    a11y: ['Move through the choices with Tab. Use the arrow keys or Space inside each choice.', 'Respect the device setting by default. Let people change it.', 'Save the choice so it stays next time.', 'Reduced motion helps people who feel sick from animation.']
  },
  {
    id: 'progressive-filter-chip', tag: 'nve-progressive-filter-chip', name: 'Progressive Filter Chip',
    about: 'A filter chip builds a filter step by step. Each part is a small select. People can remove the whole chip.',
    when: 'Use it in a toolbar above a table or list, so people can add and remove filters.',
    try: 'Change the last box, then press the close button.',
    controls: [ctl.bool('closable', 'Show close button', true)],
    variants: [], states: [], gallery: false,
    render: (s) => `<div style="display:grid;gap:10px;justify-items:start"><nve-progressive-filter-chip${at('closable', s.closable)}>
  <nve-select>
    <select aria-label="dataset"><option>workload</option><option selected>instance</option></select>
  </nve-select>
  <nve-select>
    <select aria-label="condition"><option>sort by</option><option selected>filter by</option></select>
  </nve-select>
  <nve-select>
    <select aria-label="filter"><option selected>utilization</option><option>status</option></select>
  </nve-select>
</nve-progressive-filter-chip>${outLine('Chip is showing.')}</div>`,
    setup: (stage) => {
      const chip = stage.querySelector('nve-progressive-filter-chip');
      const out = stage.querySelector('[data-out]');
      chip.addEventListener('close', () => { chip.hidden = true; out.textContent = 'Chip removed. Press Reset to bring it back.'; });
    },
    do: ['<nve-progressive-filter-chip closable><nve-select><select aria-label="field"><option>status</option></select></nve-select></nve-progressive-filter-chip>', 'Each part has a name for screen readers.'],
    dont: ['<nve-progressive-filter-chip><nve-select><select><option>?</option></select></nve-select></nve-progressive-filter-chip>', 'Unlabelled parts and no way to remove it.'],
    a11y: ['Tab moves through each part of the chip.', 'Give every inner select an aria-label.', 'The close button removes the chip. Keep focus somewhere sensible after.', 'Keep the words short so the chip fits on a phone.']
  },
  {
    id: 'radio', tag: 'nve-radio', name: 'Radio',
    about: 'Radio buttons let people pick exactly one option from a short list.',
    when: 'Use radios when people must choose one answer and you want all choices visible. For long lists, use a select.',
    try: 'Change Layout to "horizontal", then use the arrow keys to move between options.',
    controls: [ctl.text('label', 'Group label', 'Plan'), ctl.text('message', 'Message', 'You can change this later'), ctl.sel('layout', 'Layout', ['default', 'vertical', 'vertical-inline', 'horizontal', 'horizontal-inline']), ctl.sel('status', 'Status', ['default', 'error', 'success']), ctl.bool('disabled', 'Disabled')],
    variants: [{ label: 'Vertical', set: { layout: 'vertical' } }, { label: 'Horizontal', set: { layout: 'horizontal' } }],
    states: [{ label: 'Error', set: { status: 'error', message: 'Pick a plan to continue' } }, { label: 'Disabled', set: { disabled: true } }],
    render: (s) => `<nve-radio-group${at('layout', opt(s.layout))}${at('status', opt(s.status))}>
  <label>${esc(s.label)}</label>
  <nve-radio><label>Free</label><input type="radio" name="plan" value="free" checked${at('disabled', s.disabled)} /></nve-radio>
  <nve-radio><label>Team</label><input type="radio" name="plan" value="team"${at('disabled', s.disabled)} /></nve-radio>
  <nve-radio><label>Business</label><input type="radio" name="plan" value="business"${at('disabled', s.disabled)} /></nve-radio>
  <nve-control-message>${esc(s.message)}</nve-control-message>
</nve-radio-group>`,
    do: ['<nve-radio-group><label>Size</label><nve-radio><label>Small</label><input type="radio" name="d1" checked /></nve-radio><nve-radio><label>Large</label><input type="radio" name="d1" /></nve-radio></nve-radio-group>', 'One answer only. Pick a sensible default.'],
    dont: ['<nve-radio-group><label>Toppings</label><nve-radio><label>Cheese</label><input type="radio" name="d2" /></nve-radio><nve-radio><label>Olives</label><input type="radio" name="d2" /></nve-radio></nve-radio-group>', 'People may want both. Use checkboxes.'],
    a11y: ['Tab moves into the group. Arrow keys change the choice inside it.', 'Radios in one group share the same name.', 'Give the group a label that is a question or a title.', 'Preselect the safest option when it makes sense.']
  },
  {
    id: 'range', tag: 'nve-range', name: 'Range',
    about: 'A range is a slider. People drag it to pick a number between a minimum and a maximum.',
    when: 'Use it when the exact number matters less than the feel, like volume or brightness. If people need an exact number, add an input.',
    try: 'Drag the slider, or focus it and press the arrow keys.',
    controls: [...fieldCtls('Volume', 'Slide to change'), ctl.num('min', 'Min', 0, 50, 5, 0), ctl.num('max', 'Max', 60, 200, 10, 100), ctl.num('step', 'Step', 1, 20, 1, 1), ctl.bool('vertical', 'Vertical')],
    variants: [...fieldVariants, { label: 'Vertical', set: { vertical: true } }],
    states: fieldStates,
    render: (s) => `<div style="display:grid;gap:8px">${field('nve-range', s, `<input type="range" min="${s.min}" max="${s.max}" step="${s.step}" value="${Math.round((+s.min + +s.max) / 2)}"${at('disabled', s.disabled)} />`, at('orientation', s.vertical ? 'vertical' : ''))}${outLine('')}</div>`,
    setup: (stage) => watch(stage, 'input[type=range]', ['input'], (e, t) => `Value: ${t.value}`),
    do: ['<nve-range><label>Brightness</label><input type="range" /></nve-range>', 'Good for "more or less".'],
    dont: ['<nve-range><label>Your age</label><input type="range" min="0" max="120" /></nve-range>', 'Exact numbers are hard to hit with a slider. Use an input.'],
    a11y: ['Focus the slider, then use Left and Right (or Up and Down) arrows.', 'Home and End jump to the smallest and largest values.', 'Show the current value in text.', 'Use a sensible step so keyboard users are not stuck pressing 100 times.']
  },
  typed('search', 'Search', 'search', 'A search field is a text box made for typing a search. It has a clear button in most browsers.', 'Use it where people look for something. Put it where they expect it, often at the top.', 'Type some text, then use the clear button.', 'Search', ['Press Enter to search. Do not search on every key press without a good reason.']),
  {
    id: 'select', tag: 'nve-select', name: 'Select',
    about: 'A select is a dropdown list for picking one option from a set.',
    when: 'Use it for four to about fifteen options. For fewer, radios are easier. For many, use a combobox.',
    try: 'Open the list, then change Layout to "horizontal".',
    controls: [...fieldCtls('Country', 'Where you live'), ctl.sel('container', 'Shape', ['default', 'flat', 'inline'])],
    variants: [...fieldVariants, { label: 'Flat', set: { container: 'flat' } }],
    states: fieldStates,
    render: (s) => `<nve-select${at('layout', opt(s.layout))}${at('status', opt(s.status))}${at('container', opt(s.container))}>
  <label>${esc(s.label)}</label>
  <select${at('disabled', s.disabled)}>
    <option value="in">India</option>
    <option value="jp">Japan</option>
    <option value="us">United States</option>
  </select>
  <nve-control-message>${esc(s.message)}</nve-control-message>
</nve-select>`,
    do: ['<nve-select><label>Country</label><select><option>India</option><option>Japan</option><option>Brazil</option><option>Kenya</option></select></nve-select>', 'A mid-sized list people already know.'],
    dont: ['<nve-select><label>Subscribe?</label><select><option>Yes</option><option>No</option></select></nve-select>', 'Only two options. Use a switch or checkbox.'],
    a11y: ['Press Space, Enter or Down to open the list. Type a letter to jump.', 'It uses the native select, so phones show their own picker.', 'Keep a visible label.', 'Do not use "Select..." as the only hint. Give a helpful first option.']
  },
  {
    id: 'star-rating', tag: 'nve-star-rating', name: 'Star Rating',
    about: 'A star rating lets people rate something from 0 to 5 stars.',
    when: 'Use it to collect quick feedback, like how good a product or answer was.',
    try: 'Click the fourth star, then press the Left arrow key.',
    controls: [...fieldCtls('Rate this lesson', 'Tap a star'), ctl.num('value', 'Stars', 0, 5, 1, 3), ctl.sel('step', 'Step', ['1', '0.5'])],
    variants: fieldVariants,
    states: [{ label: 'Disabled', set: { disabled: true } }, { label: 'Half stars', set: { step: '0.5', value: 3.5 } }],
    render: (s) => `<div style="display:grid;gap:8px">${field('nve-star-rating', s, `<input type="range" min="0" max="5" step="${s.step}" value="${s.value}"${at('disabled', s.disabled)} />`)}${outLine('')}</div>`,
    setup: (stage) => watch(stage, 'input[type=range]', ['input'], (e, t) => `You gave ${t.value} out of 5.`),
    do: ['<nve-star-rating><label>Rate this answer</label><input type="range" min="0" max="5" value="0" /></nve-star-rating>', 'Say what is being rated.'],
    dont: ['<nve-star-rating><label>Opinion</label><input type="range" min="0" max="5" value="0" /></nve-star-rating>', 'Is 5 good or bad? What is being rated?'],
    a11y: ['It is built on a range input, so arrow keys change the number.', 'The label tells people what they are rating.', 'Show the number in text too, not only stars.', 'Do not use colour alone for good or bad.']
  },
  {
    id: 'switch', tag: 'nve-switch', name: 'Switch',
    about: 'A switch turns one setting on or off. The change happens straight away.',
    when: 'Use a switch for settings that apply at once, like notifications. If people must press Save first, use a checkbox.',
    try: 'Press the switch, or focus it and press Space.',
    controls: [ctl.text('label', 'Label', 'Dark mode'), ctl.bool('checked', 'On'), ctl.bool('disabled', 'Disabled'), ctl.bool('group', 'Show as group')],
    variants: [{ label: 'Single', set: {} }, { label: 'Group', set: { group: true } }],
    states: [{ label: 'On', set: { checked: true } }, { label: 'Disabled', set: { disabled: true } }],
    render: (s) => s.group
      ? `<nve-switch-group>
  <label>Alerts</label>
  <nve-switch><label>Email</label><input type="checkbox"${at('checked', s.checked)}${at('disabled', s.disabled)} /></nve-switch>
  <nve-switch><label>Text message</label><input type="checkbox"${at('disabled', s.disabled)} /></nve-switch>
</nve-switch-group>`
      : `<nve-switch>
  <label>${esc(s.label)}</label>
  <input type="checkbox"${at('checked', s.checked)}${at('disabled', s.disabled)} />
</nve-switch>`,
    do: ['<nve-switch><label>Notifications</label><input type="checkbox" checked /></nve-switch>', 'It takes effect now. The label names the setting.'],
    dont: ['<nve-switch><label>Turn off to disable not receiving emails</label><input type="checkbox" /></nve-switch>', 'The label is a puzzle. Say it plainly.'],
    a11y: ['Press Space to turn it on or off.', 'The state (on or off) is read out by screen readers.', 'Name the setting, not the action: "Notifications", not "Toggle".', 'Do not rely on colour alone to show on or off.']
  },
  {
    id: 'textarea', tag: 'nve-textarea', name: 'Textarea',
    about: 'A textarea is a text box for many lines, like a message or a comment.',
    when: 'Use it when people write more than one line. For a short answer, use an input.',
    try: 'Type a few lines. Then drag the corner to make the box bigger.',
    controls: [...fieldCtls('Message', 'Tell us more'), ctl.num('rows', 'Rows', 2, 8, 1, 3), ctl.text('placeholder', 'Placeholder', '')],
    variants: fieldVariants,
    states: fieldStates,
    render: (s) => field('nve-textarea', s, `<textarea rows="${s.rows}"${at('placeholder', s.placeholder)}${at('disabled', s.disabled)}></textarea>`),
    do: ['<nve-textarea><label>Feedback</label><textarea rows="3"></textarea><nve-control-message>Up to 500 characters</nve-control-message></nve-textarea>', 'Tell people about any limit.'],
    dont: ['<nve-textarea><label>Name</label><textarea rows="3"></textarea></nve-textarea>', 'A name is one line. Use an input.'],
    a11y: ['Press Tab to leave the box. Enter adds a new line.', 'Keep a visible label.', 'If there is a limit, tell people before they hit it.', 'Never block pasting.']
  },
  typed('date', 'Date', 'date', 'A date field lets people type or pick a calendar date.', 'Use it when you need a day with no time, like a birthday or a due date.', 'Open the picker and choose a day.', 'Date'),
  typed('datetime', 'Datetime', 'datetime-local', 'A datetime field picks a date and a time together, in the person\'s local time.', 'Use it for appointments or schedules that need both a day and a time.', 'Choose a day, then change the time.', 'Starts at'),
  typed('month', 'Month', 'month', 'A month field picks a month and a year, with no day.', 'Use it for billing or report periods.', 'Open the picker and choose a month.', 'Billing month'),
  typed('time', 'Time', 'time', 'A time field picks a time of day, with no date.', 'Use it for opening hours or reminders.', 'Pick a time. Try the arrow keys on the hour.', 'Reminder time'),
  typed('week', 'Week', 'week', 'A week field picks a calendar week and a year.', 'Use it for weekly schedules or reports.', 'Open the picker and choose a week.', 'Report week')
];
