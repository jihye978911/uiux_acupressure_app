# 01 조사 결과 — 구현 대상 페이지와 기능 범위

- **단계:** 01 조사
- **날짜:** 2026-12-08
- **입력:** [prompts/01-research.md](../prompts/01-research.md)
- **상태:** ⏳ 보고 완료, 사용자 확인 대기
- **한 것:** 문서 기록, Figma 읽기, Figma 스크린샷 저장
- **하지 않은 것:** 화면 코드 작성, Figma 수정, GitHub 연결·업로드
- **이전 기록:** 상위 폴더 `uxui app/docs/ai-workflow/`에 같은 Figma 페이지를 조사한 1·2차 기록과 02 결정 제안이 있습니다. 이 문서는 그 내용을 이 작업 폴더 기준으로 다시 확인하고 정리한 것입니다. 이전 기록은 고치지 않았습니다.

## 0. 구현 대상

| 항목 | 내용 |
|---|---|
| Figma 파일 | `kF2u98AdJDA2juji5ddXfl` (장지혜) |
| 노드 24:761 | **페이지 "최종 결과물"** 전체 (화면 프레임 13개) |
| 기능 범위 | 홈 · 감각 탐색(접힘/합곡 펼침) · 감각 도감 목록 · 감각 도감 상세 6 · 보관함 · 새 폴더 만들기 · 폴더 상세 |
| Figma 접근 | ✅ **됨.** 구조 읽기, 변수 읽기, 화면 스크린샷 모두 됨 (이전 조사 때 막혔던 스크린샷도 이번에는 받아짐) |
| 남긴 근거 | `evidence/01-figma-*.png` 5장 (아래 7절) |

### 화면 목록

| # | id | 화면 | 크기 | 헤더 | 탭 바 |
|---|---|---|---|---|---|
| S1 | 49:781 | 홈 | 390×844 | Home · Light | ✅ (홈 선택) |
| S2 | 49:816 | 감각 탐색 | 390×926 | Sub · Dark | ❌ |
| S3 | 117:286 | 감각 탐색 / 합곡 펼침 | 390×1491 | Sub · Dark | ❌ |
| S4 | 119:2204 | 감각 도감 목록 | 390×1046 | Sub · Light | ❌ |
| S5–S10 | 113:1201 외 5 | 감각 도감 상세 (답답함·욱신거림·찌릿함·압박감·저림·붓기) | 390×844 | Sub · Light | ✅ (감각 도감) |
| S11 | 113:2248 | 나의 보관함 | 390×844 | Sub · Light | ❌ |
| S12 | 123:4336 | 보관함 / 새 폴더 만들기 (아래 창) | 390×844 | Sub · Light | ❌ |
| S13 | 113:2729 | 폴더 상세 / 소화 불편 | 390×844 | Sub · Dark | ✅ (보관함) |

탭 바 유무는 DESIGN.md '화면 구성' 규칙과 Figma가 일치합니다.

## 1. 디자인 토큰

| 종류 | 개수 · 내용 | 코드 위치 | Figma와 대조 |
|---|---|---|---|
| Atomic 색 | 63 (brown·black·green·yellow·orange·red·neutral × 100~900) | `src/styles/tokens.css` (화면에서 직접 안 씀) | – |
| Semantic 색 | 44 (`foreground-*`, `surface-*`, `icon-*`, `border-*`, `shadow-*`) | `tokens.css` | ✅ S3 변수 값이 DESIGN.md와 같음 |
| 간격 | padding XS~XL 3/6/10/16/50, gap 0/2/4/5/8/45, 혈자리 전용 7개 | `tokens.css` | ✅ |
| 모서리 | control 5, card 7, sheet-top 10, tab 10, full 9999 | `tokens.css` | ✅ |
| 텍스트 스타일 | H1 20/30 Bold, H2 16/24 SemiBold, H3 14/19 Bold, body1 12/18 Bold (MaruBuri) · body2 12/19 Regular, body3 12/19 Bold (NanumHuman) | `.text-h1` … `.text-body3` | ✅ |
| 그림자 | Card(2,2 · 2), Sheet(0,-1 · 5), Bar, Header(0,0 · 4 · spread 2), Badge | `--shadow-*-default` | ✅ |
| Figma 변수에 없는 고정값 | 화면 390, 헤더 92, 탭 바 82, 카드 157 등 | `src/styles/component-sizes.css` | – |

