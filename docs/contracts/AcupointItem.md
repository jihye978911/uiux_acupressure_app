# Acupoint Item 계약

감각 탐색 화면의 혈자리 아코디언입니다. 접힘(Collapsed)은 사진 배경 위에 이름만, 펼침(Expanded)은 지압 방법(일러스트·단계)과 추천 영상을 보여 줍니다.

- **코드:** `src/components/AcupointItem/AcupointItem.tsx`, `AcupointItem.module.css`
- **Figma:** Design system 페이지 › `Acupoint Item` (State 베리언트 2개)

## 1. 가져오기

```tsx
import { AcupointItem, type AcupointItemProps, type AcupointState } from './components';
```

## 2. 속성

| Prop | 타입 (넣을 수 있는 값) | 기본값 | 필수 | 설명 |
|---|---|---|---|---|
| `state` | `'Collapsed'` · `'Expanded'` | `'Collapsed'` | – | 접힘 / 펼침. 부모가 관리 |
| `name` | `string` | `'족삼리'` | – | 혈자리 이름 |
| `showVideo` | `boolean` | `true` | – | 추천 영상 영역 표시 (펼침에서만) |
| `photoSrc` | `string` | 없음 | – | 배경 사진. 펼침에서는 Figma처럼 확대해서 일부(오른쪽 위)만 보임 |
| `illustrationSrc` | `string` | 없음 | – | 지압 일러스트. 선 모양만 따서 `--surface-neutral-inverse`로 칠함 |
| `illustrationAlt` | `string` | `''` | 일러스트가 있으면 필수 | 일러스트 설명 |
| `steps` | `string[]` | `[]` | – | 지압 단계 문장 |
| `videos` | `VideoCardProps[]` | `[]` | – | 추천 영상. 각 항목은 Video Card 계약을 따름 |
| `onToggle` | `() => void` | – | 사실상 필수 | 이름 부분을 눌렀을 때 |
| `onBookmark` | `() => void` | – | – | 보관 버튼을 눌렀을 때 (펼침에서만 보임) |
| `bookmarked` | `boolean` | – | – | 보관됨 여부. 넣으면 보관 버튼에 `aria-pressed`가 붙음. 모양은 바뀌지 않음 (Figma에 보관된 모양 없음, 03 생성) |
| `expandable` | `boolean` | `true` | – | `false`면 이름 버튼이 `disabled`이고 `aria-expanded`가 빠짐. 펼칠 내용이 없는 혈자리용 (03 생성 · 02 결정 D4) |
| 그 밖의 `<section>` 속성 | `id`, `className` 등 | – | – | |

| 부분 | 토큰 |
|---|---|
| 전체 | 너비 `--size-acupoint-width`, 위쪽 모서리 `--radius-sheet-top`, 그림자 `--shadow-sheet-default` |
| 접힘 | 높이 `--size-acupoint-collapsed-height`, 사진 + 갈색 덮개 `--surface-brand-tertiary`를 `--surface-neutral-translucent` 마스크로 70% |
| 펼침 배경 | 사진(`--size-acupoint-photo-height`, 확대·자르기 `--acupoint-photo-zoom`·`--acupoint-photo-x`·`--acupoint-photo-y`) + 그라데이션 3단계 `--surface-gradient-white-clear` → `--surface-neutral-translucent`(`--acupoint-panel-stop-1`) → `--surface-neutral-primary`(`--acupoint-panel-stop-2`) |
| 점 | 접힘 `--surface-intensity-off`, 펼침 `--surface-intensity-medium` + 테두리 `--icon-neutral-inverse` |
| 이름 | `.text-h2`, 접힘 `--foreground-neutral-inverse` / 펼침 `--foreground-neutral-primary` |
| 보관 버튼 | `--size-icon-button`, `--surface-neutral-secondary`, 모서리 `--radius-card-default`, 아이콘 `--icon-neutral-primary` |
| 펼침 내용 | 제목 `.text-body1`, 단계 `.text-body2` · `--foreground-neutral-secondary`, 안내 `--foreground-neutral-tertiary`, 영상 박스 `--surface-neutral-inverse` |
| 여백 | `--space-acupoint-*` (Figma 변수 `Space/Acupoint/*`, `tokens.css`) |

