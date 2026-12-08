# Card 계약

홈 화면의 증상 카드입니다. "부위 · 감각" 제목, 안내 문구, 지압 방법 버튼으로 구성됩니다.

- **코드:** `src/components/Card/Card.tsx`, `Card.module.css`
- **Figma:** Design system 페이지 › `Card` (안에 `Button` 인스턴스가 노출되어 있음)

## 1. 가져오기

```tsx
import { Card, type CardProps } from './components';
```

## 2. 속성

| Prop | 타입 (넣을 수 있는 값) | 기본값 | 필수 | 설명 |
|---|---|---|---|---|
| `part` | `string` | `'머리'` | – | 부위 |
| `sensation` | `string` | `'답답함'` | – | 감각 |
| `showPart` | `boolean` | `true` | – | false면 부위와 점이 사라지고 감각만 보임 |
| `description` | `string` | 시안 문구 | – | 안내 문구 |
| `showButton` | `boolean` | `true` | – | 버튼 표시 |
| `button` | `ButtonProps` | `{ type: 'Alternative', state: 'Default', label: '지압 방법' }` | – | 안쪽 버튼 속성. 넣은 값만 기본값을 덮어씀 |
| 그 밖의 `<article>` 속성 | `id`, `className`, `aria-*` 등 | – | – | HTML `title`은 받지 않음 |

| 부분 | 토큰 |
|---|---|
| 카드 | 배경 `--surface-neutral-translucent`, 여백 `--space-padding-m`, 간격 `--space-gap-xs`, 모서리 `--radius-card-default`, 그림자 `--shadow-card-default`, 너비 `--size-card-width` |
| 제목 | `.text-h3`, `--foreground-neutral-secondary`, 부위·점·감각 사이 `--space-gap-xs` |
| 점 | `--size-card-dot`, `--surface-neutral-inverse` |
| 설명 | `.text-body2`, `--foreground-neutral-tertiary` |
| 버튼 | `Button` 계약을 따름. 오른쪽 정렬 |

## 3. Figma ↔ Prop 대응

| Figma 속성 | Figma 종류 | 코드 Prop | 일대일 |
|---|---|---|---|
| Part | Text | `part` | ✅ |
| Sensation | Text | `sensation` | ✅ |
| Show Part | Boolean | `showPart` | ✅ |
| Description | Text | `description` | ✅ |
| Show Button | Boolean | `showButton` | ✅ |
| Button (노출된 인스턴스) | Nested instance | `button` | ⚠️ |

### 일대일이 아닌 것과 이유

| 항목 | 다른 점 | 이유 |
|---|---|---|
| `button` | Figma에서는 카드 안 Button의 속성(Type, State, Label, Show Icon, Icon)이 카드 속성 패널에 **펼쳐져** 보임. 코드에서는 `button` 하나의 객체로 묶음 | Prop 이름이 겹침(Button의 `label`). 객체로 묶으면 Button 계약을 그대로 재사용하고, Button에 속성이 늘어도 Card를 고칠 필요가 없음 |

## 4. 제대로 쓰는지 확인하는 방법

**자동**
- `npm run typecheck` — `button={{ type: 'Primary' }}`처럼 Button 계약을 어기면 오류
- `npm run check:tokens`

**사람이 점검**
- [ ] 부위와 감각을 한 글자에 몰아넣지 않고 `part`, `sensation`에 나눠 넣었다 ("머리 · 답답함"의 점은 컴포넌트가 그림)
- [ ] 버튼이 무엇을 여는지 알 수 있다. 같은 카드가 여러 개면 버튼마다 `aria-label`을 다르게 넣었다
- [ ] 여러 카드를 가로로 나열할 때 부모 간격을 토큰으로 줬다 (시안: `--space-gap-m`)
- [ ] 카드 높이를 고정하지 않았다 (문구 길이에 따라 늘어남)

## 5. 정상 사용 예시

```tsx
<Card
  part="손"
  sensation="찌릿함"
  description="손을 오래 사용하셨나요? 손가락을 천천히 펴고 오므려 보세요."
  button={{ onClick: () => openGuide('hand'), 'aria-label': '손 찌릿함 지압 방법 보기' }}
/>

// 감각 이름만
<Card showPart={false} sensation="저림" description="…" showButton={false} />
```

```css
.cards { display: flex; gap: var(--space-gap-m); overflow-x: auto; padding: 0; margin: 0; list-style: none; }
```

## 6. 반례 — 시스템을 우회하는 사용

```tsx
// ❌ 제목을 한 글자로 넣고 점을 직접 씀 — 점 모양·간격이 Figma와 달라짐
<Card part="손 · 찌릿함" showPart />

// ❌ 카드 너비를 직접 지정 — Figma 157과 달라짐
<Card style={{ width: 200 }} />

// ❌ 버튼 종류를 바꿔서 시안과 다르게 — 카드 버튼은 Alternative가 기준
<Card button={{ type: 'Main' }} />

// ❌ 카드 전체를 클릭 영역으로 만들고 안에 버튼도 둠 — 클릭 대상이 겹침
<Card onClick={open} button={{ onClick: open }} />
```

## 7. 접근성 요구사항

### 키보드
- 카드 자체는 포커스를 받지 않습니다. 안쪽 **버튼만** `Tab`으로 도달합니다.

### 포커스
- 버튼의 포커스 표시를 그대로 씁니다 (Button 계약 참고).

### 긴 텍스트
- 설명은 **줄바꿈되고 카드 높이가 늘어납니다.** 너비는 157px로 고정입니다.
- 제목(부위 · 감각)은 한 줄입니다. 부위와 감각은 짧은 낱말을 씁니다.
- 말줄임은 하지 않습니다. 잘린 문구는 읽을 수 없기 때문입니다.

### 화면 읽기 프로그램
- `<article>`로 감싸서 카드 단위로 이동할 수 있습니다.
- 점은 장식이라 `aria-hidden`입니다. 제목은 "손 찌릿함"으로 읽힙니다.
- 버튼 이름이 카드마다 같으면("지압 방법") 구분이 안 되므로 `button={{ 'aria-label': '…' }}`로 구분합니다.
