# Header 계약

모든 화면 맨 위에 있는 머리 부분입니다. 왼쪽에 제목(하위 화면은 뒤로가기 + 제목), 오른쪽에 알림 버튼과 프로필이 있습니다.

- **코드:** `src/components/Header/Header.tsx`, `Header.module.css`, 아이콘 `src/icons/HeaderIcons.tsx` (BackIcon, BellIcon, ProfileIcon)
- **Figma:** Design system 페이지 › `Header` (변형 3개: Type=Home, Tone=Light / Type=Sub, Tone=Light / Type=Sub, Tone=Dark). 속성 `Title`

## 1. 가져오기

```tsx
import { Header, type HeaderProps, type HeaderType, type HeaderTone } from './components';
```

## 2. 속성

| Prop | 타입 (넣을 수 있는 값) | 기본값 | 필수 | 설명 |
|---|---|---|---|---|
| `type` | `'Home' \| 'Sub'` | – | ✅ | 홈 화면은 `'Home'`(제목만), 나머지 화면은 `'Sub'`(뒤로가기 + 제목) |
| `tone` | `'Light' \| 'Dark'` (Home은 `'Light'`만) | `'Light'` | – | 밝은 바탕 화면은 Light(진한 글자), 어두운 바탕 화면은 Dark(밝은 글자) |
| `title` | `string` | – | ✅ | 화면 제목 |
| `onBack` | `() => void` | – | Sub일 때 ✅ | 뒤로가기를 눌렀을 때. Home에는 넣을 수 없음 |
| `onNotification` | `() => void` | – | – | 알림 버튼을 눌렀을 때. **없으면 버튼이 `disabled`** (모양은 그대로, 03 생성 · 02 결정 C5) |
| `onProfile` | `() => void` | – | – | 프로필을 눌렀을 때. **없으면 버튼이 `disabled`** (모양은 그대로) |
| 그 밖의 `<header>` 속성 | `id`, `className` 등 | – | – | `className`은 배치에만 씀 |

| 부분 | 토큰 |
|---|---|
| 머리 전체 | 맨 위 `--surface-neutral-secondary`에서 절반 지점까지 `--surface-gradient-white-clear`로 흐려지는 바탕, 그림자 `--shadow-header-default`, 너비 `--size-screen-width`, 높이 `--size-header-height` |
| 제목 | `.text-h1`, Light `--foreground-neutral-primary` / Dark `--foreground-neutral-inverse` |
| 뒤로가기 | Light `--icon-neutral-primary` / Dark `--icon-neutral-inverse`, 제목과 사이 `--space-gap-2xs` |
| 알림 버튼 | 바탕 `--surface-neutral-secondary`, 테두리 `--border-neutral-tertiary`, 모서리 `--radius-full-default`, 종 `--icon-neutral-tertiary` |
| 알림 초록 점 | `--surface-brand-primary`, 그림자 `--shadow-badge-default` |
| 프로필 | 안 `--surface-neutral-secondary`, 테두리 `--icon-neutral-tertiary` |
| 위치·크기 | `component-sizes.css`의 `--size-header-*`, `--space-header-*` (Figma 변수에 없는 값) |

## 3. Figma ↔ Prop 대응

| Figma 속성 | Figma 종류 | 코드 Prop | 일대일 |
|---|---|---|---|
| Type | Variant | `type` | ✅ |
| Tone | Variant | `tone` | ✅ |
| Title | Text | `title` | ✅ |
| (없음) | – | `onBack`, `onNotification`, `onProfile` | ⚠️ |

### 일대일이 아닌 것과 이유

| 항목 | 다른 점 | 이유 |
|---|---|---|
| `onBack` 등 | Figma에는 없음 | Figma는 그림이라 동작이 없음. 코드에서는 실제 버튼이어야 누를 수 있음 |
| Type=Home, Tone=Dark | 타입으로 막음 | Figma에 그 변형이 없음 |

## 4. 제대로 쓰는지 확인하는 방법

**자동**
- `npm run typecheck` — `type="Sub"`인데 `onBack`이 없거나, `type="Home"`에 `tone="Dark"`·`onBack`을 넣으면 오류
- `npm run check:tokens`

**사람이 점검**
- [ ] 모든 화면 맨 위에 있다 (DESIGN.md '화면 구성')
- [ ] 홈 화면만 `type="Home"`이고 나머지는 모두 `type="Sub"`이다
- [ ] 어두운 바탕 화면(감각 탐색, 폴더 상세)은 `tone="Dark"`이다
- [ ] 제목은 지금 화면이 속한 곳의 이름이다 (감각 상세 → "감각 도감", 폴더 상세 → 폴더 이름)

## 5. 정상 사용 예시

```tsx
// 홈
<Header type="Home" title="홈" />

// 감각 도감 상세 (밝은 화면)
<Header type="Sub" title="감각 도감" onBack={() => navigate(-1)} />

// 폴더 상세 (어두운 화면)
<Header type="Sub" tone="Dark" title="소화 불편" onBack={() => navigate('/archive')} />
```

## 6. 반례 — 시스템을 우회하는 사용

```tsx
// ❌ 하위 화면인데 Home으로 써서 뒤로가기가 없음
<Header type="Home" title="감각 도감" />

// ❌ 어두운 화면에서 색을 직접 바꿈 — tone으로만 고름
<Header type="Sub" title="감각 탐색" onBack={back} style={{ color: 'white' }} />

// ❌ 헤더를 쓰지 않고 제목·아이콘을 화면마다 따로 그림
```

## 7. 접근성 요구사항

### 키보드
- 뒤로가기, 알림, 프로필은 모두 `<button>`이라 `Tab`으로 도달하고 `Enter`·`Space`로 누릅니다.

### 포커스
- 포커스를 받으면 `--border-brand-primary` 테두리가 보입니다.

### 긴 텍스트
- 제목은 한 줄 기준입니다. 긴 폴더 이름은 화면에서 미리 줄여서 넣습니다.

### 화면 읽기 프로그램
- 제목은 `<h1>`입니다. 화면마다 하나만 둡니다.
- 아이콘 버튼은 `aria-label`("뒤로가기", "알림 보기", "내 정보")로 이름을 붙입니다. 초록 점은 `aria-hidden`입니다.
