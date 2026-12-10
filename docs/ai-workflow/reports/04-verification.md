# 04 검증

- **입력:** [prompts/04-verification.md](../prompts/04-verification.md) — 03의 G1~G7 승인 + 04 시작
- **대상:** 03 생성 결과 ([reports/03-generation.md](./03-generation.md))
- **상태:** ⏳ 검증 보고 완료. 고칠 것 V1~V3은 사용자 확인 뒤 고침 (CLAUDE.md: 확인 전 UI 코드 안 씀). 브라우저 확인 일부는 하지 못함 (4절)

## 1. DESIGN.md 규칙 대조

| 규칙 | 결과 | 근거 |
|---|---|---|
| Semantic 토큰만, hex·임의 px·Atomic 직접 사용 금지 | ✅ | `npm run check:tokens` 54개 파일 통과. 화면 좌표는 `component-sizes.css`에 모음 (C8) |
| 헤더: 모든 화면, 홈 Type=Home, 나머지 Sub + 뒤로가기 | ✅ | 6개 화면 파일 모두 확인 |
| 헤더 Tone=Dark: 감각 탐색, 폴더 상세 | ✅ | `Explore.tsx`, `FolderDetail.tsx` |
| 탭 바: 홈과 두 단계 이상 화면만 (감각 탐색·도감 목록·보관함에는 없음) | ✅ | 홈·감각 상세·폴더 상세만 `tab` 있음. Figma 레이어 목록으로도 확인 (도감 목록 프레임에 Tab Bar 없음) |
| 탭 바 현재 위치만 초록 칸 | ✅ | 각 화면이 자기 탭을 `active`로 넘김. 스크린샷 확인 |
| "선택됨"은 Tag로 | ✅ | 감각 탭 태그, 폴더 걸러 보기 태그 모두 `Tag state="Selected"` |
| 비활성은 실제로 막음 | ✅ | 시트 "만들기"(Button Disabled → `disabled`), 알림·프로필(`disabled`), 족삼리·내협 이름 버튼(`disabled`) |
| 강도 색은 감각 탐색에서만, 항상 글자와 함께 | ✅ | 홈에 강도 색 없음. 감각 탐색은 범례(약함·보통·심함) 함께 표시. 합곡 강조 주황은 "합곡" 글자 함께 (C6) |
| 접힌 혈자리 갈색 덮개 유지 | ✅ | AcupointItem 그대로 사용 |
| Card 버튼 기본값 Alternative "지압 방법" | ✅ | 홈 카드 |
| `className`·`style`은 배치에만 | ⚠️ 거의 지킴 | 넘긴 클래스는 위치·여백·폭·flex뿐. 예외 2개: 감각 상세 `.visual svg`(좁은 화면에서 그림 크기 줄이기 — 크기만 바꿈, 컴포넌트 안쪽 요소를 건드림), 폴더 상세 `cursor: pointer`(색 아님). → V5 |

## 2. Figma 대조 (13개 화면)

Figma 화면 목록은 `use_figma`(읽기 전용)로 확인: 홈 49:781, 감각 탐색 49:816·117:286, 도감 목록 119:2204, 상세 113:1201·1252·1292·1336·1411·1521, 보관함 113:2248, 새 폴더 123:4336, 폴더 상세 113:2729.

