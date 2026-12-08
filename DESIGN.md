---
version: alpha
name: 지압 앱 디자인 시스템
description: 통각을 시각화하고 혈자리 지압 방법을 안내하는 앱의 디자인 토큰. 출처는 Figma 변수(tokens/figma-variables.json).
colors:
  # Atomic — 원시값. 화면에서는 직접 쓰지 않음
  brown-100: "#FFF7EE"
  brown-200: "#F9EDDF"
  brown-300: "#D8C8B9"
  brown-400: "#B8A595"
  brown-500: "#998372"
  brown-600: "#7B6251"
  brown-700: "#714E40"
  brown-800: "#482E23"
  brown-900: "#2B170F"
  black-100: "#F8F4F2"
  black-200: "#EDE6E2"
  black-300: "#D6CBC4"
  black-400: "#BAABA1"
  black-500: "#978478"
  black-600: "#736258"
  black-700: "#504239"
  black-800: "#403026"
  black-900: "#311F14"
  green-100: "#F2F7F2"
  green-200: "#E2EBE3"
  green-300: "#C4D2C5"
  green-400: "#A0B4A2"
  green-500: "#7A947D"
  green-600: "#68846B"
  green-700: "#415643"
  green-800: "#293A2B"
  green-900: "#142115"
  yellow-100: "#FFF4E1"
  yellow-200: "#FEE4B8"
  yellow-300: "#FFCC6D"
  yellow-400: "#D3A651"
  yellow-500: "#AC8538"
  yellow-600: "#876521"
  yellow-700: "#674A0C"
  yellow-800: "#483100"
  yellow-900: "#291A00"
  orange-100: "#FFF2EA"
  orange-200: "#FFE1CF"
  orange-300: "#FFBE93"
  orange-400: "#FF8820"
  orange-500: "#D16E15"
  orange-600: "#A35306"
  orange-700: "#7C3C00"
  orange-800: "#552700"
  orange-900: "#331200"
  red-100: "#FFF2EF"
  red-200: "#FFE0D9"
  red-300: "#FDBBAD"
  red-400: "#FD8871"
  red-500: "#EB3616"
  red-600: "#C52000"
  red-700: "#941902"
  red-800: "#680700"
  red-900: "#3F0000"
  neutral-100: "#FFFFFF"
  neutral-200: "#E8E8E8"
  neutral-300: "#CECECE"
  neutral-400: "#AEAEAE"
  neutral-500: "#8C8C8C"
  neutral-600: "#666666"
  neutral-700: "#505050"
  neutral-800: "#353535"
  neutral-900: "#000000"
  # Semantic — 모두 Atomic을 가리킴
  foreground-neutral-primary: "{colors.black-900}"
  foreground-neutral-secondary: "{colors.black-700}"
  foreground-neutral-tertiary: "{colors.black-500}"
  foreground-neutral-inverse: "{colors.brown-100}"
  foreground-neutral-disabled: "{colors.black-400}"
  foreground-brand-primary: "{colors.green-600}"
  surface-neutral-primary: "{colors.brown-200}"
  surface-neutral-secondary: "{colors.brown-100}"
  surface-neutral-translucent: "color-mix(in srgb, #FFF7EE 70%, transparent)"  # brown-100 @70%
  surface-neutral-inverse: "{colors.black-700}"
  surface-neutral-inverse-strong: "{colors.black-900}"
  surface-neutral-disabled: "{colors.black-200}"
  surface-brand-primary: "{colors.green-600}"
  surface-brand-primary-pressed: "{colors.green-700}"
  surface-brand-folder: "{colors.green-600}"
  surface-brand-secondary: "{colors.brown-600}"
  surface-brand-secondary-pressed: "{colors.brown-700}"
  surface-brand-tertiary: "{colors.brown-700}"
  surface-brand-subtle: "{colors.green-100}"
  surface-intensity-low: "{colors.yellow-300}"
  surface-intensity-medium: "{colors.orange-400}"
  surface-intensity-high: "{colors.red-500}"
  surface-intensity-off: "{colors.brown-100}"
  surface-overlay-light: "{colors.neutral-100}"
  surface-overlay-dark: "{colors.neutral-900}"
  surface-gradient-white-clear: "color-mix(in srgb, #FFFFFF 0%, transparent)"  # neutral-100 @0%
  surface-gradient-cream-half: "color-mix(in srgb, #FFF7EE 50%, transparent)"  # brown-100 @50%
  surface-gradient-gray-clear: "color-mix(in srgb, #666666 0%, transparent)"  # neutral-600 @0%
  surface-gradient-black-clear: "color-mix(in srgb, #000000 0%, transparent)"  # neutral-900 @0%
  surface-gradient-brown-clear: "color-mix(in srgb, #311F14 0%, transparent)"  # black-900 @0%
  icon-neutral-primary: "{colors.black-900}"
  icon-neutral-tertiary: "{colors.black-500}"
  icon-neutral-inverse: "{colors.brown-100}"
  icon-neutral-disabled: "{colors.black-400}"
  icon-brand-primary: "{colors.green-600}"
  icon-brand-secondary: "{colors.brown-600}"
  border-neutral-tertiary: "{colors.black-500}"
  border-neutral-inverse: "{colors.brown-100}"
  border-neutral-disabled: "{colors.black-300}"
  border-brand-primary: "{colors.green-600}"
  border-intensity-medium: "{colors.orange-400}"
  shadow-neutral-primary: "color-mix(in srgb, #714E40 25%, transparent)"  # brown-700 @25%
  shadow-neutral-secondary: "color-mix(in srgb, #311F14 70%, transparent)"  # black-900 @70%
  shadow-neutral-inverse: "{colors.brown-100}"
