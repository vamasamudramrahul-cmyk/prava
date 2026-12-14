export const login = {
  id: 'login', name: 'Login screen',
  blurb: 'A sign-in form with checks and an error message.',
  used: ['nve-card', 'nve-logo', 'nve-input', 'nve-password', 'nve-checkbox', 'nve-button', 'nve-alert', 'nve-control-message'],
  render(root) {
    root.innerHTML = `
      <div class="sample-frame">
        <nve-card>
          <nve-card-header>
            <div nve-layout="row gap:sm align:vertical-center">
              <nve-logo color="brand-green" aria-label="PRAVA">PR</nve-logo>
              <h2 nve-text="heading sm medium">Welcome back</h2>
            </div>
          </nve-card-header>
          <nve-card-content>
            <form id="login-form" class="form-grid">
              <nve-alert-group status="danger" hidden id="login-alert"><nve-alert id="login-alert-text">Wrong email or password. Try again.</nve-alert></nve-alert-group>
              <nve-alert-group status="success" hidden id="login-ok"><nve-alert>Signed in. (This is only a demo.)</nve-alert></nve-alert-group>
              <nve-input>
                <label for="login-email">Email</label>
                <input id="login-email" name="email" type="email" required autocomplete="email" />
                <nve-control-message error="valueMissing">Enter your email</nve-control-message>
                <nve-control-message error="typeMismatch">Use an email like name@site.com</nve-control-message>
              </nve-input>
              <nve-password>
                <label for="login-pass">Password</label>
                <input id="login-pass" name="password" type="password" required minlength="8" autocomplete="current-password" />
                <nve-control-message error="valueMissing">Enter your password</nve-control-message>
                <nve-control-message error="tooShort">Use at least 8 characters</nve-control-message>
              </nve-password>
              <nve-checkbox><label for="login-keep">Keep me signed in</label><input id="login-keep" type="checkbox" /></nve-checkbox>
              <nve-button interaction="emphasis" type="submit" id="login-submit" disabled>Sign in</nve-button>
              <nve-button container="flat" type="button"><a href="#" id="login-forgot">Forgot password?</a></nve-button>
            </form>
          </nve-card-content>
        </nve-card>
      </div>`;
    const form = root.querySelector('#login-form');
    const submit = root.querySelector('#login-submit');
    const bad = root.querySelector('#login-alert');
    const ok = root.querySelector('#login-ok');
    root.querySelector('#login-forgot').addEventListener('click', (e) => { e.preventDefault(); });
    // The button stays off until every field is valid.
    form.addEventListener('input', () => { submit.disabled = form.matches(':invalid'); bad.hidden = true; ok.hidden = true; });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      // Pretend server: this password is always "wrong", so you can see the error alert.
      const wrong = form.elements.password.value === 'password123';
      bad.hidden = !wrong;
      ok.hidden = wrong;
    });
  }
};
