# 컴포넌트 계약 (Component Contracts)

이 폴더의 문서는 **컴포넌트를 쓰는 쪽과 만드는 쪽의 약속**입니다.
어디서 가져오는지, 어떤 값을 넣을 수 있는지, 어떻게 쓰면 안 되는지, 그리고 그걸 어떻게 확인하는지를 적습니다.
문서와 코드가 다르면 **코드를 고치거나 문서를 고쳐서 둘을 맞춥니다.** 둘 중 하나만 바뀐 상태로 두지 않습니다.

| 문서 | 컴포넌트 | Figma 원본 (Design system 페이지) |
|---|---|---|
| [Button.md](./Button.md) | `Button` | Button (베리언트 9개) |
| [Tag.md](./Tag.md) | `Tag` | Tag (베리언트 2개) |
| [Card.md](./Card.md) | `Card` | Card |
| [Legend.md](./Legend.md) | `LegendItem`, `Legend` | Legend Item (베리언트 3개), Legend |
| [VideoCard.md](./VideoCard.md) | `VideoCard` | Video Card |
| [AcupointItem.md](./AcupointItem.md) | `AcupointItem` | Acupoint Item (베리언트 2개) |
| [Header.md](./Header.md) | `Header` | Header (베리언트 3개) |
| [TabBar.md](./TabBar.md) | `TabBar` | Tab Bar (베리언트 4개) |
| [SensationVisual.md](./SensationVisual.md) | `SensationVisual` | Sensation Visual (베리언트 13개) |
| [SensationCard.md](./SensationCard.md) | `SensationCard` | Sensation Card (베리언트 2개) |
| [FolderCard.md](./FolderCard.md) | `FolderCard` | Folder Card |
| [ContentItem.md](./ContentItem.md) | `ContentItem` | Content Item (베리언트 2개) |

---

## 1. 가져오기

모든 컴포넌트는 한 곳에서 가져옵니다.

```tsx
// src/ 아래 파일 기준 (예: src/App.tsx)
import { Button, Tag, Card, Legend, LegendItem, VideoCard, AcupointItem } from './components';
```

`src/components/index.ts`가 유일한 공개 입구입니다. 별칭(`@/components`)은 아직 설정하지 않았습니다.

타입도 같은 곳에서 가져옵니다.

```tsx
import type { ButtonType, ButtonState, TagState, LegendLevel, AcupointState } from './components';
```

앱 진입점에서 **토큰 CSS를 반드시 한 번** 불러와야 합니다. 없으면 모든 색과 여백이 사라집니다.

```tsx
import './styles/base.css'; // tokens.css + component-sizes.css 포함
```

개별 파일 경로(`./components/Button/Button`)로 직접 가져오지 않습니다. 내부 구조가 바뀌어도 쓰는 쪽 코드가 깨지지 않게 하기 위해서입니다.

---

## 2. 모든 컴포넌트에 공통인 규칙

| 규칙 | 이유 |
|---|---|
| 색·여백·모서리·글꼴은 **Semantic 토큰**(`var(--surface-…)`, `var(--space-…)`)만 쓴다 | Figma 변수와 코드가 같은 값을 보게 하기 위해 |
| 헥사 코드(`#68846B`), `rgb()`, 임의 px 값(`12px`)을 쓰지 않는다 | Figma 토큰이 바뀌어도 코드가 따라가지 않게 됨 |
| Atomic 토큰(`var(--green-600)`)을 컴포넌트에서 직접 쓰지 않는다 | Atomic은 원시값. 용도는 Semantic이 정함 |
| 변형은 **Prop으로** 고른다. `className`·`style`로 색을 덮어쓰지 않는다 | 덮어쓰면 Figma와 화면이 달라지고 검사로도 못 잡음 |
| Prop 값은 **Figma 베리언트 값 그대로**(`'Main'`, `'Selected'`) 쓴다 | 디자이너와 개발자가 같은 이름으로 대화하기 위해 |
| `tokens.css`는 직접 고치지 않는다 | `npm run tokens`가 덮어씀. Figma 변수를 바꾸고 다시 생성 |

`className`·`style` Prop은 **배치(여백·위치·너비)** 용도로만 엽니다. 이때도 값은 토큰으로 씁니다.

---

## 3. 제대로 쓰는지 확인하는 방법

