# 브라우저 검사: python3 code/check_page.py  (playwright + Chrome)
# 390·1280px 가로 넘침, 콘솔 오류, 빈 그림, 지식 색인, 퀴즈 수, 실습 13개(정답 입력 → 모두 완료), 움직이는 그림 13개, 금지 표현 0건
import asyncio, os, glob, sys
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# 금지 표현은 글자 번호로만 적는다(이 파일 자체에도 글자가 남지 않게)
BAN = [''.join(map(chr, c)) for c in ([0xc218, 0xd3ec, 0xc790], [0xd1b5, 0xd3ec, 0xc790], [0xc218, 0xd559, 0xc744, 0x20, 0xd3ec, 0xae30], [0xc0ac, 0xb2e4, 0xb9ac], [0xad00, 0xd1b5], [0xce78])]
SHOT = '--shot' in sys.argv
async def main():
    bad = 0
    for f in glob.glob(ROOT + '/**/*', recursive=True):
        if '/.git/' in f or not os.path.isfile(f) or not f.endswith(('.html', '.js', '.md', '.json', '.jsonl', '.py', '.css', '.txt', '.csv')): continue
        t = open(f, encoding='utf8', errors='ignore').read(); hit = [b for b in BAN if b in t or b in os.path.basename(f)]
        if hit: bad += 1; print('FAIL 금지 표현', os.path.relpath(f, ROOT), len(hit), '종')
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox'])
        for page, nch in (('index.html', 0), ('part1.html', 6), ('part2.html', 4), ('part3.html', 3)):
            for W in (390, 1280):
                pg = await b.new_page(viewport={'width': W, 'height': 900}); errs = []
                pg.on('pageerror', lambda e: errs.append(str(e)))
                pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'ERR_FAILED' not in m.text else None)
                await pg.route('**/fonts.*/**', lambda r: r.abort())
                await pg.goto('file://' + ROOT + '/' + page); await pg.wait_for_timeout(1200)
                sw = await pg.evaluate('document.documentElement.scrollWidth')
                emp = await pg.evaluate("[...document.querySelectorAll('img')].filter(i=>!i.getAttribute('src')).length")
                broken = await pg.evaluate("Promise.all([...document.querySelectorAll('img')].map(i=>{i.loading='eager';return i.decode().then(()=>0).catch(()=>i.getAttribute('src').slice(0,40));})).then(a=>a.filter(Boolean))")
                kg = await pg.evaluate("!!document.querySelector('#kg-mount')&&document.querySelector('#kg-mount').children.length>0")
                q = await pg.evaluate("document.querySelectorAll('.quiz .q').length")
                res = ''
                ok = sw <= W and not errs and emp == 0 and not broken and kg
                if nch:
                    an = await pg.evaluate("document.querySelectorAll('.anim .an-cv').length")
                    hl = await pg.evaluate("""()=>{let done=0,tasks=0,pre=0;const L=window.__labs;Object.keys(L).forEach(k=>{const lab=L[k],el=lab.el;
                      lab.cfg.steps.forEach((sp,i)=>{lab.go(i);if(!sp.task)return;tasks++;const q=typeof sp.task==='function'?sp.task(lab.st):sp.task;
                        if(lab.check(q.ans+q.tol*3+7))pre++;lab.check(q.ans);});
                      if(/실습 완료/.test(el.querySelector('.hl-prog').textContent))done++;});return [done,Object.keys(L).length,tasks,pre];}""")
                    res = '· 실습 완료 %d/%d (문제 %d, 오답 통과 %d) · 움직이는 그림 %d' % tuple(hl + [an])
                    ok = ok and hl[0] == hl[1] == nch and hl[3] == 0 and an == nch and q >= nch
                if not ok: bad += 1
                print(('OK  ' if ok else 'FAIL'), page, W, 'px · 가로', sw, '· 오류', errs[:3], '· 빈/깨진 그림', emp, broken[:3], '· 색인', kg, '· 퀴즈', q, res)
                if SHOT:
                    os.makedirs('/tmp/shots', exist_ok=True)
                    await pg.screenshot(path='/tmp/shots/%s_%d.png' % (page[:-5], W), full_page=False)
                await pg.close()
        await b.close()
    print('실패', bad); sys.exit(1 if bad else 0)
asyncio.run(main())
