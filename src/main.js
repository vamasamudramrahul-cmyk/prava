import './components.js';
import './styles.css';
import { catalog, allElements } from './data/index.js';
import { crumbsFor, homePage, groupPage, samplesPage, samplePage, pending } from './pages.js';
import { samples } from './samples/index.js';
import { getTheme, setTheme, hasSavedTheme, learnedCount, onLearnedChange } from './store.js';
import { esc } from './data/helpers.js';

const app = document.getElementById('app');
app.innerHTML = `
  <header class="topbar">
    <nve-icon-button id="menu-btn" icon-name="menu" aria-label="Open menu" aria-haspopup="dialog" aria-controls="drawer" aria-expanded="false"></nve-icon-button>
    <a class="brand" href="#/">PRAVA</a>
    <span class="spacer"></span>
    <nve-icon-button id="theme-btn" icon-name="moon" aria-label="Switch to dark mode"></nve-icon-button>
  </header>
  <div class="scrim" id="scrim"></div>
  <aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Browse PRAVA" inert>
    <div class="drawer-head"><span class="brand">PRAVA</span>
      <nve-icon-button id="drawer-close" icon-name="cancel" aria-label="Close menu"></nve-icon-button></div>
    <nav class="drawer-body" aria-label="Main"></nav>
  </aside>
  <main id="main" tabindex="-1">
    <div class="crumbs" id="crumbs"></div>
    <div id="view"></div>
  </main>`;

const $ = (s) => app.querySelector(s);
const drawer = $('#drawer');
const scrim = $('#scrim');
const menuBtn = $('#menu-btn');
const themeBtn = $('#theme-btn');
let route = { name: 'home' };

/* ---------- drawer ---------- */
const paintDrawer = () => {
  const cur = (name, id) => (route.name === name && (!id || route.id === id) ? ' aria-current="page"' : '');
  $('.drawer-body').innerHTML = `
    <ul><li><a class="nav" href="#/"${cur('home')}><nve-icon name="home"></nve-icon>Home</a></li></ul>
    <h2>Element groups</h2>
    <ul>${catalog.map((g) => `<li><a class="nav" href="#/group/${g.id}"${cur('group', g.id)}><nve-icon name="${g.icon}"></nve-icon>${esc(g.name)}<span class="count">${learnedCount(g.elements.map((e) => e.id))}/${g.elements.length}</span></a></li>`).join('')}</ul>
    <h2>Sample screens</h2>
    <ul>${samples.map((s) => `<li><a class="nav" href="#/samples/${s.id}"${cur('sample', s.id)}><nve-icon name="${s.id === 'login' ? 'lock' : 'gear'}"></nve-icon>${esc(s.name)}</a></li>`).join('')}</ul>`;
};
const focusables = () => [...drawer.querySelectorAll('a[href], nve-icon-button')];
const openDrawer = () => {
  paintDrawer();
  drawer.removeAttribute('inert');
  drawer.classList.add('open');
  scrim.classList.add('open');
  document.body.classList.add('locked');
  menuBtn.setAttribute('aria-expanded', 'true');
  setTimeout(() => { const first = drawer.querySelector('a.nav[aria-current]') || drawer.querySelector('a.nav'); first && first.focus(); }, 30);
};
const closeDrawer = (restore = true) => {
  if (!drawer.classList.contains('open')) return;
  drawer.classList.remove('open');
  scrim.classList.remove('open');
  drawer.setAttribute('inert', '');
  document.body.classList.remove('locked');
  menuBtn.setAttribute('aria-expanded', 'false');
  if (restore) menuBtn.focus();
};
menuBtn.addEventListener('click', openDrawer);
$('#drawer-close').addEventListener('click', () => closeDrawer());
scrim.addEventListener('click', () => closeDrawer());
drawer.addEventListener('click', (e) => { if (e.target.closest('a.nav')) closeDrawer(false); });
document.addEventListener('keydown', (e) => {
  if (!drawer.classList.contains('open')) return;
  if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); }
  if (e.key === 'Tab') {
    const f = focusables();
    const first = f[0];
    const last = f[f.length - 1];
    const active = document.activeElement;
    if (e.shiftKey && (active === first || active === document.body)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
  }
});

/* ---------- theme ---------- */
const paintTheme = () => {
  const dark = getTheme() === 'dark';
  themeBtn.setAttribute('icon-name', dark ? 'sun' : 'moon');
  themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
};
themeBtn.addEventListener('click', () => { setTheme(getTheme() === 'dark' ? 'light' : 'dark'); paintTheme(); });
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  if (!hasSavedTheme()) { document.documentElement.setAttribute('nve-theme', e.matches ? 'dark' : 'light'); paintTheme(); }
});
paintTheme();

/* ---------- router ---------- */
let current = null;
const parse = () => {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parts[0] === 'group' && catalog.some((g) => g.id === parts[1])) return { name: 'group', id: parts[1] };
  if (parts[0] === 'samples' && parts[1] && samples.some((s) => s.id === parts[1])) return { name: 'sample', id: parts[1] };
  if (parts[0] === 'samples') return { name: 'samples' };
  return { name: 'home' };
};
const titles = () => (route.name === 'group' ? catalog.find((g) => g.id === route.id).name : route.name === 'sample' ? samples.find((s) => s.id === route.id).name : route.name === 'samples' ? 'Sample screens' : 'Learn UI elements');

const paintCrumbs = () => {
  const trail = crumbsFor(route);
  $('#crumbs').innerHTML = `<nve-breadcrumb aria-label="You are here">${trail.map((t, i) => (i === trail.length - 1
    ? `<span aria-current="page">${esc(t.label)}</span>`
    : `<nve-button><a href="${t.href}">${esc(t.label)}</a></nve-button>`)).join('')}</nve-breadcrumb>`;
};

const render = () => {
  route = parse();
  if (current && current.cleanup) current.cleanup();
  const view = $('#view');
  view.innerHTML = '';
  current = route.name === 'group' ? groupPage(route.id) : route.name === 'sample' ? samplePage(route.id) : route.name === 'samples' ? samplesPage() : homePage();
  view.appendChild(current);
  paintCrumbs();
  document.title = `${titles()} - PRAVA`;
  closeDrawer(false);
  if (pending.scrollTo) {
    const target = document.getElementById(`el-${pending.scrollTo}`);
    pending.scrollTo = null;
    if (target) {
      const jump = () => target.scrollIntoView({ block: 'start', behavior: 'instant' });
      requestAnimationFrame(() => { jump(); const h = target.querySelector('h2'); h && (h.tabIndex = -1, h.focus({ preventScroll: true })); });
      setTimeout(jump, 350); // again after the elements finish loading and the layout settles
      return;
    }
  }
  window.scrollTo(0, 0);
  $('#main').focus({ preventScroll: true });
};
window.addEventListener('hashchange', render);
onLearnedChange(() => { if (drawer.classList.contains('open')) paintDrawer(); });
render();
window.__prava = { total: allElements.length };

// The Monaco diff editor throws this harmless message when you leave a page before it finishes comparing.
window.addEventListener('unhandledrejection', (e) => {
  const msg = String((e.reason && e.reason.message) || e.reason || '');
  if (msg.includes('no diff result available')) e.preventDefault();
});
