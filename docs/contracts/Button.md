# Button 계약

화면에서 동작을 실행하는 버튼입니다. 종류는 Main(주요 동작), Alternative(보조 동작), Outlined(외곽선·보조) 3가지입니다.

- **코드:** `src/components/Button/Button.tsx`, `Button.module.css`
- **Figma:** Design system 페이지 › `Button` (Type 3 × State 3 = 베리언트 9개)

## 1. 가져오기

```tsx
import { Button, type ButtonProps, type ButtonType, type ButtonState } from './components';
```

## 2. 속성

| Prop | 타입 (넣을 수 있는 값) | 기본값 | 필수 | 설명 |
|---|---|---|---|---|
| `type` | `'Main'` · `'Alternative'` · `'Outlined'` | `'Main'` | – | 버튼 종류 |
| `state` | `'Default'` · `'Pressed'` · `'Disabled'` | `'Default'` | – | 상태. `'Disabled'`면 실제로 비활성화됨 |
| `label` | `string` | `'버튼'` | – | 버튼 글자 |
| `showIcon` | `boolean` | `true` | – | 오른쪽 아이콘 표시 |
| `icon` | `ReactNode` | `<ArrowRightIcon />` | – | 아이콘 교체. 색은 `currentColor`를 따라야 함 |
| `htmlType` | `'button'` · `'submit'` · `'reset'` | `'button'` | – | HTML `<button>`의 `type` |
| 그 밖의 `<button>` 속성 | `onClick`, `aria-*`, `id`, `className`, `style` 등 | – | – | `children`, `disabled`, `type`은 받지 않음 |

**받지 않는 것:** `children`(→ `label` 사용), `disabled`(→ `state="Disabled"`), HTML `type`(→ `htmlType`).

### 상태별 모양 (토큰)

| type \ state | Default | Pressed (누르는 동안 자동) | Disabled |
|---|---|---|---|
| Main | `--surface-brand-primary` | `--surface-brand-primary-pressed` | `--surface-neutral-disabled` |
| Alternative | `--surface-brand-secondary` | `--surface-brand-secondary-pressed` | `--surface-neutral-disabled` |
| Outlined | 투명 + 테두리 `--border-brand-primary` | `--surface-brand-subtle` | 투명 + 테두리 `--border-neutral-disabled` |

글자: Main·Alternative는 `--foreground-neutral-inverse`, Outlined는 `--foreground-neutral-primary`, Disabled는 `--foreground-neutral-disabled`.
공통: 높이 최소 `--size-control-height`, 여백 `--space-padding-xs` / `--space-padding-s`, 모서리 `--radius-control-default`, 글자 `.text-body1`.

## 3. Figma ↔ Prop 대응

| Figma 속성 | Figma 값 | 코드 Prop | 코드 값 |
|---|---|---|---|
| Type | Main / Alternative / Outlined | `type` | `'Main'` / `'Alternative'` / `'Outlined'` |
| State | Default / Pressed / Disabled | `state` | `'Default'` / `'Pressed'` / `'Disabled'` |
| Label | 문자열 | `label` | `string` |
| Show Icon | true / false | `showIcon` | `boolean` |
| Icon | Icon/Arrow Right (Instance swap) | `icon` | `ReactNode` |
| – | – | `htmlType` | 코드 전용 |

### 일대일이 아닌 것과 이유

| 항목 | 다른 점 | 이유 |
|---|---|---|
| `state="Pressed"` | Figma에서는 고정된 모양. 코드에서는 **누르는 동안 자동으로** Pressed 색이 되고, `state="Pressed"`는 그 모양을 계속 보여줄 때만 씀 | 실제 버튼은 사용자가 누를 때 눌린 모양이 되어야 하기 때문. 디자인 시안이나 문서 화면에서는 고정 모양도 필요 |
| `state="Disabled"` | 모양뿐 아니라 HTML `disabled`도 켜짐 | 색만 흐리면 키보드·화면 읽기 프로그램 사용자는 여전히 누를 수 있음 |
| `icon` | Figma는 아이콘 **컴포넌트**를 고르고, 코드는 아무 React 요소나 받음 | 코드에는 Figma처럼 "아이콘 컴포넌트 목록"이 없음. 대신 크기(`--size-icon-md`)와 색(`currentColor`)은 버튼이 정함 |
| `htmlType` | Figma에 없음 | HTML `<button>`의 `type`이 Figma `Type`과 이름이 겹침. Figma 이름을 지키려고 HTML 쪽 이름을 바꿈 |

## 4. 제대로 쓰는지 확인하는 방법

**자동**
- `npm run typecheck` — `type="Primary"`, `state="Hover"` 같은 Figma에 없는 값은 오류
- `npm run check:tokens` — Button 파일에 헥사 코드·임의 px·Atomic 토큰이 있으면 실패

**사람이 점검**
- [ ] 한 화면에 Main 버튼은 가장 중요한 동작 하나에만 썼다
- [ ] 비활성 버튼은 `state="Disabled"`로 만들었다 (`style`로 흐리게 하지 않았다)
- [ ] `label`이 한 줄에 들어가는 길이다 (아래 "긴 텍스트" 참고)
- [ ] `showIcon={false}`가 아니면 아이콘이 동작을 설명한다 (기본 화살표 = "다음으로 이동")
- [ ] 폼 제출 버튼이면 `htmlType="submit"`을 넣었다
- [ ] 미리보기와 Figma를 비교했을 때 크기·색이 같다

