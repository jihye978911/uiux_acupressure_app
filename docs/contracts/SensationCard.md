# Sensation Card 계약

감각 그림과 감각 이름이 한 카드에 들어간 카드입니다. 감각 도감 목록용(도감)과 보관함 이번 주 감각용(이번 주) 두 가지가 있습니다.

- **코드:** `src/components/SensationCard/SensationCard.tsx`, `SensationCard.module.css`
- **Figma:** Design system 페이지 › `Sensation Card` (Type=도감 / 이번 주). 안에 `Sensation Visual`이 노출되어 있고, 도감 변형에는 `Card`도 노출되어 있음

## 1. 가져오기

```tsx
import { SensationCard, type SensationCardProps, type SensationCardType } from './components';
```

## 2. 속성

| Prop | 타입 (넣을 수 있는 값) | 기본값 | 필수 | 쓰는 변형 | 설명 |
|---|---|---|---|---|---|
| `type` | `'도감' \| '이번 주'` | – | ✅ | 둘 다 | 카드 종류. 이 값에 따라 받는 prop이 달라짐 |
| `sensation` | `SensationName` | – | ✅ | 둘 다 | 그림에 쓸 감각 |
| `title` | `string` | 감각 이름 | – | 도감 | 카드 제목 |
| `description` | `string` | `''` | – | 도감 | 감각 설명 |
| `showButton` | `boolean` | `true` | – | 도감 | 버튼 표시 |
| `button` | `ButtonProps` | `{ type: 'Alternative', label: '설명' }` | – | 도감 | 안쪽 버튼 |
| `name` | `string` | 감각 이름 | – | 이번 주 | 카드 이름 |
| `count` | `string` | – | ✅ | 이번 주 | 예: "이번 주 7번" |
| `href` | `string` | – | ✅ | 이번 주 | 감각 상세 주소 |

| 부분 | 토큰 |
|---|---|
| 카드 | 배경 `--surface-neutral-translucent`, 모서리 `--radius-card-default`, 그림자 `--shadow-card-default` |
| 도감 | 너비 `--size-card-width`, 위 여백 `--space-padding-m`, 글자 칸 여백 `--space-padding-m`, 글자 사이 `--space-gap-m` |
| 이번 주 | 여백 `--space-padding-m`, 사이 `--space-gap-xs`, 그림 `--size-sensation-weekly`, 줄 안에서 남는 너비를 나눠 가짐 |
| 도감 제목 | `.text-h3`, `--foreground-neutral-secondary` (Card 제목과 같음) |
| 이번 주 이름 | `.text-h2`, `--foreground-neutral-primary` |
| 설명 | `.text-body2`, `--foreground-neutral-tertiary` |
| 횟수 | `.text-body2`, `--foreground-neutral-tertiary` |

## 3. Figma ↔ Prop 대응

| Figma 속성 | Figma 종류 | 코드 Prop | 일대일 |
|---|---|---|---|
| Type | Variant | `type` | ✅ |
| 감각 그림 › Sensation | Nested instance | `sensation` | ✅ |
| Name | Text | `name` | ✅ |
| Count | Text | `count` | ✅ |
| Card › Sensation · Description · Show Button | Nested instance | `title`, `description`, `showButton` | ⚠️ |
| Card › Button | Nested instance | `button` | ⚠️ |
| (없음) | – | `href` | ⚠️ |

### 일대일이 아닌 것과 이유

| 항목 | 다른 점 | 이유 |
|---|---|---|
| 도감 변형의 아래쪽 | Figma는 `Card` 인스턴스를 넣고 바탕·그림자를 지우고 Show Part=false로 감각 이름만 보이게 씀. 코드는 `Card`를 쓰지 않고 같은 모양을 같은 토큰으로 직접 그림 | 코드에서 `Card`의 색을 덮어쓰는 것은 규칙 위반(`className`은 배치에만). 대신 같은 토큰으로 같은 구조를 만듦 |
| Card의 속성 | Figma에서는 Card 속성이 펼쳐져 보임. 코드에서는 `title`, `description`, `showButton`, `button`으로 바로 받음 | 카드 안에 Card를 한 번 더 감싸지 않으므로 객체로 묶을 필요가 없음 |
| `href` | Figma에 없음 | 이번 주 카드는 눌러서 감각 상세로 가므로 링크가 꼭 필요함 |

## 4. 제대로 쓰는지 확인하는 방법

**자동**
- `npm run typecheck` — 이번 주 카드에 `href`나 `count`가 없거나, 도감 카드에 `count`를 넣으면 오류
- `npm run check:tokens`

**사람이 점검**
- [ ] 그림 감각과 이름이 같은 감각이다 (예전 보관함 화면에서 욱신거림 카드에 붓기 그림이 들어간 적이 있음)
- [ ] 이번 주 카드 3개는 한 줄에 놓고 부모 간격을 `--space-gap-m`으로 줬다
- [ ] 이번 주 카드는 많이 본 순서로 놓았다

## 5. 정상 사용 예시

```tsx
// 감각 도감 목록
<SensationCard
  type="도감"
  sensation="저림"
  description="미세한 자극이 퍼지거나 감각이 둔해지는 듯한 감각"
  button={{ onClick: () => openDetail('저림'), 'aria-label': '저림 설명 보기' }}
/>

// 보관함 이번 주 감각
<div className={styles.weekly}>
  <SensationCard type="이번 주" sensation="답답함" count="이번 주 7번" href="/dex/답답함" />
  <SensationCard type="이번 주" sensation="붓기" count="이번 주 4번" href="/dex/붓기" />
</div>
```

```css
.weekly { display: flex; gap: var(--space-gap-m); }
```

## 6. 반례 — 시스템을 우회하는 사용

```tsx
// ❌ 그림과 이름이 다른 감각
<SensationCard type="이번 주" sensation="붓기" name="욱신거림" count="이번 주 4번" href="/dex/욱신거림" />

// ❌ 그림 칸과 글자 칸을 따로 떨어진 상자로 만듦 — 감각 도감 디자인에서 고친 내용(한 카드로 묶기)과 어긋남
<div><SensationVisual sensation="저림" /></div><Card showPart={false} sensation="저림" />

// ❌ 이번 주 카드를 onClick만으로 이동 — 키보드로 열 수 없음
<SensationCard type="이번 주" sensation="답답함" count="7번" href="" onClick={go} />
```

## 7. 접근성 요구사항

### 키보드
- 도감 카드는 카드 자체가 아니라 안쪽 **버튼**이 `Tab`으로 도달합니다.
- 이번 주 카드는 카드 전체가 `<a href>`라서 `Tab`으로 도달하고 `Enter`로 이동합니다.

### 포커스
- 이번 주 카드는 포커스를 받으면 `--border-brand-primary` 테두리가 보입니다.

### 긴 텍스트
- 이름·설명·횟수는 줄바꿈되고 카드 높이가 늘어납니다. 말줄임은 하지 않습니다.

### 화면 읽기 프로그램
- 그림에는 감각 이름이 `aria-label`로 붙어 있습니다. 이번 주 카드는 링크 안에 그림 이름과 카드 이름이 함께 있어 "답답함 감각 그림 답답함 이번 주 7번"처럼 읽힙니다. 중복이 거슬리면 `aria-label="답답함, 이번 주 7번"`을 카드에 넣습니다.
