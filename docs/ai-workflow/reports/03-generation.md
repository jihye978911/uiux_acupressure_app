# 03 생성

- **입력:** [prompts/03-generation.md](../prompts/03-generation.md)
- **결정 근거:** [reports/02-decision.md](./02-decision.md) (승인)
- **상태:** ✅ 화면 코드 작성, 검사·브라우저 확인 완료. 04 검증 전, 사용자 확인 대기

## 1. 준비 (2026-12-08)

### 1-1. 프로젝트 복사

상위 폴더 `uxui app`의 프로젝트를 이 작업 폴더(`github`)로 복사했습니다. 원본은 그대로 둡니다.

| 복사한 것 | 비고 |
|---|---|
| `CLAUDE.md`, `DESIGN.md`, `README.md` | 규칙·설명 |
| `index.html`, `package.json`, `package-lock.json`, `tsconfig.json`, `vite.config.ts`, `.gitignore` | 설정 |
| `src/`, `tokens/`, `scripts/`, `public/`, `figma-exports/` | 코드, 토큰, 이미지 |
| `docs/contracts/` | 컴포넌트 계약 |
| `docs/ai-workflow/previous/` | 상위 폴더의 이전 작업 기록 (참고용, 고치지 않음). **2026-12-08 정리하며 이 폴더의 복사본은 삭제, 원본은 상위 폴더에 그대로 있음** |

- 원본 파일 94개를 복사했습니다. `node_modules`는 원래 없습니다.
- 이후 코드 작업은 이 폴더에서만 합니다.

### 1-2. 작업 환경

| 항목 | 상태 | 조치 |
|---|---|---|
| Node.js / npm | ❌ 이 PC에 없음 | 사용자가 설치 (nodejs.org LTS) |
| 사진 9장, SVG, 글꼴 | ❌ 아직 없음 | 01 요청 Q1~Q9. 오기 전에는 같은 크기 빈 칸으로 조립 |

## 2. 다음 순서

1. Node.js 설치 확인 → `npm install` → `npm run typecheck`, `npm run check:tokens`, `npm run build`로 복사본이 정상인지 확인
2. 주소(`#` 라우팅)와 공통 틀(바탕 사진 + Header + 탭 바 규칙)
3. 화면 조립: 감각 도감 → 보관함·시트·폴더 상세 → 홈 → 감각 탐색
4. 390·360·PC 스크린샷을 `evidence/`에 남김

## 3. 승인 상태

- ⏳ 준비만 함. 화면 코드는 아직 쓰지 않았습니다.

---

## 4. 환경·자료 (2026-12-08 추가)

| 항목 | 결과 |
|---|---|
| Node.js | 사용자 설치가 확인되지 않아, 사용자 승인("네, 설치해 주세요") 뒤 winget으로 LTS 설치 (v26.14.0). 새 터미널에서는 PATH를 다시 읽어야 `npm`이 잡힘 |
| 복사본 기본 검사 | typecheck·check:tokens·build 모두 통과 → [evidence/03-baseline-checks.txt](../evidence/03-baseline-checks.txt) |
| 이미지 | Figma MCP로 원본을 받음 (사용자 승인). 01 요청 Q1~Q8 사진·SVG는 **더 이상 필요 없음** |
| | `public/images/bg/` 바탕 사진 2장, `home/` 빛 번짐 4개, `explore/` 몸 사진 + 레이어 SVG 15개, `acupoints/` 혈자리 사진 3장 + 합곡 일러스트, `videos/` 영상 썸네일 4장 |
| | 혈자리 사진은 원본이 장당 약 11MB라 1600px JPEG(품질 82, 장당 150~186KB)로 줄임. 같은 사진이 겹친 폴더·콘텐츠 썸네일은 하나로 합침 |
| 글꼴 | ❌ 아직 없음 (MaruBuri, NanumHuman woff2). 지금은 대체 글꼴(serif / sans-serif)로 보임 |