- 원본: `tokens/figma-variables.json` → `scripts/build-tokens.mjs` → `tokens.css`
- 이번 작업 환경에는 `npm`이 PATH에 없어 `check:tokens`를 다시 돌리지 못했습니다. 이전 기록(상위 `evidence/01-code-checks.txt`)에서는 통과였습니다. 03 생성 전에 다시 돌립니다.

## 2. 이미지

| # | 이미지 | 쓰는 화면 | Figma 크기 | 코드 폴더 |
|---|---|---|---|---|
| I1 | 종이 질감(초록 보정) | 폴더 카드, S13 바탕 | 436×844, 45% | ✅ `public/images/paper-texture.png` |
| I2 | 감각 그림 SVG 6 + 홈 큰 그림 | S1, S4–S12 | 110~350 | ✅ `src/assets/sensations/*.svg` |
| I3 | 바탕 사진 — 밝은 톤 | S1, S4–S12 | 436×(774~1686), 45% | ❌ |
| I4 | 바탕 사진 — 어두운 톤 | S2, S3 | 436×774 두 장, 80%, 보정 | ❌ |
| I5 | 몸 일러스트 | S2, S3 | 347×592 | ❌ |
| I6 | 혈자리 사진 족삼리·내협·합곡 | S2, S3, 폴더 썸네일, S13 | 390×73 / 390×271 / 70×64 | ❌ |
| I7 | 합곡 지압 일러스트 | S3 | 300×147 | ❌ |
| I8 | 영상 썸네일 4장 | S3 추천 영상, 폴더 썸네일, S13 | 86×129 / 94×140 | ❌ |

**필요한 것:** I3~I8 사진 9장. Figma에서 PNG 2x로 내보내 주시면 됩니다 (8절 요청).

## 3. 아이콘

| Figma | 코드 | 상태 |
|---|---|---|
| 탭 아이콘 4 (홈, 감각 탐색, 감각 도감, 보관함) | `src/icons/TabIcons.tsx` | ✅ |
| 오른쪽 화살표 (버튼) | `ArrowRightIcon.tsx` | ✅ |
| + (새 폴더) | `PlusIcon.tsx` | ✅ |
| 뒤로가기 · 알림(종) · 프로필 | `HeaderIcons.tsx` | ✅ |
| 북마크 (혈자리 펼침 오른쪽 위) | `ArchiveIcon.tsx` | ✅ |
| 감각 탐색 몸 위의 선 7개·빛 번짐 원·누른 점 | 없음 | ❌ 컴포넌트가 아니라 화면에 직접 그린 벡터 |
| 홈의 빛 번짐 원 4개 | 없음 | ❌ 화면에 직접 그린 원 |

## 4. 글꼴

| 글꼴 | 스타일 | 굵기 | 코드 상태 |
|---|---|---|---|
| MaruBuriOTF | H1, H2, H3, body1 | Bold, SemiBold | ❌ 파일·`@font-face` 없음 (이름만 있음) |
| NanumHuman OTF | body2, body3 | Regular, Bold | ❌ 파일·`@font-face` 없음 |

글꼴이 설치되지 않은 기기에서는 기본 serif/sans-serif로 보입니다. 글꼴 파일 4개가 필요합니다 (8절).

## 5. 기존 MD 규칙

| 문서 | 이번 구현에 걸리는 규칙 |
|---|---|
| `CLAUDE.md` | UI 작업 전 DESIGN.md를 읽고 ① 핵심 행동 ② 적용할 규칙 ③ 임의로 정할 것 ④ 규칙 충돌을 보고. **확인 전에는 코드를 쓰지 않음** |
| `DESIGN.md` › Colors | Semantic만 사용. 강도 색은 감각 탐색에서만, 항상 글자와 함께. 접힌 혈자리 덮개 70% 유지. 폴더 바탕 = 초록 + 종이 질감 45% |
| `DESIGN.md` › Layout | 여백은 spacing 토큰만. `className`·`style`은 배치에만 |
| `DESIGN.md` › 화면 구성 | 모든 화면에 바탕 사진 + Header. 홈 빼고 뒤로가기. 탭 바는 홈과 두 단계 이상 들어간 화면에만. 어두운 화면은 Tone=Dark |
| `DESIGN.md` › Components | 선택은 Tag. 비활성은 실제로 막음. Button·Tag는 줄바꿈 안 함, Card·Acupoint Item은 줄바꿈 |
| `docs/contracts/*.md` | 컴포넌트 13개(Button, Tag, Card, Legend, VideoCard, AcupointItem, Header, TabBar, SensationVisual, SensationCard, FolderCard, ContentItem 등)의 Prop·토큰·접근성·반례 |
| 상위 `docs/ai-workflow/README.md` | 조사·결정 단계는 문서만. GitHub는 04 검증 뒤 지시가 있을 때까지 금지. 확인 못 한 값은 짐작하지 않음 |

