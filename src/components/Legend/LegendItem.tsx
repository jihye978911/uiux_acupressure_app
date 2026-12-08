import type { HTMLAttributes } from 'react';
import styles from './Legend.module.css';

/** Figma Legend Item › Level */
export type LegendLevel = 'Low' | 'Medium' | 'High';

/**
 * Figma 컴포넌트 `Legend Item`(강도 범례 한 줄)과 1:1로 대응합니다.
 * | Figma 속성 | Prop  |
 * |-----------|-------|
 * | Level     | level |
 * | Label     | label |
 */
export interface LegendItemProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma: Level (기본값 Low) */
  level?: LegendLevel;
  /** Figma: Label (기본값 "약함") */
  label?: string;
}

export function LegendItem({ level = 'Low', label = '약함', className, ...rest }: LegendItemProps) {
  return (
    <div {...rest} data-level={level} className={[styles.item, className].filter(Boolean).join(' ')}>
      <span className={styles.dot} aria-hidden="true" />
      <span className={[styles.label, 'text-body3'].join(' ')}>{label}</span>
    </div>
  );
}
