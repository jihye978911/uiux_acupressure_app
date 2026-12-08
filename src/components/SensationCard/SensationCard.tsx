import type { AnchorHTMLAttributes, HTMLAttributes } from 'react';
import { Button, type ButtonProps } from '../Button/Button';
import { SensationVisual, type SensationName } from '../SensationVisual/SensationVisual';
import styles from './SensationCard.module.css';

/** Figma Sensation Card › Type */
export type SensationCardType = '도감' | '이번 주';

/**
 * Figma 컴포넌트 `Sensation Card`(감각 카드)와 대응합니다.
 * | Figma 속성                         | Prop        | 쓰는 변형 |
 * |-----------------------------------|-------------|----------|
 * | Type                              | type        | 둘 다    |
 * | 감각 그림 (노출된 인스턴스) › Sensation | sensation   | 둘 다    |
 * | Name                              | name        | 이번 주  |
 * | Count                             | count       | 이번 주  |
 * | Card (노출된 인스턴스) › Sensation    | title       | 도감     |
 * | Card (노출된 인스턴스) › Description  | description | 도감     |
 * | Card (노출된 인스턴스) › Show Button  | showButton  | 도감     |
 * | Card (노출된 인스턴스) › Button       | button      | 도감     |
 *
 * Type에 따라 받을 수 있는 prop이 달라서 타입을 두 갈래로 나눴습니다.
 * 이번 주 카드는 눌러서 감각 상세로 이동하므로 링크(href)가 꼭 있어야 합니다.
 */
interface DexProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma: Type */
  type: '도감';
  /** Figma: 감각 그림 › Sensation */
  sensation: SensationName;
  /** Figma: Card › Sensation (감각 이름. 도감 카드는 Card의 Show Part=false라 부위 없이 감각 이름만 보임) */
  title?: string;
  /** Figma: Card › Description */
  description?: string;
  /** Figma: Card › Show Button (기본값 true) */
  showButton?: boolean;
  /** Figma: Card › Button (기본값 Type=Alternative, Label="설명") */
  button?: ButtonProps;
}

interface WeeklyProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Figma: Type */
  type: '이번 주';
  /** Figma: 감각 그림 › Sensation */
  sensation: SensationName;
  /** Figma: Name (기본값 감각 이름) */
  name?: string;
  /** Figma: Count (예: "이번 주 7번") */
  count: string;
  /** 감각 상세 주소 */
  href: string;
}

export type SensationCardProps = DexProps | WeeklyProps;

const DEFAULT_BUTTON: ButtonProps = { type: 'Alternative', state: 'Default', label: '설명' };

export function SensationCard(props: SensationCardProps) {
  if (props.type === '이번 주') {
    const { type, sensation, name = sensation, count, className, ...rest } = props;
    return (
      <a {...rest} data-type={type} className={[styles.card, className].filter(Boolean).join(' ')}>
        <SensationVisual sensation={sensation} size="Small" className={styles.weeklyVisual} />
        <span className={[styles.name, 'text-h2'].join(' ')}>{name}</span>
        <span className={[styles.count, 'text-body2'].join(' ')}>{count}</span>
      </a>
    );
  }

  const { type, sensation, title = sensation, description = '', showButton = true, button, className, ...rest } = props;
  return (
    <article {...rest} data-type={type} className={[styles.card, className].filter(Boolean).join(' ')}>
      <SensationVisual sensation={sensation} size="Small" />
      <div className={styles.body}>
        <p className={[styles.title, 'text-h3'].join(' ')}>{title}</p>
        <p className={[styles.description, 'text-body2'].join(' ')}>{description}</p>
        {showButton && <Button {...DEFAULT_BUTTON} {...button} className={styles.button} />}
      </div>
    </article>
  );
}
