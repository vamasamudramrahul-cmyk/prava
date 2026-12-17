"""Tests the site's own features: drawer, breadcrumb, search, theme, progress, samples."""
import os, sys
from playwright.sync_api import sync_playwright
BASE = os.environ.get('PRAVA_URL', 'http://127.0.0.1:4173/')
OUT = os.environ.get('SHOTS', '/tmp/shots')
SIZES = {'phone': (390, 844), 'tablet': (820, 1180), 'desktop': (1440, 900)}
fails = []
def check(size, cond, msg):
    print(('  ok   ' if cond else '  FAIL ') + f'[{size}] {msg}')
    if not cond: fails.append(f'[{size}] {msg}')

def run(size, p):
    w, h = SIZES[size]
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': w, 'height': h}, color_scheme='dark')
    page = ctx.new_page(); errs = []
    page.on('pageerror', lambda e: errs.append(str(e)))
    os.makedirs(f'{OUT}/{size}', exist_ok=True)
    page.goto(BASE); page.wait_for_selector('.gcard')
    check(size, page.evaluate("document.documentElement.getAttribute('nve-theme')") == 'dark', 'theme follows a dark device first')
    page.screenshot(path=f'{OUT}/{size}/dark-home.png')
    # theme switch + saved
    page.click('#theme-btn'); check(size, page.evaluate("document.documentElement.getAttribute('nve-theme')") == 'light', 'theme button switches to light')
    page.reload(); page.wait_for_selector('.gcard')
    check(size, page.evaluate("document.documentElement.getAttribute('nve-theme')") == 'light', 'chosen theme is remembered after reload')
    # drawer
    page.click('#menu-btn'); page.wait_for_timeout(450)
    check(size, page.evaluate("document.getElementById('drawer').classList.contains('open')"), 'menu button opens the side drawer')
    names = page.locator('.drawer a.nav').all_inner_texts()
    for g in ['Buttons and actions', 'Forms and inputs', 'Feedback and status', 'Navigation', 'Overlays', 'Data display', 'Layout', 'Foundations', 'Patterns']:
        check(size, any(g in n for n in names), f'drawer lists "{g}"')
    page.screenshot(path=f'{OUT}/{size}/drawer.png')
    page.keyboard.press('Escape'); page.wait_for_timeout(400)
    check(size, not page.evaluate("document.getElementById('drawer').classList.contains('open')"), 'Escape closes the drawer')
    check(size, page.evaluate("document.activeElement.id") == 'menu-btn', 'focus returns to the menu button')
    page.click('#menu-btn'); page.wait_for_timeout(400)
    for _ in range(14): page.keyboard.press('Tab')
    check(size, page.evaluate("document.getElementById('drawer').contains(document.activeElement)"), 'Tab stays inside the open drawer')
    page.locator('.drawer a.nav', has_text='Forms and inputs').click(); page.wait_for_timeout(500)
    check(size, page.url.endswith('#/group/forms'), 'choosing a group opens its page')
    check(size, not page.evaluate("document.getElementById('drawer').classList.contains('open')"), 'drawer closes after choosing')
    check(size, page.locator('.lesson').count() == 33, 'Forms page shows all 33 lessons on one page')
    # breadcrumb
    txt = page.locator('#crumbs').inner_text().replace('\n', ' ')
    check(size, 'Home' in txt and 'Forms and inputs' in txt, f'breadcrumb shows Home > group ("{txt}")')
    page.screenshot(path=f'{OUT}/{size}/group-top.png')
    page.locator('#crumbs a', has_text='Home').click(); page.wait_for_selector('.gcard')
    check(size, page.url.endswith('#/') or page.url.endswith('/'), 'breadcrumb Home link goes home')
    # search
    page.fill('#home-search', 'tooltip'); page.wait_for_selector('.results a')
    page.screenshot(path=f'{OUT}/{size}/search.png')
    page.locator('.results a').first.click(); page.wait_for_selector('#el-tooltip'); page.wait_for_timeout(900)
    top = page.evaluate("document.getElementById('el-tooltip').getBoundingClientRect().top")
    check(size, page.url.endswith('#/group/overlays') and 0 <= top < 200, f'search result opens Overlays and scrolls to Tooltip (top={int(top)})')
    # learned + progress
    page.locator('#el-tooltip [data-learn]').click()
    page.goto(BASE + '#/'); page.wait_for_selector('.gcard')
    check(size, '1 of 159 learned' in page.locator('[data-total]').inner_text(), 'progress shows 1 of 159 learned')
    page.reload(); page.wait_for_selector('.gcard')
    check(size, '1 of 159 learned' in page.locator('[data-total]').inner_text(), 'progress is saved on the device')
    # samples
    page.goto(BASE + '#/samples/login'); page.wait_for_selector('#login-form')
    check(size, page.evaluate("document.getElementById('login-submit').hasAttribute('disabled')"), 'login button is off while the form is empty')
    page.fill('#login-email', 'not-an-email'); page.fill('#login-pass', 'short'); page.wait_for_timeout(200)
    check(size, page.evaluate("document.getElementById('login-submit').hasAttribute('disabled')"), 'login button stays off for bad values')
    page.fill('#login-email', 'asha@example.com'); page.fill('#login-pass', 'password123'); page.wait_for_timeout(200)
    check(size, not page.evaluate("document.getElementById('login-submit').hasAttribute('disabled')"), 'login button turns on for valid values')
    page.locator('#login-submit').click(); page.wait_for_timeout(300)
    check(size, page.locator('#login-alert').is_visible(), 'login shows an error alert for the wrong password')
    page.fill('#login-pass', 'longenough1'); page.locator('#login-submit').click(); page.wait_for_timeout(300)
    check(size, page.locator('#login-ok').is_visible(), 'login shows success for a good password')
    page.screenshot(path=f'{OUT}/{size}/sample-login.png')
    page.goto(BASE + '#/samples/settings'); page.wait_for_selector('#set-save')
    page.locator('nve-tabs-item', has_text='Alerts').click(); page.wait_for_timeout(300)
    page.screenshot(path=f'{OUT}/{size}/sample-settings.png')
    page.locator('#set-save').click(); page.wait_for_timeout(400)
    check(size, page.evaluate("!!localStorage.getItem('prava.sample.settings')"), 'settings screen saves to the device')
    check(size, page.evaluate("document.querySelector('#set-toast').matches(':popover-open')"), 'settings shows the "saved" toast')
    check(size, not errs, f'no page errors ({errs[:2]})')
    b.close()

with sync_playwright() as p:
    for s in (sys.argv[1:] or SIZES): print(s); run(s, p)
print('FAILED:' if fails else 'ALL FLOWS PASS'); print('\n'.join(fails))
