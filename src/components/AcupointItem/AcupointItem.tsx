import type { CSSProperties, HTMLAttributes } from 'react';
import { ArchiveIcon } from '../../icons/ArchiveIcon';
import { VideoCard, type VideoCardProps } from '../VideoCard/VideoCard';
import styles from './AcupointItem.module.css';

/** Figma Acupoint Item › State */
export type AcupointState = 'Collapsed' | 'Expanded';

/**
 * Figma 컴포넌트 `Acupoint Item`(혈자리 아코디언)과 1:1로 대응합니다.
 * | Figma 속성   | Prop      |
 * |-------------|-----------|
 * | State       | state     |
 * | Name        | name      |
 * | Show Video  | showVideo |
 *
 * 아래 prop들은 Figma에서 인스턴스 안의 이미지·문구를 직접 바꾸던 부분이라 속성은 없고 코드에서만 받습니다.
 * photoSrc, illustrationSrc, steps, videos, onToggle, onBookmark
 */
export interface AcupointItemProps extends HTMLAttributes<HTMLElement> {
  /** Figma: State (기본값 Collapsed) */
  state?: AcupointState;
  /** Figma: Name (기본값 "족삼리") */
  name?: string;
  /** Figma: Show Video (기본값 true) — Expanded에서만 보임 */
  showVideo?: boolean;
  /** 배경 사진 (Figma: 사진 채우기) */
  photoSrc?: string;
  /** 지압 방법 일러스트. Figma처럼 선 모양만 따서 Surface/Neutral/Inverse 색으로 칠합니다. */
  illustrationSrc?: string;
  /** 일러스트 설명 (대체 텍스트) */
  illustrationAlt?: string;
  /** 지압 단계 설명 */
  steps?: string[];
  /** 추천 영상 */
  videos?: VideoCardProps[];
  /** 머리 부분을 눌렀을 때 (접기/펼치기) */
  onToggle?: () => void;
  /** 보관 버튼을 눌렀을 때 */
  onBookmark?: () => void;
  /** 보관됨 여부. Figma에 보관된 모양이 없어서 모양은 그대로 두고 화면 읽기 프로그램에만 알림 (02 결정 D4) */
  bookmarked?: boolean;
  /** 펼칠 수 있는지 (기본값 true). 펼친 내용이 없는 혈자리는 false로 머리 버튼을 실제로 막음 (02 결정 D4) */
  expandable?: boolean;
}

export function AcupointItem({
  state = 'Collapsed',
  name = '족삼리',
  showVideo = true,
  photoSrc,
  illustrationSrc,
  illustrationAlt = '',
  steps = [],
  videos = [],
  onToggle,
  onBookmark,
  bookmarked,
  expandable = true,
  className,
  style,
  ...rest
}: AcupointItemProps) {
  const expanded = state === 'Expanded';
  const vars = {
    ...(photoSrc ? { '--acupoint-photo': `url("${photoSrc}")` } : {}),
    ...(illustrationSrc ? { '--guide-illustration': `url("${illustrationSrc}")` } : {}),
  } as CSSProperties;

  return (
    <section
      {...rest}
      data-state={state}
      className={[styles.item, className].filter(Boolean).join(' ')}
      style={{ ...vars, ...style }}
    >
      <div className={styles.photo} aria-hidden="true" />
      {expanded ? <div className={styles.panel} aria-hidden="true" /> : <div className={styles.overlay} aria-hidden="true" />}

      <div className={styles.header}>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={expandable ? expanded : undefined}
          onClick={onToggle}
          disabled={!expandable}
        >
          <span className={styles.dot} aria-hidden="true" />
          <span className={[styles.name, 'text-h2'].join(' ')}>{name}</span>
        </button>
        {expanded && (
          <button
            type="button"
            className={styles.bookmark}
            aria-label={`${name} 보관하기`}
            aria-pressed={bookmarked === undefined ? undefined : bookmarked}
            onClick={onBookmark}
          >
            <ArchiveIcon />
          </button>
        )}
      </div>

      {expanded && (
        <div className={styles.content}>
          <div className={styles.guide}>
            <p className={[styles.sectionTitle, 'text-body1'].join(' ')}>지압방법</p>
            {illustrationSrc && <div className={styles.illustration} role="img" aria-label={illustrationAlt} />}
            {steps.length > 0 && (
              <ul className={[styles.steps, 'text-body2'].join(' ')}>
                {steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            )}
          </div>

          {showVideo && (
            <div className={styles.video}>
              <p className={[styles.sectionTitle, 'text-body1'].join(' ')}>추천영상</p>
              <p className={[styles.caption, 'text-body2'].join(' ')}>해당 지압 방법을 알려주는 영상을 추천드려요.</p>
              {videos.length > 0 && (
                <div className={styles.videoList}>
                  {videos.map((video) => (
                    <VideoCard key={video.title} {...video} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
