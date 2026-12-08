import type { CSSProperties, ReactNode } from 'react';
import { TabBar, type TabBarActive } from '../components';
import { PAPER_TEXTURE_SRC } from '../components/FolderCard/FolderCard';
import { IMAGES } from './data';
import { to } from './router';
import styles from './Screen.module.css';

/**
 * 화면 틀 (02 결정 D1·D2·D5)
 * - PC에서는 390 화면을 가운데에 두고, 양옆은 Surface/Neutral/Primary
 * - 360~389는 화면 폭만 줄어듦. Header는 위에, Tab Bar는 아래에 붙어 있음
 * - Header는 내용 위에 겹쳐 놓음 (Figma처럼 화면 좌표가 Header 밑에서부터가 아니라 화면 맨 위부터)
 */
export type ScreenBackground =
  /** 밝은 바탕 사진 (홈·도감·보관함). photoHeight는 component-sizes의 변수 이름 */
  | { kind: 'light'; photoHeight: string }
  /** 어두운 바탕 사진 + 뒤집은 사진 (감각 탐색) */
  | { kind: 'dark' }
  /** 초록 + 종이 질감 (폴더 상세) */
  | { kind: 'folder' };

const TAB_HREFS: Record<TabBarActive, string> = {
  홈: to.home(),
  '감각 탐색': to.explore(),
  '감각 도감': to.dex(),
  보관함: to.archive(),
};

interface ScreenProps {
  background: ScreenBackground;
  header: ReactNode;
  /** 있으면 Tab Bar를 보여 줌 (DESIGN.md: 홈과 두 단계 이상 들어간 화면만) */
  tab?: TabBarActive;
  /** 내용 위 Header 높이만큼 비울지 (Figma에서 내용이 Header 아래에서 시작하는 화면) */
  padHeader?: boolean;
  /** 바탕 사진 아래에 깔리는 그림 (Figma에서 사진 레이어보다 아래에 있는 빛 번짐 등) */
  behindPhoto?: ReactNode;
  children: ReactNode;
}

export function Screen({ background, header, tab, padHeader = false, behindPhoto, children }: ScreenProps) {
  return (
    <div className={styles.frame} data-bg={background.kind}>
      <div className={styles.bg} aria-hidden="true">
        {behindPhoto}
        {background.kind === 'light' && (
          <div className={styles.photoLight} style={{ height: `var(${background.photoHeight})` } as CSSProperties}>
            <img src={IMAGES.bgLight} alt="" />
          </div>
        )}
        {background.kind === 'dark' && (
          <div className={styles.photoDark}>
            <img src={IMAGES.bgDark} alt="" />
            <img src={IMAGES.bgDark} alt="" className={styles.flipped} />
          </div>
        )}
        {background.kind === 'folder' && (
          <div className={styles.paper} style={{ backgroundImage: `url("${new URL(PAPER_TEXTURE_SRC, document.baseURI).href}")` }} />
        )}
      </div>

      <div className={styles.headerSlot}>{header}</div>

      <main className={[styles.content, padHeader ? styles.padHeader : ''].filter(Boolean).join(' ')}>{children}</main>

      {tab && (
        <div className={styles.tabSlot}>
          <TabBar active={tab} hrefs={TAB_HREFS} />
        </div>
      )}
    </div>
  );
}
