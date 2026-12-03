# -*- coding: utf-8 -*-
"""content.py → build/*.src.html, build/js_*.js, build/kg_*.json·refs_*.json·meta_*.json
   python3 build/make_pages.py && node build/build.js"""
import json, os, html, sys
B = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, B)
from content import *

CIRC = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬'
MAPPOS = {1: (14, 17), 2: (36, 9), 3: (61, 8), 4: (85, 17), 5: (17, 27), 6: (44, 22), 7: (79, 24), 8: (25, 40), 9: (57, 40), 10: (85, 45), 11: (17, 66), 12: (48, 61), 13: (81, 61)}
PXFIX = open(os.path.join(B, 'pxfix.html'), encoding='utf-8').read().strip()

def esc(s): return html.escape(s, quote=True)
def part_of(n): return [p for p, d in PARTS.items() if n in d['chs']][0]
def ch_href(n, here=None):
    f = PARTS[part_of(n)]['file']
    return ('#ch%02d' % n) if here == f else ('%s#ch%02d' % (f, n))

def head(title, desc, path, og_title=None):
    url = SITE + path
    return f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{esc(title)}</title>
<meta name="ahnboat:skill" content="ai-lab-explainer-plain 1.6">
<meta name="description" content="{esc(desc)}">
<meta property="og:type" content="article">
<meta property="og:title" content="{esc(og_title or title)}">
<meta property="og:description" content="{esc(desc)} 글 · 안상선">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}img/og_cover.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{SITE}img/og_cover.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<!--@@CSS@@-->
{PXFIX}
</head>
<body>
'''

def nav(here):
    links = ['<a href="index.html#map">공원 지도</a>']
    for p, d in PARTS.items():
        if d['file'] == here:
            links += ['<a href="#ch%02d">%s %s</a>' % (n, CIRC[n - 1], CH[n]['short']) for n in d['chs']]
        else:
            links.append('<a href="%s">%s</a>' % (d['file'], d['name'].split(' · ')[0]))
    links += ['<a href="#kg">색인</a>', '<a href="#export">꾸러미</a>']
    return f'''<nav class="top" aria-label="섹션 바로가기"><div class="row">
  <a class="logo" href="index.html">하이퍼 파라미터 <i>안전 점검</i></a>
  <div class="links">{''.join(links)}</div>
