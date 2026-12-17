"""Takes the 'Full HTML file' code of every lesson, runs it as a separate web page, and checks it works.
The CDN address is answered from the local node_modules folder, so no internet is needed."""
import os, re, sys, pathlib
from playwright.sync_api import sync_playwright
BASE = os.environ.get('PRAVA_URL', 'http://127.0.0.1:4173/')
OUT = pathlib.Path(os.environ.get('SHOTS', '/tmp/standalone')); OUT.mkdir(parents=True, exist_ok=True)
NM = pathlib.Path('node_modules/@nvidia-elements')
GROUPS = sys.argv[1:] or ['actions', 'forms', 'feedback', 'navigation', 'overlays', 'display', 'layout', 'foundations', 'patterns']
problems = []; count = 0

import subprocess

CACHE = {}
def esm(pkg, path):
    key = (pkg, path)
    if key not in CACHE:
        out = pathlib.Path(f'/tmp/esm-{pkg}-{path.replace("/", "_")}')
        subprocess.run(['npx', 'esbuild', f'node_modules/@nvidia-elements/{pkg}/dist/{path}', '--bundle', '--format=esm', f'--outfile={out}', '--log-level=error'], check=True)
        CACHE[key] = out.read_bytes()
    return CACHE[key]

def serve(route):
    m2 = re.match(r'https://esm\.sh/@nvidia-elements/([a-z]+)@[\d.]+/(.*)', route.request.url)
    if m2:  # a stand-in for esm.sh: bundle the file locally
        return route.fulfill(body=esm(m2.group(1), m2.group(2)), headers={'content-type': 'text/javascript', 'access-control-allow-origin': '*'})
    m = re.match(r'https://cdn\.jsdelivr\.net/npm/@nvidia-elements/([a-z]+)@[\d.]+/dist/(.*)', route.request.url)
    f = NM / m.group(1) / 'dist' / m.group(2) if m else None
    if f and f.exists():
        ct = 'text/css' if f.suffix == '.css' else 'font/woff2' if f.suffix == '.woff2' else 'text/javascript'
        route.fulfill(body=f.read_bytes(), headers={'content-type': ct, 'access-control-allow-origin': '*'})
    else:
        route.fulfill(status=404, body='not found')

with sync_playwright() as p:
    b = p.chromium.launch()
    app = b.new_page(viewport={'width': 1300, 'height': 900})
    ctx = b.new_context(viewport={'width': 900, 'height': 700}); ctx.route('https://cdn.jsdelivr.net/**', serve); ctx.route('https://esm.sh/**', serve)
    for g in GROUPS:
        app.goto(f'{BASE}#/group/{g}'); app.wait_for_selector('.lesson'); app.wait_for_timeout(400)
        n = app.locator('.lesson').count()
        for i in range(n):
            art = app.locator('.lesson').nth(i); eid = art.get_attribute('data-element')
            code = art.locator('[data-code]').text_content()
            if not code.startswith('<!doctype html>'): problems.append(f'{eid}: code is not a full HTML file'); continue
            f = OUT / f'{g}__{eid}.html'; f.write_text(code)
            pg = ctx.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
            pg.goto(f.resolve().as_uri()); pg.wait_for_timeout(700)
            if eid == 'i18n':
                pg.evaluate("1"); txt = pg.evaluate("document.querySelector('nve-dropzone').shadowRoot.textContent.replace(/\\s+/g,' ')")
                if 'drag' not in txt and 'rrastra' not in txt: problems.append('i18n: dropzone text missing')
            kids = pg.evaluate("document.getElementById('demo').children.length")
            tags = set(re.findall(r'<(nve-[a-z-]+)', code))
            undefined = [t for t in tags if not pg.evaluate(f"!!customElements.get('{t}')")]
            if re.search(r'<nve-viewport', code) and pg.evaluate("document.querySelector('nve-viewport').getBoundingClientRect().width") < 200: problems.append(f'{eid}: viewport has no width')
            if kids == 0: problems.append(f'{eid}: demo area is empty')
            if undefined: problems.append(f'{eid}: not defined {undefined}')
            for e in errs:
                if 'Failed to load resource' in e or 'favicon' in e: continue
                problems.append(f'{eid}: {e[:160]}')
            if eid in ('button', 'input', 'agent', 'draggable-list', 'i18n', 'virtual-list', 'chat', 'themes'): pg.screenshot(path=str(OUT / f'{eid}.png'))
            pg.close(); count += 1
    b.close()
print(f'ran {count} standalone files')
print('PROBLEMS:' if problems else 'ALL STANDALONE FILES WORK'); print('\n'.join(problems))
