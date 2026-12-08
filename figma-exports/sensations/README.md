# 감각 그림 내보내기

Figma `Design system` 페이지의 **Sensation Visual** 컴포넌트에서 아래 7개를 SVG로 내보내 이 폴더에 넣습니다.

| Figma 변형 | 파일 이름 |
|---|---|
| Sensation=답답함, Size=Large | `답답함.svg` |
| Sensation=욱신거림, Size=Large | `욱신거림.svg` |
| Sensation=찌릿함, Size=Large | `찌릿함.svg` |
| Sensation=압박감, Size=Large | `압박감.svg` |
| Sensation=저림, Size=Large | `저림.svg` |
| Sensation=붓기, Size=Large | `붓기.svg` |
| Sensation=답답함, Size=Home | `답답함-Home.svg` |

**내보내는 방법:** 변형을 선택 → 오른쪽 아래 Export에서 `SVG` 선택 → Export.

**Small은 내보내지 않아도 됩니다.** Small은 Large를 같은 비율로 줄인 그림이라, 컴포넌트가 Large 파일에서 보이는 범위만 바꿔 씁니다.

넣은 뒤 `npm run sensations`를 실행하면, 색을 토큰(CSS 변수)으로 바꾼 파일이 `src/assets/sensations/`에 생깁니다. `npm run dev`와 `npm run build`도 자동으로 이 단계를 거칩니다.
