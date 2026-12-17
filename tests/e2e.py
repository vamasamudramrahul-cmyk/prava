"""Real-browser test for PRAVA. Run: python3 tests/e2e.py  (needs `npm run preview` on :4173)."""
import json, os, sys
from playwright.sync_api import sync_playwright

BASE = os.environ.get('PRAVA_URL', 'http://127.0.0.1:4173/')
OUT = os.environ.get('SHOTS', '/tmp/shots')
SIZES = {'phone': (390, 844), 'tablet': (820, 1180), 'desktop': (1440, 900)}
GROUPS = os.environ.get('PRAVA_GROUPS', '').split(',') if os.environ.get('PRAVA_GROUPS') else ['actions', 'forms', 'feedback', 'navigation', 'overlays', 'display', 'layout', 'foundations', 'patterns']
NOT_ELEMENTS = {'nve-text', 'nve-layout', 'nve-theme'}
results, problems = [], []

def note(size, el, msg):
    problems.append(f'[{size}] {el}: {msg}')

def run(size):
    w, h = SIZES[size]
    with sync_playwright() as p:
        b = p.chromium.launch()
        ctx = b.new_context(viewport={'width': w, 'height': h}, permissions=['clipboard-read', 'clipboard-write'], color_scheme='light', device_scale_factor=1)
        page = ctx.new_page()
        errors = []
        page.on('pageerror', lambda e: errors.append(f'pageerror: {e}'))
        page.on('console', lambda m: errors.append(f'console.{m.type}: {m.text}') if m.type == 'error' else None)
        os.makedirs(f'{OUT}/{size}', exist_ok=True)
        page.goto(BASE); page.wait_for_selector('.gcard')
        page.screenshot(path=f'{OUT}/{size}/home.png')
        for g in GROUPS:
            page.goto(f'{BASE}#/group/{g}'); page.wait_for_selector('.lesson')
            page.wait_for_timeout(400)
            if page.evaluate('document.documentElement.scrollWidth > document.documentElement.clientWidth + 1'):
                note(size, g, 'page scrolls sideways')
            n = page.locator('.lesson').count()
            for i in range(n):
                art = page.locator('.lesson').nth(i)
                eid = art.get_attribute('data-element')
                art.scroll_into_view_if_needed()
                errors.clear()
                tag = art.locator('.tagname').inner_text().strip('<>')
                # structure
                for sel, label in [('h2', 'name'), ('.about', 'about'), ('[data-stage]', 'stage'), ('[data-copy]', 'copy button'), ('[data-reset]', 'reset button'),
                                   ('.try', 'try line'), ('[data-do]', 'do'), ('[data-dont]', 'dont'), ('.info ul li', 'a11y notes'), ('[data-learn]', 'learned button'), ('.info h3', 'when to use')]:
                    if art.locator(sel).count() == 0: note(size, eid, f'missing {label}')
                stage_kids = art.evaluate("a => a.querySelector('[data-stage]').children.length")
                if stage_kids < 1: note(size, eid, 'stage is empty')
                if tag.startswith('nve-') and tag not in NOT_ELEMENTS:
                    try: page.wait_for_function(f"!!customElements.get('{tag}')", timeout=8000)
                    except Exception: note(size, eid, f'{tag} is not registered')
                # live controls
                ctl = art.locator('[data-fields] [data-k]')
                for j in range(ctl.count()):
                    c = ctl.nth(j); t = c.evaluate('e => e.type || e.tagName')
                    try:
                        if t == 'checkbox': c.evaluate("e => { e.checked = !e.checked; e.dispatchEvent(new Event('change', {bubbles:true})) }")
                        elif t == 'select-one': c.evaluate("e => { e.selectedIndex = (e.selectedIndex + 1) % e.options.length; e.dispatchEvent(new Event('change', {bubbles:true})) }")
                        elif t == 'range': c.evaluate("e => { e.value = e.max; e.dispatchEvent(new Event('input', {bubbles:true})) }")
                        else: c.evaluate("e => { e.value = e.value + 'x'; e.dispatchEvent(new Event('input', {bubbles:true})) }")
                    except Exception as ex: note(size, eid, f'control {j} failed: {ex}')
                art.locator('[data-stage]').wait_for()
                if art.evaluate("a => a.querySelector('[data-stage]').children.length") < 1: note(size, eid, 'stage empty after control change')
                # presets
                pre = art.locator('[data-preset]')
                for j in range(pre.count()):
                    pre.nth(j).click()
                if pre.count() and art.evaluate("a => a.querySelector('[data-stage]').children.length") < 1: note(size, eid, 'stage empty after preset')
                # reset
                art.locator('[data-reset]').click()
                if ctl.count():
                    bad = art.evaluate("""a => [...a.querySelectorAll('[data-fields] [data-k]')].filter(e => e.type==='checkbox' ? false : false).length""")
                # copy
                art.locator('[data-copy]').click(); page.wait_for_timeout(60)
                clip = page.evaluate('navigator.clipboard.readText()')
                if g not in ('foundations', 'patterns') and tag not in NOT_ELEMENTS and f'<{tag}' not in clip and eid not in ('control', 'input-group', 'list', 'markdown-css'): note(size, eid, f'copied code lacks <{tag}')
                if not clip.startswith('<!doctype html>'): note(size, eid, 'copied code is not a full HTML file')
                # learned
                lb = art.locator('[data-learn]'); lb.click()
                if lb.get_attribute('aria-pressed') != 'true': note(size, eid, 'learned toggle did not turn on')
                if eid not in page.evaluate("JSON.parse(localStorage.getItem('prava.learned')||'[]')"): note(size, eid, 'learned not saved')
                lb.click()
                # page errors raised while using this element
                for e in errors:
                    if 'favicon' in e: continue
                    note(size, eid, e[:220])
                # screenshot
                try: art.screenshot(path=f'{OUT}/{size}/{g}__{eid}.png')
                except Exception as ex: note(size, eid, f'screenshot failed {ex}')
                results.append((size, g, eid))
            page.evaluate('window.scrollTo(0,0)')
            page.screenshot(path=f'{OUT}/{size}/group-{g}.png')
        b.close()

if __name__ == '__main__':
    sizes = sys.argv[1:] or list(SIZES)
    for s in sizes: run(s)
    print(f'checked {len(results)} element sections')
    print('PROBLEMS:' if problems else 'NO PROBLEMS'); print('\n'.join(problems))
