import type { HTMLAttributes } from 'react';
import { LegendItem, type LegendLevel } from './LegendItem';
import styles from './Legend.module.css';

/**
 * Figma 컴포넌트 `Legend`(강도 범례 박스).
 * Figma에는 속성이 없고 Legend Item 3개(약함·보통·심함)로 고정 구성입니다.
 */
export type LegendProps = HTMLAttributes<HTMLDivElement>;

const ITEMS: { level: LegendLevel; label: string }[] = [
  { level: 'Low', label: '약함' },
  { level: 'Medium', label: '보통' },
  { level: 'High', label: '심함' },
];

export function Legend({ className, ...rest }: LegendProps) {
  return (
    <div {...rest} role="list" className={[styles.legend, className].filter(Boolean).join(' ')}>
      {ITEMS.map((item) => (
        <LegendItem key={item.level} role="listitem" {...item} />
      ))}
    </div>
  );
}