| 화면 | 결과 | 근거 |
|---|---|---|
| S1 홈 | ✅ 일치 (글꼴 차이 제외) | [03-app-home-390.jpg](../evidence/03-app-home-390.jpg) ↔ [01-figma-home.png](../evidence/01-figma-home.png) |
| S2 감각 탐색 | ✅ 일치. ⚠️ Header 위쪽이 Figma보다 밝음 (V4) | `03-app-explore-390.jpg` (정리하며 삭제) ↔ `01-figma-explore.png` (정리하며 삭제) |
| S3 합곡 펼침 | ✅ 일치 + "합곡" 글자 (G1) | [03-app-explore-hapgok-390.jpg](../evidence/03-app-explore-hapgok-390.jpg) ↔ [01-figma-explore-expanded.png](../evidence/01-figma-explore-expanded.png) |
| S4 도감 목록 | ✅ 배치 일치. 카드 높이가 줄마다 조금 다름 (설명 줄 수 차이, 글꼴 영향) | [03-app-dex-390.jpg](../evidence/03-app-dex-390.jpg) ↔ [01-figma-dex.png](../evidence/01-figma-dex.png) |
| S5~S10 감각 상세 6개 | ✅ 같은 틀. 답답함·붓기는 앱 스크린샷으로 대조, 나머지 4개는 Figma만 새로 받아 문구·구성 대조 (앱 스크린샷은 4절 사유로 못 찍음) | `01-figma-dex-detail.png` (정리하며 삭제), [04-figma-dex-detail-*.png](../evidence/), `03-app-dex-detail-swelling-390.jpg` (정리하며 삭제) |
| S11 보관함 | ⚠️ 배치 일치. **이번 주 카드의 감각 그림이 Figma(90)보다 크게(129) 그려지고 카드에 잘림** (V1). 이번 주 감각이 답답함·붓기·압박감인 것은 Figma 보관함 화면과 같음 (C1 확인) | `03-app-archive-390.jpg` (정리하며 삭제) ↔ [04-figma-archive.png](../evidence/04-figma-archive.png) |
| S12 새 폴더 시트 | ✅ 일치 | [03-app-archive-sheet-390.jpg](../evidence/03-app-archive-sheet-390.jpg) ↔ [01-figma-archive-new-folder.png](../evidence/01-figma-archive-new-folder.png) |
| S13 폴더 상세 | ✅ 거의 같음 | [03-app-folder-detail-390.jpg](../evidence/03-app-folder-detail-390.jpg) ↔ [01-figma-folder-detail.png](../evidence/01-figma-folder-detail.png) |

## 3. 발견한 문제

| # | 종류 | 내용 | 원인 | 고치는 방법 (제안) |
|---|---|---|---|---|
| **V1** | 화면 결함 (기존 컴포넌트) | 보관함 이번 주 카드 그림이 90이 아니라 129로 그려져 잘림 | `SensationCard`의 `.weeklyVisual`(크기 90)보다 `SensationVisual`의 `.visual[data-size='Small']`(크기 129)이 CSS 우선순위가 높음 | `SensationCard.module.css`에서 선택자를 `.card[data-type='이번 주'] .weeklyVisual`로 올려 90이 이기게 함. 계약 문서 확인 |
| **V2** | 접근성 결함 (03에서 생김) | 감각 탐색의 큰 세로 글자(고른 감각)를 화면 읽기 프로그램이 못 읽을 수 있음 | `<p aria-label>` 안 글자를 모두 `aria-hidden`으로 숨김. 일반 `<p>`에는 `aria-label`이 잘 적용되지 않음 | 화면에는 안 보이는 "선택한 감각: 답답함" 글자를 따로 넣고, 세로 글자는 `aria-hidden` 유지 |
| **V3** | 접근성 결함 (03에서 생김) | 새 폴더 시트가 열려 있어도 Tab 키로 뒤 화면 버튼까지 이동함 | `aria-modal`만 있고 뒤 화면을 막지 않음 | 시트가 열린 동안 뒤 화면에 `inert`를 걸거나, Tab 이동을 시트 안에서만 돌게 함 |
| V4 | Figma 차이 (기존 컴포넌트) | 감각 탐색 Header(Tone=Dark) 위쪽 바탕이 Figma보다 밝음 | Header 바탕이 Tone과 상관없이 크림색 그라데이션 | Figma Header Tone=Dark 바탕 값을 확인한 뒤 Header 수정. **Figma 값 확인 필요** |
| V5 | 규칙 경계 | 감각 상세에서 좁은 화면용으로 그림 안쪽 `svg` 크기를 바꿈 | SensationVisual Large가 고정 크기(346·350)라 360 화면에서 넘침 | 그대로 둠(크기만 바꿈) 또는 SensationVisual에 "폭에 맞춤" 옵션 추가 |
| V6 | 마무리 | 브라우저 탭 제목이 "지압 앱 컴포넌트"(예전 미리보기 이름) | `index.html` 그대로 | 앱 이름을 정하면 바꿈 |

