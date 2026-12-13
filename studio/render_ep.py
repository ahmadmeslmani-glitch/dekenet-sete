import sys, subprocess, os
from playwright.sync_api import sync_playwright
# usage: render_ep.py EPVAR outdir sceneIdx...  (renders listed scenes)
ep, outdir = sys.argv[1], sys.argv[2]
idxs = [int(x) for x in sys.argv[3:]]
FPS = 30
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--font-render-hinting=none'])
    pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.goto('file:///home/claude/dekkane/studio.html')
    pg.evaluate('document.fonts.ready')
    durs = pg.evaluate(f'{ep}.scenes.map(s=>s.dur)')
    starts = [sum(durs[:i]) for i in range(len(durs))]
    for i in idxs:
        n = round(durs[i] * FPS)
        tmp = f'{outdir}/scene{i:02d}.tmp.mp4'
        ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-',
                               '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', str(FPS), tmp], stdin=subprocess.PIPE)
        for k in range(n):
            t = starts[i] + k / FPS
            pg.evaluate(f'renderEpisode({ep},{t:.4f})')
            ff.stdin.write(pg.screenshot(type='jpeg', quality=92))
        ff.stdin.close(); ff.wait()
        if ff.returncode == 0:
            os.replace(tmp, f'{outdir}/scene{i:02d}.mp4')
        print('scene', i, 'done', n, 'frames', flush=True)
    b.close()