| 확인 | 명령 / 방법 | 잡아내는 것 |
|---|---|---|
| ① 타입 검사 | `npm run typecheck` | Figma에 없는 값(`type="Primary"`), 오타, 빠진 필수 Prop |
| ② 토큰 검사 | `npm run check:tokens` | 헥사 코드, `rgb()/hsl()`, 임의 px·rem·em, Atomic 토큰 직접 사용 |
| ③ 빌드 | `npm run build` | 토큰 재생성 → ① → 번들 오류 |
| ④ 화면 비교 | `npm run dev` 미리보기와 Figma Design system 페이지를 나란히 비교 | 크기·색이 Figma와 다른 곳 |
| ⑤ 키보드 점검 | 마우스 없이 `Tab` / `Shift+Tab` / `Enter` / `Space`로 조작 | 포커스 순서, 포커스 표시, 조작 불가 요소 |

①~③은 **자동**이라 PR마다 실행합니다. ④⑤는 **사람이** 확인합니다. 각 컴포넌트 문서에 그 컴포넌트만의 점검 항목이 있습니다.

검사가 **잡지 못하는 우회**도 있습니다. 예를 들어 `className`으로 다른 토큰 색을 덮어쓰는 경우, 색 키워드(`white`, `transparent`)를 쓰는 경우, 컴포넌트 대신 `<button>`을 직접 만드는 경우입니다. 이런 것은 각 문서의 **반례**에 적어 두었고 코드 리뷰에서 확인합니다.

---

## 4. Figma 속성 ↔ 코드 Prop 전체 대응표

**규칙:** Figma 속성 이름을 camelCase로 바꾼 것이 Prop 이름입니다(`Show Icon` → `showIcon`). 베리언트 값은 그대로 문자열 타입입니다.

| 컴포넌트 | Figma 속성 | Figma 종류 | 코드 Prop | 코드 타입 | 기본값 | 일대일 |
|---|---|---|---|---|---|---|
| Button | Type | Variant | `type` | `'Main' \| 'Alternative' \| 'Outlined'` | `'Main'` | ✅ |
| | State | Variant | `state` | `'Default' \| 'Pressed' \| 'Disabled'` | `'Default'` | ⚠️ |
| | Label | Text | `label` | `string` | `'버튼'` | ✅ |
| | Show Icon | Boolean | `showIcon` | `boolean` | `true` | ✅ |
| | Icon | Instance swap | `icon` | `ReactNode` | 오른쪽 화살표 | ⚠️ |
| | – | – | `htmlType` | `'button' \| 'submit' \| 'reset'` | `'button'` | ➕ 코드 전용 |
| Tag | State | Variant | `state` | `'Default' \| 'Selected'` | `'Default'` | ✅ |
| | Label | Text | `label` | `string` | `'답답함'` | ✅ |
| Card | Part | Text | `part` | `string` | `'머리'` | ✅ |
| | Sensation | Text | `sensation` | `string` | `'답답함'` | ✅ |
| | Show Part | Boolean | `showPart` | `boolean` | `true` | ✅ |
| | Description | Text | `description` | `string` | 시안 문구 | ✅ |
| | Show Button | Boolean | `showButton` | `boolean` | `true` | ✅ |
| | Button (노출된 인스턴스) | Nested instance | `button` | `ButtonProps` | Alternative · "지압 방법" | ⚠️ |
| Legend Item | Level | Variant | `level` | `'Low' \| 'Medium' \| 'High'` | `'Low'` | ✅ |
| | Label | Text | `label` | `string` | `'약함'` | ✅ |
| Legend | – | – | – | – | 약함·보통·심함 고정 | ✅ (둘 다 속성 없음) |
| Video Card | (이미지 채우기) | 인스턴스 덮어쓰기 | `imageSrc` | `string` | 없음 | ⚠️ |
| | – | – | `title` | `string` (필수) | – | ➕ 코드 전용 |
| Acupoint Item | State | Variant | `state` | `'Collapsed' \| 'Expanded'` | `'Collapsed'` | ✅ |
| | Name | Text | `name` | `string` | `'족삼리'` | ✅ |
| | Show Video | Boolean | `showVideo` | `boolean` | `true` | ✅ |
| | (사진·일러스트·문구) | 인스턴스 덮어쓰기 | `photoSrc`, `illustrationSrc`, `illustrationAlt`, `steps`, `videos` | – | – | ⚠️ |
| | – | – | `onToggle`, `onBookmark` | `() => void` | – | ➕ 코드 전용 |
| Header | Type | Variant | `type` | `'Home' \| 'Sub'` (필수) | – | ✅ |
| | Tone | Variant | `tone` | `'Light' \| 'Dark'` (Home은 Light만) | `'Light'` | ✅ |
| | Title | Text | `title` | `string` (필수) | – | ✅ |
| | – | – | `onBack`(Sub일 때 필수), `onNotification`, `onProfile` | `() => void` | – | ➕ 코드 전용 |
| Tab Bar | Active | Variant | `active` | `'홈' \| '감각 탐색' \| '감각 도감' \| '보관함'` | `'홈'` | ✅ |
| | – | – | `hrefs` | `Record<TabBarActive, string>` (필수) | – | ➕ 코드 전용 |
| Sensation Visual | Sensation | Variant | `sensation` | `'답답함' \| '욱신거림' \| '찌릿함' \| '압박감' \| '저림' \| '붓기'` (필수) | – | ✅ |
| | Size | Variant | `size` | `'Small' \| 'Large' \| 'Home'` (Home은 답답함만) | `'Small'` | ✅ |
| Sensation Card | Type | Variant | `type` | `'도감' \| '이번 주'` (필수) | – | ✅ |
| | 감각 그림 › Sensation | Nested instance | `sensation` | `SensationName` (필수) | – | ✅ |
| | Name · Count | Text | `name`, `count` | `string` | 감각 이름 · (필수) | ✅ 이번 주만 |
| | Card › Sensation · Description · Show Button · Button | Nested instance | `title`, `description`, `showButton`, `button` | – | 감각 이름 · '' · `true` · Alternative "설명" | ⚠️ 도감만 |
| | – | – | `href` | `string` (이번 주 필수) | – | ➕ 코드 전용 |
| Folder Card | Name · Count | Text | `name`, `count` | `string` (필수) | – | ✅ |
| | Show Thumbnail 2 | Boolean | `showThumbnail2` | `boolean` | `true` | ✅ |
| | (이미지 채우기) | 인스턴스 덮어쓰기 | `thumbnail1Src`, `thumbnail2Src`, `textureSrc` | `string` | – | ⚠️ |
| | – | – | `href` | `string` (필수) | – | ➕ 코드 전용 |
| Content Item | Type | Variant | `type` | `'지압 방법' \| '영상'` (필수) | – | ✅ |
| | Title · Description | Text | `title`, `description` | `string` (description은 지압 방법만) | – | ✅ |
| | 자세히 보기 버튼 | Nested instance | `button` | `ButtonProps` | Alternative · "자세히 보기" | ⚠️ |
| | (이미지 채우기) | 인스턴스 덮어쓰기 | `thumbnailSrc` | `string` | – | ⚠️ |

