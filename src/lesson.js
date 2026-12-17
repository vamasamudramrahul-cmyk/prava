import { esc, dedent } from './data/helpers.js';
import { isLearned, setLearned } from './store.js';
import { htmlFile, npmCode } from './code.js';

const importLine = (el) => el.imp || `import '@nvidia-elements/core/${el.mod || el.id}/define.js';`;

const defaultsOf = (el) => Object.fromEntries(el.controls.map((c) => [c.k, c.v]));

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { /* ignore */ }
    ta.remove();
    return ok;
  }
}

// Demo links use href="#". Stop them from changing the PRAVA page.
const blockDemoLinks = (root) =>
  root.addEventListener('click', (e) => {
    const a = e.composedPath().find((n) => n.tagName === 'A' && n.getAttribute && n.getAttribute('href') === '#');
    if (a) e.preventDefault();
  });

const controlHtml = (c) => {
  const id = `c-${Math.random().toString(36).slice(2, 8)}`;
  if (c.t === 'text') return `<nve-input><label for="${id}">${esc(c.label)}</label><input id="${id}" type="text" data-k="${c.k}" value="${esc(c.v)}" /></nve-input>`;
  if (c.t === 'select') return `<nve-select><label for="${id}">${esc(c.label)}</label><select id="${id}" data-k="${c.k}">${c.o.map((o) => `<option value="${esc(o)}"${o === c.v ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select></nve-select>`;
  if (c.t === 'bool') return `<nve-switch><label for="${id}">${esc(c.label)}</label><input id="${id}" type="checkbox" data-k="${c.k}"${c.v ? ' checked' : ''} /></nve-switch>`;
  return `<nve-range><label for="${id}">${esc(c.label)}<span class="ctrl-out" data-for="${c.k}">${c.v}</span></label><input id="${id}" type="range" data-k="${c.k}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.v}" /></nve-range>`;
};

export function renderLesson(el) {
  const defaults = defaultsOf(el);
  let state = { ...defaults };
  const hasControls = el.controls.length > 0;
  const presets = [...(el.variants || []).map((p) => ({ ...p, kind: 'Variants' })), ...(el.states || []).map((p) => ({ ...p, kind: 'States' }))];
  const showGallery = el.gallery !== false && presets.length > 0;

  const art = document.createElement('article');
  art.className = 'lesson';
  art.id = `el-${el.id}`;
  art.dataset.element = el.id;
  art.setAttribute('aria-labelledby', `h-${el.id}`);
  art.innerHTML = `
    <header class="lesson-head">
      <h2 id="h-${el.id}">${esc(el.name)}</h2>
      <code class="tagname">&lt;${esc(el.tag)}&gt;</code>
      <button type="button" class="learn-btn push" data-learn aria-pressed="false"></button>
    </header>
    <p class="about">${esc(el.about)}</p>
    <div class="bench ${hasControls ? 'has-controls' : ''}">
      <div class="stage-wrap">
        <span class="stage-label">Live example</span>
        <div class="stage" data-stage role="group" aria-label="Live example of ${esc(el.name)}"></div>
      </div>
      <div class="rail" data-rail>
        ${hasControls ? `<h3>Change it</h3><div class="fields" data-fields>${el.controls.map(controlHtml).join('')}</div>` : '<h3>Try it</h3>'}
        <div class="actions">
          <nve-button size="sm" data-reset aria-label="Reset ${esc(el.name)} example">Reset</nve-button>
          <nve-button size="sm" data-copy aria-label="Copy code for ${esc(el.name)}"><nve-icon name="copy"></nve-icon> <span data-copy-text>Copy code</span></nve-button>
        </div>
      </div>
    </div>
    ${presets.length ? `<div class="presets" data-presets>${['Variants', 'States'].map((kind) => {
      const list = presets.filter((p) => p.kind === kind);
      return list.length ? `<div class="row"><span>${kind}</span>${list.map((p) => `<nve-button size="sm" data-preset="${presets.indexOf(p)}">${esc(p.label)}</nve-button>`).join('')}</div>` : '';
    }).join('')}</div>` : ''}
    ${showGallery ? `<div class="gallery" data-gallery></div>` : ''}
    <p class="try"><b>Try this:</b> <span>${esc(el.try)}</span></p>
    <div class="info">
      <div><h3>When to use it</h3><p>${esc(el.when)}</p></div>
      <div><h3>Keyboard and accessibility</h3><ul>${el.a11y.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
    </div>
    <div class="dd">
      <div class="box good"><header><span aria-hidden="true">✓</span> Do</header><div class="sample" data-do>${el.do[0]}</div><footer>${esc(el.do[1])}</footer></div>
      <div class="box bad"><header><span aria-hidden="true">✗</span> Don't</header><div class="sample" data-dont>${el.dont[0]}</div><footer>${esc(el.dont[1])}</footer></div>
    </div>
    <details class="code"><summary>Show code</summary>
      <div class="code-tabs" role="group" aria-label="Code format">
        <button type="button" class="code-tab" data-mode="html" aria-pressed="true">Full HTML file (runs as it is)</button>
        <button type="button" class="code-tab" data-mode="npm" aria-pressed="false">For an npm project</button>
      </div>
      <p class="code-note" data-note></p>
      <pre><code data-code></code></pre></details>`;

  const stage = art.querySelector('[data-stage]');
  const codeEl = art.querySelector('[data-code]');
  const fields = art.querySelector('[data-fields]');
  const learnBtn = art.querySelector('[data-learn]');
  const copyBtn = art.querySelector('[data-copy]');
  const copyText$ = art.querySelector('[data-copy-text]');

  let mode = 'html';
  const codeText = () => (mode === 'html' ? htmlFile(el, state) : npmCode(el, state, importLine(el)));
  const notes = { html: 'Save this as index.html and open it in your browser, or use Live Server in VS Code. It needs an internet connection.', npm: 'Use this if your project already uses npm and a bundler such as Vite. Install the packages first: npm install @nvidia-elements/core @nvidia-elements/themes @nvidia-elements/styles' };

  const paint = () => {
    stage.innerHTML = '';
    const holder = document.createElement('template');
    holder.innerHTML = el.render(state, el.id);
    stage.appendChild(holder.content);
    if (el.setup) { try { el.setup(stage, state); } catch (err) { console.error(`setup failed for ${el.id}`, err); } }
    codeEl.textContent = codeText();
    art.querySelector('[data-note]').textContent = notes[mode];
    art.querySelectorAll('[data-cell]').forEach((b) => {
      const p = presets[+b.dataset.cell];
      const on = Object.keys(p.set).length > 0 && Object.entries(p.set).every(([k, v]) => state[k] === v);
      b.setAttribute('aria-pressed', String(on));
    });
    art.querySelectorAll('[data-preset]').forEach((b) => {
      const p = presets[+b.dataset.preset];
      const on = Object.keys(p.set).length > 0 && Object.entries(p.set).every(([k, v]) => state[k] === v);
      b.toggleAttribute('pressed', on);
      b.setAttribute('aria-pressed', String(on));
    });
  };

  const syncControls = () => {
    if (!fields) return;
    fields.querySelectorAll('[data-k]').forEach((input) => {
      const v = state[input.dataset.k];
      if (input.type === 'checkbox') input.checked = !!v;
      else input.value = v;
      const out = fields.querySelector(`[data-for="${input.dataset.k}"]`);
      if (out) out.textContent = v;
    });
  };

  if (fields) {
    const onChange = (e) => {
      const input = e.target;
      const k = input && input.dataset && input.dataset.k;
      if (!k) return;
      const c = el.controls.find((x) => x.k === k);
      state[k] = c.t === 'bool' ? input.checked : c.t === 'range' ? Number(input.value) : input.value;
      const out = fields.querySelector(`[data-for="${k}"]`);
      if (out) out.textContent = state[k];
      paint();
    };
    fields.addEventListener('input', onChange);
    fields.addEventListener('change', onChange);
  }

  art.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => { mode = b.dataset.mode; art.querySelectorAll('[data-mode]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); codeEl.textContent = codeText(); art.querySelector('[data-note]').textContent = notes[mode]; }));
  art.querySelector('[data-reset]').addEventListener('click', () => { state = { ...defaults }; syncControls(); paint(); });

  copyBtn.addEventListener('click', async () => {
    const ok = await copyText(codeText());
    copyText$.textContent = ok ? 'Copied!' : 'Press Ctrl+C';
    setTimeout(() => { copyText$.textContent = 'Copy code'; }, 1600);
  });

  // Pressing a preset turns it on. Pressing it again turns it off (back to the defaults for those settings).
  const isOn = (p) => Object.keys(p.set).length > 0 && Object.entries(p.set).every(([k, v]) => state[k] === v);
  const togglePreset = (p) => {
    if (isOn(p)) Object.keys(p.set).forEach((k) => { state[k] = defaults[k]; });
    else state = { ...state, ...p.set };
    syncControls();
    paint();
  };
  art.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => togglePreset(presets[+b.dataset.preset])));

  const gallery = art.querySelector('[data-gallery]');
  if (gallery) {
    presets.forEach((p, i) => {
      const fig = document.createElement('figure');
      fig.className = 'cell';
      fig.innerHTML = `<div class="cell-stage"></div><button type="button" class="cell-btn" data-cell="${i}">${esc(p.label)}</button>`;
      fig.querySelector('.cell-stage').innerHTML = el.render({ ...defaults, ...p.set }, el.id);
      fig.querySelector('button').addEventListener('click', () => {
        togglePreset(p);
        stage.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      });
      gallery.appendChild(fig);
    });
  }

  const showLearned = () => {
    const on = isLearned(el.id);
    learnBtn.setAttribute('aria-pressed', String(on));
    learnBtn.textContent = on ? '✓ Learned' : 'Mark as learned';
  };
  learnBtn.addEventListener('click', () => { setLearned(el.id, !isLearned(el.id)); showLearned(); });
  showLearned();

  if (el.lazy) el.lazy().catch((err) => console.error(`could not load ${el.id}`, err));
  blockDemoLinks(art);
  paint();
  return art;
}