## 6. PC·모바일 기준 화면과 인터랙션

### 6-1. 기준 화면

| 기준 | 내용 | 근거 |
|---|---|---|
| **모바일** | **390×844** (한 화면). 높이가 더 긴 S2(926)·S3(1491)·S4(1046)는 세로 스크롤 화면 | Figma 프레임 크기 |
| 모바일 작은 기기 | 디자인 없음. 360px에서 깨지지 않게 해야 함 | – |
| **PC** | **Figma 디자인 없음, 규칙도 없음.** 이전 02 결정 제안 D1-A: 390 화면을 가운데에 두고 양옆은 `surface-neutral-primary` | 상위 `reports/02-decision.md` (승인 전) |
| 고정 요소 | Header(위 92) · Tab Bar(아래 82)는 고정으로 추정. Figma에 sticky 설정은 없음 | 추정 |
| 가로 스크롤 | S1 홈 카드 3장(세 번째가 화면 밖 x=350), S3 추천 영상 4장(네 번째가 잘림) | 스크린샷 |

### 6-2. Figma에 연결된 인터랙션 (모두 누르면 이동, Smart Animate)

| 출발 | 누르는 것 | 도착 |
|---|---|---|
| S4 감각 도감 목록 | 감각 카드 6 | 해당 감각 상세 S5–S10 |
| S11, S12 | 이번 주 감각 카드 3 | 해당 감각 상세 |
| S11, S12 | 폴더 카드 4 | S13 폴더 상세 (4개 모두 같은 화면) |
| S12 | 취소 · 만들기 | S11 보관함 |
| S13 | 뒤로가기 | S11 |
| S13 | 지압 방법 '족삼리' | S2 감각 탐색 |
| S13 | 영상 2 | 외부 주소 `https://www.youtube.com` (첫 페이지뿐) |

### 6-3. 화면에 보이지만 Figma에 동작이 없는 것

| 화면 | 요소 | 화면에서 읽히는 의도 | 비어 있는 것 |
|---|---|---|---|
| 전체 | 탭 바 4칸 | 탭 이동 | 연결 |
| 홈 제외 | 뒤로가기 | 이전 화면 | S13 말고는 연결 없음 |
| 전체 | 알림 · 프로필 | – | 도착 화면 없음 |
| S1 | "통증 해결책 알아보기", 카드 "지압 방법" | 감각 탐색으로 이동 추정 | 연결 |
| S1 | 카드 줄 | 가로 스크롤 | 스크롤 방식 |
| S2 | 감각 태그 5 | 감각 바꾸기 (선택 = 초록) | 바꿀 때 몸 그림·혈자리 변화 |
| S2 | 몸 누르기 ("통증이 느껴지는 부분을 손으로 선택해주세요") | 부위 고르기 + 강도 | 누른 뒤 모습, 강도 고르는 방법 |
| S2→S3 | 혈자리 행 누르기 | 펼치기/접기 | 합곡만 펼친 모습 있음. **S3에서 합곡을 펼치면 몸 위 선이 주황으로 바뀌고 손에 주황 점이 생김** |
| S3 | 북마크 | 보관함에 저장 | 저장된 모습 없음 |
| S3 | 추천 영상 4 | 외부 영상 | 주소 없음 |
| S4 | 카드 안 "설명" 버튼 | 상세로 이동 | 카드 전체 누르기와 같은지 |
| S11 | + | S12 새 폴더 창 열기 | 연결 |
| S12 | 이름 입력 · 만들기 | 폴더 추가 | 빈 이름일 때, 목록에 추가되는지 |
| S13 | 전체·지압 방법·영상 태그 | 거르기 | 선택된 모습은 '전체'만 |
| S13 | "자세히 보기" | 행 누르기와 같음 추정 | – |

### 6-4. 화면끼리 안 맞는 곳

| # | 내용 |
|---|---|
| X1 | 이번 주 감각: S11은 답답함·붓기·압박감, S12는 답답함·욱신거림·압박감 |
| X2 | S2 태그 5개에 **압박감 없음** (도감은 6개) |
| X3 | 보관함 섹션 제목: 레이어 이름 "나의 폴더", 화면 글자 **"나의 모음집"** |
| X4 | 홈 카드: 레이어 이름은 모두 "답답함", 화면 글자는 머리·답답함 / 손·찌릿함 / 배·욱… |
| X5 | 바깥 여백: 홈·감각 탐색은 그리드 20, 나머지는 오토레이아웃 16 |
| X6 | 폴더 상세는 '소화 불편'만 있음 (다른 3개 내용 없음) |

