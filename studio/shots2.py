import sys
from playwright.sync_api import sync_playwright
out='/home/claude/dekkane/out'
ts=sys.argv[1].split(',')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':1080,'height':1920})
    msgs=[]; pg.on('pageerror',lambda e: msgs.append(str(e)))
    pg.goto('file:///home/claude/dekkane/studio.html'); pg.evaluate('document.fonts.ready')
    print('total', pg.evaluate('EP1.scenes.reduce((a,s)=>a+s.dur,0)'))
    for v in ts:
        pg.evaluate(f'renderEpisode(EP1,{v})'); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(50)
        pg.screenshot(path=f'{out}/g_{float(v):06.2f}.jpg',type='jpeg',quality=88)
    print('errors',msgs)
    b.close()
