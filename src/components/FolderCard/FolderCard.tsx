import type { AnchorHTMLAttributes, CSSProperties } from 'react';
import styles from './FolderCard.module.css';

/**
 * Figma 컴포넌트 `Folder Card`(보관함 폴더)와 1:1로 대응합니다.
 * | Figma 속성         | Prop           |
 * |-------------------|----------------|
 * | Name              | name           |
 * | Count             | count          |
 * | Show Thumbnail 2  | showThumbnail2 |
 *
 * 아래는 Figma에서 이미지 채우기를 바꿔 쓰는 부분이라 속성이 없고 코드에서만 받습니다.
 * thumbnail1Src, thumbnail2Src, textureSrc
 * 폴더를 누르면 폴더 안 화면으로 가므로 링크(href)가 꼭 있어야 합니다.
 */
export interface FolderCardProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> {
  /** Figma: Name */
  name: string;
  /** Figma: Count (예: "3개" — 숫자와 '개'만 씀) */
  count: string;
  /** Figma: Show Thumbnail 2 (기본값 true). false면 두 번째 칸이 사라짐 */
  showThumbnail2?: boolean;
  /** 첫 번째 썸네일 이미지 */
  thumbnail1Src?: string;
  /** 두 번째 썸네일 이미지. 없으면 빈 칸으로 남음 (Figma와 같음) */
  thumbnail2Src?: string;
  /** 종이 질감 사진. 기본값은 public/images/paper-texture.png라 보통 넣지 않아도 됨 */
  textureSrc?: string;
  /** 폴더 안 화면 주소 */
  href: string;
}

/** 기본 종이 질감 — public/images/paper-texture.png (Figma 폴더 상세 '바탕 사진'을 색 보정까지 적용해 내보낸 것) */
export const PAPER_TEXTURE_SRC = `${import.meta.env.BASE_URL}images/paper-texture.png`;

/* CSS 변수 안의 url()은 CSS 파일 위치를 기준으로 풀리므로, 페이지 기준의 전체 주소로 바꿔 넣음 */
const bg = (src?: string) => (src ? `url("${new URL(src, document.baseURI).href}")` : 'none');

export function FolderCard({
  name,
  count,
  showThumbnail2 = true,
  thumbnail1Src,
  thumbnail2Src,
  textureSrc = PAPER_TEXTURE_SRC,
  className,
  style,
  ...rest
}: FolderCardProps) {
  const vars = {
    '--folder-texture': bg(textureSrc),
    '--folder-thumbnail-1': bg(thumbnail1Src),
    '--folder-thumbnail-2': bg(thumbnail2Src),
  } as CSSProperties;
  return (
    <a {...rest} className={[styles.card, className].filter(Boolean).join(' ')} style={{ ...vars, ...style }}>
      <span className={styles.thumbnails} aria-hidden="true">
        <span className={styles.thumbnail} data-slot="1" />
        {showThumbnail2 && <span className={styles.thumbnail} data-slot="2" />}
      </span>
      <span className={styles.info}>
        <span className={[styles.name, 'text-h2'].join(' ')}>{name}</span>
        <span className={[styles.count, 'text-body2'].join(' ')}>{count}</span>
      </span>
    </a>
  );
}