## 3. Figma ↔ Prop 대응

| Figma 속성 | Figma 종류 | 코드 Prop | 일대일 |
|---|---|---|---|
| State | Variant (Collapsed / Expanded) | `state` | ✅ |
| Name | Text | `name` | ✅ |
| Show Video | Boolean | `showVideo` | ✅ |
| (인스턴스의 사진 채우기) | – | `photoSrc` | ⚠️ |
| (인스턴스 안 일러스트) | – | `illustrationSrc`, `illustrationAlt` | ⚠️ |
| (인스턴스 안 단계 문구 4줄) | – | `steps` | ⚠️ |
| (인스턴스 안 Video Card 4개) | – | `videos` | ⚠️ |
| – | – | `onToggle`, `onBookmark` | ➕ 코드 전용 |

### 일대일이 아닌 것과 이유

| 항목 | 다른 점 | 이유 |
|---|---|---|
| `photoSrc`, `illustrationSrc` | Figma에는 속성이 없고 인스턴스에서 이미지 채우기를 직접 바꿈 | Figma는 이미지 교체를 속성으로 노출하지 않음 |
| `steps` | Figma는 문구 4줄이 고정 레이어. 코드는 개수 제한 없는 배열 | 혈자리마다 단계 수가 다를 수 있음. Figma에서는 Text 속성 4개를 만들면 개수가 고정됨 |
| `videos` | Figma는 Video Card 인스턴스 4개 고정. 코드는 배열 | 추천 영상 수는 데이터에 따라 다름 |
| `illustrationAlt` | Figma에 없음 | 일러스트는 그림이라 설명 글자가 따로 필요 |
| `onToggle` | Figma의 State 전환은 디자이너가 손으로 바꿈. 코드는 부모가 `state`를 관리하고 눌림을 `onToggle`로 받음 | 여러 혈자리 중 하나만 펼치는 규칙을 부모가 정해야 함 |
| 일러스트 x 위치 | 시안 45, 컴포넌트 39 | Figma 컴포넌트를 만들 때 다른 내용과 왼쪽 정렬을 맞춤 |
| 영상 박스 너비 | 시안 429(화면 밖까지), 컴포넌트는 카드 수에 맞춤 | Figma 컴포넌트와 동일 |

## 4. 제대로 쓰는지 확인하는 방법

**자동**
- `npm run typecheck` — `state="Open"` 같은 값, 잘못된 `videos` 항목(제목 없음)은 오류
- `npm run check:tokens`

**사람이 점검**
- [ ] 부모가 `state`를 관리하고 `onToggle`에서 바꾼다 (넣지 않으면 눌러도 아무 일도 없음)
- [ ] 한 번에 하나만 펼칠지, 여러 개를 펼칠지 정했다
- [ ] 일러스트가 있으면 `illustrationAlt`를 넣었다
- [ ] `videos`의 각 항목에 `href`가 있다 (Video Card 계약)
- [ ] 여러 개를 세로로 쌓을 때 부모 간격을 0으로 두었다 (시안처럼 겹쳐 쌓임)

## 5. 정상 사용 예시

```tsx
const [open, setOpen] = useState<string | null>('합곡');

<div className={styles.list}>
  {points.map((p) => (
    <AcupointItem
      key={p.id}
      name={p.name}
      state={open === p.id ? 'Expanded' : 'Collapsed'}
      onToggle={() => setOpen(open === p.id ? null : p.id)}
      onBookmark={() => save(p.id)}
      photoSrc={p.photo}
      illustrationSrc={p.illustration}
      illustrationAlt={`${p.name} 지압 위치와 누르는 방법`}
      steps={p.steps}
      videos={p.videos.map((v) => ({ title: v.title, imageSrc: v.thumb, href: v.url }))}
    />
  ))}
</div>
```

## 6. 반례 — 시스템을 우회하는 사용

