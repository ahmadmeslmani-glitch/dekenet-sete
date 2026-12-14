import sys
from playwright.sync_api import sync_playwright
ep, outdir, kinds = sys.argv[1], sys.argv[2], sys.argv[3]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--font-render-hinting=none'])
    pg = b.new_page(viewport={'width': 1080, 'height': 1920}); errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('file:///home/claude/dekkane/studio.html'); pg.evaluate('document.fonts.ready')
    for k in kinds.split(','):
        pg.evaluate(f'renderStill("{k}",{ep})'); pg.wait_for_timeout(60)
        pg.screenshot(path=f'{outdir}/{k}.jpg', type='jpeg', quality=92)
    print('errors', errs); b.close()
