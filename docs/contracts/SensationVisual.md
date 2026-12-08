# Sensation Visual 계약

감각을 선과 흐린 레이어로 그린 그림입니다. 감각 6가지와 크기 3가지(작게, 크게, 홈)가 있습니다.

- **코드:** `src/components/SensationVisual/SensationVisual.tsx`, `SensationVisual.module.css`
- **그림 파일:** `figma-exports/sensations/`(Figma에서 내보낸 원본) → `npm run sensations` → `src/assets/sensations/`(색을 토큰으로 바꾼 파일)
- **Figma:** Design system 페이지 › `Sensation Visual` (Sensation 6 × Size Small·Large, 그리고 답답함 Home)

## 1. 가져오기

```tsx
import { SensationVisual, type SensationName, type SensationSize } from './components';
```

## 2. 속성

| Prop | 타입 (넣을 수 있는 값) | 기본값 | 필수 | 설명 |
|---|---|---|---|---|
| `sensation` | `'답답함' \| '욱신거림' \| '찌릿함' \| '압박감' \| '저림' \| '붓기'` | – | ✅ | 감각 |
| `size` | `'Small' \| 'Large' \| 'Home'` | `'Small'` | – | `Home`은 `sensation="답답함"`일 때만 쓸 수 있음(타입으로 막음) |
| 그 밖의 `<span>` 속성 | `className`, `aria-label` 등 | – | – | `aria-label` 기본값은 "{감각} 감각 그림" |

| 크기 | 화면 크기 | 쓰는 곳 |
|---|---|---|
| Small | `--size-sensation-small` (129) | 감각 도감 목록 카드, 보관함 이번 주 카드(카드가 `--size-sensation-weekly` 90으로 줄여 씀) |
| Large | 그림 원래 크기 (답답함 346, 나머지 350) | 감각 상세 |
| Home | 그림 원래 크기 (흐림 포함 409×388, Figma 프레임 328×328) | 홈 |

| 부분 | 토큰 |
|---|---|
| 선 | `--border-neutral-inverse` |
| 채운 원·점 | `--surface-neutral-secondary` |
| 흐린 받침 레이어 | `--surface-brand-tertiary`, `--surface-brand-secondary` |

## 3. Figma ↔ Prop 대응

| Figma 속성 | Figma 종류 | 코드 Prop | 일대일 |
|---|---|---|---|
| Sensation | Variant | `sensation` | ✅ |
| Size | Variant | `size` | ✅ |

### 일대일이 아닌 것과 이유

| 항목 | 다른 점 | 이유 |
|---|---|---|
| Small 그림 | Figma는 Small 변형을 따로 가지고 있음. 코드는 Large 그림 파일 하나에서 보이는 범위(viewBox)만 바꿔 씀 | Small은 Large를 같은 비율로 줄인 그림이라(선 두께·흐림 포함) 결과가 같음. 그림 파일을 하나만 관리하면 둘이 어긋날 일이 없음 |
| 그림 색 | Figma 그림에는 Semantic 변수가 연결되어 있고, 내보낸 SVG에는 헥사 값이 들어감 | `npm run sensations`가 헥사 값을 같은 값의 Semantic 토큰(CSS 변수)으로 바꿈. 맞는 토큰이 없으면 실패하고 알려 줌 |

## 4. 제대로 쓰는지 확인하는 방법

**자동**
- `npm run typecheck` — 없는 감각 이름, `size="Home"`에 답답함이 아닌 감각을 넣으면 오류
- `npm run sensations` — 토큰으로 바꾸지 못한 색이 있으면 실패
- `npm run check:tokens`

**사람이 점검**
- [ ] `figma-exports/sensations/`에 7개 파일이 모두 있다 (빠지면 그 자리에 빈 상자가 보임)
- [ ] Figma에서 그림을 고쳤으면 다시 내보내고 `npm run sensations`를 실행했다
- [ ] 그림 크기를 `transform: scale`로 키우거나 줄이지 않았다 (크기는 `size`로 고름)

## 5. 정상 사용 예시

```tsx
<SensationVisual sensation="저림" />                 // 목록 카드
<SensationVisual sensation="저림" size="Large" />    // 감각 상세
<SensationVisual sensation="답답함" size="Home" />   // 홈
```

## 6. 반례 — 시스템을 우회하는 사용

```tsx
// ❌ 큰 그림이 필요해서 Small을 늘림 — 선과 흐림이 Figma Large와 달라짐
<SensationVisual sensation="저림" style={{ width: 350, height: 350 }} />
// ✅
<SensationVisual sensation="저림" size="Large" />

// ❌ 홈 크기를 다른 감각에 씀 — Figma에 없는 그림 (타입 오류)
<SensationVisual sensation="저림" size="Home" />

// ❌ SVG를 <img>로 직접 넣음 — 색 토큰이 적용되지 않음
<img src="/sensations/저림.svg" />
```

## 7. 접근성 요구사항

### 키보드
- 그림은 누를 수 없어 `Tab` 순서에 들어가지 않습니다. 누르는 동작은 감싸는 카드가 맡습니다.

### 포커스
- 해당 없음.

### 긴 텍스트
- 글자가 없습니다.

### 화면 읽기 프로그램
- `role="img"`와 `aria-label`("답답함 감각 그림")이 붙습니다. 옆에 같은 감각 이름이 이미 글자로 있으면 `aria-hidden`을 넣어 두 번 읽히지 않게 합니다.