```tsx
// ❌ onToggle 없이 state만 — 눌러도 반응 없음
<AcupointItem name="합곡" state="Collapsed" />

// ❌ 펼침 여부를 CSS로 숨겨서 흉내 — aria-expanded가 안 맞음
<AcupointItem name="합곡" state="Expanded" className={hidden ? styles.collapse : ''} />

// ❌ 덮개 세기를 직접 바꿈 — Figma 70%와 달라짐
<AcupointItem name="족삼리" style={{ opacity: 0.8 }} />

// ❌ 여백을 덮어씀
<AcupointItem name="합곡" style={{ '--space-acupoint-inline': '24px' } as React.CSSProperties} />
// ✅ 여백을 바꾸려면 Figma 변수 Space/Acupoint/*를 고치고 npm run tokens

// ❌ 단계 문구에 HTML 태그를 섞음 — 문자열로만 받음
<AcupointItem steps={['<b>5초</b> 누르세요']} />

// ❌ 일러스트 설명 생략
<AcupointItem illustrationSrc={img} />
```

## 7. 접근성 요구사항

### 키보드
- 이름 부분(점 + 이름)은 네이티브 `<button>`이라 `Tab`으로 도달하고 `Enter`·`Space`로 접고 펼칩니다.
- 펼침 상태에서는 **보관 버튼** → 펼친 내용 안의 **영상 링크** 순으로 `Tab`이 이동합니다.
- 접힘 상태에서는 이름 버튼 하나만 `Tab` 순서에 있습니다.

### 포커스
- 이름 버튼과 보관 버튼에 `--border-brand-primary` 포커스 테두리가 나타납니다.
- 접힘 상태(사진 배경)에서도 포커스 테두리는 바깥쪽에 그려져 보입니다.
- 펼친 뒤 포커스는 이름 버튼에 그대로 남습니다. 펼친 내용으로 자동 이동하지 않습니다.

### 상태 전달
- 이름 버튼에 `aria-expanded="true|false"`가 자동으로 들어갑니다.
- 보관 버튼은 아이콘만 있어서 `aria-label="{이름} 보관하기"`가 자동으로 들어갑니다.
- **알려진 한계:** 이름 버튼에 `aria-controls`(펼쳐지는 영역 연결)가 없습니다. 필요하면 내용 영역에 `id`를 붙이고 연결하도록 고칩니다.

### 긴 텍스트
- **이름:** 길면 **줄바꿈되고 머리 부분이 늘어납니다.** 보관 버튼은 오른쪽 안에 남습니다. (긴 이름 → 이름 영역 330×48, 보관 버튼은 카드 안에 있는 것을 확인함) 접힘 높이는 73px로 고정이라, 이름이 두 줄을 넘으면 잘립니다. 혈자리 이름은 짧게 씁니다.
- **단계 문구:** 줄바꿈되고, 펼침 영역이 늘어납니다. 너비는 `--size-guide-steps-width`까지.
- **영상 목록:** 영상이 많으면 영상 박스가 카드 밖으로 넘어가고 잘립니다(가로 스크롤 없음). 4개 안팎을 권장합니다.

### 강도 색 (알려진 한계)
- DESIGN.md 규칙: 강도 색은 사용자가 감각 탐색 화면에서 설정한 통증 정도(약함·보통·심함)를 따릅니다.
- **현재 코드와 Figma 컴포넌트는 펼친 혈자리 점이 항상 `--surface-intensity-medium`(보통)으로 고정**되어 있어서 이 규칙을 따르지 못합니다.
- 강도에 따라 점 색을 바꾸려면 Figma 컴포넌트와 코드에 강도 속성을 추가해야 하며, 결정을 기다리는 중입니다. 결정되면 이 계약의 속성 표와 대응표를 함께 고칩니다.

### 색 대비
- 접힘 상태의 흰 이름은 사진 위에 놓입니다. 갈색 덮개(70%)가 대비를 확보하는 역할이므로 덮개를 빼거나 약하게 하지 않습니다. 밝은 사진을 쓸 때는 대비를 확인합니다.