typography:
  h1:
    fontFamily: MaruBuriOTF
    fontSize: 20px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: 0px
  h2:
    fontFamily: MaruBuriOTF
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  h3:
    fontFamily: MaruBuriOTF
    fontSize: 14px
    fontWeight: 700
    lineHeight: 19px
    letterSpacing: 0px
  body1:
    fontFamily: MaruBuriOTF
    fontSize: 12px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 0px
  body2:
    fontFamily: NanumHuman OTF
    fontSize: 12px
    fontWeight: 400
    lineHeight: 19px
    letterSpacing: 0px
  body3:
    fontFamily: NanumHuman OTF
    fontSize: 12px
    fontWeight: 700
    lineHeight: 19px
    letterSpacing: 0px
spacing:
  padding-xs: 3px
  padding-s: 6px
  padding-m: 10px
  padding-l: 16px
  padding-xl: 50px
  gap-none: 0px
  gap-2xs: 2px
  gap-xs: 4px
  gap-s: 5px
  gap-m: 8px
  gap-xl: 45px
  acupoint-inline: 20px
  acupoint-collapsed-top: 19px
  acupoint-header-top: 17px
  acupoint-content-left: 39px
  acupoint-content-right: 27px
  acupoint-content-bottom: 21px
  acupoint-section-gap: 34px
rounded:
  control-default: 5px
  card-default: 7px
  sheet-top: 10px
  tab-default: 10px
  full-default: 9999px
---

# 지압 앱 디자인 시스템

## Overview

이 앱은 사용자가 느끼는 통각을 시각화하고, 그 증상에 맞는 혈자리 지압 방법을 알려 주는 서비스입니다.

화면은 갈색·크림 계열 위에 놓이고, 초록은 브랜드 색으로, 노랑·주황·빨강은 통증의 강도를 나타내는 데 쓰입니다. 글꼴은 MaruBuriOTF와 NanumHuman OTF 두 가지입니다. 통증의 강도는 색만이 아니라 글자로도 보여야 합니다.

토큰은 위 YAML이 기준입니다. 원본은 Figma 변수이며 `@tokens/figma-variables.json`에서 내보냅니다. 이 문서는 값을 다시 적지 않고, 언제 왜 쓰는지만 설명합니다. 정확한 속성은 각 컴포넌트 계약을 따릅니다.

## Colors

색은 두 층으로 나뉩니다.

- **Atomic** (`brown-100` 같은 계열·단계 이름)은 원시값입니다. 컴포넌트와 화면에서는 직접 쓰지 않습니다.
- **Semantic** (`foreground-…`, `surface-…`, `icon-…`, `border-…`, `shadow-…`)은 용도/역할/변형 순서로 이름이 붙어 있고, 모두 Atomic을 가리킵니다. 화면에서는 항상 Semantic을 씁니다. Figma 변수가 바뀌어도 코드가 같은 값을 따라가게 하기 위해서입니다.

용도별로 쓰는 때는 다음과 같습니다.