## 5. 정상 사용 예시

```tsx
// 주요 동작
<Button label="통증 해결책 알아보기" onClick={goSolutions} />

// 보조 동작
<Button type="Alternative" label="지압 방법" onClick={openGuide} />

// 외곽선, 아이콘 없이
<Button type="Outlined" label="다시 선택" showIcon={false} onClick={reset} />

// 조건에 따라 비활성
<Button label="저장하기" state={canSave ? 'Default' : 'Disabled'} onClick={save} />

// 폼 제출
<form onSubmit={handleSubmit}>
  <Button label="보내기" htmlType="submit" />
</form>

// 아이콘 교체 — 색은 currentColor를 쓰는 아이콘
<Button type="Outlined" label="보관함" icon={<ArchiveIcon />} />
```

## 6. 반례 — 시스템을 우회하는 사용

```tsx
// ❌ 색을 직접 넣음 — Figma 토큰이 바뀌어도 따라가지 않음 (check:tokens가 잡음)
<Button label="확인" style={{ background: '#68846B' }} />

// ❌ className으로 다른 토큰 색을 덮어씀 — 검사가 못 잡음. 리뷰에서 막아야 함
<Button label="확인" className={styles.redButton} />   // .redButton { background: var(--surface-intensity-high) }
// ✅ 필요한 종류가 없으면 Figma에 베리언트를 먼저 추가하고 Prop을 늘린다

// ❌ 타입을 억지로 맞춤 — Figma에 없는 값이 화면에 나감
<Button type={'Primary' as ButtonType} label="확인" />

// ❌ 비활성을 색으로만 흉내 — 여전히 클릭·키보드로 눌림
<Button label="저장" style={{ opacity: 0.4 }} />
// ✅ <Button label="저장" state="Disabled" />

// ❌ 선택 상태를 Pressed로 표현 — Pressed는 "누르는 중"이지 "선택됨"이 아님
<Button label="답답함" state={selected ? 'Pressed' : 'Default'} />
// ✅ 선택은 Tag를 쓴다: <Tag label="답답함" state={selected ? 'Selected' : 'Default'} />

// ❌ 버튼을 직접 만듦 — 상태·포커스·토큰 연결이 모두 빠짐
<button className="my-green-button">확인</button>

// ❌ 아이콘에 색을 박아 넣음 — Disabled일 때도 색이 안 바뀜
<Button label="다음" icon={<svg><path stroke="#FFF7EE" … /></svg>} />
// ✅ 아이콘은 stroke="currentColor"로 만들어 버튼 색을 따르게 한다

// ❌ 페이지 이동을 Button + window.location으로 처리 — 새 탭 열기·주소 복사가 안 됨
<Button label="지압 방법" onClick={() => (window.location.href = '/guide')} />
// ✅ 앱 안 화면 전환이면 라우터의 navigate를 쓰고, 다른 페이지로 가는 링크면 <a href>를 쓴다
```

## 7. 접근성 요구사항

### 키보드
- 네이티브 `<button>`이라 `Tab`으로 도달하고 `Enter`·`Space`로 동작합니다.
- `state="Disabled"`면 `Tab` 순서에서 빠집니다. 왜 비활성인지 근처 문구로 알려 주세요.
- `onClick` 대신 `onMouseDown`처럼 마우스 전용 이벤트만 걸지 않습니다.

### 포커스
- 키보드 포커스에 `--border-width-default` 두께의 `--border-brand-primary` 테두리가 버튼 바깥(`--space-gap-2xs` 간격)에 나타납니다.
- `outline: none`으로 지우지 않습니다.

### 긴 텍스트
- **현재 동작:** 글자를 줄바꿈하지 않고(`white-space: nowrap`) 버튼이 글자만큼 넓어집니다. 부모보다 길면 **넘칩니다.** (157px 칸에 긴 문구를 넣으면 440px로 넘치는 것을 확인함)
- **쓰는 쪽 책임:** `label`은 한 줄에 들어가게 짧게 씁니다. 동작을 나타내는 동사 위주로, 시안 기준 최대 "통증 해결책 알아보기"(144px) 정도입니다.
- **번역·사용자 입력처럼 길이를 알 수 없는 글자는 넣지 않습니다.** 필요하면 줄바꿈·말줄임 규칙을 Figma에서 먼저 정하고 이 문서를 고칩니다.
- 글자 확대(브라우저 200%)에서도 버튼은 함께 커집니다. 높이는 최소값만 정해서 잘리지 않습니다.

### 화면 읽기 프로그램
- 버튼 이름은 `label`입니다. 아이콘은 `aria-hidden`이라 읽히지 않습니다.
- `label`만으로 뜻이 안 통하면(예: 같은 "지압 방법" 버튼이 여러 개) `aria-label`로 구분합니다: `aria-label="합곡 지압 방법 보기"`.