## 4. 하지 못한 확인 (정직하게 남김)

검증 중 앱의 영상 링크로 열린 YouTube 창이 브라우저 창에 남아 있는 동안 브라우저 도구가 막혔습니다. 사용자에게 두 번 닫아 달라고 했지만 도구에는 계속 열린 창으로 보여서, 아래 확인은 하지 못했습니다.

- 빌드 결과물(`dist/`)을 브라우저로 열어 보기 → 대신 파일로 확인: `dist/index.html`이 `./assets/` 상대 주소를 쓰고, `dist/images/`에 이미지가 모두 들어 있음 (33개 파일). 이미지 주소는 실행 중 페이지 위치 기준으로 만들어지므로 하위 폴더에 올려도 깨지지 않게 짜여 있음. **실제 화면 확인은 아직**
- 키보드만으로 전체 화면 돌기 (Tab 순서, 초점 표시) → 코드상 모든 동작은 `button`·`a`라 키보드로 닿음. V3은 코드 읽기로 찾음
- 감각 상세 4개(욱신거림·찌릿함·압박감·저림)의 앱 스크린샷
- V1을 브라우저에서 측정 → 코드로 원인 확인, 03 스크린샷에서 그림이 Figma보다 큰 것을 눈으로 확인

참고: 영상 링크가 새 창으로 열린 것은 D4("영상은 새 창") 동작이 맞게 된다는 뜻이기도 합니다.

## 5. 검사

| 검사 | 결과 |
|---|---|
| `npm run typecheck` | ✅ (03 마지막 실행, 이후 코드 변경 없음) |
| `npm run check:tokens` | ✅ 54개 파일 |
| `npm run build` | ✅ |

## 6. 승인 상태

- ⏳ V1~V3 수정 여부 확인 대기. V4는 Figma Header Tone=Dark 값 확인이 먼저 필요합니다.
- 4절 확인은 YouTube 창이 닫힌 뒤 다시 할 수 있습니다.
- GitHub 연결·업로드는 하지 않았습니다.

---

## 7. V1~V3 수정과 재확인 (2026-12-08 추가, 사용자 승인 "Yes, fix V1–V3")

### 7-1. 고친 것

| # | 파일 | 바꾼 것 |
|---|---|---|
| V1 | `src/components/SensationCard/SensationCard.module.css` | `.weeklyVisual` → `.card[data-type='이번 주'] .weeklyVisual`. 이번 주 카드 그림이 90으로 그려짐. 계약 문서의 크기(90)와 같아져서 계약 문서는 그대로 |
| V2 | `src/app/screens/Explore.tsx`, `src/styles/base.css` | 세로 글자는 통째로 `aria-hidden`, 대신 안 보이는 "선택한 감각: ○○" 글자(`.sr-only`, `aria-live="polite"`)를 둠. `.sr-only`는 px 없이 `clip-path: inset(50%)`로 숨김 |
| V3 | `src/app/screens/Archive.tsx`, `Archive.module.css`, `src/app/Screen.module.css` | 시트를 앱 바깥(`body`)에 그리고, 열린 동안 앱 전체(`#root`)에 `inert`. 닫히면 잠금이 풀린 뒤 "+"로 초점 복귀. 시트 폭은 `min(100vw, 390)`을 직접 씀 (쓰지 않게 된 `--frame-width` 삭제) |

### 7-2. 재확인 방법

