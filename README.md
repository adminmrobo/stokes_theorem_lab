**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 하이퍼 파라미터 안전 점검 — 테두리만 돌아도 안이 보인다

**스토크스 정리 연구실** · 글 안상선 ((주)M-Robo 대표) · [저자 소개](https://adminmrobo.github.io/who_am_i/who_am_i.html)

- 시작(공원 지도): https://adminmrobo.github.io/stokes_theorem_lab/
- 1부 · 소용돌이 점검: https://adminmrobo.github.io/stokes_theorem_lab/part1.html
- 2부 · 다른 구역도 같은 원리일까: https://adminmrobo.github.io/stokes_theorem_lab/part2.html
- 3부 · AI 안전 감시: https://adminmrobo.github.io/stokes_theorem_lab/part3.html

연구실 식구들이 개장을 앞둔 테마파크 "하이퍼 파라미터"의 안전 점검을 맡습니다. 초파리 연구원 팀은 안쪽을 다 재고(물레방아로 회전), 주판봇 팀은 테두리만 한 바퀴 돕니다. 열세 곳에서 두 팀의 숫자가 늘 같은 이유가 스토크스 정리입니다. 조수 하루가 현장 반장과 실습 시범을 맡고, 인턴 시아는 똑같이, 인턴 모아는 조건을 바꿔 따라 합니다.

| 부 | 장 | 원자료 카드 |
|---|---|---|
| 1부 소용돌이 점검 | ① 급류 수조 ② 회전목마 ③ 범퍼카 바닥 ④ 커피잔 ⑤ 돔 천막 ⑥ 도넛 유수풀 | 1~6 (스토크스 정리, 오른손 규칙, 안쪽 경계 상쇄, 단위 원판, 같은 테두리 두 곡면, 구멍) |
| 2부 다른 구역도 | ⑦ 평면 안내도 ⑧ 아쿠아리움 ⑨ 롤러코스터 ⑩ 최종 보고서 | 7~10 (그린, 발산, 미적분 기본정리, 일반화된 스토크스) |
| 3부 AI 안전 감시 | ⑪ 순찰 드론 ⑫ 센서 묶음 ⑬ 군중 흐름 | 원자료 밖 추가 (경계 관측, 이상 탐지, 영상 흐름, 하이퍼 파라미터) |

장마다: 이야기 장면 → 3줄 요약 → 왜 이 방법/조수 수식 상자 → 비유 사물 그림 → 일상·AI 연결 → **움직이는 그림**(3차원 좌표 애니메이션) → 단계 대화 → **하루 따라 하기 실습**(하루 시범 → 시아 → 모아 → 독자 미션) → 박사 정리 → 한계 → 퀴즈. 1·2·3부마다 AI 판단 코너.

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/stokes_theorem_lab/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/stokes_theorem_lab/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/stokes_theorem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/stokes_theorem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/stokes_theorem_lab/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/stokes_theorem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/stokes_theorem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 만들기와 검사
```
python3 build/make_pages.py && node build/build.js   # content.py → index·part1~3.html
node code/check_numbers.js                           # 실습 13개 값·정답 검산
python3 code/check_page.py                           # 390·1280px, 콘솔 오류, 그림, 실습 판정, 금지 표현
```
- `build/content.py` 본문 데이터, `build/labs.js` 실습 13개, `build/anims.js` 움직이는 그림 13개, `build/stkcore.js` 3차원 무대·수치 적분
- `GPT_IMAGE_PROMPTS/` 그림 62장 생성 꾸러미(gpt_images.py, jobs.jsonl). 참고 그림(refs)은 비공개라 넣지 않음
- `plan/` 기획안·페르소나 감사

원자료: @eeanimation 「Vector Calculus / Stokes Series」 인포그래픽 10장(순서와 주제만 참고, 그림·이야기는 새로 만듦). 테마파크와 점검 이야기는 가상이며, 3부 수치는 교육용 예시입니다.

---

<a id="en"></a>

# Hyperparameter Safety Check: Only the boundary needs to be walked to see inside

**Stokes Theorem Lab** · Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)

