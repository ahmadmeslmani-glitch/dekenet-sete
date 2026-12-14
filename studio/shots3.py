import sys
from playwright.sync_api import sync_playwright
# usage: shots3.py EPVAR outprefix t1,t2,...
ep, pre, ts = sys.argv[1], sys.argv[2], sys.argv[3]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--font-render-hinting=none'])
    pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('file:///home/claude/dekkane/studio.html')
    pg.evaluate('document.fonts.ready')
    print('starts', pg.evaluate(f'(()=>{{let a=0;return {ep}.scenes.map(s=>{{const r=a;a+=s.dur;return +r.toFixed(2)}})}})()'))
    for v in ts.split(','):
        pg.evaluate(f'renderEpisode({ep},{v})')
        pg.wait_for_timeout(40)
        pg.screenshot(path=f'{pre}_{float(v):06.2f}.jpg', type='jpeg', quality=85)
    print('errors', errs)
    b.close()
