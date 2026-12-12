---
name: "saju-jeongron-artifact"
description: "사주정론(四柱正論) 사주 풀이 아티팩트(웹 페이지)를 고치고 다시 올리는 스킬: 미색 한지·검은 먹·붉은 낙관 디자인, 운결 사주 계산 엔진으로 계산한 값만 쓰는 8개 상품 카드(신년운세·평생사주 PDF·재물·일사업·궁합·자녀·이사·오늘의 운세), 86쪽 정통사주 PDF, 움직이는 배너 영상과 끊김 없는 효과음, 카드 표지 그림 넣기(가로 그림을 3:4 표지로), 그림 프롬프트 만들기까지. '사주정론', '사주정론 아티팩트', '사주정론 탭', '사주정론 PDF', '사주정론 카드' 요청에 사용."
---

# 사주정론(四柱正論) 아티팩트

저장소: **`tnfks8335-ops/saju-jeongron`** (2026-12-12 운결 저장소에서 따로 옮김). 페이지 원본, 계산 엔진, 그림, 배너 영상, 도구, 점검 스크립트, 쇼츠 썸네일(`shorts/`)이 모두 여기 있다.

- 아티팩트 주소: https://claude.ai/artifact/X3v5CAnKUGfPAdiR6VrgBt
- 아티팩트 slug: `f35a5ab3-41fb-44c9-95d2-398d494e88fb` (공개 범위: 본인만, `shared_live` 필요 없음)
- 같은 사용자의 다른 사주 아티팩트 「운결 사주풀이」(남색·금색, slug `ec6159d0-896b-42ae-82b2-9707aa96c325`)와는 **완전히 다른 결**로 유지한다.

## 폴더

```
saju-jeongron/  (저장소 맨 위)
  site/            ← 아티팩트에 그대로 올라가는 파일
    src.html       ← 고치는 곳(엔진 자리 /*@@ENGINE@@*/ /*@@ENGINE2@@*/ /*@@ENGINE3@@*/)
    engine.js      ← 운결 엔진 원본(engine/ungyeol_engine_raw.js) 3~347행: 만세력 SAJU.calc, analyze
    engine2.js     ← 월운 monthReading 과 상수(일부 수정: return 에 P1..P7, ss, rels, us, good, bad)
    engine3.js     ← wealthText·careerText·loveText·healthText, natalDeep, yearDeep, 삼재
    index.html     ← tools/build.py 가 만든 결과(이걸 올린다)
    hanji.webp     ← 배경 한지(사용자가 준 깨끗한 한지, 2x2 거울 이어 붙임)
    c/*.webp       ← 카드 표지 900x1200 (year report money work match kids move today) + book, dawn(PDF용)
    v/main.mp4     ← 메인 배너 영상(소리 없음, 1080p, 10초 반복)
    v/main-poster.jpg
    v/sfx.wav      ← 배너 효과음(영상과 같은 길이 10.0417초, 끝↔처음 이어 붙임)
  shorts/          ← 인스타·유튜브 쇼츠 썸네일(1080x1920)과 틀 thumb_template.html · render_thumbs.js
  tools/build.py   ← src.html + engine*.js → index.html
  tools/cover.py   ← 가로 그림을 3:4 카드 표지로
  tests/t8.js      ← 8개 탭을 1000px·390px로 눌러 보고 오류·가로 넘침 점검
  tests/rp2.js     ← PDF 쪽수·넘침 점검, 쪽 캡처
  tests/snd.js     ← 배너 소리 단추 점검
  prompts.md       ← 카드 그림 프롬프트(공통 꼬리말 포함)
```

## 고치고 올리는 순서