앱 안 브라우저 창은 YouTube 창이 계속 열린 것으로 남아 막혀 있어서(사용자가 닫았지만 도구에서는 계속 보임, 미리보기 서버를 다시 켜도 같음), **이 PC의 Edge를 화면 없이(headless) 띄워 스크립트로 조작**해 확인했습니다. 스크립트는 작업용 임시 폴더에 두었고 프로젝트에는 넣지 않았습니다. 같은 390×844 크기입니다.

### 7-3. 결과

| 확인 | 결과 |
|---|---|
| V1 이번 주 카드 그림 크기 | ✅ 답답함·붓기·압박감 모두 90×90 (전: 129) → [04-app-full-archive-390.png](../evidence/04-app-full-archive-390.png) ↔ [04-figma-archive.png](../evidence/04-figma-archive.png) |
| V2 고른 감각 읽기 | ✅ 숨은 글자 "선택한 감각: 답답함", 태그 "붓기" 누르면 "선택한 감각: 붓기"로 바뀜. 세로 글자는 `aria-hidden` |
| V3 시트 키보드 | ✅ "+"에 초점 두고 Enter → 시트 열림, 입력칸에 초점, `#root`에 `inert`. Tab 8번: 입력칸 → 취소 → (만들기는 비활성이라 건너뜀) → 브라우저 주소창 → 입력칸… **뒤 화면으로 가지 않음**. Shift+Tab도 같음. Esc → 닫힘, 잠금 풀림, 초점 "+"로 복귀 → `04-app-full-archive-sheet-390.png` (정리하며 삭제) |
| 키보드만으로 홈 돌기 (4절에서 못 한 것) | ✅ Tab 순서: 통증 해결책 알아보기 → 카드 버튼 3개 → 탭 4개. 알림·프로필은 비활성이라 건너뜀. 모두 초점 테두리 보임. 버튼에서 Enter → `#/explore?sense=답답함` |
| 감각 상세 4개 앱 스크린샷 (4절에서 못 한 것) | ✅ Figma와 같은 틀 → `04-app-full-dex-detail-throbbing-390.png` (정리하며 삭제), `04-app-full-dex-detail-tingling-390.png` (정리하며 삭제), `04-app-full-dex-detail-pressure-390.png` (정리하며 삭제), `04-app-full-dex-detail-numbness-390.png` (정리하며 삭제) |
| 빌드 결과물 브라우저 확인 (4절에서 못 한 것) | ✅ `vite preview`로 `dist/`를 띄워 홈·합곡 펼침·보관함·폴더 상세 확인. `<img>` 깨짐 0개, CSS 배경 사진(혈자리·영상·종이 질감) 모두 응답 200 → `04-app-built-home-390.png` (정리하며 삭제), `04-app-built-explore-hapgok-390.png` (정리하며 삭제), `04-app-built-archive-390.png` (정리하며 삭제), `04-app-built-folder-390.png` (정리하며 삭제) |
| typecheck / check:tokens / build | ✅ / ✅ 54개 파일 / ✅ |

참고: 스크립트 출력에서 이번 주 카드 링크의 글자를 읽을 때 그림 SVG 안 글자가 섞여 나왔지만, 이는 스크립트가 `textContent`를 읽어서이고 화면 읽기 프로그램이 읽는 이름은 그림의 `aria-label`("답답함 감각 그림")과 카드 글자입니다. 별도 문제로 보지 않았습니다.

### 7-4. 남은 것

- V4 감각 탐색 Header(Tone=Dark) 바탕: Figma 값 확인 후 결정
- V5 감각 상세 그림 크기 조절 방식: 그대로 둠 (승인 시 유지)
- V6 브라우저 탭 제목: 앱 이름 정해지면
- 글꼴 파일, 실제 영상 주소: 사용자 제공 대기
- 앱 안 브라우저 창의 YouTube 창: 도구에서 계속 열린 것으로 보임

### 7-5. 승인 상태

