import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowRightIcon } from '../../icons/ArrowRightIcon';
import styles from './Button.module.css';

/** Figma Button › Type */
export type ButtonType = 'Main' | 'Alternative' | 'Outlined';
/** Figma Button › State */
export type ButtonState = 'Default' | 'Pressed' | 'Disabled';

/**
 * Figma 컴포넌트 `Button`과 1:1로 대응합니다.
 * | Figma 속성  | Prop       |
 * |------------|------------|
 * | Type       | type       |
 * | State      | state      |
 * | Label      | label      |
 * | Show Icon  | showIcon   |
 * | Icon       | icon       |
 */
export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'children' | 'disabled'> {
  /** Figma: Type (기본값 Main) */
  type?: ButtonType;
  /** Figma: State (기본값 Default). Disabled면 실제로 비활성화되고, 누르는 동안에는 자동으로 Pressed 모양이 됩니다. */
  state?: ButtonState;
  /** Figma: Label (기본값 "버튼") */
  label?: string;
  /** Figma: Show Icon (기본값 true) */
  showIcon?: boolean;
  /** Figma: Icon — Instance swap (기본값 Icon/Arrow Right) */
  icon?: ReactNode;
  /** HTML button의 type. Figma의 Type과 이름이 겹쳐서 따로 받습니다. */
  htmlType?: 'button' | 'submit' | 'reset';
}

export function Button({
  type = 'Main',
  state = 'Default',
  label = '버튼',
  showIcon = true,
  icon,
  htmlType = 'button',
  className,
  ...rest
}: ButtonProps) {
  const disabled = state === 'Disabled';
  return (
    <button
      {...rest}
      type={htmlType}
      disabled={disabled}
      data-type={type}
      data-state={state}
      className={[styles.button, 'text-body1', className].filter(Boolean).join(' ')}
    >
      <span className={styles.label}>{label}</span>
      {showIcon && <span className={styles.icon}>{icon ?? <ArrowRightIcon />}</span>}
    </button>
  );
}
