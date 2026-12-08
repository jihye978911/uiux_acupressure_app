# Video Card 계약

추천 영상 썸네일입니다. 이미지 위에 어두운 덮개와 아래쪽 그라데이션이 깔리고, 누르면 영상으로 이동합니다.

- **코드:** `src/components/VideoCard/VideoCard.tsx`, `VideoCard.module.css`
- **Figma:** Design system 페이지 › `Video Card` (86×129)

## 1. 가져오기

```tsx
import { VideoCard, type VideoCardProps } from './components';
```

## 2. 속성

| Prop | 타입 | 기본값 | 필수 | 설명 |
|---|---|---|---|---|
| `title` | `string` | – | **필수** | 영상 제목. 화면에는 안 보이고 `aria-label`로 읽힘 |
| `imageSrc` | `string` | 없음 | – | 썸네일 이미지 주소. 없으면 `--surface-neutral-inverse` 배경 |
| `href` | `string` | 없음 | **사실상 필수** | 영상 주소. 없으면 키보드로 도달할 수 없음 (아래 참고) |
| 그 밖의 `<a>` 속성 | `target`, `rel`, `onClick`, `className` 등 | – | – | `children`은 받지 않음 |

| 층 (아래 → 위) | 토큰 |
|---|---|
| 이미지 | `imageSrc` |
| 그라데이션 | `--surface-gradient-black-clear` → `--surface-neutral-inverse`, 투명도 `--opacity-video-card-gradient` |
| 어두운 덮개 | `--surface-overlay-dark`, 투명도 `--opacity-video-card-dim` (Figma: '어둡게' 레이어, 불투명도 12%) |

크기 `--size-video-card-width` × `--size-video-card-height`, 모서리 `--radius-card-default`.

## 3. Figma ↔ Prop 대응

| Figma | 코드 Prop | 일대일 |
|---|---|---|
| (속성 없음) 인스턴스의 이미지 채우기 | `imageSrc` | ⚠️ |
| – | `title` | ➕ 코드 전용 |
| – | `href` 등 링크 속성 | ➕ 코드 전용 |

### 일대일이 아닌 것과 이유

| 항목 | 다른 점 | 이유 |
|---|---|---|
| `imageSrc` | Figma에는 속성이 없고 인스턴스의 **이미지 채우기를 직접 바꿔서** 씀 | Figma는 이미지 교체를 속성으로 노출하지 않음. 코드는 이미지를 값으로 받아야 함 |
| `title` | Figma에 없음, 코드에서 **필수** | 썸네일은 그림이라 화면 읽기 프로그램이 읽을 글자가 없음. 영상 제목이 없으면 "링크"로만 읽힘 |
| `href` | Figma에 없음 | Figma 시안에는 이동 동작이 표현되지 않음. 코드는 실제로 이동해야 함 |
| 모서리 | Figma 원본 시안은 6.44, 컴포넌트는 `--radius-card-default`(7) | Figma 컴포넌트를 만들 때 가장 가까운 토큰으로 맞춤 |

## 4. 제대로 쓰는지 확인하는 방법

**자동**
- `npm run typecheck` — `title`이 없으면 오류
- `npm run check:tokens`

**사람이 점검**
- [ ] `href`를 넣었다 (**타입 검사가 잡지 못함**)
- [ ] 외부 영상이면 `target="_blank"`와 함께 `rel="noopener noreferrer"`를 넣었다
- [ ] `title`이 영상마다 다르고 내용을 설명한다
- [ ] 여러 장을 나열할 때 부모 간격을 토큰으로 줬다 (`--space-gap-m`)

## 5. 정상 사용 예시

```tsx
<VideoCard
  title="합곡혈 위치와 지압 방법 (한의사 설명)"
  imageSrc={thumb}
  href="https://www.youtube.com/watch?v=…"
  target="_blank"
  rel="noopener noreferrer"
/>

// 앱 안 영상 화면으로 이동
<VideoCard title="족삼리 지압 따라하기" imageSrc={thumb} href={`/videos/${id}`} />
```

## 6. 반례 — 시스템을 우회하는 사용

```tsx
// ❌ href 없음 — Tab으로 도달 불가. 타입 검사도 못 잡음
<VideoCard title="합곡혈 영상" imageSrc={thumb} onClick={play} />
// ✅ <VideoCard title="합곡혈 영상" imageSrc={thumb} href={url} />

// ❌ 덮개 색·투명도를 직접 바꿈
<VideoCard title="영상" style={{ '--opacity-video-card-dim': 0.5 } as React.CSSProperties} />

// ❌ 크기를 바꿈 — 시안 비율(86×129)이 깨짐
<VideoCard title="영상" style={{ width: 120 }} />

// ❌ 썸네일을 img로 직접 만듦 — 덮개·그라데이션·모서리 토큰이 빠짐
<a href={url}><img src={thumb} style={{ borderRadius: 6 }} /></a>

// ❌ title에 "영상"처럼 같은 말만 넣음 — 화면 읽기 프로그램에서 구분 불가
{videos.map((v) => <VideoCard key={v.id} title="영상" href={v.url} />)}
```

## 7. 접근성 요구사항

### 키보드
- `href`가 있으면 `Tab`으로 도달하고 `Enter`로 이동합니다.
- **`href`가 없으면 `Tab` 순서에서 빠집니다.** (`href` 없는 카드는 건너뛰는 것을 확인함) 그래서 `href`는 반드시 넣습니다.
- **알려진 한계:** `href`를 타입에서 필수로 강제하지 않습니다. 다음 버전에서 필수로 바꾸는 것을 검토합니다.

### 포커스
- **알려진 한계:** 포커스 표시가 **브라우저 기본 모양**입니다. 다른 컴포넌트의 `--border-brand-primary` 테두리와 다릅니다. 지우지는 않습니다(`outline: none` 금지). 통일하려면 `VideoCard.module.css`에 `:focus-visible` 규칙을 추가합니다.

### 긴 텍스트
- 화면에 글자가 없어서 해당 없습니다. `title`은 길어도 `aria-label`로만 읽힙니다.
- 썸네일 이미지 안에 글자가 들어 있으면 그 내용을 `title`에 포함합니다.

### 이미지
- 썸네일은 CSS 배경이라 대체 텍스트가 없습니다. 링크 이름(`title`)이 그 역할을 합니다.
