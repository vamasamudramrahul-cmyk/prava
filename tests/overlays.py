"""Opens every overlay in a real browser and checks it shows, then closes."""
import os
from playwright.sync_api import sync_playwright
BASE = os.environ.get('PRAVA_URL', 'http://127.0.0.1:4173/')
OUT = os.environ.get('SHOTS', '/tmp/shots')
fails = []
def check(c, m):
    print(('  ok   ' if c else '  FAIL ') + m)
    if not c: fails.append(m)
with sync_playwright() as p:
    b = p.chromium.launch()
    for size, (w, h) in {'phone': (390, 844), 'desktop': (1440, 900)}.items():
        page = b.new_context(viewport={'width': w, 'height': h}).new_page()
        errs = []; page.on('pageerror', lambda e: errs.append(str(e)))
        page.goto(BASE + '#/group/overlays'); page.wait_for_selector('#el-dialog'); page.wait_for_timeout(300)
        os.makedirs(f'{OUT}/{size}', exist_ok=True)
        opens = lambda sel: page.evaluate(f"(() => {{ const e = document.querySelector('{sel}'); return !!e && e.matches(':popover-open'); }})()")
        for name, trig, target in [('dialog', '#el-dialog nve-button[popovertarget]', '#dialog-demo'), ('drawer', '#el-drawer nve-button[popovertarget]', '#drawer-demo'),
                                   ('dropdown', '#el-dropdown nve-button[popovertarget]', '#dropdown-demo'), ('toggletip', '#el-toggletip nve-icon-button', '#toggletip-demo'),
                                   ('notification', '#el-notification nve-button[popovertarget]', '#notification-demo')]:
            page.locator(trig).first.scroll_into_view_if_needed(); page.locator(trig).first.click(); page.wait_for_timeout(500)
            check(opens(target), f'[{size}] {name} opens')
            if name in ('dialog', 'drawer'): page.screenshot(path=f'{OUT}/{size}/overlay-{name}.png')
            page.keyboard.press('Escape'); page.wait_for_timeout(300)
            if name not in ('notification',): check(not opens(target), f'[{size}] {name} closes with Escape')
            page.wait_for_timeout(200)
        # tooltip: hover / focus
        btn = page.locator('#tooltip-anchor'); btn.scroll_into_view_if_needed(); btn.focus(); page.wait_for_timeout(500)
        check(opens('#el-tooltip nve-tooltip'), f'[{size}] tooltip shows on keyboard focus')
        # dropdown group second level
        page.locator('#el-dropdown-group nve-button[popovertarget]').scroll_into_view_if_needed(); page.locator('#el-dropdown-group nve-button[popovertarget]').click(); page.wait_for_timeout(400)
        page.locator('#el-dropdown-group nve-menu-item', has_text='Settings').click(); page.wait_for_timeout(400)
        check(opens('#dropdown-group-2'), f'[{size}] dropdown group opens its second level')
        page.keyboard.press('Escape')
        # page loader
        page.goto(BASE + '#/group/feedback'); page.wait_for_selector('#page-loader-btn'); page.wait_for_timeout(300)
        # toast
        page.locator('#el-toast nve-button[popovertarget]').scroll_into_view_if_needed(); page.locator('#el-toast nve-button[popovertarget]').click(); page.wait_for_timeout(400)
        check(opens('#toast-demo'), f'[{size}] toast appears')
        page.wait_for_timeout(3600); check(not opens('#toast-demo'), f'[{size}] toast hides by itself')
        page.locator('#page-loader-btn').scroll_into_view_if_needed(); page.locator('#page-loader-btn').scroll_into_view_if_needed(); page.locator('#page-loader-btn').click(); page.wait_for_timeout(500)
        check(page.evaluate("!document.querySelector('nve-page-loader').hidden"), f'[{size}] page loader shows')
        page.wait_for_timeout(2300); check(page.evaluate("document.querySelector('nve-page-loader').hidden"), f'[{size}] page loader hides itself')
        # tabs
        page.goto(BASE + '#/group/navigation'); page.wait_for_selector('#tabs-demo'); page.locator('#tabs-demo nve-tabs-item', has_text='Settings').click(); page.wait_for_timeout(300)
        check(page.evaluate("document.querySelector('#tabs-demo nve-tabs-item[value=settings]').selected"), f'[{size}] tabs: clicking a tab selects it')
        # tree + pagination + accordion
        page.locator('#el-pagination [data-stage] nve-pagination').scroll_into_view_if_needed()
        page.locator('#el-pagination [data-stage] nve-pagination nve-icon-button').last.click(); page.wait_for_timeout(300)
        check('Page 2' in page.locator('#el-pagination [data-out]').inner_text(), f'[{size}] pagination moves to page 2')
        check(not errs, f'[{size}] no page errors {errs[:2]}')
    b.close()
print('OVERLAYS OK' if not fails else 'FAILED: ' + '; '.join(fails))