1. `site/src.html` (또는 engine*.js)을 고친다.
2. `python3 tools/build.py`
3. 점검: `node tests/t8.js` (오류 없음 `d [] / m []`), PDF를 건드렸으면 `node tests/rp2.js` (넘친 쪽 `[]`).
   - 점검 스크립트는 `http://t.test/` 가짜 주소로 site/ 파일을 내준다(file:// 로는 fetch·캔버스가 막힘).
   - 화면 캡처는 요소만 찍지 말고 **화면 전체 너비**로 찍어 양옆 여백을 본다(예전에 양옆이 잘린 걸 놓친 적 있음).
4. 아티팩트에 올리기: `get_artifact` 로 지금 버전을 확인하고 `publish_files` 로 바뀐 파일만 올린다
   (`index.html` 은 항상, 그림·영상은 바뀐 것만). 올릴 수 있는 확장자: html, webp, jpg, png, mp4, wav, mp3, ogg 등(flac 은 안 됨).
5. 저장소에도 커밋·푸시한다.

## 디자인 규칙 (사용자가 정한 것)

- 색: 미색 한지 바탕 + 검은 먹 + 붉은 낙관(`--zhu #b3261e`). 다크 모드는 light-dark()로 따로 맞춤.
- 글꼴: Ma Shan Zheng(붓글씨 숫자·한자), Song Myung(제목), Gowun Batang / Noto Serif KR(본문).
- 원국은 목판본 책 한 면처럼(붉은 괘선, 판심 어미), 오행은 다섯 방향의 먹점, 대운은 오른쪽에서 왼쪽으로 넘기는 두루마리.
- 낙관은 CSS 상자 + 거친 테두리 필터.
- **글씨는 작지 않게**: 화면 글씨를 이미 10% 키웠다(본문 약 18px). 더 줄이지 않는다.
- 양옆 여백 `--gut` (휴대폰 22px, 넓은 화면 최대 56px). 가로 넘침이 생기면 안 된다.
- 워터마크 있는 그림(예: 크라우드픽)은 쓰지 않는다.

## 상품 카드 8개 (이 순서, 이 가격)

| 순서 | 키 | 카드 | 가격 | 표지 |
|---|---|---|---|---|
| 1 | year | 신년운세 (2027 정미년) | 30,000원 | 양과 붉은 해 |
| 2 | report | 평생사주 · 정통 PDF (BEST 띠) | 50,000원 | 사계절 강 |
| 3 | money | 재물운세 | 30,000원 | 청자 항아리와 모란 |
| 4 | work | 일 · 사업운세 | 30,000원 | 책상 위 명리서 |
| 5 | match | 궁합 | 30,000원 | 원앙 |
| 6 | kids | 자녀운 | 30,000원 | 매화나무 아래 암탉과 병아리 |
| 7 | move | 이사운 | 30,000원 | 새벽 산수 |
| 8 | today | 오늘의 운세 | **무료** | 산길 나그네 |

- 카드 목록은 `src.html` 의 `const SHELF=[...]`. 처음 열면 `CH='year'`.
- 가격은 **보여 주기만** 한다(결제 기능 없음). 할인 전 가격 같은 걸 지어내지 않는다.
- 「타고난 결」·「달마다 운세」는 카드에서 뺐다(코드 drawChap 의 saju / drawMonth 는 남아 있음).

## 탭별 내용 (모두 엔진 계산값으로만)

- **신년운세** `drawYear`: yearDeep → 점수, 계절 4칸, 총운·삼재·작용·재물·직업·연애·건강, 열두 달 표, 개운법.
- **재물** `partsMoney`, **일·사업** `partsWork`, **자녀** `partsKids`, **이사** `partsMove`: `{hj,small,title,sc,lede,qs,secs}` 를 돌려주고
  화면은 `renderParts`, PDF는 reportBlocks 의 `part()` 가 같은 내용을 쓴다. 표는 `daeRows`(대운 9개)·`xMonths`(열두 달, 吉 3·愼 2).
  - 일·사업: 관+인성 vs 재+식상(+신강이면 비겁) 으로 직장형/사업형/겸업형.
  - 자녀: 여성 식상·남성 관성, 시주 십신·12운성·일지와의 합충, 20~50대 대운만.
  - 이사: 대장군(寅卯辰 북·巳午未 동·申酉戌 남·亥子丑 서), 삼살(申子辰 남·寅午戌 북·巳酉丑 동·亥卯未 서), 용신 방향, 일지와 충인 달은 피함, 손 없는 날=음력 끝자리 9·0(S.solarToLunar).
- **궁합** `drawMatch`: 상대 생년월일을 넣어 운결 점수 방식으로 견줌.
- **오늘의 운세** `drawToday`: 일력 한 장, 획 막대.
- PDF 전용 `partsLove`(잘 맞는 띠: 삼합·육합 / 조심: 충·원진 / 천간합 상대), `partsHealth`.

## 정통사주 PDF (평생사주 탭)

- A4 794x1123 px 쪽을 블록 단위로 채워 넘치면 새 쪽 → html2canvas 1.4.1(scale 1.6, JPEG .86) + jsPDF 2.5.1 로 cdnjs 에서 그때 불러와 만든다.
- 저장은 아티팩트 downloads 기능(`window.claude.use('downloads').save`). 이 기능은 이미 선언돼 있다.
- PDF 쪽 CSS 는 고정 색만 쓰고 세로쓰기·color-mix 를 쓰지 않는다(html2canvas 가 못 그림). 화면 글씨를 키울 때도 `.pg` 규칙은 건드리지 않는다(쪽수 유지).
- 지금 차례(86쪽): 표지 → 차례·일러두기(책상 그림) → 1 명식과 오행 → 2 성품 → 3 재물 → 4 일과 사업 → 5 연애·결혼과 궁합 → 6 자녀 → 7 건강 → 8 이사와 방향 → 9 신살(신살 표·위치·활용·공망·12운성·합충) → 10 인생의 네 시기(기둥·대운 세기·한눈 표) → 11 대운(대운마다 1쪽+세운 10년) → 12 2027 신년운세 → 13 열두 달(달마다 풀이 + 길흉 달력) → 맺음말(새벽 산수 그림).
- PDF 표지 `.pg .cv` 크기는 따로 줄여 두었다(화면 글씨 키울 때 같이 커져서 넘친 적 있음).
- 이 작업 환경에서는 cdnjs 가 막혀 있어 PDF 파일 생성 마지막 단계까지는 못 돌려 봤다(쪽 나누기·넘침만 점검). 실제 아티팩트에서 「PDF로 저장」을 눌러 확인받는다.

## 신년운세 PDF 풀이서 (신년운세 탭 맨 위 「풀이서 짜기」)

- `reportBlocks('year')` 로 만든다(평생사주는 `reportBlocks()`). 같은 쪽 짜기·저장 코드(`drawReport(mode,mount)`, `makePDF`)를 쓴다.
- 구성(243쪽): 표지(丁未新年) → 차례·일러두기 → 1 명식과 오행 → 2 한 해의 흐름 → 3 열두 달과 길흉 달력 → 4~15 달마다 「하루하루」(달 머리말 + 하루 반 쪽씩 `dayBlock`) → 맺음말.
- `dayBlock(y,m,d)`: 날짜·요일·음력, 일진과 십성, 천을귀인/용신/손 없는 날/도화·역마·화개 표시, 총점, 오늘 운세와 같은 방식의 재물·연애·일·건강 점수와 글, 12운성, 한마디, 宜(좋은 일)·忌(삼갈 일), 행운의 색·숫자·방향·시간.
- 쪽이 많아 저장할 때 화질을 낮춘다(scale 1.25, JPEG .8). 휴대폰에서는 오래 걸리거나 멈출 수 있다. 점검: `node tests/yr.js`.

## 배너 영상과 소리

- 영상은 `<video muted loop>` 로만 돌리고, 소리는 **영상에 넣지 않는다**(영상이 처음으로 돌아갈 때 소리가 끊김).
- 소리는 Web Audio 로 `v/sfx.wav` 를 `loop=true` 로 틀고(이음매 없음), 2초마다 영상 시각과 0.2초 넘게 어긋나면 다시 맞춘다. 켜고 끌 때 서서히.
- 효과음 구성: 낮은 바람, 먹물 방울(1.05초·1.42초), 풍경(3.1·3.45·7.2초), 꽃잎 스침(4.6·8.4초), 잔향. 원본 영상 소리(아주 작음)와 섞었다.

## 카드 그림 넣기

- 사용자가 보내는 그림은 대개 **가로(16:9)** 로 온다. 다시 뽑게 하지 말고 `tools/cover.py` 로 3:4 표지를 만든다.
  - `--art` 는 그림이 있는 부분, `--paper` 는 빈 한지 부분(오른쪽 끝 어두운 테두리는 피함).
  - 표지 오른쪽 위는 세로 제목 자리라 비워 두고 그림은 왼쪽 아래에 앉힌다.
- 채팅에 붙인 그림이 파일로 안 들어올 때가 있다(`/tmp/claude-0/.../images/` 에 없음). 그때는 파일 첨부로 다시 보내 달라고 한다.
- 새 그림 프롬프트는 `prompts.md` 의 공통 꼬리말을 붙이고, 생성기에서 **비율 3:4 세로를 고르라고** 꼭 말한다.

## 이야기할 때

- 사용자는 한국어로, 쉬운 말로 이야기한다. 결과는 링크와 함께 짧게: 무엇을 바꿨는지, 무엇을 확인했는지, 확인 못 한 것은 그대로 말한다.

## 쇼츠 썸네일·영상 (2026-12-12 사용자)

- **영상 쪽 자료는 운결 저장소 `claude/nifty-ptolemy-lwh5xf` 브랜치에 있다**: `사주정론/설정.md`(채널 설정), `사주정론/01_재다신약`·`02_원진궁합`(지난 편), 리모션 `remotion/src/jeongron/`(Hanji·HanjiLong·JrShorts·JrCard·JrThumb), `remotion/public/jeongron/`(한지·그림·할머니 halmeoni.jpg), `scripts/gugak.py`(대금 배경음악)·`sfx_jr.py`·`jr_nar.py`·`jr_mix.py`, `assets/sfx_jr/`. 영상 스킬은 이 저장소 `video/SKILL.md`.
- 쇼츠 썸네일은 **그 리모션 틀을 그대로 쓴다**(따로 HTML로 흉내 내지 않음):
  - **표 형식** = `JrCard`(표 카드 쇼츠, 첫 화면이 곧 썸네일). 낙관이 찍힌 뒤인 `--frame=30` 으로 뽑는다. 줄은 6~7개까지(12줄이면 칸이 넘침). 예: `shorts/props/s1_card.json`
  - **후킹 형식** = `JrThumbV` + `bold`(진한 바탕, Black Han Sans 큰 글씨, 가운데 그림, 붉은 동그라미 숫자). 예: `shorts/props/s2_thumbV.json`
  - 실행(그 브랜치 `remotion/` 에서): `npx remotion still JrCard out.png --frame=30 --props=s1_card.json` / `npx remotion still JrThumbV out.png --props=s2_thumbV.json`
- **규격:** 1080x1920, **중요한 것은 모두 y 270~1650 안**(유튜브 목록에서 위아래가 잘림). 만든 뒤 270·1650 선을 그어 확인한다.
- 쇼츠 2개를 올리면 **하나는 표, 하나는 후킹 형식**으로 다르게 만든다.
- **쇼츠(썸네일·영상)에 할머니 얼굴 넣지 않는다 — 금지** (사용자 2026-12-12). 틀에서도 뺐다. 롱폼 썸네일은 해당 없음.
