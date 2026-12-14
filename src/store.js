// Small helpers for saving things on the device (localStorage).
// Every call is wrapped, because storage can be blocked in private mode.
const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore: the page still works, it just will not remember */
  }
};

let learned = new Set(read('prava.learned', []));
const listeners = new Set();

export const isLearned = (id) => learned.has(id);
export const setLearned = (id, on) => {
  on ? learned.add(id) : learned.delete(id);
  write('prava.learned', [...learned]);
  listeners.forEach((fn) => fn());
};
export const learnedCount = (ids) => ids.filter((id) => learned.has(id)).length;
export const onLearnedChange = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

export const getTheme = () => document.documentElement.getAttribute('nve-theme') === 'dark' ? 'dark' : 'light';
export const setTheme = (mode) => {
  document.documentElement.setAttribute('nve-theme', mode);
  try { localStorage.setItem('prava.theme', mode); } catch { /* ignore */ }
};
export const hasSavedTheme = () => {
  try { return localStorage.getItem('prava.theme') !== null; } catch { return false; }
};
