# Legend · Legend Item 계약

감각 탐색 화면의 강도 범례입니다. `Legend Item`은 점 + 글자 한 줄, `Legend`는 약함·보통·심함 3줄을 담은 박스입니다.
**보여 주기만 하는 요소**이고 누를 수 없습니다.

- **코드:** `src/components/Legend/LegendItem.tsx`, `Legend.tsx`, `Legend.module.css`
- **Figma:** Design system 페이지 › `Legend Item` (Level 베리언트 3개), `Legend`

## 1. 가져오기

```tsx
import { Legend, LegendItem, type LegendItemProps, type LegendLevel } from './components';
```

## 2. 속성

### LegendItem

| Prop | 타입 (넣을 수 있는 값) | 기본값 | 필수 | 설명 |
|---|---|---|---|---|
| `level` | `'Low'` · `'Medium'` · `'High'` | `'Low'` | – | 점 색 |
| `label` | `string` | `'약함'` | – | 글자 |
| 그 밖의 `<div>` 속성 | `role`, `id`, `className` 등 | – | – | |

| level | 점 색 |
|---|---|
| Low | `--surface-intensity-low` |
| Medium | `--surface-intensity-medium` |
| High | `--surface-intensity-high` |

공통: 점 크기 `--size-dot`, 점–글자 간격 `--space-gap-s`, 글자 `.text-body3` · `--foreground-neutral-secondary`.

### Legend

| Prop | 타입 | 설명 |
|---|---|---|
| `<div>` 속성 | `id`, `className`, `aria-*` 등 | 내용은 고정(약함·보통·심함) |

박스: 배경 `--surface-neutral-translucent`, 여백 `--space-padding-m`, 줄 간격 `--space-gap-m`, 모서리 `--radius-card-default`, 그림자 `--shadow-card-default`.

## 3. Figma ↔ Prop 대응

| 컴포넌트 | Figma 속성 | 코드 Prop | 일대일 |
|---|---|---|---|
| Legend Item | Level (Low / Medium / High) | `level` | ✅ |
| Legend Item | Label | `label` | ✅ |
| Legend | (없음) | (없음) | ✅ |

### 일대일이 아닌 것과 이유

속성은 모두 일대일입니다. 코드에서 추가한 것만 있습니다.

| 추가된 것 | 이유 |
|---|---|
| `Legend`에 `role="list"`, 각 줄에 `role="listitem"` | 화면 읽기 프로그램이 "목록, 3개 항목"으로 읽어 범례임을 알 수 있게 |
| 점에 `aria-hidden="true"` | 색 점은 장식. 뜻은 글자(약함·보통·심함)가 전달 |

`Legend`의 문구(약함·보통·심함)는 Figma에서 인스턴스 덮어쓰기로 넣은 값이라 코드에서도 고정했습니다. 단계가 바뀌면 Figma와 이 문서를 같이 고칩니다.

## 4. 제대로 쓰는지 확인하는 방법

**자동**
- `npm run typecheck` — `level="Max"`처럼 없는 값은 오류
- `npm run check:tokens`

**사람이 점검**
- [ ] 범례의 색과 실제 화면(몸 위 강도 표시)의 색이 같은 토큰(`--surface-intensity-*`)이다
- [ ] `level`과 `label`의 뜻이 맞다 (Low=약함, Medium=보통, High=심함)
- [ ] 범례를 누를 수 있는 것처럼 만들지 않았다

## 5. 정상 사용 예시

```tsx
// 기본 범례 박스
<Legend className={styles.legend} />

// 범례 한 줄만 따로 (예: 선택한 강도 표시)
<LegendItem level="Medium" label="보통" />
```

```css
.legend { position: absolute; top: var(--space-padding-l); right: var(--space-padding-l); }
```

## 6. 반례 — 시스템을 우회하는 사용

```tsx
// ❌ 단계를 뒤섞음 — 색과 뜻이 안 맞음
<LegendItem level="High" label="약함" />

// ❌ 새 강도 색을 직접 넣음
<LegendItem label="매우 심함" style={{ '--surface-intensity-low': '#8B0000' } as React.CSSProperties} />
// ✅ 단계가 늘면 Figma에 Semantic 토큰과 베리언트를 먼저 추가

// ❌ 범례를 필터 버튼으로 사용 — 누를 수 없는 요소
<LegendItem level="Low" label="약함" onClick={filterLow} />
// ✅ 고르는 기능이면 Tag를 쓴다

// ❌ Legend Item을 role 없이 나열 — 목록으로 읽히지 않음
<div>{levels.map((l) => <LegendItem key={l} level={l} />)}</div>
// ✅ <Legend /> 를 쓰거나 role="list" / role="listitem"을 붙인다
```

## 7. 접근성 요구사항

### 키보드 · 포커스
- 누를 수 없으므로 `Tab` 순서에 들어가지 않습니다. 포커스 표시도 없습니다.
- `onClick`을 걸지 않습니다. 걸면 마우스로만 동작하는 요소가 됩니다.

### 색에만 의존하지 않기
- 강도는 **글자(약함·보통·심함)로도** 전달됩니다. 몸 위의 강도 표시도 색만 쓰지 말고 글자나 모양으로 구분할 수 있게 하세요.

### 긴 텍스트
- **현재 동작:** 글자는 줄바꿈하지 않습니다(`white-space: nowrap`). 박스는 글자만큼 넓어집니다.
- 범례 글자는 두 글자 단어를 기준으로 합니다. 긴 설명은 넣지 않습니다.
