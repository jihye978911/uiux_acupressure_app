import type { HTMLAttributes, ReactNode } from 'react';
import { ArchiveIcon } from '../../icons/ArchiveIcon';
import { DexIcon, ExploreIcon, HomeIcon } from '../../icons/TabIcons';
import styles from './TabBar.module.css';

/** Figma Tab Bar › Active (지금 화면이 속한 탭) */
export type TabBarActive = '홈' | '감각 탐색' | '감각 도감' | '보관함';

/** 탭 순서와 아이콘. Figma 변형 안의 순서와 같습니다. */
const TABS: { label: TabBarActive; icon: ReactNode }[] = [
  { label: '홈', icon: <HomeIcon /> },
  { label: '감각 탐색', icon: <ExploreIcon /> },
  { label: '감각 도감', icon: <DexIcon /> },
  { label: '보관함', icon: <ArchiveIcon /> },
];

/**
 * Figma 컴포넌트 `Tab Bar`(하단 탭 바)와 1:1로 대응합니다. 칸 하나하나는 Figma `Tab Item`(State=Default / Active)입니다.
 * | Figma 속성 | Prop   |
 * |-----------|--------|
 * | Active    | active |
 *
 * hrefs는 Figma에 없는 값입니다. 각 탭이 이동할 주소를 코드에서만 받습니다.
 * 어느 화면에 넣는지는 DESIGN.md의 '하단 탭 바' 규칙을 따릅니다.
 */
export interface TabBarProps extends HTMLAttributes<HTMLElement> {
  /** Figma: Active (기본값 홈) */
  active?: TabBarActive;
  /** 탭마다 이동할 주소 */
  hrefs: Record<TabBarActive, string>;
}

export function TabBar({ active = '홈', hrefs, className, ...rest }: TabBarProps) {
  return (
    <nav {...rest} aria-label="주 메뉴" className={[styles.bar, className].filter(Boolean).join(' ')}>
      {TABS.map(({ label, icon }) => (
        <a
          key={label}
          href={hrefs[label]}
          aria-current={label === active ? 'page' : undefined}
          data-active={label === active}
          className={styles.tab}
        >
          <span className={styles.icon}>{icon}</span>
          <span className="text-body1">{label}</span>
        </a>
      ))}
    </nav>
  );
}