</div></nav>
'''

def dlg_html(key, cls='dialog'):
    return f'<div class="{cls}" data-dlg="{key}"></div>'

def bridge(n, here):
    a = f'<a href="{ch_href(n-1, here)}">← 앞 장 {CIRC[n-2]} {CH[n-1]["title"].split(" — ")[0]}</a>' if n > 1 else '<a href="index.html#map">← 공원 지도</a>'
    b = f'<a href="{ch_href(n+1, here)}">다음 장 {CIRC[n]} {CH[n+1]["title"].split(" — ")[0]} →</a>' if n < 13 else '<a href="#sum">정리 →</a>'
    return f'<p class="bridge-line" aria-label="개념 지도에서 이 장의 위치">{a}<span>지금 {CIRC[n-1]} {CH[n]["title"].split(" — ")[0]}</span>{b}</p>'

def chapter(c, here):
    n, cid = c['n'], c['id']
    t = []
    t.append(f'<section class="sec" id="{cid}" aria-labelledby="h-{cid}"><div class="wrap">')
    t.append(f'  <h2 id="h-{cid}"><span class="hex">{n}</span>{n}장 {CIRC[n-1]} — {c["title"]} <span class="sub">{c["ride"]} · 원자료 {esc(c["card"])}</span></h2>')
    t.append('  ' + ''.join(f'<span class="tag">{x}</span>' for x in c['tags']))
    t.append('  ' + bridge(n, here))
    t.append(f'  <figure class="ill mid"><img src="img/{cid}_scene.webp" width="1200" height="900" alt="{esc(c["scene_alt"])}" loading="lazy" decoding="async"></figure>')
    t.append('  ' + dlg_html(cid + 'o'))
    t.append('  <div class="sum3"><b>이 장을 3줄로</b><ol>' + ''.join(f'<li>{x}</li>' for x in c['sum3']) + '</ol></div>')
    why = ''.join(f'<li>{x}</li>' for x in c['why'][:2]) + f'<li><b>{c["why"][2]}</b></li>'
    rows = ''.join(f'<tr><td>{a}</td><td>{b}</td></tr>' for a, b in c['rows'])
    t.append(f'''  <div class="easy">
    <details class="ez-why" open><summary>왜 이 방법을 쓰나</summary><ol>{why}</ol>
      <p class="ez-easy"><b>쉽게 말하면</b> {c["easy"]}</p></details>
    <div class="ez-math"><div class="ez-t">수학 수식을 어려워하는 조수가 대신 물어봅니다 <span class="sub">현장 반장 하루</span></div>
      <div class="ez-q"><img data-mood="asst_e09" alt="" aria-hidden="true"><p>{c["q"]}</p></div>
      <p><b>학교 수학으로 보면</b> {c["school"]}</p>
      <span class="eqline" role="math" aria-label="이 장의 식">{c["eq"]}</span>
      <table class="ez-tb"><thead><tr><th>식 조각</th><th>읽는 법</th></tr></thead><tbody>{rows}</tbody></table>
      <p><b>숫자로 한 번 해 보기</b> {c["num"]}</p>
      <div class="ez-q ez-c"><img data-mood="asst_e19" alt="" aria-hidden="true"><p>{c["comment"]}</p></div></div>
  </div>''')
    t.append(f'  <figure class="meta"><img src="img/{cid}_metaphor.webp" width="900" height="900" alt="{esc(c["easy"])}" loading="lazy" decoding="async"><figcaption><b>비슷한 것으로 보면</b>{c["easy"]}</figcaption></figure>')
    t.append(f'  <div class="pair"><div><div class="tl">일상으로 치면</div>{c["pair"][0]}</div><div><div class="tr">인공지능에서는</div>{c["pair"][1]}</div></div>')
    t.append(f'  <div data-anim="ch{n}"></div>')
    t.append('  ' + dlg_html(cid + 't', 'dialog lvtalk'))
    t.append(f'  <div data-hlab="ch{n}"></div>')
    if c.get('ai'):
        a = c['ai']
        t.append(f'  <div class="aic"><b>{a["title"]}</b><div class="claim">{a["claim"]}</div><details><summary>확인 질문 세 가지 펼치기</summary><ol>' + ''.join(f'<li>{x}</li>' for x in a['check']) + f'</ol><p>{a["verdict"]}</p></details></div>')
    if c.get('hist'):
        h = c['hist']
        t.append(f'  <div class="hist"><b>{h[0]}</b><ul>' + ''.join(f'<li>{x}</li>' for x in h[1]) + '</ul></div>')
    t.append(f'  <div class="docwrap"><img data-mood="doc_e12" alt="" aria-hidden="true"><div><b>박사의 정리</b> {c["doc_wrap"]}</div></div>')
    t.append(f'  <p class="lim"><b>이 장의 한계</b> {c["limit"]}</p>')
    t.append(f'  <div class="quiz" data-quiz="{cid}"></div>')
    if n < 13: t.append(f'  <p class="nextch"><a href="{ch_href(n+1, here)}">다음 장 {CIRC[n]} {CH[n+1]["short"]} — {CH[n+1]["title"].split(" — ")[0]} →</a></p>')
    t.append('</div></section>\n')
    return '\n'.join(t)

def footer(extra=''):
    fx = ''.join(f'<li>{x}</li>' for x in FIXES)
    return f'''<footer><div class="wrap">
  {extra}
  <h3>원자료와 다르게 쓴 곳</h3><ul>{fx}</ul>
  <h3>참고 문헌</h3>
  <ul>
    <li>@eeanimation. Vector Calculus / Stokes Series (인포그래픽 10장). 사용자 제공, 원 게시처 확인 중.</li>
    <li>Green, G. (1828). An Essay on the Application of Mathematical Analysis to the Theories of Electricity and Magnetism. Nottingham.</li>
    <li>Katz, V. J. (1979). The History of Stokes' Theorem. Mathematics Magazine, 52(3), 146–156.</li>
    <li>Horn, B. K. P., &amp; Schunck, B. G. (1981). Determining Optical Flow. Artificial Intelligence, 17, 185–203.</li>
    <li>Helbing, D., Johansson, A., &amp; Al-Abideen, H. Z. (2007). Dynamics of Crowd Disasters: An Empirical Study. Physical Review E, 75, 046109.</li>
    <li>Bergstra, J., &amp; Bengio, Y. (2012). Random Search for Hyper-Parameter Optimization. Journal of Machine Learning Research, 13, 281–305.</li>
  </ul>
  <h3>그림과 자료</h3>
  <ul>
    <li>원자료: @eeanimation 「Vector Calculus / Stokes Series」 인포그래픽 10장. 순서와 주제를 따랐고, 그림과 이야기는 새로 만들었습니다.</li>
    <li>표지·장면·비유·키프레임 그림: GPT 이미지 생성으로 만든 16비트 픽셀풍 그림(지시문은 저장소 GPT_IMAGE_PROMPTS). 캐릭터: <a href="https://adminmrobo.github.io/fruitfly-lab-expressions/">연구실 캐릭터 팩</a>. 3장 키프레임은 코드로 그린 도식.</li>
    <li>3차원 실습과 움직이는 그림은 외부 라이브러리 없이 이 페이지의 코드가 그립니다. 모든 값은 저장소의 검산 스크립트(code/check_numbers.js)로 확인했습니다.</li>
    <li>테마파크 "하이퍼 파라미터"와 점검 이야기는 가상입니다. 실제 유원시설 안전성 검사는 관련 법령(관광진흥법)에 따라 전문 기관이 합니다.</li>
  </ul>
  <p>{AUTHOR} · {DATE} · v{VERSION} · {SERIES}</p>
</div></footer>
'''

def tail(js_key):
    return f'''<script>
/*@@SPRITES@@*/
/*@@COMMON@@*/
/*@@STK@@*/
/*@@PAGE:{js_key}@@*/
</script>
</body>
</html>
'''

def cover_block():
    return '''<!-- lab-cover : 표지 cover_index (GPT 이미지, 2026-12-03 반영. 지시문 GPT_IMAGE_PROMPTS/jobs.jsonl) -->
<div class="cover" id="cover" data-img="cover_index"><div class="frame">
  <img class="art" src="img/cover_index.webp" width="1536" height="864" alt="개장 전 테마파크 하이퍼 파라미터 광장. 둥근 급류 수조 안쪽을 초파리 연구원·시아·X1이 돋보기와 물레방아로 재고, 둘레 레일은 주판봇·모아·X2가 측정 바퀴로 돈다. 가운데에서 안전모를 쓴 하루가 점검판을 들고, 뒤에서 박사가 계약서를 들고 가리킨다" fetchpriority="high" decoding="async">
  <span class="cover-chip">스토크스 정리 연구실 · 테마파크 하이퍼 파라미터 안전 점검</span>