✅ 일대일 · ⚠️ 대응은 되지만 형태가 다름 · ➕ 코드에만 있음. 이유는 각 컴포넌트 문서의 "일대일이 아닌 것" 절에 있습니다.

---

## 5. 공통 접근성 요구사항

| 항목 | 요구사항 |
|---|---|
| 키보드 | 누를 수 있는 것은 모두 `Tab`으로 도달하고 `Enter`·`Space`로 동작해야 한다. 그래서 누를 수 있는 것은 네이티브 `<button>` 또는 `href` 있는 `<a>`로 만든다 |
| 포커스 표시 | 키보드로 포커스가 오면 `:focus-visible` 테두리(`--border-width-default` 두께, `--border-brand-primary` 색)가 보여야 한다. 마우스로 누를 때는 보이지 않는다 |
| 비활성 | 비활성 요소는 `disabled` 속성으로 막는다. 색만 흐리게 바꾸지 않는다 |
| 상태 전달 | 선택·펼침 같은 상태는 색뿐 아니라 `aria-pressed`, `aria-expanded`로도 알린다 |
| 아이콘만 있는 버튼 | `aria-label`로 무엇을 하는 버튼인지 적는다 |
| 장식 요소 | 점·그라데이션·사진 배경 같은 장식은 `aria-hidden="true"` |
| 긴 텍스트 | 컴포넌트마다 다름 (줄바꿈 / 한 줄 유지). 각 문서의 "긴 텍스트" 절 참고 |

### 알려진 한계 (모두 각 문서에 자세히)

- **Button, Tag는 긴 글자를 줄바꿈하지 않습니다.** 부모보다 넓어지면 넘칩니다. 쓰는 쪽에서 글자 길이를 지켜야 합니다.
- **Video Card는 `href` 없이도 타입 오류가 나지 않지만**, `href`가 없으면 키보드로 도달할 수 없습니다.
- **Video Card의 포커스 표시는 브라우저 기본 모양**이라 다른 컴포넌트와 다릅니다.
- **Acupoint Item의 펼침 버튼에 `aria-controls`가 없습니다.**
- **Acupoint Item의 펼친 점 색이 보통(주황)으로 고정**되어, DESIGN.md의 "강도 색은 사용자가 설정한 정도를 따른다" 규칙을 아직 따르지 못합니다.