## 5. 만든 것

### 5-1. 파일

| 파일 | 내용 |
|---|---|
| `src/app/router.ts` | `#` 주소 해석, 주소 만들기, 뒤로가기 (D3·D4) |
| `src/app/data.ts` | 화면 문구·감각·혈자리·폴더 데이터 (D6). 문구는 Figma 그대로 |
| `src/app/Screen.tsx` + css | 화면 틀: 최대 390 가운데, 바탕 3종(밝은 사진·어두운 사진·폴더), Header 위 고정, Tab Bar 아래 고정, 0.2초 나타남 (D1·D2·D5) |
| `src/app/screens/Home.tsx` | S1 홈 |
| `src/app/screens/Explore.tsx` | S2·S3 감각 탐색 (몸 그림 레이어, 태그, 범례, 혈자리) |
| `src/app/screens/Dex.tsx` | S4 도감 목록, S5~S10 감각 상세 |
| `src/app/screens/Archive.tsx` | S11 보관함, S12 새 폴더 만들기 시트 |
| `src/app/screens/FolderDetail.tsx` | S13 폴더 상세 |
| `src/app/screens/NotFound.tsx` | 없는 주소 |
| `src/app/App.tsx`, `src/main.tsx` | 주소별 화면 연결. 예전 컴포넌트 미리보기는 `src/preview/ComponentPreview.tsx`로 옮기고 `#/components`에서 봄 |
| `src/styles/component-sizes.css` | "화면 배치" 구역 추가: Figma 좌표·크기 (C7·C8) |
| `.claude/launch.json` | 개발 서버 실행 설정 (포트 5173) |

### 5-2. 컴포넌트 변경 (계약 문서도 고침)

| 컴포넌트 | 변경 | 이유 |
|---|---|---|
| Header | `onNotification`·`onProfile`이 없으면 버튼 `disabled` (모양 그대로) | DESIGN.md "비활성은 실제로 막는다", C5 |
| AcupointItem | `bookmarked` → 보관 버튼 `aria-pressed` | D4 (모양 변화 없음) |
| AcupointItem | `expandable` → `false`면 이름 버튼 `disabled` | D4: 족삼리·내협은 펼칠 내용이 없음 |

### 5-3. 화면별 동작 (02 결정 반영)

| 화면 | 주소 | Tab Bar | 동작 |
|---|---|---|---|
| S1 홈 | `#/` | ✅ | "통증 해결책 알아보기"·카드 "지압 방법" → 감각 탐색 (카드 감각을 골라서 엶). 카드 줄 가로 스크롤 |
| S2·S3 감각 탐색 | `#/explore?sense=&point=` | – | 태그로 감각 바꿈(큰 글자도 바뀜), 합곡만 펼침, 펼치면 오른팔 선 주황 + 손 점 + "합곡" 글자, 보관 버튼 aria-pressed, 몸 그림은 보기 전용. 태그·펼침은 주소에 남기되 뒤로가기 기록은 쌓지 않음 |
| S4 도감 목록 | `#/dex` | – | "설명" → 상세 |
| S5~S10 감각 상세 | `#/dex/답답함` 등 | ✅ | 뒤로 → 목록 |
| S11 보관함 | `#/archive` | – | 이번 주 카드 → 감각 상세, 폴더 → 폴더 상세, "+" → 시트 |
| S12 시트 | (S11 위) | – | 이름 비면 "만들기" 막힘, Enter·"만들기"로 추가(맨 뒤), "취소"·바깥·Esc로 닫힘, 열리면 입력칸에 초점, 닫히면 "+"로 초점 복귀 |
| S13 폴더 상세 | `#/archive/소화-불편` 등 | ✅ | 전체/지압 방법/영상 걸러 보기. 줄 누르기 = "자세히 보기": 지압 방법 → 감각 탐색, 영상 → 새 창 |
| 공통 | – | – | 뒤로가기: 앱 안에서 왔으면 브라우저 뒤로, 주소로 바로 들어왔으면 상위 화면. 알림·프로필은 막힘 |