- ✅ V1~V3 수정·재확인 완료. 4절의 못 한 확인도 모두 마침.
- GitHub 연결·업로드는 하지 않았습니다.
---

## 8. V4 확인·수정 (2026-12-08 추가, 사용자 승인 "Yes, check V4")

### 8-1. Figma에서 확인한 값 (읽기 전용)

Header 컴포넌트 세트의 Background 사각형 채우기 (`use_figma`, `get_design_context`):

| 변형 | Figma 그라데이션 | 색 변수 |
|---|---|---|
| Type=Home·Sub, Tone=Light (182:1361, 182:1362) | 아래 → 위: 0% 투명 → **50%부터 위로 크림색** | Surface/Gradient/WhiteClear → Surface/Neutral/Secondary |
| Type=Sub, Tone=Dark (182:1363) | 아래 → 위: **21.739%까지 투명** → 100%(맨 위) 크림색 | 같음 |

### 8-2. 원인

기존 Header CSS는 두 Tone 모두 "맨 위 크림색 → 50%에서 투명"이었습니다. 방향과 위치가 Figma와 반대였고, Dark 변형의 위치(21.739%)는 반영되지 않았습니다. 그래서 감각 탐색·폴더 상세 Header 아래쪽이 Figma보다 덜 덮이고, 위쪽은 밝기 차이가 나 보였습니다. Light 화면도 같은 방향 오류가 있었지만 밝은 바탕이라 눈에 덜 띄었습니다.

### 8-3. 고친 것

| 파일 | 바꾼 것 |
|---|---|
| `src/components/Header/Header.module.css` | Light: `linear-gradient(to top, WhiteClear, Neutral/Secondary 50%)`. Dark: `linear-gradient(to top, WhiteClear var(--header-dark-gradient-start), Neutral/Secondary)` |
| `src/styles/component-sizes.css` | `--header-dark-gradient-start: 21.739%` 추가 (Figma 20/92) |

Header 계약 문서는 바탕 그라데이션 값을 적어 두지 않아 고칠 곳이 없습니다.

### 8-4. 확인

| 확인 | 결과 |
|---|---|
| 헤드리스 Edge 390×844: 홈·감각 탐색·폴더 상세·도감 목록 Header 위 130px을 Figma와 위아래로 비교 | ✅ 네 화면 모두 Figma와 같은 밝기·방향 → [04-v4-header-compare.png](../evidence/04-v4-header-compare.png) (윗줄 Figma, 아랫줄 앱) |
| typecheck / check:tokens / build | ✅ / ✅ / ✅ |

V4 완료. 남은 것: 글꼴 파일, 실제 영상 주소, 탭 제목(V6).
---

## 9. GitHub Pages 링크가 안 나오는 문제 (2026-12-08 추가)

사용자가 직접 저장소를 만들어 올렸고, Pages 설정 화면에 사이트 링크가 나오지 않는다고 함. Claude는 저장소에 아무것도 올리지 않았고, 공개 페이지만 읽어서 확인함.

### 9-1. 확인한 사실

| 확인 | 결과 |
|---|---|
| Pages 주소 `jihye978911.github.io/uiux_acupressure_app/` | 404 |
| Actions | GitHub 기본 `pages build and deployment` 3번 실행, **3번 모두 실패** |
| 저장소에 올라간 `index.html` | `<script src="/src/main.tsx">` — 빌드 전 원본 |
| `dist/` (빌드 결과물) | 저장소에 없음 (`.gitignore`로 제외) |

### 9-2. 원인

1. Pages가 "브랜치에서 바로 배포" 방식이라, 빌드하지 않은 원본 파일을 그대로 올리려 함. 브라우저는 `.tsx`를 실행할 수 없어서 성공했더라도 빈 화면이 됨.
2. 기본 배포는 Jekyll로 Markdown까지 처리하는데, 계약 문서 예시 코드의 `{{ }}`(JSX 스타일 객체)를 Jekyll 문법으로 읽어 실패했을 가능성이 큼 (추정 — 실패 로그는 로그인해야 볼 수 있음).
3. 배포가 한 번도 성공하지 않아서 설정 화면에 "Your site is live at …" 링크가 생기지 않음.

