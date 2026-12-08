import { useId, useMemo, type HTMLAttributes } from 'react';
import styles from './SensationVisual.module.css';

/** Figma Sensation Visual › Sensation */
export type SensationName = '답답함' | '욱신거림' | '찌릿함' | '압박감' | '저림' | '붓기';
/** Figma Sensation Visual › Size */
export type SensationSize = 'Small' | 'Large' | 'Home';

/**
 * 그림 파일: src/assets/sensations/{감각}.svg (Large), 답답함-Home.svg (Home)
 * scripts/build-sensation-svgs.mjs가 figma-exports/sensations/의 Figma 내보내기 파일을 토큰 색으로 바꿔 만듭니다.
 */
const FILES = import.meta.glob('../../assets/sensations/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;
const fileOf = (name: string) => FILES[`../../assets/sensations/${name}.svg`];

/**
 * Small은 Large와 같은 그림을 비율대로 줄인 것입니다(선 두께·흐림도 같은 비율).
 * 그래서 Large 그림에서 Small 프레임이 보여 주는 범위(viewBox)만 바꿔 씁니다. 값은 Figma에서 계산했습니다.
 */
const SMALL_VIEW: Record<SensationName, string> = {
  답답함: '0 0 334.23 334.23',
  욱신거림: '8 8 334.23 334.23',
  찌릿함: '8 8 334 334',
  압박감: '8 8 334 334',
  저림: '0 0 334.23 334.23',
  붓기: '0 0 333.66 334',
};

/**
 * Figma 컴포넌트 `Sensation Visual`(감각 그림)과 1:1로 대응합니다.
 * | Figma 속성 | Prop      |
 * |-----------|-----------|
 * | Sensation | sensation |
 * | Size      | size      |
 *
 * Size=Home은 Figma에 답답함만 있어서 타입도 답답함으로 제한합니다.
 */
export type SensationVisualProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> &
  (
    | { /** Figma: Sensation */ sensation: SensationName; /** Figma: Size (기본값 Small) */ size?: 'Small' | 'Large' }
    | { sensation: '답답함'; size: 'Home' }
  );

export function SensationVisual({ sensation, size = 'Small', className, ...rest }: SensationVisualProps) {
  const uid = useId().replace(/:/g, '');
  const markup = useMemo(() => {
    const raw = fileOf(size === 'Home' ? `${sensation}-Home` : sensation);
    if (!raw) return '';
    // 같은 화면에 여러 개를 넣어도 필터·마스크 id가 겹치지 않게 앞에 고유값을 붙임
    let svg = raw
      .replace(/\bid="([^"]+)"/g, `id="${uid}-$1"`)
      .replace(/url\(#([^)]+)\)/g, `url(#${uid}-$1)`)
      .replace(/href="#([^"]+)"/g, `href="#${uid}-$1"`);
    if (size === 'Small') svg = svg.replace(/viewBox="[^"]*"/, `viewBox="${SMALL_VIEW[sensation]}"`);
    return svg;
  }, [sensation, size, uid]);

  return (
    <span
      role="img"
      aria-label={`${sensation} 감각 그림`}
      {...rest}
      data-size={size}
      data-missing={markup ? undefined : true}
      className={[styles.visual, className].filter(Boolean).join(' ')}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
