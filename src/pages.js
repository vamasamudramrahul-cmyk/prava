import { catalog, allElements, findGroup } from './data/index.js';
import { renderLesson } from './lesson.js';
import { samples } from './samples/index.js';
import { learnedCount, onLearnedChange } from './store.js';
import { esc } from './data/helpers.js';
import { resetI18n } from './data/foundations.js';

export const pending = { scrollTo: null };
const ids = (g) => g.elements.map((e) => e.id);
const total = allElements.length;
const allIds = allElements.map((e) => e.id);

export const crumbsFor = (route) => {
  const trail = [{ label: 'Home', href: '#/' }];
  if (route.name === 'group') trail.push({ label: findGroup(route.id).name });
  if (route.name === 'samples') trail.push({ label: 'Sample screens' });
  if (route.name === 'sample') {
    trail.push({ label: 'Sample screens', href: '#/samples' });
    trail.push({ label: samples.find((s) => s.id === route.id).name });
  }
  return trail;
};

export function homePage() {
  const page = document.createElement('div');
  page.innerHTML = `
    <section class="hero">
      <h1>Learn UI elements by using them.</h1>
      <p class="lead">PRAVA has ${total} lessons on NVIDIA Elements: elements, foundations and patterns. Change them, break them, then copy the code.</p>
      <div class="specimen" aria-label="A few live elements">
        <nve-button interaction="emphasis">Press me</nve-button>
        <nve-switch><label>Flip me</label><input type="checkbox" checked /></nve-switch>
        <nve-badge status="running">live</nve-badge>
        <nve-tag closable>real element</nve-tag>
      </div>
      <div class="finder">
        <nve-search>
          <label for="home-search">Search elements</label>
          <input id="home-search" type="search" placeholder="Try: button, date, tooltip" autocomplete="off" />
        </nve-search>
        <div data-results></div>
      </div>
      <div class="progress-card" data-progress></div>
    </section>
    <h2 class="section-title">Pick a group</h2>
    <div class="cards" data-cards></div>
    <h2 class="section-title">Sample screens</h2>
    <p class="lead">See elements work together in a real screen.</p>
    <div class="cards" data-samples></div>`;

  const cards = page.querySelector('[data-cards]');
  const progress = page.querySelector('[data-progress]');
  const paint = () => {
    const done = learnedCount(allIds);
    progress.innerHTML = `<div class="row"><span>Your progress</span><strong data-total>${done} of ${total} learned</strong></div>
      <nve-progress-bar value="${done}" max="${total}" aria-label="Elements learned" status="${done === total ? 'success' : 'accent'}"></nve-progress-bar>`;
    cards.innerHTML = catalog.map((g) => {
      const n = learnedCount(ids(g));
      return `<a class="gcard" href="#/group/${g.id}" data-group="${g.id}">
        <span class="gicon"><nve-icon name="${g.icon}" size="lg"></nve-icon></span>
        <h3>${esc(g.name)}</h3><p>${esc(g.blurb)}</p>
        <div class="meta"><span>${g.elements.length} lessons</span><span>${n} learned</span></div>
        <nve-progress-bar value="${n}" max="${g.elements.length}" aria-label="${esc(g.name)} progress"></nve-progress-bar></a>`;
    }).join('');
  };
  paint();
  const off = onLearnedChange(paint);
  page.cleanup = off;

  page.querySelector('[data-samples]').innerHTML = samples.map((s) =>
    `<a class="gcard" href="#/samples/${s.id}" data-sample="${s.id}"><span class="gicon"><nve-icon name="${s.id === 'login' ? 'lock' : 'gear'}" size="lg"></nve-icon></span><h3>${esc(s.name)}</h3><p>${esc(s.blurb)}</p></a>`).join('');

  const input = page.querySelector('#home-search');
  const results = page.querySelector('[data-results]');
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { results.innerHTML = ''; return; }
    const hits = allElements.filter((e) => [e.name, e.tag, e.about, findGroup(e.group).name].join(' ').toLowerCase().includes(q)).slice(0, 8);
    results.innerHTML = hits.length
      ? `<ul class="results" aria-label="Search results">${hits.map((e) => `<li><a href="#/group/${e.group}" data-goto="${e.id}"><span>${esc(e.name)}</span><span class="where">${esc(findGroup(e.group).name)}</span></a></li>`).join('')}</ul>`
      : `<div class="results"><p class="none">No element matches "${esc(q)}". Try a shorter word.</p></div>`;
  });
  results.addEventListener('click', (e) => {
    const a = e.target.closest('[data-goto]');
    if (a) pending.scrollTo = a.dataset.goto;
  });
  return page;
}

export function groupPage(id) {
  const g = findGroup(id);
  const page = document.createElement('div');
  page.innerHTML = `
    <h1 class="page-title">${esc(g.name)}</h1>
    <p class="lead">${esc(g.blurb)} ${g.elements.length} lessons on this page.</p>
    <div class="group-progress" data-gp></div>
    <div class="lessons" data-lessons></div>
    <nav class="next-links" aria-label="Other groups" data-next></nav>`;
  const gp = page.querySelector('[data-gp]');
  const paint = () => {
    const n = learnedCount(ids(g));
    gp.innerHTML = `<span data-gcount>${n} of ${g.elements.length} learned</span><nve-progress-bar value="${n}" max="${g.elements.length}" aria-label="${esc(g.name)} progress" status="accent"></nve-progress-bar>`;
  };
  paint();
  const offLearned = onLearnedChange(paint);
  page.cleanup = () => { offLearned(); resetI18n(); };
  const box = page.querySelector('[data-lessons]');
  g.elements.forEach((e) => box.appendChild(renderLesson(e)));
  const i = catalog.indexOf(g);
  const prev = catalog[i - 1];
  const next = catalog[i + 1];
  page.querySelector('[data-next]').innerHTML = `${prev ? `<a href="#/group/${prev.id}">← ${esc(prev.name)}</a>` : '<span></span>'}${next ? `<a href="#/group/${next.id}">${esc(next.name)} →</a>` : '<a href="#/samples">Sample screens →</a>'}`;
  return page;
}

export function samplesPage() {
  const page = document.createElement('div');
  page.innerHTML = `<h1 class="page-title">Sample screens</h1><p class="lead">Elements work best together. Open a screen and use it.</p>
    <div class="cards">${samples.map((s) => `<a class="gcard" href="#/samples/${s.id}"><span class="gicon"><nve-icon name="${s.id === 'login' ? 'lock' : 'gear'}" size="lg"></nve-icon></span><h3>${esc(s.name)}</h3><p>${esc(s.blurb)}</p></a>`).join('')}</div>`;
  return page;
}

export function samplePage(id) {
  const s = samples.find((x) => x.id === id);
  const page = document.createElement('div');
  page.innerHTML = `<h1 class="page-title">${esc(s.name)}</h1><p class="lead">${esc(s.blurb)}</p><div data-screen></div>
    <h2 class="section-title">Elements used here</h2><div class="used">${s.used.map((u) => `<code>${u}</code>`).join('')}</div>`;
  s.render(page.querySelector('[data-screen]'));
  return page;
}