</div></div>
<!-- /lab-cover -->
'''

# ───────── index ─────────
def page_index():
    h = [head(TITLE, '연구실 식구들이 테마파크 "하이퍼 파라미터"의 안전 점검을 맡았습니다. 안쪽을 다 재는 팀과 테두리만 도는 팀의 숫자가 늘 같은 이유 — 스토크스 정리를 13개 놀이기구와 하루 따라 하기 3차원 실습으로 배웁니다.', '')]
    h.append(nav('index.html'))
    h.append(cover_block())
    toc = ''.join(f'<a href="{ch_href(n)}"><img src="img/ch{n:02d}_scene.webp" alt="" loading="lazy" decoding="async"><span><b>{CIRC[n-1]}</b>{CH[n]["short"]}<br><small class="muted">{CH[n]["title"].split(" — ")[0]}</small></span></a>' for n in range(1, 14))
    pmap = ''.join(f'<a href="{ch_href(n)}" style="left:{x}%;top:{y}%"><i>{n}</i> <span>{CH[n]["short"]}</span></a>' for n, (x, y) in MAPPOS.items())
    parts = ''.join(f'<a href="{d["file"]}"><b>{d["name"]}</b><span>{d["sub"]}</span><br><span>{", ".join(CIRC[n-1]+" "+CH[n]["short"] for n in d["chs"])}</span></a>' for p, d in PARTS.items())
    abbr = ''.join(f'<div><b>{a}</b> <span>{b}</span> — {c}</div>' for a, b, c in ABBR)
    h.append(f'''<header class="hero" id="top"><div class="wrap">
  <div class="eyebrow">{SERIES} · 벡터 미적분 · 공간 시리즈와 함께 보기</div>
  <h1>{TITLE}</h1>
  <p class="question">물이 얼마나 도는지 알고 싶을 때, 수조 안을 다 재야 할까 — 둘레를 한 바퀴만 돌면 될까?</p>
  <p class="lead">연구실이 큰 일을 맡았습니다. 개장을 앞둔 테마파크 "하이퍼 파라미터"의 안전 점검입니다. 초파리 연구원 팀은 "안쪽을 다 재야 안전하다"며 물레방아를 띄우고, 주판봇 팀은 "테두리 한 바퀴면 충분하다"며 둘레만 돕니다. 첫 현장 반장을 맡은 조수 하루가 판정합니다. 열세 군데 놀이기구에서 두 팀의 숫자는 늘 같았습니다. 왜일까요? 그 답이 스토크스 정리이고, 마지막 3부에서는 같은 원리를 AI 안전 감시에 씁니다.</p>
  <p class="byline">{AUTHOR} · {DATE} · v{VERSION}</p>
  <div class="start"><b>처음이라면</b> 1부 → 2부 → 3부 순서로 보세요. 장마다 <b>하루 따라 하기 실습실</b>이 있어, 하루가 3차원 좌표 (x, y, z)에서 시범을 보이면 시아는 똑같이, 모아는 조건 하나를 바꿔 따라 하고, 마지막에 여러분 차례가 옵니다. <b>움직이는 그림</b>은 손가락이나 마우스로 끌어 돌릴 수 있습니다.</div>
  <div class="kpis" aria-label="숫자 요약">
    <div class="kpi m"><b>13곳</b><span>점검한 놀이기구·시설 (원자료 카드 10장 + AI 3장)</span></div>
    <div class="kpi g"><b>6.28</b><span>반지름 1 수조: 안쪽 합 = 테두리 한 바퀴 = 2π</span></div>
    <div class="kpi a"><b>13개</b><span>하루 따라 하기 3차원 실습 (독자 미션 포함)</span></div>
    <div class="kpi r"><b>0</b><span>테두리가 없는 닫힌 겉면에서 양쪽 값</span></div>
  </div>
</div></header>

<section class="sec" id="plain" aria-labelledby="h-plain"><div class="wrap"><h2 id="h-plain">처음 오신 분께 — 이 페이지를 3줄로</h2>
  <ol class="plain3">
    <li><b>무엇을</b> 물·바람·사람의 흐름이 "얼마나 도는지"를 안쪽에서 재는 방법과 테두리에서 재는 방법이 왜 같은 답을 주는지, 놀이기구 열세 곳에서 직접 돌려 봅니다.</li>
    <li><b>왜 중요한가</b> 넓은 곳을 다 재지 않고 테두리만 재도 된다면 점검 비용이 크게 줄어듭니다. 단, 테두리로 알 수 있는 것(총량)과 알 수 없는 것(위치)을 구분해야 합니다.</li>
    <li><b>업무에서는</b> "테두리만 보면 다 안다", "기준을 낮추면 더 안전하다"는 말에 "그 정리가 정확히 무엇을 말하나요?", "그 설정값은 누가 정했나요?"라고 물을 수 있게 됩니다.</li>
  </ol>
  <p class="plain-note">코드와 수식을 몰라도 됩니다. 식이 나오는 곳마다 조수 하루가 대신 묻고, 학교 수학과 작은 숫자 하나로 풀어 줍니다. 버튼과 슬라이더만 움직이면 됩니다.</p>
  <details class="abbr"><summary>영어 약어·기호 풀이 ({len(ABBR)}개)</summary><div class="abbr-list">{abbr}</div></details>
