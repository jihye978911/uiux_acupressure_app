# Tag 계약

감각(답답함, 욱신거림 …)을 고르는 선택형 태그입니다. 여러 개 중 하나 또는 여러 개를 선택된 상태로 보여 줍니다.

- **코드:** `src/components/Tag/Tag.tsx`, `Tag.module.css`
- **Figma:** Design system 페이지 › `Tag` (State 베리언트 2개)

## 1. 가져오기

```tsx
import { Tag, type TagProps, type TagState } from './components';
```

## 2. 속성

| Prop | 타입 (넣을 수 있는 값) | 기본값 | 필수 | 설명 |
|---|---|---|---|---|
| `state` | `'Default'` · `'Selected'` | `'Default'` | – | 미선택 / 선택 |
| `label` | `string` | `'답답함'` | – | 감각 이름 |
| 그 밖의 `<button>` 속성 | `onClick`, `aria-*`, `id`, `className` 등 | – | – | `children`, `type`은 받지 않음 |

| state | 배경 | 글자 |
|---|---|---|
| Default | `--surface-neutral-translucent` | `--foreground-neutral-tertiary` |
| Selected | `--surface-brand-primary` | `--foreground-neutral-inverse` |

공통: 여백 `--space-padding-xs` / `--space-padding-s`, 모서리 `--radius-control-default`, 글자 `.text-body2`.

## 3. Figma ↔ Prop 대응

| Figma 속성 | Figma 값 | 코드 Prop | 코드 값 | 일대일 |
|---|---|---|---|---|
| State | Default / Selected | `state` | `'Default'` / `'Selected'` | ✅ |
| Label | 문자열 | `label` | `string` | ✅ |

### 일대일이 아닌 것과 이유

속성은 모두 일대일입니다. 다만 코드에서는 다음을 **추가로** 합니다.

| 추가된 것 | 이유 |
|---|---|
| `aria-pressed`를 `state`에 맞춰 자동으로 넣음 | 선택 여부를 색으로만 알리면 색을 구분하기 어려운 사용자와 화면 읽기 프로그램 사용자가 알 수 없음 |
| `<button type="button">`으로 고정 | 폼 안에 있어도 누를 때 폼이 제출되지 않게 |

Figma에 Pressed·Disabled 상태가 없어서 코드에도 없습니다. 필요하면 Figma에 먼저 추가합니다.

## 4. 제대로 쓰는지 확인하는 방법

**자동**
- `npm run typecheck` — `state="Active"`처럼 없는 값은 오류
- `npm run check:tokens`

**사람이 점검**
- [ ] 선택 상태는 부모가 관리하고 `state`로 내려준다 (Tag가 스스로 상태를 바꾸지 않음)
- [ ] 여러 태그를 묶는 부모에 `role="group"`과 `aria-label`(예: "감각 선택")을 붙였다
- [ ] 한 개만 고를 수 있는지, 여러 개를 고를 수 있는지 화면 문구로 알렸다
- [ ] `label`이 짧은 단어다

## 5. 정상 사용 예시

```tsx
const SENSES = ['답답함', '욱신거림', '찌릿함', '저림', '붓기'];
const [selected, setSelected] = useState('답답함');

<div role="group" aria-label="감각 선택" className={styles.tags}>
  {SENSES.map((sense) => (
    <Tag
      key={sense}
      label={sense}
      state={selected === sense ? 'Selected' : 'Default'}
      onClick={() => setSelected(sense)}
    />
  ))}
</div>
```

```css
/* 부모 배치 — 토큰만 사용 */
.tags { display: flex; flex-direction: column; align-items: flex-end; gap: var(--space-gap-m); }
```

## 6. 반례 — 시스템을 우회하는 사용

```tsx
// ❌ 선택 색을 직접 지정
<Tag label="답답함" style={{ background: '#68846B', color: '#FFF7EE' }} />

// ❌ 선택을 className으로 흉내 — aria-pressed가 안 바뀜
<Tag label="답답함" className={selected ? styles.green : ''} />
// ✅ <Tag label="답답함" state={selected ? 'Selected' : 'Default'} />

// ❌ 태그를 div로 직접 만듦 — 키보드로 고를 수 없음
<div className="tag" onClick={pick}>답답함</div>

// ❌ 동작 버튼으로 사용 — 태그는 "선택"용
<Tag label="저장하기" onClick={save} />
// ✅ <Button label="저장하기" onClick={save} />

// ❌ 문장을 넣음 — 한 줄로 넘침
<Tag label="소화불량 | 식후 더부룩하고 속이 답답해요" />
```

## 7. 접근성 요구사항

### 키보드
- 네이티브 `<button>`이라 `Tab`으로 도달하고 `Enter`·`Space`로 선택합니다.
- 태그가 많으면 모두 `Tab` 순서에 들어갑니다. 10개를 넘기면 방향키 이동(roving tabindex) 도입을 검토합니다. (현재는 지원하지 않음)

### 포커스
- 키보드 포커스에 `--border-brand-primary` 테두리가 태그 바깥에 나타납니다. Selected 태그(초록 배경)에서도 테두리가 바깥에 있어서 구분됩니다.

### 긴 텍스트
- **현재 동작:** 줄바꿈하지 않습니다(`white-space: nowrap`). 부모보다 길면 **넘칩니다.** (157px 칸에 긴 문구를 넣으면 399px로 넘침)
- **쓰는 쪽 책임:** 감각 이름처럼 짧은 단어만 넣습니다. 시안의 긴 예시 "무릎 아래 정강이 바깥쪽"(127px)이 상한선입니다.
- 설명이 필요하면 태그 밖에 따로 적습니다.

### 상태 전달
- `aria-pressed="true|false"`가 자동으로 들어갑니다. 화면 읽기 프로그램은 "답답함, 전환 버튼, 눌림"처럼 읽습니다.