## 7. 근거 (이 폴더 `evidence/`)

| 파일 | 내용 |
|---|---|
| `01-figma-home.png` | S1 홈 390×844 |
| `01-figma-explore.png` | S2 감각 탐색 390×926 |
| `01-figma-explore-expanded.png` | S3 합곡 펼침 (축소 288×1100) |
| `01-figma-archive-new-folder.png` | S12 새 폴더 만들기 |
| `01-figma-folder-detail.png` | S13 폴더 상세 |

## 8. 사용자에게 요청하는 것

Figma는 읽히지만, 사진 원본 파일과 글꼴 파일은 Figma 연결로 받을 수 없어서 요청드립니다.

| # | 요청 | 형식 | 넣을 곳 |
|---|---|---|---|
| Q1 | 바탕 사진 밝은 톤 (홈 `image 10`, 불투명도 100%로 올려서) | PNG 2x | `public/images/bg-light.png` |
| Q2 | 바탕 사진 어두운 톤 (감각 탐색 `image 10`, 보정 포함) | PNG 2x | `public/images/bg-dark.png` |
| Q3 | 몸 일러스트 (`airewrite_upscale-…`) | PNG 2x | `public/images/body.png` |
| Q4 | 혈자리 사진 3장 (족삼리, 내협, 합곡) | PNG 2x / JPG | `public/images/acupoint-*.png` |
| Q5 | 합곡 지압 일러스트 | PNG 2x | `public/images/illust-hapgok.png` |
| Q6 | 영상 썸네일 4장 | PNG 2x / JPG | `public/images/video-1~4.png` |
| Q7 | 몸 위 선·빛 번짐·점 (감각 탐색, 접힘/펼침 두 상태) | SVG | `public/images/body-lines-*.svg` |
| Q8 | 글꼴 MaruBuri Bold·SemiBold, NanumHuman Regular·Bold | woff2 (없으면 otf/ttf) | `public/fonts/` |
| Q9 | 실제 영상 주소 (최소 2개, 가능하면 6개) | 글 | 답변으로 |

## 9. 승인 상태

- ⏳ **보고 완료. 사용자 확인 대기.** CLAUDE.md에 따라 확인 전에는 코드를 쓰지 않습니다.

---

## 2차 조사 — Figma 디자인과 현재 프로젝트 (2026-12-08 추가)

- **입력:** [prompts/01-research.md](../prompts/01-research.md) 2차 입력
- **조사 날짜:** 2026-12-08
- **조사 방법:** Figma는 읽기 전용(`use_figma`, `get_design_context`, `get_screenshot`). 프로젝트는 파일 읽기와 개수 세기만 함. **구현 코드는 고치지 않았습니다.**
- **관계:** 1차 조사(위 1차 조사) 뒤 03 생성·04 검증으로 이미 화면이 만들어진 상태에서 다시 조사한 것입니다. 1차에서 확인하지 못했던 Figma 프로토타입 연결, 레이아웃 그리드, 변수 개수를 새로 확인했습니다.
- **상태:** ⏳ 보고 완료, 사용자 승인 대기. 승인 뒤 02 결정(구현 계획)([prompts/02-decision.md](../prompts/02-decision.md) 2차 입력)으로 넘어갑니다.

---

### 1. 레이아웃·그리드·컬러·폰트·간격·컴포넌트

#### 1-1. 화면과 레이아웃

| 항목 | 내용 | 출처 |
|---|---|---|
| 대상 페이지 | `최종 결과물`(24:761). 파일에는 이 밖에 `UI Design`, `Design system`, 포트폴리오 2개 페이지가 있음 | `use_figma` 페이지 목록 |
| 화면 수 | 13개, 모두 폭 390 | 프레임 목록 |
| 화면 높이 | 844(기본), 926(감각 탐색), 1491(합곡 펼침), 1046(도감 목록) | 프레임 크기 |
| 화면 구성 | 13개 모두 Auto Layout 없음(`layoutMode=NONE`), 요소를 좌표로 놓음. 단, 도감·보관함·폴더 상세는 안쪽 `Main Content` 프레임(y=92부터)에 내용을 모음 | 프레임 속성 |
| 쌓는 순서 | 바탕 사진 → 내용 → Header(맨 위) → Tab Bar. 홈의 빛 번짐 2개(Ellipse 22·15)와 감각 탐색의 Ellipse 27은 **사진 아래** | 자식 순서 |