</div></section>

<main>
<section class="sec" id="cast" aria-labelledby="h-cast" style="padding:18px 0 0;border:0"><div class="wrap"><h3 id="h-cast">등장인물</h3>
  <div class="cast" id="castgrid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))"></div></div></section>

<section class="sec" id="prologue" aria-labelledby="h-pro"><div class="wrap">
  <h2 id="h-pro">프롤로그 — 큰 계약, 첫 현장 반장</h2>
  <figure class="ill mid"><img src="img/prologue_01.webp" width="1200" height="900" alt="박사가 계약서를 들어 보이고 하루가 안전모와 점검판을 받는다. 뒤에서 초파리 연구원과 주판봇이 물이 담긴 쟁반을 두고 티격태격하고, X1·X2·X3가 책상 뒤에서 엿보고, 시아와 모아가 박수 친다" loading="lazy" decoding="async"></figure>
  {dlg_html('pro')}
  <div class="notice"><img src="img/notice_metaphor.webp" width="900" height="900" alt="장난감 수조 모형을 돋보기로 보며 윙크하는 하루" loading="lazy" decoding="async"><div><b>이 이야기는 비유입니다</b><br>실제 유원시설은 관련 법령(관광진흥법)에 따라 전문 기관이 구조·전기·제동·운행 기록 등을 점검합니다. 이 페이지는 "흐름이 얼마나 도는지 잰다"는 장면만 빌려 수학을 설명합니다. 놀이기구의 수치는 모두 교육용 예시입니다.</div></div>
</div></section>

<section class="sec" id="lab" aria-labelledby="h-lab"><div class="wrap">
  <h2 id="h-lab">하루 따라 하기 실습실 — 이렇게 진행해요</h2>
  <div class="labintro"><img src="img/lab_entrance.webp" width="1200" height="900" alt="3차원 좌표 상자가 떠 있는 실습실, 지휘봉을 든 하루와 공책을 든 시아, 소매를 걷는 모아" loading="lazy" decoding="async">
    <div class="sheets"><img src="img/sprite_haru.webp" width="1200" height="900" alt="하루의 네 가지 시범 동작: 지휘봉으로 가리키기, 손바닥으로 설명하기, 엄지 척, 허리에 손 얹고 웃기" loading="lazy" decoding="async"><img src="img/sprite_sia_moa.webp" width="1200" height="900" alt="위: 시아가 똑같이 따라 하고 공책을 확인하고 고개를 끄덕인다. 아래: 모아가 다이얼을 돌리고 놀라고 웃는다" loading="lazy" decoding="async"></div></div>
  <div class="steps4">
    <div><b>① 하루 시범</b>정해진 값으로 한 번 해 보이고, 무엇을 봐야 하는지 짚어요.</div>
    <div><b>② 시아 따라 하기</b>같은 단계를 그대로. 같은 값이 나오는지 확인해요.</div>
    <div><b>③ 모아 바꿔 보기</b>조건 하나를 바꿔요. 값이 변하면 하루가 이유를 설명해요.</div>
    <div><b>④ 여러분 차례</b>미션 한두 개. X3가 채점하고 초록 도장을 찍어요.</div>
  </div>
  <p class="muted" style="font-size:14px">실습 그림은 3차원 좌표(x 빨강 · y 초록 · z 파랑)입니다. 끌어서 돌리고, 두 손가락(또는 Ctrl + 휠)으로 키울 수 있습니다. 숫자 답은 소수 둘째 자리까지 넣으면 됩니다.</p>
</div></section>

<section class="sec" id="map" aria-labelledby="h-map"><div class="wrap">
  <h2 id="h-map">공원 지도 — 열세 곳 점검 순서</h2>
  <div class="pmap"><img src="img/park_map.webp" width="900" height="900" alt="위에서 내려다본 테마파크 지도. 급류 수조, 회전목마, 범퍼카장, 커피잔, 서커스 천막, 섬이 있는 유수풀, 평면 안내도 광장, 분수와 아쿠아리움, 롤러코스터, 사무실, 드론 착륙장, 센서 돔, 관제탑이 길을 따라 놓여 있다" loading="lazy" decoding="async">{pmap}</div>
  <div class="parts">{parts}</div>
  <div class="toc13">{toc}</div>
  <div class="review30"><b>30초 복습 — 원의 넓이와 둘레</b> 반지름 r인 원의 넓이는 πr², 둘레는 2πr입니다. 반지름 1이면 넓이 3.14, 둘레 6.28. 이 두 숫자가 1부 내내 나옵니다.</div>
