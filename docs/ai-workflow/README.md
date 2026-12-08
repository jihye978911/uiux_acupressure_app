# AI 작업 기록

Figma 페이지 "최종 결과물"(13개 모바일 화면)을 React 코드로 만드는 과정을 단계마다 기록합니다.

- **`prompts/`** — 사용자가 입력한 프롬프트 원문 (고치지 않음)
- **`reports/`** — 같은 번호의 결과, 근거, 미해결 사항, 승인 상태
- **`evidence/`** — 검증 근거 (Figma·앱 스크린샷, 검사 기록)

## 진행 상태

| 단계 | 상태 | 입력 원문 | 결과 보고 |
|---|---|---|---|
| 00 작업 공간 준비 | ✅ 완료 (폴더 정리 포함) | [prompts/00-setup.md](prompts/00-setup.md) | [reports/00-setup.md](reports/00-setup.md) |
| 01 조사 | 1차 ✅ 보고 · **2차 ⏳ 승인 대기** | [prompts/01-research.md](prompts/01-research.md) | [reports/01-research.md](reports/01-research.md) |
| 02 결정 | 1차 ✅ 승인 ("추천대로") · 2차(구현 계획) ⬜ 01 2차 승인 뒤 | [prompts/02-decision.md](prompts/02-decision.md) | [reports/02-decision.md](reports/02-decision.md) |
| 03 생성 | ✅ 13개 화면 완료, G1~G7 승인 | [prompts/03-generation.md](prompts/03-generation.md) | [reports/03-generation.md](reports/03-generation.md) |
| 04 검증 | ✅ V1~V4 수정·재확인 완료 · 남은 자료 대기 (아래) | [prompts/04-verification.md](prompts/04-verification.md) | [reports/04-verification.md](reports/04-verification.md) |
| GitHub 연결·업로드 | 🚫 금지 — 최종 검증이 끝나고 사용자가 지시할 때까지 | – | – |

## 작업 흐름

```
00 준비 ─▶ 01 조사 ─▶ 02 결정 ─(승인)─▶ 03 생성 ─▶ 04 검증 ─(확인)─▶ GitHub
```

| 단계 | 하는 일 | 고칠 수 있는 것 |
|---|---|---|
| 01 조사 | Figma·프로젝트 확인, 사실·추정·누락·위험 정리 | **문서만** |
| 02 결정 | 선택지·추천·근거, 수정 파일·순서·검증 기준 | **문서만** |
| 03 생성 | 승인된 결정대로 구현 | 코드, 문서 |
| 04 검증 | 아래 기준대로 확인하고 근거를 남김 | 검증에서 나온 수정, 문서 |

## 다음 단계

1. **사용자:** 01 2차 조사 확인·승인 → [reports/01-research.md](reports/01-research.md) "2차 조사" 절 (특히 4절 정리표와 위험 R3: Figma 프로토타입과 다른 동작 3가지)
2. **Claude:** 승인되면 02 2차(구현 계획)를 작성. 계획 승인 전에는 코드를 고치지 않음
3. **사용자:** 자료 보내기 — 글꼴 파일(MaruBuriOTF·NanumHuman OTF woff2), 실제 영상 주소, 앱 이름
4. 자료가 오면 반영 → 04 검증 기준 전체를 다시 확인 → 사용자 확인 뒤 GitHub

## 검증 기준

| # | 기준 | 확인 방법 | 현재 | 근거 |
|---|---|---|---|---|
| C1 | 타입 오류 0 | `npm run typecheck` | ✅ | [03-baseline-checks.txt](evidence/03-baseline-checks.txt), [04 보고](reports/04-verification.md) |
| C2 | 직접 넣은 색·크기 0 (토큰만) | `npm run check:tokens` | ✅ | 같음 |
| C3 | 빌드 성공 | `npm run build` | ✅ | 같음 |
| C4 | 390 화면 13개가 Figma와 같음 | Figma ↔ 앱 스크린샷 비교 | ✅ (글꼴 차이 제외) | 홈 [Figma](evidence/01-figma-home.png)·[앱](evidence/03-app-home-390.jpg) · 감각 탐색 [Figma](evidence/01-figma-explore-expanded.png)·[앱](evidence/03-app-explore-hapgok-390.jpg) · 도감 [Figma](evidence/01-figma-dex.png)·[앱](evidence/03-app-dex-390.jpg) · 보관함 [Figma](evidence/04-figma-archive.png)·[앱](evidence/04-app-full-archive-390.png) · 시트 [Figma](evidence/01-figma-archive-new-folder.png)·[앱](evidence/03-app-archive-sheet-390.jpg) · 폴더 [Figma](evidence/01-figma-folder-detail.png)·[앱](evidence/03-app-folder-detail-390.jpg) · [Header 비교](evidence/04-v4-header-compare.png) |
| C5 | 360에서 넘침·잘림 없음 | 360 스크린샷, 문서 폭 확인 | ✅ | [감각 탐색 360](evidence/03-app-explore-360.jpg) |
| C6 | PC에서 390 화면 가운데 | PC 폭 스크린샷 | ✅ | [홈 PC](evidence/03-app-home-pc.jpg) |
| C7 | 02 결정 D4 동작 (탭 이동, 뒤로가기, 태그, 혈자리, 시트, 걸러 보기, 영상 새 창) | 항목별 점검 | ✅ | [03 보고 8-1](reports/03-generation.md), [04 보고 7절](reports/04-verification.md) |
| C8 | 키보드로 모든 동작 가능, 시트가 열리면 뒤 화면 잠김 | Tab·Enter·Esc 점검 | ✅ | [04 보고 7절](reports/04-verification.md) |
| C9 | 빌드 결과물이 그대로 동작 | `dist/`를 띄워 확인 | ✅ | [04 보고 7절](reports/04-verification.md) |
| C10 | 글꼴 두 종이 글꼴 미설치 환경에서도 보임 | 글꼴 반영 뒤 스크린샷 | ⏳ 글꼴 파일 대기 | – |
| C11 | 영상이 실제 주소로 열림 | 링크 확인 | ⏳ 주소 대기 | – |

## 지키는 것

- 조사·결정 단계에서는 문서만 기록하고 구현 코드는 고치지 않습니다.
- 기존 기록은 지우지 않고 덧붙입니다. (2026-12-08 폴더 정리는 사용자 승인 예외 → [reports/00-setup.md](reports/00-setup.md))
- 비밀키·비밀번호·개인정보는 기록하지 않습니다.
- Figma는 읽기만 합니다.
- GitHub 연결·업로드는 최종 검증이 끝나고 사용자가 지시할 때까지 하지 않습니다.
