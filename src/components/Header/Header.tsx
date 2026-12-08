import type { HTMLAttributes } from 'react';
import { BackIcon, BellIcon, ProfileIcon } from '../../icons/HeaderIcons';
import styles from './Header.module.css';

/** Figma Header › Type — 홈은 제목만, 하위 화면은 뒤로가기 + 제목 */
export type HeaderType = 'Home' | 'Sub';
/** Figma Header › Tone — 밝은 바탕 화면은 Light(진한 글자), 어두운 바탕 화면은 Dark(밝은 글자) */
export type HeaderTone = 'Light' | 'Dark';

/**
 * Figma 컴포넌트 `Header`(화면 위 머리 부분)와 대응합니다.
 * | Figma 속성 | Prop  |
 * |-----------|-------|
 * | Type      | type  |
 * | Tone      | tone  |
 * | Title     | title |
 *
 * onBack, onNotification, onProfile은 Figma에 없는 동작이라 코드에서만 받습니다.
 * Figma에는 Type=Home, Tone=Dark 변형이 없어서 타입으로 막습니다.
 * 뒤로가기가 있는 하위 화면(Type=Sub)은 onBack이 꼭 있어야 합니다.
 */
interface Common extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma: Title */
  title: string;
  /** 알림 버튼을 눌렀을 때 */
  onNotification?: () => void;
  /** 프로필 버튼을 눌렀을 때 */
  onProfile?: () => void;
}
export type HeaderProps =
  | (Common & { /** Figma: Type */ type: 'Home'; /** Figma: Tone */ tone?: 'Light'; onBack?: never })
  | (Common & { type: 'Sub'; tone?: HeaderTone; /** 뒤로가기를 눌렀을 때 */ onBack: () => void });

export function Header({ type, tone = 'Light', title, onBack, onNotification, onProfile, className, ...rest }: HeaderProps) {
  return (
    <header {...rest} data-type={type} data-tone={tone} className={[styles.header, className].filter(Boolean).join(' ')}>
      <div className={styles.titleRow}>
        {type === 'Sub' && (
          <button type="button" className={styles.back} aria-label="뒤로가기" onClick={onBack}>
            <BackIcon />
          </button>
        )}
        <h1 className={[styles.title, 'text-h1'].join(' ')}>{title}</h1>
      </div>
      {/* 갈 곳(동작)이 없으면 실제로 막음 — DESIGN.md "비활성은 실제로 막는다", 02 결정 C5: 모양은 Figma 그대로 */}
      <button
        type="button"
        className={styles.notification}
        aria-label="알림 보기"
        onClick={onNotification}
        disabled={!onNotification}
      >
        <BellIcon className={styles.bell} />
        <span className={styles.badge} aria-hidden="true" />
      </button>
      <button type="button" className={styles.profile} aria-label="내 정보" onClick={onProfile} disabled={!onProfile}>
        <ProfileIcon />
      </button>
    </header>
  );
}
