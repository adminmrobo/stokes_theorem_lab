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
