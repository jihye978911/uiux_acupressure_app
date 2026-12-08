import type { AnchorHTMLAttributes, CSSProperties } from 'react';
import styles from './VideoCard.module.css';

/**
 * Figma 컴포넌트 `Video Card`(추천 영상 썸네일).
 * Figma에는 속성이 없고 이미지 채우기를 바꿔서 씁니다. 코드에서는 그 이미지를 imageSrc로 받습니다.
 */
export interface VideoCardProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> {
  /** 썸네일 이미지 (Figma: 이미지 채우기) */
  imageSrc?: string;
  /** 영상 제목 — 화면 읽기 프로그램용 */
  title: string;
}

export function VideoCard({ imageSrc, title, className, style, ...rest }: VideoCardProps) {
  const imageStyle = imageSrc ? ({ '--video-card-image': `url("${imageSrc}")` } as CSSProperties) : undefined;
  return (
    <a
      {...rest}
      aria-label={title}
      className={[styles.card, className].filter(Boolean).join(' ')}
      style={{ ...imageStyle, ...style }}
    />
  );
}
