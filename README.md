# 지압 앱 컴포넌트 (React + TypeScript)

Figma 파일 **장지혜 › Design system** 페이지의 컴포넌트를 코드로 옮긴 것입니다.
모든 색·여백·모서리·글꼴은 Figma 변수에서 내보낸 **CSS Variables**만 참조합니다.

## 실행

```bash
npm install
npm run dev          # 미리보기 (토큰과 감각 그림을 먼저 다시 생성)
npm run build        # 토큰 생성 → 감각 그림 변환 → 타입 검사 → 빌드
npm run sensations   # figma-exports/sensations의 감각 그림 색을 토큰으로 바꿈
npm run check:tokens # 컴포넌트에 헥사 코드·임의 px 값·Atomic 토큰이 들어갔는지 검사
```

## 컴포넌트 계약

컴포넌트를 쓰기 전에 **[docs/contracts](./docs/contracts/README.md)** 를 읽어 주세요.
가져오는 곳, 넣을 수 있는 값, 확인 방법, 정상 예시와 반례, Figma 대응표, 접근성 요구사항이 컴포넌트별로 있습니다.

## 폴더 구조

| 경로 | 내용 |
|---|---|
| `tokens/figma-variables.json` | Figma에서 내보낸 변수·텍스트 스타일·효과 스타일 원본 |
| `scripts/build-tokens.mjs` | 위 JSON → `src/styles/tokens.css` 변환 |
| `src/styles/tokens.css` | **자동 생성.** Atomic 63 · Semantic 43 · Dimension 16 · Typography 13 · 효과 2 · 텍스트 스타일 5 |
| `src/styles/component-sizes.css` | Figma 변수로 등록되지 않은 고정 크기·여백 모음 (아래 참고) |
| `src/components/*` | 컴포넌트 (`.tsx` + `.module.css`) |
| `src/icons/*` | Figma 아이콘 SVG (색은 `currentColor`) |

## 토큰 내보내기 규칙

- **Semantic → Atomic 참조:** `--surface-brand-primary: var(--green-600);`
- **투명도가 있는 토큰:** `color-mix(in srgb, var(--brown-100) 65%, transparent)`
- **변수 이름:** Figma에 지정한 코드 이름(WEB) 그대로. Atomic은 Figma에 코드 이름이 없어서 `Brown 100 → --brown-100`으로 만듦
- **글꼴 스타일:** Figma 값 `Bold / SemiBold / Regular` → `font-weight 700 / 600 / 400`
- **텍스트 스타일:** `.text-h1`, `.text-h2`, `.text-body1`, `.text-body2`, `.text-body3` 클래스
- **효과 스타일:** `--shadow-card-default`, `--shadow-sheet-default`

## Figma 속성 ↔ 코드 Prop

Prop 이름은 Figma 속성 이름을 camelCase로 바꾼 것이고, 허용 값은 Figma 베리언트 값 그대로 타입으로 제한했습니다.

| 컴포넌트 | Figma 속성 | Prop | 타입 (허용 값) | 기본값 |
|---|---|---|---|---|
| **Button** | Type | `type` | `'Main' \| 'Alternative' \| 'Outlined'` | `'Main'` |
| | State | `state` | `'Default' \| 'Pressed' \| 'Disabled'` | `'Default'` |
| | Label | `label` | `string` | `'버튼'` |
| | Show Icon | `showIcon` | `boolean` | `true` |
| | Icon | `icon` | `ReactNode` | 오른쪽 화살표 |
| **Tag** | State | `state` | `'Default' \| 'Selected'` | `'Default'` |
| | Label | `label` | `string` | `'답답함'` |
| **Card** | Title | `title` | `string` | `'머리 / 답답함'` |
| | Description | `description` | `string` | 시안 문구 |
| | Show Button | `showButton` | `boolean` | `true` |
| | Button (노출된 인스턴스) | `button` | `ButtonProps` | Alternative · "지압 방법" |
| **Legend Item** | Level | `level` | `'Low' \| 'Medium' \| 'High'` | `'Low'` |
| | Label | `label` | `string` | `'약함'` |
| **Legend** | – | – | – | 약함·보통·심함 고정 |
| **Video Card** | (이미지 채우기) | `imageSrc` | `string` | – |
| **Acupoint Item** | State | `state` | `'Collapsed' \| 'Expanded'` | `'Collapsed'` |
| | Name | `name` | `string` | `'족삼리'` |
| | Show Video | `showVideo` | `boolean` | `true` |

### 코드에만 있는 Prop

| Prop | 이유 |
|---|---|
| Button `htmlType` | HTML 버튼의 `type`이 Figma `Type`과 이름이 겹쳐서 분리 |
| Video Card `title` | 화면 읽기 프로그램용 영상 제목 |
| Acupoint Item `photoSrc`, `illustrationSrc`, `illustrationAlt`, `steps`, `videos`, `onToggle`, `onBookmark` | Figma에서는 인스턴스 안의 이미지·문구를 직접 바꾸던 부분 |

### 상태 동작

- Button `state="Disabled"`면 실제로 비활성화(`disabled`)됩니다.
- Button·Tag는 누르는 동안 자동으로 Pressed 색이 됩니다. `state="Pressed"`는 그 모양을 고정해서 보여줄 때 씁니다.
- 키보드 포커스 테두리(`:focus-visible`)는 Figma에 없지만 접근성을 위해 넣었고, 이것도 토큰만 씁니다.

## Figma 변수로 등록되지 않은 값

`src/styles/component-sizes.css`에 모았습니다. 컴포넌트 파일에는 직접 쓰지 않습니다.
Figma에 토큰으로 등록하면 `tokens/figma-variables.json`에 추가하고 이 파일에서 지우세요.

| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--size-control-height` | 26px | Button 최소 높이 |
| `--size-icon-md` | 20px | Button 아이콘 |
| `--size-icon-button` / `-inner` | 26px / 20px | 보관 버튼 |
| `--size-dot`, `--border-width-dot` | 12px, 1px | 범례·혈자리 점 |
| `--size-card-width` | 157px | Card |
| `--size-video-card-width` / `-height` | 86px / 129px | Video Card |
| `--opacity-video-card-dim` / `-gradient` | 0.12 / 0.76 | Video Card 덮개 |
| `--size-acupoint-*` | 390 · 73 · 271px | Acupoint Item |
| `--size-guide-*` | 300×147 · 324px | 지압 일러스트·단계 |
| `--space-acupoint-*` | 20 · 19 · 17 · 39 · 27 · 21 · 34px | Acupoint Item 여백 |

## 글꼴

`MaruBuriOTF`, `NanumHuman OTF`는 이 프로젝트에 포함되어 있지 않습니다.
PC에 설치되어 있으면 그대로 쓰이고, 웹에 배포할 때는 `@font-face`로 글꼴 파일을 추가하세요.
없으면 `MaruBuri`/`NanumHuman` → 기본 serif/sans-serif 순으로 대체됩니다.