#### 1-2. 그리드

| 화면 | 그리드 | 비고 |
|---|---|---|
| 홈, 감각 탐색 2개 | **8열, 열 간격 8, 바깥 여백 20** + 행 그리드(간격 8, 여백 20). 모두 숨김 상태 | `layoutGrids` |
| 나머지 10개 | 그리드 없음 | 안쪽 프레임 padding 16으로 맞춤 |

→ 화면 바깥 여백은 **20(홈·탐색)** 과 **16(도감·보관함·폴더)** 두 가지가 섞여 있습니다. 20은 Figma 변수에 없습니다(현재 코드는 `component-sizes.css`의 `--space-screen-grid`).

#### 1-3. 컬러

| 항목 | 내용 |
|---|---|
| 변수 모음 | Atomic 63(색) · Semantic 44(색, 모드 Light 하나) · Dimension 24 · Typography 15 = **146개** |
| Semantic 구성 | Foreground 6, Surface 24(Neutral 6·Brand 7·Intensity 4·Overlay 2·Gradient 5), Icon 6, Border 5, Shadow 3 |
| 변수 연결 | 최종 페이지의 단색 채우기 중 **변수에 연결되지 않은 것 0개** |
| 페인트 스타일 | 없음 (색은 모두 변수) |
| 색 쓰임 | 갈색·크림 바탕, 초록 = 브랜드·폴더·선택, 노랑·주황·빨강 = 통증 강도 (DESIGN.md와 같음) |
| 예외 | 그림 파일(SVG)에는 Figma가 내보낸 hex 색이 들어 있음 |

#### 1-4. 폰트

| 스타일 | 글꼴 | 크기/행간 | 굵기 |
|---|---|---|---|
| H1 | MaruBuriOTF | 20/30 | Bold |
| H2 | MaruBuriOTF | 16/24 | SemiBold |
| H3 | MaruBuriOTF | 14/19 | Bold |
| body1 | MaruBuriOTF | 12/18 | Bold |
| body2 | NanumHuman OTF | 12/19 | Regular |
| body3 | NanumHuman OTF | 12/19 | Bold |

최종 페이지에서 실제로 쓰인 글꼴: MaruBuriOTF Bold·SemiBold, NanumHuman OTF Bold·Regular (4종).

#### 1-5. 간격·모서리·그림자

| 종류 | 값 |
|---|---|
| Padding | XS 3 · S 6 · M 10 · L 16 · XL 50 |
| Gap | None 0 · 2XS 2 · XS 4 · S 5 · M 8 · XL 45 |
| Acupoint 전용 | inline 20, collapsed-top 19, header-top 17, content-left 39, content-right 27, content-bottom 21, section-gap 34 |
| Radius | Control 5 · Card 7 · Sheet top 10 · Tab 10 · Full 9999 |
| Border width | 1.5 |
| 효과 스타일 5개 | Shadow/Card, Sheet, Bar, Header, Badge |
| 변수에 없는 값 | 화면 여백 20, 각종 고정 크기(카드 157, 폴더 카드 168, 영상 카드 86×129, Header 92 등), 사진 불투명도 45%·80%, 시트 덮개 40% |

#### 1-6. 컴포넌트 (Figma `Design system` 페이지)

| 컴포넌트 | 변형 수 | 속성 | 최종 페이지 사용 수 |
|---|---|---|---|
| Button | 9 | Type, State, Label, Show Icon, Icon | 3 |
| Tag | 2 | State, Label | 13 |
| Card | 1 | – | 3 |
| Legend / Legend Item | 1 / 3 | – / Level, Label | 2 / 3 |
| Video Card | 1 | – | (Acupoint Item 안) |
| Acupoint Item | 2 | State, Name, Show Video | 6 |
| Tab Bar / Tab Item | 4 / 8 | Active / Tab, State | 8 / – |
| Header | 3 | Type, Tone, Title (Home·Light / Sub·Light / Sub·Dark) | 13 |
| Sensation Visual | 13 | Sensation, Size | 7 |
| Sensation Card | 2 | Type, Name, Count | 12 |
| Folder Card | 1 | – | 8 |
| Content Item | 2 | Type, Title, Description | 3 |
| 아이콘 | – | Arrow Right, Plus, 탭 아이콘 4개(이름 오타 `iocn/01/…`) | – |
| `Component 1` | 1 | 26×26 사각형 + 보관함 아이콘 = 보관(북마크) 버튼으로 추정 | – |