- **강도 (`surface-intensity-*`)** — 사용자가 느끼는 통증의 정도를 나타냅니다. 약함은 `surface-intensity-low`, 보통은 `surface-intensity-medium`, 심함은 `surface-intensity-high`이고, 사용자가 설정한 정도에 따라 색이 바뀝니다. 강도는 감각 탐색 화면에서만 설정할 수 있고, 홈 화면에는 강도 색이 나타나지 않습니다. 강도 색은 항상 그 뜻을 나타내는 글자와 함께 씁니다.
- **비활성 (`*-disabled`)** — 비활성 상태의 모양입니다. 색을 바꾸는 것만으로 비활성을 표현하지 않고, 실제로 동작을 막을 때 함께 씁니다.
- **반투명 덮개 (`surface-neutral-translucent`)** — 접힌 혈자리에서 사진 위 갈색 덮개(`surface-brand-tertiary`)를 70%로 보이게 하는 마스크입니다. 사진 위 밝은 글자의 대비를 위한 것이므로 빼거나 약하게 하지 않습니다.
- **브랜드 (`surface-brand-*`)** — 어떤 컴포넌트의 어떤 상태에 쓰는지는 각 컴포넌트 계약의 상태별 표에 정해져 있습니다. 보관함의 폴더도 초록으로 나타냅니다. 폴더 카드와 폴더 안 화면의 바탕은 `surface-brand-folder`이고, 그 위에 종이 질감 사진을 45% 불투명도로 얹습니다. 폴더 카드 위 글자는 `foreground-neutral-inverse`입니다.

## Typography

글자는 YAML의 텍스트 스타일 여섯 가지(`h1`, `h2`, `h3`, `body1`, `body2`, `body3`)로 정해져 있습니다. 각 스타일의 글꼴·크기·굵기·행간·자간 조합은 Figma 텍스트 스타일과 같습니다.

각 컴포넌트가 어떤 텍스트 스타일을 쓰는지는 컴포넌트 계약에 적혀 있습니다.

## Layout & Spacing

여백과 간격은 `spacing` 토큰만 씁니다. 임의의 px 값을 직접 넣지 않습니다.

컴포넌트를 화면에 배치할 때는 `className`·`style`로 여백·위치·너비만 정합니다. 이때도 값은 토큰으로 씁니다.

### 화면 구성

여러 화면에서 반복되는 구성입니다.

- **바탕 사진** — 모든 화면의 바탕에는 큰 사진이 한 장 깔립니다. 밝은 화면은 홈 화면 사진의 색감을, 어두운 화면은 감각 탐색 화면 사진의 색감을 씁니다. 폴더 안 화면은 폴더 카드와 이어지도록 초록 색감의 사진을 씁니다.
- **헤더** — 모든 화면에 있습니다. Figma `Header` 컴포넌트 하나로 씁니다. 밝은 바탕 화면은 Tone=Light, 어두운 바탕 화면(감각 탐색, 폴더 상세)은 Tone=Dark입니다.
- **뒤로가기** — 홈 화면을 뺀 모든 화면의 헤더에 있습니다.
- **하단 탭 바** — 홈 화면, 그리고 홈에서 두 단계 이상 들어간 화면에 있습니다. 홈에서 바로 이동한 첫 화면(감각 탐색, 감각 도감, 보관함)에는 없습니다. 예를 들어 감각 도감 목록에는 없고, 거기서 한 번 더 들어간 감각 상세에는 있습니다.
- **탭 바의 현재 위치** — 지금 화면이 속한 탭은 초록 칸(`surface-brand-primary`, 모서리 `tab-default`) 안에 아이콘 `icon-neutral-inverse`, 글자 `foreground-neutral-inverse`로 보여 줍니다. 나머지 탭은 바탕 없이 `icon-neutral-primary`와 `foreground-neutral-primary`입니다.

## Elevation & Depth

그림자는 Figma 효과 스타일 다섯 가지를 씁니다.

- **Shadow/Card/Default** — Card, Legend, 추천 영상 목록 상자, Sensation Card, Folder Card, Content Item
- **Shadow/Sheet/Default** — Acupoint Item, 아래에서 올라오는 창(새 폴더 만들기)
- **Shadow/Bar/Default** — Tab Bar
- **Shadow/Header/Default** — 화면 위 헤더
- **Shadow/Badge/Default** — 헤더 알림 버튼의 작은 점

각 컴포넌트가 어떤 그림자를 쓰는지는 계약에 적혀 있습니다.

## Shapes

모서리는 `rounded` 토큰으로 정합니다.

- `control-default` — Button, Tag, Folder Card 썸네일, Content Item 지압 방법 사진
- `card-default` — Card, Legend, Video Card, 보관 버튼, Sensation Card, Folder Card, Content Item(영상 썸네일 포함)
- `sheet-top` — Acupoint Item과 아래에서 올라오는 창의 위쪽 모서리
- `tab-default` — 탭 바의 선택된 탭 칸

