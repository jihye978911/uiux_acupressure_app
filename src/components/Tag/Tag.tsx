import type { ButtonHTMLAttributes } from 'react';
import styles from './Tag.module.css';

/** Figma Tag › State */
export type TagState = 'Default' | 'Selected';

/**
 * Figma 컴포넌트 `Tag`(감각 태그)와 1:1로 대응합니다.
 * | Figma 속성 | Prop  |
 * |-----------|-------|
 * | State     | state |
 * | Label     | label |
 */
export interface TagProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'type'> {
  /** Figma: State (기본값 Default) */
  state?: TagState;
  /** Figma: Label (기본값 "답답함") */
  label?: string;
}

export function Tag({ state = 'Default', label = '답답함', className, ...rest }: TagProps) {
  return (
    <button
      {...rest}
      type="button"
      aria-pressed={state === 'Selected'}
      data-state={state}
      className={[styles.tag, 'text-body2', className].filter(Boolean).join(' ')}
    >
      {label}
    </button>
  );
}