---

### 2. 이미지·아이콘·인터랙션·반응형

#### 2-1. 이미지

| 종류 | 현재 프로젝트 | 상태 |
|---|---|---|
| 바탕 사진(밝음·어두움) | `public/images/bg/` 2장, 2.0MB | ✅ Figma 원본. **용량이 큼** |
| 종이 질감 | `public/images/paper-texture.png` 1.6MB | ✅ **용량이 큼** |
| 혈자리 사진 3장 + 합곡 일러스트 | `public/images/acupoints/` 679KB | ✅ 1600px JPEG로 줄임 |
| 영상 썸네일 4장 | `public/images/videos/` 411KB | ✅ |
| 몸 그림 레이어 SVG 15개, 홈 빛 번짐 4개 | `public/images/explore/`, `home/` | ✅ |
| 감각 그림 7개 | `figma-exports/sensations/` → 토큰 색으로 바꿔 `src/assets/sensations/` | ✅ 스크립트로 변환 |

#### 2-2. 아이콘

`src/icons/`에 6종(Arrow Right, 보관함, Plus, 탭 4개, Header 3개)이 SVG 컴포넌트로 있고 색은 `currentColor`. Figma 아이콘과 같음.

#### 2-3. 인터랙션 — Figma 프로토타입 (이번에 새로 확인)

최종 페이지에 클릭 연결 **26개**, 시작점(Flow) 없음. 전환은 모두 **Smart Animate 0.3초**.

| 출발 | 도착 | 현재 코드 |
|---|---|---|
| 도감 목록 카드 6개(카드 전체) | 각 감각 상세 | ⚠️ 코드는 카드 안 "설명" 버튼만 이동 |
| 보관함 이번 주 카드 3개 | 감각 상세 | ✅ 같음 |
| 폴더 카드 4개 | **모두 '소화 불편' 폴더 상세** | ⚠️ 코드는 폴더마다 다른 화면, 소화 불편 외에는 "아직 저장한 정보가 없어요"(03 G3) |
| 시트 취소·만들기 | 보관함 화면 | ✅ (코드는 만들기 때 폴더 추가까지) |
| 콘텐츠 '족삼리' | 감각 탐색 화면(접힘) | ✅ 같음 |
| 콘텐츠 영상 2개 | `https://www.youtube.com` | ✅ 같음 (실제 주소 없음) |
| 폴더 상세 뒤로가기 | 보관함 | ✅ 같음 |
| 홈 버튼·카드, 탭 바, 감각 탭, 혈자리, 다른 뒤로가기 | **연결 없음** | 코드는 02 결정 D4로 동작을 정함 |

#### 2-4. 반응형

| 항목 | 내용 |
|---|---|
| Figma | 390 모바일 화면만 있음. PC·태블릿·좁은 폰 화면 없음 |
| 현재 코드 | 02 결정 D1·D2: 최대 390 가운데 정렬, 360~389는 배치만 줄임. 04에서 390·360·PC(1024) 확인 |

---

### 3. 기술 스택·폴더 구조·MD 규칙·재사용 코드

#### 3-1. 기술 스택

| 항목 | 값 |
|---|---|
| UI | React 18.3.1 + TypeScript 5.9.3 (strict, 안 쓰는 변수 금지) |
| 빌드 | Vite 5.4.21, `base: './'`(하위 폴더에 올려도 동작) |
| 스타일 | CSS Modules + CSS 변수(토큰). Tailwind 등 없음 |
| 라우팅 | 라이브러리 없이 직접 만든 `#` 주소 라우터(`src/app/router.ts`) |
| 상태 | React `useState`만. 저장소 없음 |
| 검사 | `typecheck`, `check:tokens`(hex·rgb·임의 px·Atomic 직접 사용 금지), `build` |
| 런타임 | Node.js v26 (winget 설치) |
| 저장소 | **git 저장소 아님** (`.gitignore`만 있음). GitHub 연결 금지 |

#### 3-2. 폴더 구조