</div></section>
</main>
''')
    h.append(footer('<div class="nextpart"><span></span><a href="part1.html">1부 · 소용돌이 점검 시작 →</a></div>'))
    h.append(tail('index'))
    return ''.join(h)

def page_part(p):
    d = PARTS[p]
    title = f'{d["name"]} — {TITLE}'
    h = [head(title, d['sub'] + '. 하루 따라 하기 3차원 실습과 움직이는 그림으로 배우는 스토크스 정리.', d['file'], title)]
    h.append(nav(d['file']))
    chips = ''.join(f'<a href="#ch{n:02d}"><img src="img/ch{n:02d}_scene.webp" alt="" loading="lazy" decoding="async"><span><b>{CIRC[n-1]}</b>{CH[n]["short"]}<br><small class="muted">{CH[n]["title"].split(" — ")[0]}</small></span></a>' for n in d['chs'])
    lead = {1: '1부에서는 원자료 카드 1~6장을 따라 스토크스 정리의 본론을 봅니다. 안쪽 합과 테두리 한 바퀴가 왜 같은지(3장), 방향은 어떻게 정하는지(2장), 곡면을 바꿔도 되는 조건(5장), 구멍이 있을 때(6장)까지.',
            2: '2부에서는 원자료 카드 7~10장을 따라, 같은 원리가 평면(그린 정리), 부피(발산 정리), 선(미적분 기본정리)에서도 통하는지 확인하고, 박사가 한 식으로 정리합니다.',
            3: '3부는 원자료에 없는 추가입니다. 공원이 문을 연 뒤, 사람이 다 잴 수 없는 일을 AI에게 맡깁니다. "테두리로 안을 안다"는 원리를 드론·센서·카메라 설계에 쓰고, 그 한계와 사람이 정해야 하는 값(하이퍼 파라미터)을 봅니다.'}[p]
    h.append(f'''<header class="hero" id="top"><div class="wrap">
  <div class="eyebrow">{SERIES} · {TITLE.split(" — ")[0]}</div>
  <h1>{d["name"]}</h1>
  <p class="question">{d["sub"]}</p>
  <p class="lead">{lead}</p>
  <p class="byline">{AUTHOR} · {DATE} · v{VERSION} · <a href="index.html#map">공원 지도로</a></p>
  <div class="toc13">{chips}</div>
  <p class="muted" style="font-size:13.5px">테마파크 "하이퍼 파라미터"와 점검 이야기는 비유입니다. 실제 유원시설 안전성 검사는 관련 법령(관광진흥법)에 따라 전문 기관이 하며, 이 페이지의 수치는 교육용 예시입니다. <a href="index.html#prologue">자세히</a></p>
</div></header>
<main>
''')
    for n in d['chs']:
        h.append(chapter(CH[n], d['file']))
    if p == 3:
        rows = [('선 (1차원)', '구간', '양 끝점', '기울기 f′', '미적분 기본정리', '9장 롤러코스터'),
                ('평면 (2차원)', '바닥 구역', '테두리 고리', 'Qₓ − Pᵧ', '그린 정리', '7장 안내도'),
                ('곡면 (휜 2차원)', '수조·돔·유수풀', '테두리 고리(들)', '회전 ∇ × F', '스토크스 정리', '1~6장'),
                ('부피 (3차원)', '공 모양 수조', '겉면', '발산 ∇ · F', '발산 정리', '8장 아쿠아리움'),
                ('AI 감시', '구역(사람이 정함)', '구역 테두리', '평균 회전·출입량', '같은 원리 + 하이퍼 파라미터', '11~13장')]
        tb = ''.join(f'<tr><td>{a}</td><td class="in">{b}</td><td class="rim">{c}</td><td>{e}</td><td>{f}</td><td>{g}</td></tr>' for a, b, c, e, f, g in rows)
        h.append(f'''<section class="sec" id="sum" aria-labelledby="h-sum"><div class="wrap">
  <h2 id="h-sum">정리 — 안과 테두리 한눈에 보기</h2>
  <div class="tblwrap"><table class="inout"><thead><tr><th>모양</th><th>안 (M)</th><th>테두리 (∂M)</th><th>안에서 더할 것</th><th>이름</th><th>이 페이지</th></tr></thead><tbody>{tb}</tbody></table></div>
  <div class="wrapup"><b>세 문장으로</b> ① 안에서 일어난 일의 합은 테두리에서 읽을 수 있다. ② 단, 방향을 하나로 정하고, 모든 테두리를 세고, 흐름이 매끄러운지 확인해야 한다. ③ 테두리로 아는 것은 총량이고, 위치를 알려면 구역을 나눠야 하며, 그 나누는 크기와 경보 기준은 사람이 정하는 하이퍼 파라미터다.</div>
</div></section>
<section class="sec" id="outro" aria-labelledby="h-outro"><div class="wrap">
  <h2 id="h-outro">아웃트로 — 개장 날 해 질 녘</h2>
  <figure class="ill mid"><img src="img/outro_01.webp" width="1200" height="900" alt="해 질 녘 공원. 순찰 드론이 담장을 돌고, 하루가 안전모를 벗고 웃고, 시아와 모아는 커피잔에서 손을 흔들고, 주판봇과 초파리 연구원이 악수하고, 박사가 두꺼운 보고서를 들고 엄지를 세우고, X1~X3가 회전목마에서 손을 흔든다" loading="lazy" decoding="async"></figure>
  {dlg_html('out')}
  <figure class="ill mid" style="max-width:360px"><img src="img/sprite_x3_stamp.webp" width="900" height="900" alt="초록 도장을 찍는 X3와 힌트 카드를 드는 X3" loading="lazy" decoding="async"><figcaption class="muted" style="font-size:13px;text-align:center">X3의 마지막 도장 — 점검 완료</figcaption></figure>
