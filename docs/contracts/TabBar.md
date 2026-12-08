# Tab Bar 계약

화면 아래의 주 메뉴입니다. 홈, 감각 탐색, 감각 도감, 보관함 네 칸이고 지금 화면이 속한 칸만 초록 칸으로 표시합니다.

- **코드:** `src/components/TabBar/TabBar.tsx`, `TabBar.module.css`, 아이콘 `src/icons/TabIcons.tsx`, `src/icons/ArchiveIcon.tsx`
- **Figma:** Design system 페이지 › `Tab Bar` (변형 4개: Active=홈 / 감각 탐색 / 감각 도감 / 보관함). 칸 하나하나는 `Tab Item` (Tab 4 × State=Default / Active)

## 1. 가져오기

```tsx
import { TabBar, type TabBarProps, type TabBarActive } from './components';
```

## 2. 속성

| Prop | 타입 (넣을 수 있는 값) | 기본값 | 필수 | 설명 |
|---|---|---|---|---|
| `active` | `'홈' \| '감각 탐색' \| '감각 도감' \| '보관함'` | `'홈'` | – | 지금 화면이 속한 탭 |
| `hrefs` | `Record<TabBarActive, string>` | – | ✅ | 탭마다 이동할 주소. 네 칸 모두 있어야 함 |
| 그 밖의 `<nav>` 속성 | `id`, `className` 등 | – | – | `className`은 배치에만 씀 |

| 부분 | 토큰 |
|---|---|
| 바 | 배경 `--surface-neutral-secondary`, 그림자 `--shadow-bar-default`, 위아래 여백 `--space-padding-l`, 좌우 여백 `--space-padding-xl`, 탭 사이 `--space-gap-xl`, 너비 `--size-screen-width` |
| 탭 | 아이콘·글자 사이 `--space-gap-2xs`, 글자 `.text-body1`, 아이콘 `--size-icon-md` |
| 선택 안 됨 | 아이콘 `--icon-neutral-primary`, 글자 `--foreground-neutral-primary` |
| 선택됨 (Tab Item › Active) | 초록 칸 `--surface-brand-primary`, 모서리 `--radius-tab-default`, 안쪽 여백 위아래 `--space-gap-s`·좌우 `--space-padding-l`, 아이콘 `--icon-neutral-inverse`, 글자 `--foreground-neutral-inverse` |

## 3. Figma ↔ Prop 대응

| Figma 속성 | Figma 종류 | 코드 Prop | 일대일 |
|---|---|---|---|
| Active | Variant | `active` | ✅ |
| (없음) | – | `hrefs` | ⚠️ |

### 일대일이 아닌 것과 이유

| 항목 | 다른 점 | 이유 |
|---|---|---|
| `hrefs` | Figma에는 없음 | Figma는 그림이라 이동할 주소가 없음. 코드에서는 각 탭이 실제 링크여야 키보드와 화면 읽기 프로그램으로 쓸 수 있음 |
| 탭 칸 너비 | Figma는 칸마다 글자에 맞춘 너비(20, 50, 50, 35) | 코드에서도 글자에 맞춰 늘어나게 둠. 결과 모양은 같음 |
| Tab Item | Figma에는 칸 컴포넌트(Tab Item)가 따로 있음. 코드는 TabBar 안에서 그림 | 탭 칸은 탭 바 밖에서 쓰지 않음. 따로 내보내면 잘못 쓰일 수 있음 |

## 4. 제대로 쓰는지 확인하는 방법

**자동**
- `npm run typecheck` — `active="도감"`처럼 없는 탭 이름, `hrefs`에 빠진 탭이 있으면 오류
- `npm run check:tokens`

**사람이 점검**
- [ ] DESIGN.md '하단 탭 바' 규칙대로 넣었다 — 홈, 그리고 홈에서 두 단계 이상 들어간 화면에만 있고, 홈에서 바로 이동한 첫 화면(감각 탐색, 감각 도감, 보관함)에는 없다
- [ ] `active`는 지금 화면이 속한 탭이다 (감각 상세 → `'감각 도감'`, 폴더 상세 → `'보관함'`)
- [ ] 화면 맨 아래에 붙어 있다 (위치는 화면 레이아웃에서 정함)

## 5. 정상 사용 예시

```tsx
const HREFS = { 홈: '/', '감각 탐색': '/explore', '감각 도감': '/dex', 보관함: '/archive' } as const;

// 감각 도감 상세 화면
<TabBar active="감각 도감" hrefs={HREFS} className={styles.tabBar} />
```

```css
.tabBar { position: sticky; bottom: 0; }
```

## 6. 반례 — 시스템을 우회하는 사용

```tsx
// ❌ 홈에서 바로 들어간 첫 화면(감각 도감 목록)에 탭 바를 넣음 — DESIGN.md 규칙 위반
<DexListScreen><TabBar active="감각 도감" hrefs={HREFS} /></DexListScreen>

// ❌ 선택 색을 직접 바꿈 — 선택 표시는 active로만
<TabBar active="홈" hrefs={HREFS} style={{ color: 'green' }} />

// ❌ 두 탭을 동시에 선택하려고 겹쳐 놓음 — 선택은 하나뿐
```

## 7. 접근성 요구사항

### 키보드
- 탭은 모두 `<a href>` 링크라 `Tab`으로 차례대로 도달하고 `Enter`로 이동합니다.

### 포커스
- 포커스를 받으면 `--border-brand-primary` 테두리가 보입니다.

### 긴 텍스트
- 탭 이름은 Figma 변형 값으로 고정되어 있어 길어지지 않습니다. 줄바꿈하지 않습니다.

### 화면 읽기 프로그램
- `<nav aria-label="주 메뉴">`로 감쌉니다.
- 선택된 탭에는 `aria-current="page"`가 붙어 색이 아니어도 지금 위치를 알 수 있습니다.
- 아이콘은 `aria-hidden`이고 탭 이름 글자가 링크 이름이 됩니다.
