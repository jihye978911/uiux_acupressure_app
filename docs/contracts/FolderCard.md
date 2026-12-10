# Folder Card 계약

보관함의 폴더입니다. 초록 바탕에 종이 질감 사진이 얹혀 있고, 폴더 안 콘텐츠 썸네일 2칸, 폴더 이름, 개수를 보여 줍니다.

- **코드:** `src/components/FolderCard/FolderCard.tsx`, `FolderCard.module.css`
- **Figma:** Design system 페이지 › `Folder Card`

## 1. 가져오기

```tsx
import { FolderCard, type FolderCardProps } from './components';
```

## 2. 속성

| Prop | 타입 (넣을 수 있는 값) | 기본값 | 필수 | 설명 |
|---|---|---|---|---|
| `name` | `string` | – | ✅ | 폴더 이름 |
| `count` | `string` | – | ✅ | 예: "3개" (숫자와 '개'만) |
| `showThumbnail2` | `boolean` | `true` | – | false면 두 번째 칸이 사라지고 첫 칸이 넓어짐 |
| `thumbnail1Src` | `string` | – | – | 첫 번째 썸네일 |
| `thumbnail2Src` | `string` | – | – | 두 번째 썸네일. 없으면 빈 칸으로 남음 |
| `textureSrc` | `string` | `public/images/paper-texture.png` | – | 종이 질감 사진. 기본값을 쓰면 되고 보통 넣지 않음 |
| `href` | `string` | – | ✅ | 폴더 안 화면 주소 |

| 부분 | 토큰 |
|---|---|
| 카드 | 배경 `--surface-brand-folder`, 여백 `--space-padding-m`, 사이 `--space-gap-m`, 모서리 `--radius-card-default`, 그림자 `--shadow-card-default`, 너비 `--size-folder-card-width` |
| 종이 질감 | 불투명도 `--opacity-photo-texture`(45%), 크기 `--size-screen-photo-width` × `--size-screen-photo-height`, 위치 `--space-screen-photo-offset` |
| 썸네일 | 높이 `--size-folder-thumbnail-height`, 사이 `--space-gap-xs`, 모서리 `--radius-control-default`. 썸네일 줄과 정보는 너비 `--size-folder-content-width`(144)로 카드 가운데 |
| 이름 | `.text-h2`, `--foreground-neutral-inverse` |
| 개수 | `.text-body2`, `--foreground-neutral-inverse`, 불투명도 `--opacity-folder-count`, 오른쪽 정렬 |

## 3. Figma ↔ Prop 대응

| Figma 속성 | Figma 종류 | 코드 Prop | 일대일 |
|---|---|---|---|
| Name | Text | `name` | ✅ |
| Count | Text | `count` | ✅ |
| Show Thumbnail 2 | Boolean | `showThumbnail2` | ✅ |
| (이미지 채우기) | – | `thumbnail1Src`, `thumbnail2Src`, `textureSrc` | ⚠️ |
| (없음) | – | `href` | ⚠️ |

### 일대일이 아닌 것과 이유

| 항목 | 다른 점 | 이유 |
|---|---|---|
| 이미지 | Figma에서는 레이어의 이미지 채우기를 바꿔 씀 | 코드에서는 이미지 주소를 받아야 함 |
| 종이 질감 색 보정 | Figma는 사진에 노출·채도·색온도 보정을 걸어 둠 | CSS로 똑같이 만들 수 없어서, 보정이 적용된 사진을 Figma에서 내보내 `public/images/paper-texture.png`에 두고 기본값으로 씀 |
| `href` | Figma에 없음 | 폴더를 누르면 폴더 안 화면으로 가야 함 |

## 4. 제대로 쓰는지 확인하는 방법

**자동**
- `npm run typecheck` — `name`, `count`, `href`가 없으면 오류
- `npm run check:tokens`

**사람이 점검**
- [ ] 개수 표기가 모든 폴더에서 같은 형식이다 ("N개" — '콘텐츠' 같은 말을 붙이지 않음)
- [ ] 폴더 안 화면도 같은 초록(`--surface-brand-folder`)과 같은 종이 질감을 쓴다 (DESIGN.md)
- [ ] 폴더 2개씩 한 줄에 놓고 부모 간격을 `--space-gap-m`으로 줬다

## 5. 정상 사용 예시

```tsx
<div className={styles.folders}>
  <FolderCard name="소화 불편" count="3개" thumbnail1Src={a} thumbnail2Src={b} href="/archive/digest" />
  <FolderCard name="눈 피로" count="1개" thumbnail1Src={c} href="/archive/eyes" />
</div>
```

```css
.folders { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-gap-m); }
.folders > * { width: auto; }
```

## 6. 반례 — 시스템을 우회하는 사용

```tsx
// ❌ 폴더마다 바탕색을 다르게 — 폴더는 항상 Surface/Brand/Folder
<FolderCard style={{ background: 'tan' }} … />

// ❌ 종이 질감 대신 다른 사진을 넣음 — 폴더 안 화면과 결이 달라짐
<FolderCard textureSrc={randomPhoto} … />
```

## 7. 접근성 요구사항

### 키보드
- 카드 전체가 `<a href>`라서 `Tab`으로 도달하고 `Enter`로 폴더를 엽니다.

### 포커스
- 포커스를 받으면 `--border-brand-primary` 테두리가 보입니다.

### 긴 텍스트
- 폴더 이름은 줄바꿈되고 카드 높이가 늘어납니다.

### 화면 읽기 프로그램
- 썸네일은 장식이라 `aria-hidden`입니다. 링크는 "소화 불편 3개"로 읽힙니다.
- 초록 바탕 위 크림 글자의 대비는 약 3.9:1입니다. 사용자 결정으로 유지하며, 글자를 더 작게 만들지 않습니다.
