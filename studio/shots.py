import sys, json
from playwright.sync_api import sync_playwright

# usage: shots.py ep:t1,t2,...  or  still:kind1,kind2
out = '/home/claude/dekkane/out'
args = sys.argv[1:]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--font-render-hinting=none'])
    pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.goto('file:///home/claude/dekkane/studio.html')
    pg.evaluate('document.fonts.ready')
    for a in args:
        mode, vals = a.split(':', 1)
        for v in vals.split(','):
            if mode == 'ep':
                pg.evaluate(f'renderEpisode(EP1,{v})')
                name = f'{out}/f_{float(v):06.2f}.jpg'
            else:
                pg.evaluate(f'renderStill("{v}",EP1)')
                name = f'{out}/{v}.jpg'
            pg.evaluate('document.fonts.ready')
            pg.wait_for_timeout(60)
            pg.screenshot(path=name, type='jpeg', quality=90)
            print(name)
    b.close()
