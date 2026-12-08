import type { HTMLAttributes } from 'react';
import { Button, type ButtonProps } from '../Button/Button';
import styles from './Card.module.css';

/**
 * Figma 컴포넌트 `Card`(증상 카드)와 1:1로 대응합니다.
 * | Figma 속성                | Prop        |
 * |--------------------------|-------------|
 * | Part                     | part        |
 * | Sensation                | sensation   |
 * | Show Part                | showPart    |
 * | Description              | description |
 * | Show Button              | showButton  |
 * | Button (노출된 인스턴스)    | button      |
 *
 * 제목은 "부위 · 감각" 모양입니다. 부위와 감각 사이의 점은 Figma의 Dot과 같습니다.
 */
export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma: Part — 부위 (기본값 "머리") */
  part?: string;
  /** Figma: Sensation — 감각 (기본값 "답답함") */
  sensation?: string;
  /** Figma: Show Part (기본값 true). false면 부위와 점이 사라지고 감각만 보임 */
  showPart?: boolean;
  /** Figma: Description */
  description?: string;
  /** Figma: Show Button (기본값 true) */
  showButton?: boolean;
  /** Figma에서 노출된 Button 인스턴스의 속성 (기본값 Type=Alternative, Label="지압 방법") */
  button?: ButtonProps;
}

const DEFAULT_BUTTON: ButtonProps = { type: 'Alternative', state: 'Default', label: '지압 방법' };

export function Card({
  part = '머리',
  sensation = '답답함',
  showPart = true,
  description = '화면을 너무 오래 보셨나요? 잠시 눈을 쉬게 하고 시원한 바람을 쐬어보세요.',
  showButton = true,
  button,
  className,
  ...rest
}: CardProps) {
  return (
    <article {...rest} className={[styles.card, className].filter(Boolean).join(' ')}>
      <p className={[styles.title, 'text-h3'].join(' ')}>
        {showPart && (
          <>
            <span>{part}</span>
            <span className={styles.dot} aria-hidden="true" />
          </>
        )}
        <span>{sensation}</span>
      </p>
      <p className={[styles.description, 'text-body2'].join(' ')}>{description}</p>
      {showButton && <Button {...DEFAULT_BUTTON} {...button} className={styles.button} />}
    </article>
  );
}