### 5-4. 만들면서 확인한 Figma 사실

- 홈의 Ellipse 22·15는 **바탕 사진(45%) 아래**, 21·23은 위에 있습니다. 감각 탐색의 Ellipse 27은 몸 사진 아래에 있습니다. 처음에 모두 사진 위에 그려서 빛 번짐이 진하게 보였고, Figma 레이어 순서를 읽어 고쳤습니다.
- 레이어 불투명도(0.3·0.6·0.7)는 내려받은 SVG 안에 이미 들어 있어서 코드에서 따로 주지 않습니다.
- 감각 도감 목록에는 Tab Bar가 없고, 상세에는 있습니다 (DESIGN.md 규칙과 같음). 근거 스크린샷: [01-figma-dex.png](../evidence/01-figma-dex.png), `01-figma-dex-detail.png` (정리하며 삭제)

## 6. 규칙에 없어 이번에 정한 것 (확인 필요)

| # | 정한 것 | 이유 |
|---|---|---|
| G1 | 합곡 펼침 시 "합곡" 글자를 손 점 바로 아래에 놓음 (`--ex-label-x/y`) | C6(a) "이름을 함께 보여 줌"의 위치가 Figma에 없음 |
| G2 | 새 폴더·내용 없는 폴더는 "아직 저장한 정보가 없어요." 표시. 새 폴더 개수는 "0개", 이름 최대 20자 | 빈 폴더 화면이 Figma에 없음 (C3) |
| G3 | 두통·눈 피로·자주 찾는 정보 폴더는 카드에 Figma 개수(4·1·1개)를 그대로 보이지만, 안에 들어가면 내용 0개 | Figma에 내용이 없음 (C3). **카드 개수와 안쪽 개수가 다름** |
| G4 | 새로 만든 폴더는 새로고침하면 사라짐 | D6: 저장소 없음 |
| G5 | 좁은 화면(360)에서 홈 그림·빛 번짐은 390 기준 가운데 고정(양끝 잘림), 감각 탐색 몸 그림·태그는 같은 비율로 줄어듦, 감각 상세 큰 그림은 화면 폭에 맞춰 줄어듦 | D2 "배치만 줄임"의 구체적인 방법 |
| G6 | 없는 주소는 "찾는 화면이 없어요." + "홈으로" | Figma에 없음 |
| G7 | 영상 제목 "합곡 지압 추천 영상 1~4"는 화면 읽기 프로그램용 이름 | Figma 썸네일에 제목 글자가 없음 |

## 7. 알려진 한계

- **글꼴 없음:** MaruBuri·NanumHuman 파일이 없어 대체 글꼴로 보입니다. 글자 폭이 달라 줄바꿈이 Figma와 조금 다릅니다 (예: 홈 카드 설명).
- **영상 주소:** 실제 주소가 없어 모두 `https://www.youtube.com` (01 요청 Q9).
- **감각별 혈자리:** 어떤 감각을 골라도 같은 혈자리 3개가 나옵니다 (Figma에 답답함만 있음).
- **보관 상태:** 보관 버튼 눌림은 화면을 떠나면 사라지고, 보관함 폴더에 들어가지 않습니다.
- **Header Tone=Dark:** 감각 탐색 Header 위쪽이 Figma보다 밝게 보입니다. Header 컴포넌트 자체 배경(크림색 그라데이션)이라 이번 단계에서는 고치지 않았습니다. 04 검증에서 비교가 필요합니다.
- **SVG 안 색 값:** `public/images/` SVG에는 Figma가 내보낸 hex 색이 들어 있습니다. `src/`만 검사하는 check:tokens 대상이 아니며, 그림 파일이라 그대로 둡니다.
- **브라우저 탭 제목:** `index.html` 제목이 아직 "지압 앱 컴포넌트"입니다. 앱 이름이 정해지지 않아 그대로 둡니다.
- **빌드 결과물(`dist/`)은 브라우저로 열어 보지 않았습니다.** 개발 서버로만 확인했습니다.

