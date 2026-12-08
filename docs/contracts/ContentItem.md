# Content Item 계약

폴더 안에 저장한 콘텐츠 한 줄입니다. 지압 방법(정사각 사진 + 설명)과 영상(세로 썸네일) 두 가지가 있습니다.

- **코드:** `src/components/ContentItem/ContentItem.tsx`, `ContentItem.module.css`
- **Figma:** Design system 페이지 › `Content Item` (Type=지압 방법 / 영상). 안에 `Button`이 노출되어 있음

## 1. 가져오기

```tsx
import { ContentItem, type ContentItemProps, type ContentItemType } from './components';
```

## 2. 속성

| Prop | 타입 (넣을 수 있는 값) | 기본값 | 필수 | 설명 |
|---|---|---|---|---|
| `type` | `'지압 방법' \| '영상'` | – | ✅ | 종류. 화면의 종류 라벨에도 이 글자가 그대로 나옴 |
| `title` | `string` | – | ✅ | 혈자리 이름 또는 영상 제목 |
| `description` | `string` | – | – | 지압 방법에만. 영상에 넣으면 타입 오류 |
| `thumbnailSrc` | `string` | – | – | 썸네일 이미지 |
| `button` | `ButtonProps` | `{ type: 'Alternative', label: '자세히 보기' }` | – | 안쪽 버튼 |

| 부분 | 토큰 |
|---|---|
| 줄 | 배경 `--surface-neutral-translucent`, 여백 `--space-padding-m`, 사이 `--space-gap-m`, 모서리 `--radius-card-default`, 그림자 `--shadow-card-default` |
| 지압 방법 썸네일 | `--size-content-thumbnail-width` 정사각, 모서리 `--radius-control-default` |
| 영상 썸네일 | `--size-content-thumbnail-width` × `--size-content-video-thumbnail-height`, 모서리 `--radius-card-default`, 그라데이션 `--surface-gradient-black-clear` → `--surface-neutral-inverse`(`--opacity-video-card-gradient`), 덮개 `--surface-overlay-dark`(`--opacity-video-card-dim`) |
| 종류 라벨 | `.text-body3`, `--foreground-brand-primary` |
| 제목 | `.text-h2`, `--foreground-neutral-primary` |
| 설명 | `.text-body3`, `--foreground-neutral-tertiary` |

## 3. Figma ↔ Prop 대응

| Figma 속성 | Figma 종류 | 코드 Prop | 일대일 |
|---|---|---|---|
| Type | Variant | `type` | ✅ |
| Title | Text | `title` | ✅ |
| Description | Text | `description` | ✅ |
| 자세히 보기 버튼 | Nested instance | `button` | ⚠️ |
| (이미지 채우기) | – | `thumbnailSrc` | ⚠️ |

### 일대일이 아닌 것과 이유

| 항목 | 다른 점 | 이유 |
|---|---|---|
| `button` | Figma에서는 Button 속성이 펼쳐져 보임. 코드는 객체 하나 | Card 계약과 같은 이유 |
| `thumbnailSrc` | Figma에서는 이미지 채우기를 바꿔 씀 | 코드에서는 주소를 받아야 함 |
| 영상 썸네일 | Figma는 사진 위 '어둡게' 레이어(12%). 코드는 `::after` 한 겹 | 같은 층 구조. Figma에서 변수 색에 불투명도를 얹으면 인스턴스에서 100%로 그려지는 문제가 있어 Figma도 별도 레이어로 바꿈 |

## 4. 제대로 쓰는지 확인하는 방법

**자동**
- `npm run typecheck` — 없는 종류, 영상에 `description`을 넣으면 오류
- `npm run check:tokens`

**사람이 점검**
- [ ] 영상의 버튼은 영상 원본으로, 지압 방법의 버튼은 감각 탐색의 해당 혈자리로 이어진다
- [ ] 같은 화면에 버튼 이름이 여러 번 나오면 `aria-label`로 구분했다

## 5. 정상 사용 예시

```tsx
<ContentItem
  type="지압 방법"
  title="족삼리"
  description="무릎 아래 오목한 곳을 천천히 눌러 주세요."
  thumbnailSrc={photo}
  button={{ onClick: () => openAcupoint('족삼리'), 'aria-label': '족삼리 자세히 보기' }}
/>
<ContentItem type="영상" title="소화를 돕는 족삼리 지압법" thumbnailSrc={thumb} button={{ onClick: openVideo }} />
```

## 6. 반례 — 시스템을 우회하는 사용

```tsx
// ❌ 종류 라벨을 따로 써서 type과 다르게 — 라벨은 type으로만 정함
<ContentItem type="영상" title="족삼리" /> {/* 실제로는 지압 방법 */}

// ❌ 영상에 설명을 넣으려고 description 사용 — Figma 영상 변형에 설명 칸이 없음 (타입 오류)
<ContentItem type="영상" title="…" description="…" />
```

## 7. 접근성 요구사항

### 키보드
- 줄 자체는 포커스를 받지 않고 안쪽 **버튼만** `Tab`으로 도달합니다.

### 포커스
- 버튼의 포커스 표시를 그대로 씁니다.

### 긴 텍스트
- 제목·설명은 줄바꿈되고 줄 높이가 늘어납니다. 버튼은 항상 오른쪽 아래에 붙습니다.

### 화면 읽기 프로그램
- `<article>`로 감싸 줄 단위로 이동할 수 있습니다. 썸네일은 장식이라 `aria-hidden`입니다.
