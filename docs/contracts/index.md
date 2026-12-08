# 디자인 시스템 목차

이 문서는 디자인 시스템 파일이 어디 있는지 알려 주는 목차입니다. 값과 속성은 각 파일에서 확인하세요.

## 디자인 규칙

- [DESIGN.md](../../DESIGN.md) — 토큰 값과 승인된 디자인 규칙을 담은 Google DESIGN.md 형식 문서

## 토큰

- [tokens/figma-variables.json](../../tokens/figma-variables.json) — Figma에서 내보낸 변수·텍스트 스타일·효과 스타일 원본
- [src/styles/tokens.css](../../src/styles/tokens.css) — 위 원본으로 자동 생성한 CSS Variables (직접 수정 금지)
- [src/styles/component-sizes.css](../../src/styles/component-sizes.css) — Figma 변수로 등록되지 않은 컴포넌트 고정 크기·불투명도 모음
- [scripts/build-tokens.mjs](../../scripts/build-tokens.mjs) — 원본 JSON을 tokens.css로 변환하는 스크립트
- [scripts/check-no-raw-values.mjs](../../scripts/check-no-raw-values.mjs) — 컴포넌트에 직접 넣은 색·크기 값과 Atomic 토큰 사용을 찾는 검사
- [scripts/build-sensation-svgs.mjs](../../scripts/build-sensation-svgs.mjs) — Figma에서 내보낸 감각 그림의 색을 토큰으로 바꾸는 스크립트
- [figma-exports/sensations/README.md](../../figma-exports/sensations/README.md) — 감각 그림을 Figma에서 내보내는 방법

## 컴포넌트 계약

- [README.md](./README.md) — 모든 컴포넌트에 공통인 규칙, 확인 방법, Figma 대응표 전체
- [Button.md](./Button.md) — 동작을 실행하는 버튼 · 코드 [Button.tsx](../../src/components/Button/Button.tsx)
- [Tag.md](./Tag.md) — 감각을 고르는 선택형 태그 · 코드 [Tag.tsx](../../src/components/Tag/Tag.tsx)
- [Card.md](./Card.md) — 홈 화면의 증상 카드 · 코드 [Card.tsx](../../src/components/Card/Card.tsx)
- [Legend.md](./Legend.md) — 강도 범례 박스와 범례 한 줄 · 코드 [Legend.tsx](../../src/components/Legend/Legend.tsx), [LegendItem.tsx](../../src/components/Legend/LegendItem.tsx)
- [VideoCard.md](./VideoCard.md) — 추천 영상 썸네일 · 코드 [VideoCard.tsx](../../src/components/VideoCard/VideoCard.tsx)
- [AcupointItem.md](./AcupointItem.md) — 혈자리 아코디언 · 코드 [AcupointItem.tsx](../../src/components/AcupointItem/AcupointItem.tsx)
- [Header.md](./Header.md) — 화면 맨 위 머리(제목·뒤로가기·알림·프로필) · 코드 [Header.tsx](../../src/components/Header/Header.tsx)
- [TabBar.md](./TabBar.md) — 하단 탭 바 · 코드 [TabBar.tsx](../../src/components/TabBar/TabBar.tsx)
- [SensationVisual.md](./SensationVisual.md) — 감각 그림 · 코드 [SensationVisual.tsx](../../src/components/SensationVisual/SensationVisual.tsx)
- [SensationCard.md](./SensationCard.md) — 감각 그림과 이름을 묶은 카드(도감·이번 주) · 코드 [SensationCard.tsx](../../src/components/SensationCard/SensationCard.tsx)
- [FolderCard.md](./FolderCard.md) — 보관함 폴더 · 코드 [FolderCard.tsx](../../src/components/FolderCard/FolderCard.tsx)
- [ContentItem.md](./ContentItem.md) — 폴더 안 저장한 콘텐츠 한 줄 · 코드 [ContentItem.tsx](../../src/components/ContentItem/ContentItem.tsx)

## 그 밖의 파일

- [src/components/index.ts](../../src/components/index.ts) — 컴포넌트를 가져오는 유일한 입구
- [src/icons](../../src/icons) — Figma 아이콘을 옮긴 SVG 컴포넌트 (Arrow Right, 보관함, 홈, 감각 탐색, 감각 도감, Plus)
- [README.md (프로젝트)](../../README.md) — 설치·실행 방법과 프로젝트 개요
