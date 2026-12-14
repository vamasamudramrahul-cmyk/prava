import { getTheme, setTheme } from '../store.js';

const KEY = 'prava.sample.settings';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };

export const settings = {
  id: 'settings', name: 'Settings screen',
  blurb: 'Tabs, switches, choices and a save toast working together.',
  used: ['nve-tabs-group', 'nve-avatar', 'nve-input', 'nve-select', 'nve-switch-group', 'nve-radio-group', 'nve-range', 'nve-button-group', 'nve-toast', 'nve-dialog'],
  render(root) {
    const s = { name: 'Asha Verma', lang: 'en', email: true, push: false, freq: 'daily', volume: 40, ...load() };
    root.innerHTML = `
      <div class="sample-frame wide">
        <nve-card>
          <nve-card-header>
            <div nve-layout="row gap:sm align:vertical-center">
              <nve-avatar color="blue-cobalt" aria-label="Asha Verma">AV</nve-avatar>
              <h2 nve-text="heading sm medium">Settings</h2>
            </div>
          </nve-card-header>
          <nve-card-content>
            <nve-tabs-group id="settings-tabs">
              <nve-tabs>
                <nve-tabs-item selected command="--toggle" commandfor="settings-tabs" value="profile">Profile</nve-tabs-item>
                <nve-tabs-item command="--toggle" commandfor="settings-tabs" value="alerts">Alerts</nve-tabs-item>
                <nve-tabs-item command="--toggle" commandfor="settings-tabs" value="look">Appearance</nve-tabs-item>
              </nve-tabs>
              <div slot="profile" class="form-grid" style="padding-top:16px">
                <nve-input><label for="set-name">Display name</label><input id="set-name" type="text" value="${s.name}" /><nve-control-message>Shown to your team</nve-control-message></nve-input>
                <nve-select><label for="set-lang">Language</label><select id="set-lang"><option value="en">English</option><option value="hi">Hindi</option><option value="te">Telugu</option></select></nve-select>
              </div>
              <div slot="alerts" class="form-grid" style="padding-top:16px">
                <nve-switch-group><label>Send me alerts by</label>
                  <nve-switch><label for="set-email">Email</label><input id="set-email" type="checkbox" ${s.email ? 'checked' : ''} /></nve-switch>
                  <nve-switch><label for="set-push">Push</label><input id="set-push" type="checkbox" ${s.push ? 'checked' : ''} /></nve-switch>
                </nve-switch-group>
                <nve-radio-group><label>How often</label>
                  <nve-radio><label>Right away</label><input type="radio" name="freq" value="now" ${s.freq === 'now' ? 'checked' : ''} /></nve-radio>
                  <nve-radio><label>Once a day</label><input type="radio" name="freq" value="daily" ${s.freq === 'daily' ? 'checked' : ''} /></nve-radio>
                  <nve-radio><label>Once a week</label><input type="radio" name="freq" value="weekly" ${s.freq === 'weekly' ? 'checked' : ''} /></nve-radio>
                </nve-radio-group>
                <nve-range><label for="set-vol">Alert volume <span id="set-vol-out">${s.volume}</span></label><input id="set-vol" type="range" min="0" max="100" value="${s.volume}" /></nve-range>
              </div>
              <div slot="look" class="form-grid" style="padding-top:16px">
                <div nve-layout="column gap:xs"><span nve-text="label">Theme</span>
                  <nve-button-group behavior-select="single" id="set-theme">
                    <nve-button data-mode="light">Light</nve-button>
                    <nve-button data-mode="dark">Dark</nve-button>
                  </nve-button-group>
                  <span nve-text="body sm muted">This changes the whole PRAVA site.</span>
                </div>
              </div>
            </nve-tabs-group>
            <div class="row-actions">
              <nve-button popovertarget="set-discard">Discard</nve-button>
              <nve-button interaction="emphasis" id="set-save">Save changes</nve-button>
            </div>
          </nve-card-content>
        </nve-card>
        <nve-toast id="set-toast" position="bottom" status="success" close-timeout="2500">Settings saved</nve-toast>
        <nve-dialog id="set-discard" modal closable>
          <nve-dialog-header><h3 nve-text="heading semibold">Discard changes?</h3></nve-dialog-header>
          <p nve-text="body">Your edits will be lost.</p>
          <nve-dialog-footer>
            <nve-button popovertarget="set-discard" popovertargetaction="hide">Keep editing</nve-button>
            <nve-button interaction="destructive" id="set-discard-yes" popovertarget="set-discard" popovertargetaction="hide">Discard</nve-button>
          </nve-dialog-footer>
        </nve-dialog>
      </div>`;
    root.querySelector('#set-lang').value = s.lang;
    const q = (sel) => root.querySelector(sel);
    const sync = () => {
      root.querySelectorAll('#set-theme nve-button').forEach((b) => { b.selected = b.dataset.mode === getTheme(); });
    };
    sync();
    q('#set-vol').addEventListener('input', (e) => { q('#set-vol-out').textContent = e.target.value; });
    root.querySelectorAll('#set-theme nve-button').forEach((b) => b.addEventListener('click', () => { setTheme(b.dataset.mode); sync(); }));
    q('#set-save').addEventListener('click', () => {
      const data = {
        name: q('#set-name').value, lang: q('#set-lang').value, email: q('#set-email').checked, push: q('#set-push').checked,
        freq: (root.querySelector('input[name=freq]:checked') || {}).value || 'daily', volume: +q('#set-vol').value
      };
      try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* ignore */ }
      q('#set-toast').showPopover ? q('#set-toast').showPopover() : (q('#set-toast').hidden = false);
    });
    q('#set-discard-yes').addEventListener('click', () => settings.render(root));
  }
};