## Components

정확한 속성, 넣을 수 있는 값, 확인 방법은 각 계약 문서에 있습니다. 전체 목차는 `@docs/contracts/index.md`입니다. 컴포넌트의 고정 크기도 각 컴포넌트가 정하며, 계약 문서를 따릅니다.

| 컴포넌트 | 언제 쓰는가 | 계약 |
|---|---|---|
| Button | 동작을 실행할 때 | `@docs/contracts/Button.md` |
| Tag | 감각을 고르거나, 목록을 종류별로 거를 때 (선택형) | `@docs/contracts/Tag.md` |
| Card | 홈 화면에서 증상과 안내를 보여 줄 때 | `@docs/contracts/Card.md` |
| Legend · Legend Item | 강도 범례를 보여 줄 때 | `@docs/contracts/Legend.md` |
| Video Card | 추천 영상으로 연결할 때 | `@docs/contracts/VideoCard.md` |
| Acupoint Item | 혈자리와 지압 방법을 접고 펼쳐 보여 줄 때 | `@docs/contracts/AcupointItem.md` |
| Header | 모든 화면 맨 위. 홈은 Type=Home(제목만), 나머지는 Type=Sub(뒤로가기 + 제목). 어두운 바탕 화면은 Tone=Dark | `@docs/contracts/Header.md` |
| Tab Bar | 화면 아래 주 메뉴. 넣는 화면은 '화면 구성'의 하단 탭 바 규칙을 따름. 칸 하나하나는 Figma Tab Item | `@docs/contracts/TabBar.md` |
| Sensation Visual | 감각을 선과 흐린 레이어로 보여 줄 때 (작게·크게·홈) | `@docs/contracts/SensationVisual.md` |
| Sensation Card | 감각 그림과 이름을 한 카드로 보여 줄 때 (감각 도감 목록, 보관함 이번 주 감각) | `@docs/contracts/SensationCard.md` |
| Folder Card | 보관함의 폴더를 보여 줄 때 | `@docs/contracts/FolderCard.md` |
| Content Item | 폴더 안에 저장한 지압 방법·영상을 보여 줄 때 | `@docs/contracts/ContentItem.md` |

모든 컴포넌트에 공통으로 적용되는 규칙은 다음과 같습니다.

- 변형은 Prop으로 고릅니다. Prop 이름은 Figma 속성 이름의 camelCase이고, 값은 Figma 베리언트 값 그대로입니다.
- "선택됨"은 Tag로 표현합니다. Button의 Pressed 상태로 표현하지 않습니다.
- Card 안 버튼의 기본값은 Alternative 종류, "지압 방법" 글자입니다.
- 감각 그림은 한 감각마다 같은 그림을 크기(작게·크게·홈)만 골라 씁니다.
- 감각 그림은 그림 안에 단색 바탕을 깔지 않습니다. 선 뒤의 흐린 갈색 레이어가 선을 받쳐 줍니다.
- Button과 Tag는 긴 글자를 줄바꿈하지 않습니다. Card와 Acupoint Item은 줄바꿈하고 높이가 늘어납니다.

## Do's and Don'ts

**Do**

- 색·여백·모서리·글꼴은 Semantic 토큰으로 쓴다.
- 컴포넌트의 변형은 Prop으로 고르고, Prop 값은 Figma 베리언트 값 그대로 쓴다.
- 비활성은 실제로 동작을 막는 방식으로 만든다.
- 선택 상태는 Tag로 표현한다.
- 강도는 색과 글자를 함께 보여 준다.
- 강도 색은 사용자가 설정한 통증 정도를 따르게 한다.
- 접힌 혈자리의 갈색 덮개는 그대로 둔다.
- 탭 바에서 지금 화면이 속한 탭만 초록 칸으로 표시한다.

**Don't**

- 헥사 코드, 임의 px 값, Atomic 토큰을 컴포넌트에 직접 넣지 않는다.
- `className`·`style`로 컴포넌트의 색을 덮어쓰지 않는다. 이 둘은 배치에만 쓴다.
- 색만 흐리게 바꿔서 비활성을 흉내 내지 않는다.
- Button의 Pressed 상태로 "선택됨"을 표현하지 않는다.
- 강도를 색만으로 전달하지 않는다.
- 홈 화면에 강도 색을 쓰지 않는다.
- 홈에서 바로 이동한 첫 화면(감각 탐색, 감각 도감, 보관함)에 하단 탭 바를 넣지 않는다.