</div></section>
''')
    nxt = {1: ('index.html#map', '← 공원 지도', 'part2.html', '2부 · 다른 구역도 같은 원리일까 →'),
           2: ('part1.html', '← 1부 · 소용돌이 점검', 'part3.html', '3부 · AI 안전 감시 →'),
           3: ('part2.html', '← 2부', 'index.html#map', '공원 지도로 돌아가기 →')}[p]
    h.append('</main>\n')
    h.append(footer(f'<div class="nextpart"><a href="{nxt[0]}">{nxt[1]}</a><a href="{nxt[2]}">{nxt[3]}</a></div>'))
    h.append(tail('part%d' % p))
    return ''.join(h)

# ───────── 페이지 스크립트 ─────────
def js_page(key, chs):
    dlg = {}
    quiz = {}
    if key == 'index':
        dlg['pro'] = PROLOGUE
    for n in chs:
        c = CH[n]
        dlg[c['id'] + 'o'] = c['open']
        dlg[c['id'] + 't'] = c['talk']
        quiz[c['id']] = c['quiz']
    if key == 'part3':
        dlg['out'] = OUTRO
    J = lambda o: json.dumps(o, ensure_ascii=False)
    s = '(function(){\n"use strict";var $=U.$;\n'
    s += 'U.dialogues(%s);\n' % J(dlg)
    s += 'U.fillImgs();\n'
    if key == 'index':
        s += 'var CAST=%s;\n' % J(CAST)
        s += "$('#castgrid').innerHTML=CAST.map(function(c){var cc=c[0].charAt(0)==='x'?'var(--c-x)':'var(--c-'+c[0]+')';return '<div class=\"castc\" style=\"--cc:'+cc+'\"><img src=\"'+U.spr(c[1])+'\" alt=\"\" aria-hidden=\"true\"><div><b>'+c[2]+'</b><p>'+c[3]+'</p></div></div>';}).join('');\n"
    else:
        s += 'window.__labs=LABS.mountAll();ANIMS.mountAll();\n'
    s += 'U.Gloss(%s,%s);\n' % (J(GLOSS), J(GLOSS_CORE))
    s += 'U.Study({quiz:%s});\n' % J(quiz)
    s += 'U.start();\n})();\n'
    return s

# ───────── 지식 색인 ─────────
def kg_for(key, chs):
    PG = {'index': 'index', 'part1': 'part1', 'part2': 'part2', 'part3': 'part3'}[key]
    def N(i, t, ko, en, a, lv, df, dom=('math',)):
        return {"id": i, "type": t, "label": {"ko": ko, "en": en}, "page": PG, "anchor": a, "level": lv, "status": "known", "confidence": "high", "coverage": "explained", "family": "vector-calculus", "domain": list(dom), "match": [], "definition": {"ko": df}}
    E = lambda s, p, o, a: {"s": s, "p": p, "o": o, "anchor": a, "confidence": "high"}
    ALLN = {
     1: [N("lab:concept/circulation", "Concept", "순환량", "Circulation", "#ch01", 1, "닫힌 테두리를 한 바퀴 돌며 흐름이 길 방향으로 민 양의 합."),
         N("lab:concept/curl", "Concept", "회전 (curl)", "Curl", "#ch01", 1, "그 자리에서 흐름이 도는 정도. 작은 물레방아 각속도의 2배."),
         N("lab:concept/stokes-theorem", "Concept", "스토크스 정리", "Stokes' theorem", "#ch01", 2, "곡면 위 회전의 합(법선 성분) = 테두리 순환량.")],
     2: [N("lab:concept/right-hand-rule", "Concept", "오른손 규칙", "Right-hand rule", "#ch02", 1, "엄지 = 법선, 손가락 = 테두리 양의 방향. 법선을 뒤집으면 양쪽 부호가 함께 바뀐다.")],
     3: [N("lab:concept/interior-edge-cancellation", "Concept", "안쪽 경계 상쇄", "Cancellation of interior edges", "#ch03", 2, "이웃 조각의 공유 경계는 반대 방향으로 지나가 값이 지워지고 바깥 테두리만 남는다.")],
     4: [N("lab:simulation/teacup-disk", "Simulation", "커피잔 회전판 계산", "Rotating disk example", "#ch04", 1, "F = (−y, x, 0), 회전 2, 단위 원판에서 2π.")],
     5: [N("lab:concept/surface-independence", "Concept", "같은 테두리 다른 곡면", "Surface independence", "#ch05", 2, "테두리와 방향이 같고 흐름이 매끄러우면 어느 곡면으로 계산해도 같다."),
         N("lab:limitation/singular-line", "Limitation", "정의되지 않는 줄(특이점)", "Singularity", "#ch05", 2, "곡면 사이에 흐름이 정의되지 않는 곳이 있으면 정리를 쓸 수 없다.")],
     6: [N("lab:concept/multiple-boundaries", "Concept", "구멍과 여러 테두리", "Surfaces with holes", "#ch06", 2, "구멍이 있으면 테두리가 여럿. 곡면을 왼쪽에 두고 걸어 안쪽 테두리는 반대로 돈다.")],
     7: [N("lab:concept/greens-theorem", "Concept", "그린 정리", "Green's theorem", "#ch07", 2, "평면판 스토크스 정리. 테두리 순환량 = 안쪽 Qₓ − Pᵧ의 합.")],
     8: [N("lab:concept/divergence-theorem", "Concept", "발산 정리", "Divergence theorem", "#ch08", 2, "닫힌 겉면으로 나가는 양 = 안의 발산(솟는 양)의 합."),
         N("lab:method/mass-balance-leak", "Method", "물질 수지로 누수 찾기", "Mass balance", "#ch08", 1, "들어온 양 − 정상 출구 양 = 새는 양(비압축성).")],
     9: [N("lab:concept/fundamental-theorem-calculus", "Concept", "미적분 기본정리", "Fundamental theorem of calculus", "#ch09", 1, "기울기의 합 = 끝 값 − 처음 값. 스토크스 정리의 1차원판.")],
     10: [N("lab:concept/generalized-stokes", "Concept", "일반화된 스토크스 정리", "Generalized Stokes theorem", "#ch10", 3, "∫_M dω = ∫_∂M ω. 미분형식으로 쓴 안 = 테두리."),
          N("lab:concept/differential-form", "Concept", "미분형식", "Differential form", "#ch10", 3, "테두리에서 더할 것 ω와 안에서 더할 꼴 dω의 공통 언어.")],
     11: [N("lab:method/boundary-patrol", "Method", "구역 테두리 순찰", "Boundary patrol by regions", "#ch11", 2, "구역마다 테두리 순환량을 재 소용돌이 위치를 좁힌다. 구역 수는 사람이 정한다.", ('math', 'ai')),
          N("lab:limitation/total-not-location", "Limitation", "총량은 알아도 위치는 모름", "Total, not location", "#ch11", 1, "테두리 한 바퀴는 안쪽 합만 알려 준다.")],
     12: [N("lab:method/sensor-group-anomaly", "Method", "센서 묶음 이상 탐지", "Grouped-sensor anomaly detection", "#ch12", 2, "묶음마다 출입량을 학습한 정상 범위와 비교. 묶음이 크면 작은 이상이 묻힌다.", ('math', 'ai'))],
     13: [N("lab:method/optical-flow-vorticity", "Method", "영상 흐름의 회전으로 군중 감지", "Crowd vorticity from optical flow", "#ch13", 2, "영상 흐름 화살표의 구역 평균 회전이 기준을 넘으면 경보.", ('ai',)),
          N("lab:concept/hyperparameter", "Concept", "하이퍼 파라미터", "Hyperparameter", "#ch13", 1, "학습 전에 사람이 정하는 설정값(구역 크기, 경보 기준, 학습률 등).", ('ai',))],
    }
    if key == 'index':
        nodes = [N("lab:simulation/themepark-inspection", "Simulation", "테마파크 하이퍼 파라미터 안전 점검", "Theme-park inspection story", "#map", 1, "안쪽 팀과 테두리 팀이 13곳을 점검하며 스토크스 정리를 배우는 이야기와 3차원 실습."),
                 N("lab:simulation/haru-follow-lab", "Simulation", "하루 따라 하기 실습실", "Haru follow-along lab", "#lab", 1, "하루 시범 → 시아 따라 하기 → 모아 바꿔 보기 → 독자 미션의 3차원 좌표 실습."),
                 N("lab:concept/stokes-theorem", "Concept", "스토크스 정리", "Stokes' theorem", "#map", 2, "곡면 위 회전의 합 = 테두리 순환량.")]
        edges = [E("lab:concept/stokes-theorem", "lab:broader", "lab:topic/differential-forms", "#map"), E("lab:concept/stokes-theorem", "lab:demonstratedBy", "lab:simulation/themepark-inspection", "#map"),
                 E("lab:simulation/haru-follow-lab", "lab:relatedTo", "lab:simulation/themepark-inspection", "#lab")]
    else:
        nodes = [x for n in chs for x in ALLN[n]]
        ids = {x['id'] for x in nodes}
        cand = [("lab:concept/curl", "lab:broader", "lab:topic/vectors-geometry", "#ch01"), ("lab:concept/stokes-theorem", "lab:broader", "lab:topic/differential-forms", "#ch01"),
                ("lab:concept/circulation", "lab:prerequisiteOf", "lab:concept/stokes-theorem", "#ch01"), ("lab:concept/curl", "lab:prerequisiteOf", "lab:concept/stokes-theorem", "#ch01"),
                ("lab:concept/right-hand-rule", "lab:relatedTo", "lab:concept/stokes-theorem", "#ch02"), ("lab:concept/interior-edge-cancellation", "lab:relatedTo", "lab:concept/stokes-theorem", "#ch03"),
                ("lab:concept/stokes-theorem", "lab:demonstratedBy", "lab:simulation/teacup-disk", "#ch04"), ("lab:concept/surface-independence", "lab:hasLimitation", "lab:limitation/singular-line", "#ch05"),
                ("lab:concept/multiple-boundaries", "lab:relatedTo", "lab:concept/right-hand-rule", "#ch06"), ("lab:concept/surface-independence", "lab:broader", "lab:topic/curves-surfaces", "#ch05"),
                ("lab:concept/greens-theorem", "lab:broader", "lab:topic/differential-forms", "#ch07"), ("lab:concept/divergence-theorem", "lab:broader", "lab:topic/differential-forms", "#ch08"),
                ("lab:method/mass-balance-leak", "lab:relatedTo", "lab:concept/divergence-theorem", "#ch08"), ("lab:concept/fundamental-theorem-calculus", "lab:broader", "lab:topic/calculus-optimization-math", "#ch09"),
                ("lab:concept/generalized-stokes", "lab:broader", "lab:topic/differential-forms", "#ch10"), ("lab:concept/differential-form", "lab:prerequisiteOf", "lab:concept/generalized-stokes", "#ch10"),
                ("lab:concept/greens-theorem", "lab:prerequisiteOf", "lab:concept/generalized-stokes", "#ch10"), ("lab:concept/fundamental-theorem-calculus", "lab:prerequisiteOf", "lab:concept/generalized-stokes", "#ch10"),
                ("lab:method/boundary-patrol", "lab:hasLimitation", "lab:limitation/total-not-location", "#ch11"), ("lab:method/sensor-group-anomaly", "lab:broader", "lab:topic/anomaly-detection", "#ch12"),
                ("lab:method/optical-flow-vorticity", "lab:broader", "lab:area/vision", "#ch13"), ("lab:concept/hyperparameter", "lab:broader", "lab:topic/data-splitting", "#ch13"),
                ("lab:method/boundary-patrol", "lab:relatedTo", "lab:concept/hyperparameter", "#ch11"), ("lab:method/sensor-group-anomaly", "lab:relatedTo", "lab:concept/hyperparameter", "#ch12")]
        edges = [E(*c) for c in cand if c[0] in ids and (c[2] in ids or c[2].startswith('lab:topic') or c[2].startswith('lab:area'))]
    kg = {"version": "1.3", "page": PG, "nodes": nodes, "edges": edges}
    def R(i, t, title, auth, yr, role, sup, cb, extra=None, note=None):
        d = {"id": i, "type": t, "title": title, "author": auth}
        if yr: d["issued"] = {"date-parts": [[yr]]}
        if extra: d.update(extra)
        d["lab"] = {"work": "lab:work/" + i, "role": role, "supports": sup, "locs": [], "verified": {"title": True, "author": True, "year": bool(yr), "url": bool(extra and extra.get('URL'))}, "checkedBy": cb}
        if note: d["lab"]["note"] = note
        return d
    refs = [R("eeanimation_stokes", "graphic", "Vector Calculus / Stokes Series (10 cards)", [{"literal": "@eeanimation"}], None, "background", ["lab:concept/stokes-theorem"], "사용자 제공 인포그래픽 10장에서 옮김. 원 게시처·게시일은 받지 못함", {"accessed": {"date-parts": [[2026, 12, 3]]}}, "순서와 주제만 참고, 그림과 이야기는 새로 만듦"),
            R("katz1979", "article-journal", "The History of Stokes' Theorem", [{"family": "Katz", "given": "Victor J."}], 1979, "source", ["lab:concept/generalized-stokes"], "서지 정보 확인", {"container-title": "Mathematics Magazine", "volume": "52", "issue": "3", "page": "146-156"}),
            R("green1828", "book", "An Essay on the Application of Mathematical Analysis to the Theories of Electricity and Magnetism", [{"family": "Green", "given": "George"}], 1828, "source", ["lab:concept/greens-theorem"], "서지 정보 확인")]
    if key == 'part3':
        refs += [R("horn1981", "article-journal", "Determining Optical Flow", [{"family": "Horn", "given": "Berthold K. P."}, {"family": "Schunck", "given": "Brian G."}], 1981, "source", ["lab:method/optical-flow-vorticity"], "서지 정보 확인", {"container-title": "Artificial Intelligence", "volume": "17", "page": "185-203"}),
                 R("helbing2007", "article-journal", "Dynamics of Crowd Disasters: An Empirical Study", [{"family": "Helbing", "given": "Dirk"}, {"family": "Johansson", "given": "Anders"}, {"family": "Al-Abideen", "given": "Habib Zein"}], 2007, "source", ["lab:method/optical-flow-vorticity"], "서지 정보 확인", {"container-title": "Physical Review E", "volume": "75", "page": "046109"}),
                 R("bergstra2012", "article-journal", "Random Search for Hyper-Parameter Optimization", [{"family": "Bergstra", "given": "James"}, {"family": "Bengio", "given": "Yoshua"}], 2012, "source", ["lab:concept/hyperparameter"], "서지 정보 확인", {"container-title": "Journal of Machine Learning Research", "volume": "13", "page": "281-305"})]
    t = TITLE if key == 'index' else PARTS[int(key[-1])]['name'] + ' — ' + TITLE
    meta = {"title": t, "series": SERIES, "number": {"index": "0", "part1": "1", "part2": "2", "part3": "3"}[key],
            "creator": [{"name": "안상선", "role": "author", "affiliation": "(주)M-Robo"}], "contributor": [{"name": "AI 보조 제작", "role": "assistant"}],
            "date": DATE, "version": VERSION, "language": ["ko"], "license": "", "url": SITE + ('' if key == 'index' else key + '.html'),
            "about": [n["id"] for n in nodes][:4], "basedOn": [r["id"] for r in refs], "educationalLevel": "입문", "learningResourceType": "interactive explainer",
            "registry": "KG_00_registry 0.2", "suggestedCitation": "안상선 (2026). %s. %s v%s." % (t, SERIES, VERSION)}
    for nme, o in (("kg_%s.json" % key, kg), ("refs_%s.json" % key, refs), ("meta_%s.json" % key, meta)):
        json.dump(o, open(os.path.join(B, nme), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

pages = {'index': (page_index(), []), 'part1': (page_part(1), PARTS[1]['chs']), 'part2': (page_part(2), PARTS[2]['chs']), 'part3': (page_part(3), PARTS[3]['chs'])}
for k, (src, chs) in pages.items():
    open(os.path.join(B, k + '.src.html'), 'w', encoding='utf-8').write(src)
    open(os.path.join(B, 'js_' + k + '.js'), 'w', encoding='utf-8').write(js_page(k, chs))
    kg_for(k, chs)
print('pages', list(pages))