| 경로 | 내용 | 줄 수(대략) |
|---|---|---|
| `src/components/` | Figma 컴포넌트 12종 (`.tsx` + `.module.css`) | 약 1,500 |
| `src/icons/` | 아이콘 SVG 컴포넌트 5파일 | 140 |
| `src/app/` | 라우터, 데이터, 화면 틀, 화면 6종 + 없는 주소 | 약 1,500 |
| `src/preview/` | 컴포넌트 미리보기(`#/components`) | 200 |
| `src/styles/` | `tokens.css`(자동 생성), `component-sizes.css`(변수에 없는 값), `base.css` | 360 |
| `tokens/figma-variables.json` | Figma 변수 원본 | – |
| `scripts/` | 토큰 생성, 감각 그림 변환, 값 검사 | – |
| `public/images/` | 사진·SVG 30개, 약 4.9MB | – |
| `docs/contracts/` | 컴포넌트 계약 14개 문서 | – |
| `docs/ai-workflow/` | 단계별 프롬프트·보고·근거 | – |

#### 3-3. 기존 MD 규칙

| 문서 | 핵심 규칙 |
|---|---|
| `CLAUDE.md` | UI 작업 전 DESIGN.md 읽기 → 핵심 행동·적용 규칙·임의 결정·충돌 4가지 보고 → **확인 전 코드 금지** |
| `DESIGN.md` | Semantic 토큰만 / 헤더 Type·Tone 규칙 / 탭 바는 홈과 두 단계 이상 화면만 / 강도 색은 감각 탐색에서만, 항상 글자와 / 선택은 Tag / 비활성은 실제로 막음 / `className`·`style`은 배치만 |
| `docs/contracts/*.md` | 컴포넌트별 Prop, 정상 예시·반례, Figma 대응표, 접근성 |
| `README.md` | 실행 방법, 토큰 내보내기 규칙, Prop 대응표 |
| `docs/ai-workflow/README.md` | 기록은 덧붙이기만, 비밀·개인정보 금지, Figma 읽기 전용, GitHub 금지 |

#### 3-4. 재사용할 수 있는 코드

| 코드 | 재사용 방법 |
|---|---|
| 컴포넌트 12종 + `index.ts` 입구 | 화면은 모두 이 입구에서 가져와 조립 |
| 토큰 파이프라인 (`build-tokens.mjs` → `tokens.css`) | Figma 변수가 바뀌면 JSON만 바꾸고 다시 생성 |
| 감각 그림 변환 (`build-sensation-svgs.mjs`) | 그림 색을 토큰으로 바꿔 넣음 |
| 값 검사 (`check-no-raw-values.mjs`) | 새 코드도 같은 규칙으로 검사 |
| 화면 틀 `Screen.tsx`, 라우터 `router.ts`, 데이터 `data.ts` | 새 화면 추가 시 그대로 사용 |
| 계약 문서 | 새 Prop을 넣으면 같은 형식으로 고침 |

---

### 4. 정리표

#### 4-1. 확인된 사실

| # | 사실 | 근거 |
|---|---|---|
| F1 | 대상 화면 13개, 모두 390 폭 모바일 | Figma 프레임 목록 |
| F2 | 변수 146개(Atomic 63 · Semantic 44 · Dimension 24 · Typography 15), `tokens.css`와 개수 일치 | Figma 변수 ↔ `tokens.css` 151줄(효과 포함) |
| F3 | 최종 페이지 단색 채우기는 모두 변수 연결 | `use_figma` |
| F4 | 텍스트 스타일 6개, 글꼴 2종(4굵기) | Figma 스타일 |
| F5 | 홈·감각 탐색만 8열 그리드(간격 8, 여백 20) | `layoutGrids` |
| F6 | 프로토타입 연결 26개, 모두 Smart Animate 0.3초 | `reactions` |
| F7 | 폴더 카드 4개가 모두 같은 '소화 불편' 상세로 연결 | `reactions` |
| F8 | Header 바탕은 아래 투명 → 위 크림색. Dark는 21.739%부터 | Header 컴포넌트 (04 V4에서 반영) |
| F9 | 13개 화면 코드가 이미 있고, typecheck·check:tokens·build 통과, 04 검증 V1~V4 수정 완료 | [04-verification.md](./04-verification.md) |
| F10 | git 저장소 아님, GitHub 연결 금지 | 폴더, 규칙 |
| F11 | 글꼴 파일(woff2) 프로젝트에 없음 | 파일 검색 |
| F12 | 프로젝트 README의 토큰 개수(Semantic 43 · Dimension 16 · Typography 13)는 **현재와 다름** | README ↔ `tokens.css` |

#### 4-2. 추정 (확인 못 함)