## 8. 검사

| 검사 | 결과 |
|---|---|
| `npm run typecheck` | ✅ 통과 |
| `npm run check:tokens` | ✅ 54개 파일 통과 |
| `npm run build` | ✅ 성공 (JS 338KB, gzip 113KB) |
| 브라우저 콘솔 오류 | ✅ 없음 |

### 8-1. 브라우저 확인 (개발 서버, 2026-12-08)

| 확인 | 결과 | 근거 |
|---|---|---|
| 390 홈 | Figma와 배치 일치 | [03-app-home-390.jpg](../evidence/03-app-home-390.jpg) ↔ [01-figma-home.png](../evidence/01-figma-home.png) |
| 390 감각 탐색 접힘 / 합곡 펼침 | 일치. 펼치면 주소에 `point=합곡`, 선·점 바뀜, "합곡" 글자 | `03-app-explore-390.jpg` (정리하며 삭제), [03-app-explore-hapgok-390.jpg](../evidence/03-app-explore-hapgok-390.jpg), `03-app-explore-hapgok-scrolled-390.jpg` (정리하며 삭제) |
| 태그 "붓기" | 주소 `sense=붓기`, 큰 글자 바뀜 | 스크립트 확인 |
| 보관 버튼 | `aria-pressed` false → true | 스크립트 확인 |
| 족삼리·내협 | 이름 버튼 `disabled`, `aria-expanded` 없음 | 스크립트 확인 |
| 390 도감 목록 / 붓기 상세 | 일치 (붓기 "막히는 감각" 표시) | [03-app-dex-390.jpg](../evidence/03-app-dex-390.jpg), `03-app-dex-detail-swelling-390.jpg` (정리하며 삭제) |
| 390 보관함 / 시트 | 일치. 빈 이름 → "만들기" disabled, 입력칸 초점, "어깨 결림" 입력 후 Enter → 맨 뒤에 추가, 초점 "+"로 복귀 | `03-app-archive-390.jpg` (정리하며 삭제), [03-app-archive-sheet-390.jpg](../evidence/03-app-archive-sheet-390.jpg) |
| 390 폴더 상세 | Figma와 거의 같음. "영상" 걸러 보기 → 2개, 뒤로 → 보관함(새 폴더 유지) | [03-app-folder-detail-390.jpg](../evidence/03-app-folder-detail-390.jpg) ↔ [01-figma-folder-detail.png](../evidence/01-figma-folder-detail.png) |
| 360 | 가로 넘침 없음 (문서 폭 360). 처음에 감각 탐색 "붓기" 태그가 혈자리 목록에 가려서, 태그 위치를 비율로 바꿔 고침 | `03-app-home-360.jpg` (정리하며 삭제), [03-app-explore-360.jpg](../evidence/03-app-explore-360.jpg), `03-app-dex-detail-360.jpg` (정리하며 삭제) |
| PC (1024) | 390 화면 가운데, 양옆 Surface/Neutral/Primary | [03-app-home-pc.jpg](../evidence/03-app-home-pc.jpg) |
| 주소로 바로 들어온 상세에서 뒤로 | `#/dex/저림` → `#/dex` → `#/` (상위 화면으로) | 새 탭에서 스크립트 확인 |
| 알림 버튼 | `disabled` | 스크립트 확인 |
| 없는 주소 `#/nowhere` | "찾는 화면이 없어요." | 스크립트 확인 |

## 9. 승인 상태

- ✅ 03 생성 완료. 6절(G1~G7)은 사용자 확인이 필요합니다.
- 남은 요청: 글꼴 파일(woff2), 실제 영상 주소.
- GitHub 연결·업로드는 하지 않았습니다.