### 9-3. 조치 (로컬에만)

- `.github/workflows/deploy.yml` 추가: `main`에 올리면 Node 22로 `npm ci` → `npm run build` → `dist/`를 Pages로 배포.
- 깨끗한 폴더에서 Actions와 같은 순서(`npm ci`, `npm run build`)로 돌려 봄: ✅ 성공, `dist/index.html`이 `./assets/` 상대 주소, 이미지 30개 포함. `vite.config.ts`의 `base: './'`라 `/uiux_acupressure_app/` 하위 주소에서도 동작.

### 9-4. 사용자가 할 일

1. 저장소 **Settings → Pages → Build and deployment → Source**를 "Deploy from a branch"에서 **"GitHub Actions"** 로 바꾸기
2. 이 폴더의 `.github/workflows/deploy.yml`을 저장소에 올리기 (`.github` 폴더째로)
3. Actions 탭에서 "Deploy to GitHub Pages"가 초록색이 되면 Pages 설정 화면에 링크가 생김 → `https://jihye978911.github.io/uiux_acupressure_app/`

### 9-5. 미해결

- 실제 배포 성공은 사용자가 올린 뒤 확인해야 함. → 2026-12-10 배포된 사이트가 열리는 것 확인

---

## 10. 배포 사이트 ↔ Figma 비교와 수정 (2026-12-10 추가, 사용자 승인)

배포된 사이트를 390 화면에서 재서 Figma와 비교함. 사용자가 고르라고 한 항목만 고침.

| # | 내용 | 원인 | 고친 것 | 확인 (390) |
|---|---|---|---|---|
| 2 | 알림 종이 동그라미 가운데가 아님 (오른쪽·아래로 3px), 초록 점도 2px 밀림 | 위치 값이 테두리(2px) 안쪽부터 계산됨 | `Header.module.css` 가운데 정렬, 종 16.4×20.5, 점 right 7·top 8 | 종 중심 차이 0, 점 (19,10) = Figma |
| 3 | Figma 렌더에서 점이 흰색 | Figma 쪽 표시 문제 (사용자: 초록이 맞음) | 코드 변경 없음 | 초록 |
| 5 | 홈 감각 그림이 오른쪽 16·아래 21 밀림 | 흐림 여백 포함 409×388 SVG를 기준으로 가운데 정렬 | `Home.module.css` Figma 상자(30.5,124)에서 SVG 여백(56.35, 22)만큼 당김 | 동심원 중심 (194.5, 288) = Figma, 360 화면에서도 가운데 |
| 6 | 보관함 여백 16(Figma 22), 카드 폭·세로 간격 다름 | 화면 배치 값 | `Archive.module.css` 좌우 16+6, 간격 8·2, 폴더 칸 최대 168 가운데 | 제목·카드·폴더 위치 모두 Figma와 같음 |
| 7 | 썸네일 1개 폴더에서 사진이 카드 폭으로 늘어남 | 둘째 칸을 없앰 | `Archive.tsx` 둘째 칸 유지(빈 칸), `FolderCard.module.css` 내용 너비 144 | 썸네일 70×64 |
| 9 | 홈 작은 빛 번짐이 옅음 | 레이어 순서가 Figma와 반대 + 내보낸 흐림 값이 브라우저에서 더 퍼짐 | 순서를 Figma대로, `glow-*.svg` 흐림 0.85배 | 19곳 픽셀 평균 차이 1.1 |

- 남은 것: 4 글꼴 파일(사용자 제공 대기), 8 글꼴 뒤 작은 위치 차이, 10 브라우저 탭 제목(나중에)
- typecheck / check:tokens / build: ✅ / ✅ 54개 파일 / ✅