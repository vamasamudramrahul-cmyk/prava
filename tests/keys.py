"""Checks the keyboard claims made in the lessons."""
import os
from playwright.sync_api import sync_playwright
BASE = os.environ.get('PRAVA_URL', 'http://127.0.0.1:4173/')
with sync_playwright() as p:
    b = p.chromium.launch(); page = b.new_page(viewport={'width': 1200, 'height': 900})
    def go(g, el):
        page.goto(f'{BASE}#/group/{g}'); page.wait_for_selector(f'#el-{el}'); page.wait_for_timeout(400); page.locator(f'#el-{el}').scroll_into_view_if_needed()
    go('navigation', 'tabs'); page.locator('#tabs-demo nve-tabs-item[selected]').focus(); page.keyboard.press('ArrowRight'); page.wait_for_timeout(300)
    print('tabs ArrowRight ->', page.evaluate("document.querySelector('#tabs-demo nve-tabs-item[value=settings]').selected || document.activeElement.getAttribute('value')"))
    go('navigation', 'tree'); n = page.locator('#el-tree [data-stage] nve-tree-node').nth(0); 
    page.locator('#el-tree [data-stage] nve-tree-node').nth(5).focus() if False else None
    page.evaluate("document.querySelector('#el-tree [data-stage] nve-tree-node:not([expanded])').focus()")
    page.keyboard.press('ArrowRight'); page.wait_for_timeout(200)
    print('tree: focused node expanded after ArrowRight ->', page.evaluate("document.activeElement.expanded"), page.evaluate("document.activeElement.tagName"))
    go('forms', 'checkbox'); page.locator('#el-checkbox [data-stage] input').focus(); page.keyboard.press('Space')
    print('checkbox Space ->', page.evaluate("document.querySelector('#el-checkbox [data-stage] input').checked"))
    go('forms', 'switch'); page.locator('#el-switch [data-stage] input').focus(); page.keyboard.press('Space')
    print('switch Space ->', page.evaluate("document.querySelector('#el-switch [data-stage] input').checked"))
    go('forms', 'radio'); page.locator('#el-radio [data-stage] input').first.focus(); page.keyboard.press('ArrowDown')
    print('radio ArrowDown ->', page.evaluate("document.querySelector('#el-radio [data-stage] input:checked').value"))
    go('forms', 'range'); page.locator('#el-range [data-stage] input').focus(); v0 = page.evaluate("document.querySelector('#el-range [data-stage] input').value"); page.keyboard.press('ArrowRight')
    print('range ArrowRight ->', v0, '->', page.evaluate("document.querySelector('#el-range [data-stage] input').value"))
    go('layout', 'accordion'); page.locator('#el-accordion [data-stage] nve-accordion').nth(1).locator('nve-accordion-header').focus() if False else None
    page.evaluate("document.querySelectorAll('#el-accordion [data-stage] nve-accordion')[1].focus()")
    print('accordion focus target ->', page.evaluate("document.activeElement.tagName"))
    go('navigation', 'menu'); page.evaluate("document.querySelector('#el-menu [data-stage] nve-menu-item').focus()"); page.keyboard.press('ArrowDown')
    print('menu ArrowDown focus ->', page.evaluate("document.activeElement.textContent.trim()"))
    go('forms', 'combobox'); page.locator('#el-combobox [data-stage] input').focus(); page.keyboard.type('pr'); page.keyboard.press('ArrowDown'); page.keyboard.press('Enter'); page.wait_for_timeout(200)
    print('combobox typed+arrow+enter ->', page.evaluate("document.querySelector('#el-combobox [data-stage] input').value"))
    go('layout', 'resize-handle'); page.evaluate("document.querySelector('#el-resize-handle nve-resize-handle').focus()"); page.keyboard.press('ArrowDown'); page.wait_for_timeout(200)
    print('resize-handle ArrowDown ->', page.locator('#el-resize-handle [data-out]').inner_text())
    go('actions', 'button'); page.locator('#el-button [data-stage] nve-button').focus(); print('button focusable ->', page.evaluate("document.activeElement.tagName"))
    b.close()