- Start (park map): https://adminmrobo.github.io/stokes_theorem_lab/index.en.html
- Part 1 · Swirl inspection: https://adminmrobo.github.io/stokes_theorem_lab/part1.en.html
- Part 2 · Do other areas follow the same principle?: https://adminmrobo.github.io/stokes_theorem_lab/part2.en.html
- Part 3 · AI Safety Monitoring: https://adminmrobo.github.io/stokes_theorem_lab/part3.en.html

Lab members take on the safety inspection of "Hyperparameter," a theme park about to open. The Fruit Fly Researcher's team measures the whole inside (spinning with a water wheel), while AbaBot's team only walks the boundary once. The reason their numbers match at thirteen spots is Stokes' theorem. Assistant Haru leads the on-site demonstration, Intern Sia copies it step by step, and Intern Moa changes the conditions and follows along.

| Part | Chapter | Original source cards |
|---|---|---|
| Part 1: Swirl inspection | ① Rapids tank ② Carousel ③ Bumper car floor ④ Coffee cup ⑤ Dome tent ⑥ Donut lazy river | 1–6 (Stokes' theorem, right-hand rule, inner boundaries cancel, unit disk, two surfaces with the same boundary, holes) |
| Part 2: Other areas | ⑦ Plane guide map ⑧ Aquarium ⑨ Roller coaster ⑩ Final report | 7–10 (Green, divergence, fundamental theorem of calculus, generalized Stokes) |
| Part 3: AI Safety Monitoring | ⑪ Patrol drone ⑫ Sensor groups ⑬ Crowd flow | Added beyond the original source (boundary observation, anomaly detection, optical flow, hyperparameters) |

Each chapter: story scene → 3-line summary → why this method / assistant's formula box → comparison with everyday objects → everyday and AI connections → **animated figure** (3D coordinate animation) → step-by-step dialogue → **Haru's follow-along exercise** (Haru demonstrates → Sia → Moa → reader's mission) → Doctor's summary → limits → quiz. An AI Judgment Corner in each of Parts 1, 2, and 3.

## Languages

This series is available in the Korean original and six foreign-language editions.

- How to choose: Pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered by the browser.
- Auto-switch: On your first visit to the Korean page, if your browser language is supported, you are moved to that language's edition. If you open a translated URL, it opens as is.
- Add `?lang=en` (or another code) to the end of the URL to open that language directly.
- Language edition filenames follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Languages | Filename | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/stokes_theorem_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/stokes_theorem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/stokes_theorem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/stokes_theorem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/stokes_theorem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/stokes_theorem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/stokes_theorem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Building and checking
```
python3 build/make_pages.py && node build/build.js   # content.py → index·part1~3.html
node code/check_numbers.js                           # 실습 13개 값·정답 검산
python3 code/check_page.py                           # 390·1280px, 콘솔 오류, 그림, 실습 판정, 금지 표현
```
- `build/content.py` chapter text data, `build/labs.js` 13 exercises, `build/anims.js` 13 animated figures, `build/stkcore.js` 3D stage and numerical integration
- `GPT_IMAGE_PROMPTS/` generation kit for 62 figures (gpt_images.py, jobs.jsonl). Reference images (refs) are private and not included
- `plan/` planning documents and persona audit

Original source: @eeanimation "Vector Calculus / Stokes Series", 10 infographic cards (only the order and topics were referenced; the figures and story were newly made). The theme park and inspection story are fictional, and the Part 3 numbers are example values for teaching.

---

<a id="zh"></a>

# 超参数安全检查 —— 只绕边界，也能看清内部

**斯托克斯定理研究室** · 文：安相善（M-Robo 公司 CEO）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

- 开始（公园地图）：https://adminmrobo.github.io/stokes_theorem_lab/index.zh.html
- 第1部 · 旋涡检查：https://adminmrobo.github.io/stokes_theorem_lab/part1.zh.html
- 第2部 · 其他区域是否也是同一原理：https://adminmrobo.github.io/stokes_theorem_lab/part2.zh.html
- 第3部 · AI 安全监控：https://adminmrobo.github.io/stokes_theorem_lab/part3.zh.html

研究室的伙伴们负责即将开园的主题公园“超参数”的安全检查。果蝇研究员小组测量内部（用水车旋转），算盘宝小组只绕边界一圈。十三个地点中两组的数字总是相同，原因就是斯托克斯定理。助手小夏负责现场领队和实习示范，实习生西娅照做，实习生茉雅改变条件来跟着做。

| 部 | 章 | 原始资料卡片 |
|---|---|---|
| 第1部 旋涡检查 | ① 急流水池 ② 旋转木马 ③ 碰碰车地面 ④ 咖啡杯 ⑤ 圆顶帐篷 ⑥ 甜甜圈漂流池 | 1~6（斯托克斯定理、右手定则、内部边界相消、单位圆盘、同一边界的两个曲面、孔洞） |
| 第2部 其他区域 | ⑦ 平面导览图 ⑧ 水族馆 ⑨ 过山车 ⑩ 最终报告 | 7~10（格林、散度、微积分基本定理、广义斯托克斯） |
| 第3部 AI 安全监控 | ⑪ 巡逻无人机 ⑫ 传感器组 ⑬ 人群流动 | 原始资料之外的补充（边界观测、异常检测、光流、超参数） |

每章：故事场景 → 3 行摘要 → 为什么用这种方法/助手公式框 → 比喻实物插图 → 生活与 AI 的联系 → **动态图**（三维坐标动画）→ 分步对话 → **跟着小助手做实习**（助手示范 → 夏雅 → 茉雅 → 读者任务）→ 博士总结 → 局限 → 测验。第1、2、3部各有一个 AI 判断专栏。

## 语言

本系列有韩语原版和 6 个外语版本可以阅读。

- 选择方法：点击页面顶部菜单的 🌐 语言选择框，或右下角的 🌐 横幅进行选择。所选语言会被浏览器记住。
- 自动切换：首次访问韩语页面时，若浏览器语言是受支持的语言，会自动切换到对应语言版本。通过译文地址进入则直接打开。
- 在网址末尾加上 `?lang=en` 这样的参数，即可直接以该语言打开。
- 语言版文件名的格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/stokes_theorem_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/stokes_theorem_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/stokes_theorem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/stokes_theorem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/stokes_theorem_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/stokes_theorem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/stokes_theorem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 制作与检查
```
python3 build/make_pages.py && node build/build.js   # content.py → index·part1~3.html
node code/check_numbers.js                           # 실습 13개 값·정답 검산
python3 code/check_page.py                           # 390·1280px, 콘솔 오류, 그림, 실습 판정, 금지 표현
```
- `build/content.py` 正文数据，`build/labs.js` 13 个实习，`build/anims.js` 13 个动态图，`build/stkcore.js` 三维舞台与数值积分
- `GPT_IMAGE_PROMPTS/` 62 张图的生成包（gpt_images.py、jobs.jsonl）。参考图（refs）未公开，因此不包含在内
- `plan/` 策划案与人物感审核

原始资料：@eeanimation 「Vector Calculus / Stokes Series」信息图 10 张（仅参考顺序与主题，图与故事为重新创作）。主题公园与检查的故事为虚构，第3部数值仅为教学示例。

---

<a id="ja"></a>

# Hyperparameter Safety Check — Even the boundary alone reveals the inside

**Stokes' Theorem Lab** · Written by Ahn Sangsun (M-Robo Co., Ltd. CEO) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)

- Start (park map): https://adminmrobo.github.io/stokes_theorem_lab/index.ja.html
- Part 1 · Swirl inspection: https://adminmrobo.github.io/stokes_theorem_lab/part1.ja.html
- Part 2 · Do other regions work the same way?: https://adminmrobo.github.io/stokes_theorem_lab/part2.ja.html
- Part 3 · AI Safety Surveillance: https://adminmrobo.github.io/stokes_theorem_lab/part3.ja.html

The lab crew takes on the safety inspection of the theme park "Hyperparameter" ahead of its opening. The fruit-fly researcher's team measures the inside (spinning with a waterwheel), while the abacus bot's team circles only the boundary. The reason their numbers match at thirteen sites is Stokes' theorem. Assistant Haru leads the field foreman and the practice demonstration, intern Sia does the same, and intern Moa changes the conditions and follows along.

| Part | Chapter | Original material cards |
|---|---|---|
| Part 1 Swirl inspection | ① Rapids tank ② Carousel ③ Bumper car floor ④ Coffee cup ⑤ Dome tent ⑥ Donut lazy river | 1–6 (Stokes' theorem, right-hand rule, inner boundaries cancel, unit disk, two surfaces sharing a boundary, holes) |
| Part 2 Other regions | ⑦ Plane guide map ⑧ Aquarium ⑨ Roller coaster ⑩ Final report | 7–10 (Green, divergence, fundamental theorem of calculus, generalized Stokes) |
| Part 3 AI Safety Surveillance | ⑪ Patrol drone ⑫ Sensor bundles ⑬ Crowd flow | Added beyond the original material (boundary observation, anomaly detection, optical flow, hyperparameters) |

Each chapter: story scene → 3-line summary → why this method / assistant's formula box → everyday object illustration → daily life and AI link → **moving picture** (3D coordinate animation) → step-by-step dialogue → **Haru follow-along practice** (Haru's demo → Sia → Moa → reader mission) → professor's summary → limits → quiz. An AI judgment corner in each of Parts 1, 2, and 3.

## Language

This series is available in the original Korean and six translated versions.

- To choose: pick from the 🌐 language selector in the top menu bar or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: on your first visit to a Korean page, if your browser language is a supported one, you are moved to that language version. If you arrive through a translated address, it opens as is.
- Add `?lang=en` (or another code) to the end of the address to open that language directly.
- Translated files are named `name.language-code.html`.

<!-- i18n:langtable -->
| Language | File name | View |
|---|---|---|
| 한국어 | `index.html` | [View](https://adminmrobo.github.io/stokes_theorem_lab/index.html) |
| English | `index.en.html` | [View](https://adminmrobo.github.io/stokes_theorem_lab/index.en.html) |
| 中文 | `index.zh.html` | [View](https://adminmrobo.github.io/stokes_theorem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View](https://adminmrobo.github.io/stokes_theorem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View](https://adminmrobo.github.io/stokes_theorem_lab/index.uz.html) |
| Русский | `index.ru.html` | [View](https://adminmrobo.github.io/stokes_theorem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View](https://adminmrobo.github.io/stokes_theorem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Building and checking
```
python3 build/make_pages.py && node build/build.js   # content.py → index·part1~3.html
node code/check_numbers.js                           # 실습 13개 값·정답 검산
python3 code/check_page.py                           # 390·1280px, 콘솔 오류, 그림, 실습 판정, 금지 표현
```
- `build/content.py` body data, `build/labs.js` 13 practices, `build/anims.js` 13 moving pictures, `build/stkcore.js` 3D stage and numerical integration
- `GPT_IMAGE_PROMPTS/` package for generating 62 pictures (gpt_images.py, jobs.jsonl). Reference pictures (refs) are private and not included
- `plan/` planning notes and persona audit

Original material: @eeanimation "Vector Calculus / Stokes Series" 10 infographics (only the order and topics were referenced; pictures and stories were newly made). The theme park and inspection story are fictional, and the Part 3 figures are example values for teaching.

---

<a id="uz"></a>

# Giperparametrlar xavfsizlik tekshiruvi — faqat chegarani aylanib ham ichkarini koʻrish mumkin

**Stoks teoremasi laboratoriyasi** · Muallif Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)

- Boshlash (bogʻ xaritasi): https://adminmrobo.github.io/stokes_theorem_lab/index.uz.html
- 1-qism · Girdob tekshiruvi: https://adminmrobo.github.io/stokes_theorem_lab/part1.uz.html
- 2-qism · Boshqa hududlarda ham shu gʻoyami: https://adminmrobo.github.io/stokes_theorem_lab/part2.uz.html
- 3-qism · AI xavfsizlik nazorati: https://adminmrobo.github.io/stokes_theorem_lab/part3.uz.html

Laboratoriya aʼzolari ochilishi arafasidagi tematik park «Giperparametr»ning xavfsizlik tekshiruvini oʻz zimmalariga oladi. Meva pashshasi tadqiqotchisi jamoasi ichkarini hammasini oʻlchaydi (gʻildirak bilan aylanish), AbaBot jamoasi faqat chegarani bir marta aylanadi. Oʻn uch joyda ikki jamoaning raqamlari doim bir xil boʻlishining sababi — Stoks teoremasi. Yordamchi Haru sardor bilan mashgʻulotni olib boradi, stajyor Sia xuddi shunday qiladi, stajyor Moa esa shartlarni oʻzgartirib takrorlaydi.

| Qism | Bob | Asl maʼlumot kartalari |
|---|---|---|
| 1-qism Girdob tekshiruvi | ① Oqim akvariumi ② Aylanma ot ③ Avtomobil oʻyini tagi ④ Kofe finjoni ⑤ Gumbaz shatri ⑥ Donut suv havzasi | 1–6 (Stoks teoremasi, oʻng qoida, ichki chegarada bekor boʻlish, birlik disk, bir chegarada ikki sirt, teshik) |
| 2-qism Boshqa hududlar | ⑦ Tekislik xaritasi ⑧ Akvarium ⑨ Rolikli tog‘ yoʻli ⑩ Yakuniy hisobot | 7–10 (Grin, diverjensiya, hisobning asosiy teoremasi, umumlashgan Stoks) |
| 3-qism AI xavfsizlik nazorati | ⑪ Patrul drони ⑫ Sensor guruhlari ⑬ Olomon oqimi | Asl maʼlumotdan tashqari qoʻshimchalar (chegara kuzatuvi, anomaliya aniqlash, videoʻoqim, giperparametrlar) |

Har bob: hikoya sahnasi → 3 qatorli xulosa → nega bu usul / yordamchi formula qutisi → oʻxshatish buyumlari rasmi → kundalik va AI bilan bogʻlanish → **harakatlanuvchi rasm** (3oʻlchovli koordinata animatsiyasi) → bosqichma-bosqich suhbat → **Haru bilan takrorlash mashqi** (Haru namoyishi → Sia → Moa → oʻquvchi topshirigʻi) → doktor xulosasi → chegara → test. 1, 2 va 3-qismlarning har birida AI qaror burchagi bor.

## Til

Bu seriyani koreyscha asl nusxa va 6 ta chet el tilida koʻrish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlash katagi yoki pastki oʻng burchakdagi 🌐 banner orqali. Tanlangan til brauzerda saqlanadi.
- Avtomatik oʻtish: koreyscha sahifaga birinchi marta kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi nusxaga oʻtadi. Tarjima manzili orqali kirsangiz, shu sahifa ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Til fayllari `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Koʻrish](https://adminmrobo.github.io/stokes_theorem_lab/index.html) |
| English | `index.en.html` | [Koʻrish](https://adminmrobo.github.io/stokes_theorem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Koʻrish](https://adminmrobo.github.io/stokes_theorem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Koʻrish](https://adminmrobo.github.io/stokes_theorem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Koʻrish](https://adminmrobo.github.io/stokes_theorem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Koʻrish](https://adminmrobo.github.io/stokes_theorem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Koʻrish](https://adminmrobo.github.io/stokes_theorem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Yaratish va tekshirish
```
python3 build/make_pages.py && node build/build.js   # content.py → index·part1~3.html
node code/check_numbers.js                           # 실습 13개 값·정답 검산
python3 code/check_page.py                           # 390·1280px, 콘솔 오류, 그림, 실습 판정, 금지 표현
```
- `build/content.py` asosiy matn maʼlumoti, `build/labs.js` 13 ta mashgʻulot, `build/anims.js` 13 ta harakatlanuvchi rasm, `build/stkcore.js` 3oʻlchovli sahna va sonli integrallash
- `GPT_IMAGE_PROMPTS/` 62 ta rasm yaratish toʻplami (gpt_images.py, jobs.jsonl). Mos yozuvlar rasmlari (refs) maxfiy boʻlgani uchun kiritilmagan
- `plan/` reja hujjatlari va personaj auditi

Asl manba: @eeanimation «Vector Calculus / Stokes Series» infografikasi, 10 varaq (faqat tartib va mavzu asosida, rasm va hikoya yangidan yaratilgan). Tematik park va tekshiruv hikoyasi uydirma, 3-qism raqamlari esa taʼlim uchun namunadir.

---

<a id="ru"></a>

# Hyperparameter safety check — the boundary alone reveals the inside

**Stokes Theorem Lab** · Written by Ahn Sangsun (CEO of M-Robo) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)

- Start (park map): https://adminmrobo.github.io/stokes_theorem_lab/index.ru.html
- Part 1 · Vortex inspection: https://adminmrobo.github.io/stokes_theorem_lab/part1.ru.html
- Part 2 · Do other zones follow the same principle?: https://adminmrobo.github.io/stokes_theorem_lab/part2.ru.html
- Part 3 · AI safety monitoring: https://adminmrobo.github.io/stokes_theorem_lab/part3.ru.html

The lab crew takes on the safety check of the theme park "Hyperparameter" before its opening. The fruit-fly researcher's team measures the inside (rotating with a waterwheel), while the abacus bot's team circles only the boundary. The reason the two teams always get the same numbers at thirteen spots is Stokes' theorem. Assistant Haru leads the field supervisor and the lab demonstration, intern Sia does the same, and intern Moa changes the conditions and follows along.

| Part | Ch. | Original source cards |
|---|---|---|
| Part 1 Vortex inspection | ① Rapids tank ② Carousel ③ Bumper-car floor ④ Coffee cup ⑤ Dome tent ⑥ Donut wave pool | 1–6 (Stokes' theorem, right-hand rule, inner-boundary cancellation, unit disk, two surfaces with the same boundary, holes) |
| Part 2 Other zones | ⑦ Planar guide map ⑧ Aquarium ⑨ Roller coaster ⑩ Final report | 7–10 (Green, divergence, fundamental theorem of calculus, generalized Stokes) |
| Part 3 AI safety monitoring | ⑪ Patrol drone ⑫ Sensor bundles ⑬ Crowd flow | Added beyond the original (boundary observation, anomaly detection, optical flow, hyperparameters) |

Each chapter: story scene → 3-line summary → why this method / assistant's formula box → everyday-object illustration → everyday and AI connections → **animated figure** (3D coordinate animation) → step-by-step dialogue → **Haru's follow-along exercise** (Haru's demonstration → Sia → Moa → reader mission) → Dr.'s summary → limits → quiz. An AI judgment corner in each of Parts 1, 2, and 3.

## Language

This series is available in the Korean original and six foreign-language editions.

- How to choose: pick from the 🌐 language selector in the top menu, or from the 🌐 banner at the bottom right. Your chosen language is remembered by the browser.
- Auto-switch: on first visit to the Korean page, if the browser language is supported, it moves to that language edition. If you open a translated URL, it opens as is.
- Append `?lang=en` (or similar) to the end of the URL to open directly in that language.
- Language edition files follow the pattern `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/stokes_theorem_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/stokes_theorem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/stokes_theorem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/stokes_theorem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/stokes_theorem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/stokes_theorem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/stokes_theorem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Building and checking
```
python3 build/make_pages.py && node build/build.js   # content.py → index·part1~3.html
node code/check_numbers.js                           # 실습 13개 값·정답 검산
python3 code/check_page.py                           # 390·1280px, 콘솔 오류, 그림, 실습 판정, 금지 표현
```
- `build/content.py` body data, `build/labs.js` 13 exercises, `build/anims.js` 13 animated figures, `build/stkcore.js` 3D stage and numerical integration
- `GPT_IMAGE_PROMPTS/` generation kit for 62 figures (gpt_images.py, jobs.jsonl). Reference images (refs) are private and not included
- `plan/` planning documents and persona audit

Original source: @eeanimation "Vector Calculus / Stokes Series" 10 infographics (only the order and topics were referenced; the figures and stories are newly made). The theme park and inspection story are fictional, and the Part 3 numbers are educational examples.

---

<a id="vi"></a>

# Kiểm tra an toàn siêu tham số — Chỉ cần đi quanh biên là thấy được bên trong

**Phòng thí nghiệm Định lý Stokes** · Viết bởi Ahn Sangsun (Giám đốc M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)

- Bắt đầu (bản đồ công viên): https://adminmrobo.github.io/stokes_theorem_lab/index.vi.html
- Phần 1 · Kiểm tra xoáy: https://adminmrobo.github.io/stokes_theorem_lab/part1.vi.html
- Phần 2 · Vùng khác có cùng nguyên lý không: https://adminmrobo.github.io/stokes_theorem_lab/part2.vi.html
- Phần 3 · Giám sát an toàn AI: https://adminmrobo.github.io/stokes_theorem_lab/part3.vi.html

Thành viên phòng thí nghiệm đảm nhận việc kiểm tra an toàn cho công viên giải trí "Siêu tham số" sắp khai trương. Nhóm Nhà nghiên cứu Ruồi giấm đo hết phần bên trong (quay bằng bánh xe nước), còn nhóm AbaBot chỉ đi một vòng quanh biên. Lý do ở mười ba điểm hai nhóm luôn có số liệu giống nhau chính là định lý Stokes. Trợ lý Haru làm đội trưởng hiện trường và làm mẫu thực hành, thực tập sinh Sia làm theo y hệt, còn thực tập sinh Moa thay đổi điều kiện rồi làm theo.

| Phần | Chương | Thẻ tư liệu gốc |
|---|---|---|
| Phần 1 Kiểm tra xoáy | ① Bể dòng chảy xiết ② Vòng quay ngựa gỗ ③ Sàn xe đụng ④ Ly cà phê ⑤ Mái vòm ⑥ Sông lượn hình bánh donut | 1~6 (định lý Stokes, quy tắc bàn tay phải, triệt tiêu ở biên trong, đĩa đơn vị, hai mặt cong cùng biên, lỗ) |
| Phần 2 Vùng khác | ⑦ Sơ đồ mặt phẳng ⑧ Thủy cung ⑨ Tàu lượn ⑩ Báo cáo tổng kết | 7~10 (Green, phân kỳ, định lý cơ bản của giải tích, Stokes tổng quát) |
| Phần 3 Giám sát an toàn AI | ⑪ Drone tuần tra ⑫ Nhóm cảm biến ⑬ Dòng chảy đám đông | Bổ sung ngoài tư liệu gốc (quan sát biên, phát hiện bất thường, dòng chảy video, siêu tham số) |

Mỗi chương: cảnh truyện → tóm tắt 3 dòng → vì sao dùng phương pháp này / hộp công thức của trợ lý → hình minh họa đồ vật ví von → liên hệ đời sống và AI → **hình động** (hoạt họa tọa độ 3 chiều) → hội thoại từng bước → **bài thực hành làm theo Haru** (Haru làm mẫu → Sia → Moa → nhiệm vụ cho bạn đọc) → tổng kết của Tiến sĩ → giới hạn → câu đố. Mỗi phần 1·2·3 có góc phán đoán AI.

## Ngôn ngữ

Loạt bài này có thể đọc bằng bản tiếng Hàn gốc và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Chọn ngôn ngữ trên menu đầu trang hoặc ở biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: khi lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngôngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/stokes_theorem_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/stokes_theorem_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/stokes_theorem_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/stokes_theorem_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/stokes_theorem_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/stokes_theorem_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/stokes_theorem_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Xây dựng và kiểm tra
```
python3 build/make_pages.py && node build/build.js   # content.py → index·part1~3.html
node code/check_numbers.js                           # 실습 13개 값·정답 검산
python3 code/check_page.py                           # 390·1280px, 콘솔 오류, 그림, 실습 판정, 금지 표현
```
- `build/content.py` dữ liệu nội dung, `build/labs.js` 13 bài thực hành, `build/anims.js` 13 hình động, `build/stkcore.js` sân khấu 3 chiều và tích phân số
- `GPT_IMAGE_PROMPTS/` gói sinh 62 hình minh họa (gpt_images.py, jobs.jsonl). Hình tham khảo (refs) không công khai nên không đưa vào
- `plan/` kế hoạch và kiểm toán persona

Tư liệu gốc: infographic "Vector Calculus / Stokes Series" 10 tấm của @eeanimation (chỉ tham khảo thứ tự và chủ đề; hình và câu chuyện làm mới). Câu chuyện công viên và kiểm tra là hư cấu, số liệu phần 3 là ví dụ dùng cho giáo dục.