| # | 추정 | 왜 그렇게 보는가 | 확인 방법 |
|---|---|---|---|
| A1 | 폴더 4개가 같은 상세로 연결된 것은 시안을 하나만 만든 **프로토타입 편의**이고, 실제로는 폴더마다 다른 내용 | 폴더 이름·개수가 서로 다름 | 디자이너 확인 |
| A2 | `Component 1`은 혈자리 보관(북마크) 버튼 | 26×26 + 보관함 아이콘 | 디자이너 확인 |
| A3 | Smart Animate 0.3초는 시안 연출이고 앱 전환 규칙으로 정한 것은 아님 | 모든 연결에 같은 기본값 | 디자이너 확인. 현재 코드는 0.2초 서서히 나타남(02 D5) |
| A4 | 보관함 이번 주 감각은 답답함·붓기·압박감 | 보관함 화면 기준. 새 폴더 시트 화면에서는 붓기 자리에 욱신거림 | 02 C1에서 보관함 화면 기준으로 정함 |
| A5 | 화면 여백 20과 16이 섞인 것은 의도 | 홈·탐색은 그리드 기준, 나머지는 Main Content padding | 디자이너 확인 |

#### 4-3. 누락 정보

| # | 없는 것 | 영향 | 받을 곳 |
|---|---|---|---|
| M1 | 글꼴 파일 MaruBuriOTF·NanumHuman OTF (woff2) | 대체 글꼴로 보여서 줄바꿈·글자 폭이 Figma와 다름 | 사용자 |
| M2 | 실제 영상 주소 | 모든 영상이 유튜브 첫 화면으로 감 | 사용자 |
| M3 | 소화 불편 외 폴더 3개의 내용 | 빈 화면으로 보임 | 디자이너 |
| M4 | 감각별 혈자리 데이터 (답답함 외) | 어떤 감각이든 같은 혈자리 3개 | 디자이너 |
| M5 | 족삼리·내협 펼친 내용 | 펼칠 수 없게 막아 둠 | 디자이너 |
| M6 | 보관된 상태 모양, 강도 설정 화면 | 보관 버튼 모양이 안 바뀜, 강도는 '보통' 고정 | 디자이너 |
| M7 | PC·태블릿 화면 시안 | 02 D1(가운데 390)로 정함 | 디자이너 |
| M8 | 앱 이름 | 브라우저 탭 제목이 "지압 앱 컴포넌트" | 사용자 |

#### 4-4. 위험 요소

| # | 위험 | 영향 | 줄이는 방법 |
|---|---|---|---|
| R1 | 글꼴 파일 라이선스·용량 | 글꼴을 못 넣거나 첫 화면이 늦어짐 | 웹 사용 가능한 라이선스 확인, 필요한 글자만 줄인 woff2 |
| R2 | 이미지 용량(바탕 2.0MB, 종이 질감 1.6MB, 전체 약 4.9MB) | 모바일에서 첫 화면이 늦음 | WebP·JPEG로 바꾸고 크기 줄이기 |
| R3 | Figma 프로토타입과 코드 동작 차이 (도감 카드 전체 클릭, 폴더 연결, 전환 0.3초 Smart Animate) | "Figma와 다르다"는 지적 | 02 계획에서 맞출지 정함 |
| R4 | 화면 좌표를 절대 위치로 옮긴 부분(홈 그림, 몸 그림) | 글꼴이 들어오거나 문구가 바뀌면 겹칠 수 있음 | 글꼴 반영 뒤 다시 스크린샷 비교 |
| R5 | Figma 변수가 바뀌면 `tokens/figma-variables.json`을 손으로 다시 내보내야 함 | 코드 색·간격이 옛 값으로 남음 | 내보내기 절차 문서화, README 개수 갱신 |
| R6 | 저장소가 없어서 새 폴더·보관 상태가 새로고침하면 사라짐 | 사용자가 만든 것이 없어짐 | 02 계획에서 `localStorage` 여부 결정 |
| R7 | git 저장소가 아님 | 변경 이력·되돌리기 없음 | GitHub 금지와 별개로 로컬 `git init`만 할지 사용자 결정 |
| R8 | 앱 안 브라우저 창에 YouTube 창이 남아 도구가 막힘 | 브라우저 확인을 헤드리스 Edge로 대신 | 앱 창을 다시 열거나 계속 Edge로 확인 |

---

### 5. 승인 상태

- ⏳ 조사 보고 완료. **사용자 승인 대기.**
- 승인되면 02 결정(구현 계획)(범위·스택·라우팅·구조, 토큰·CSS·반응형·상태 비교, 대안·위험, 수정 파일·순서·검증 기준)을 작성합니다. 계획 승인 전에는 코드를 만들거나 고치지 않습니다.
- GitHub 연결·업로드는 하지 않았습니다.
