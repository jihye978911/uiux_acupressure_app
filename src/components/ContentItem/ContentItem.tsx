import type { CSSProperties, HTMLAttributes } from 'react';
import { Button, type ButtonProps } from '../Button/Button';
import styles from './ContentItem.module.css';

/** Figma Content Item › Type — 화면의 종류 라벨에도 이 글자가 그대로 나옵니다 */
export type ContentItemType = '지압 방법' | '영상';

/**
 * Figma 컴포넌트 `Content Item`(폴더 안 저장한 콘텐츠)과 1:1로 대응합니다.
 * | Figma 속성                     | Prop        | 쓰는 변형  |
 * |-------------------------------|-------------|-----------|
 * | Type                          | type        | 둘 다     |
 * | Title                         | title       | 둘 다     |
 * | Description                   | description | 지압 방법 |
 * | 자세히 보기 버튼 (노출된 인스턴스) | button      | 둘 다     |
 *
 * thumbnailSrc는 Figma에서 이미지 채우기를 바꿔 쓰는 부분이라 코드에서만 받습니다.
 * 영상 변형에는 Figma에 설명 칸이 없어서 description을 받지 않습니다.
 */
interface Common extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma: Title */
  title: string;
  /** 썸네일 이미지 (지압 방법: 정사각 사진, 영상: 세로 썸네일) */
  thumbnailSrc?: string;
  /** Figma: 자세히 보기 버튼 (기본값 Type=Alternative, Label="자세히 보기") */
  button?: ButtonProps;
}
export type ContentItemProps =
  | (Common & { /** Figma: Type */ type: '지압 방법'; /** Figma: Description */ description?: string })
  | (Common & { type: '영상'; description?: never });

const DEFAULT_BUTTON: ButtonProps = { type: 'Alternative', state: 'Default', label: '자세히 보기' };

export function ContentItem({ type, title, description, thumbnailSrc, button, className, style, ...rest }: ContentItemProps) {
  const vars = (thumbnailSrc ? { '--content-thumbnail': `url("${thumbnailSrc}")` } : {}) as CSSProperties;
  return (
    <article {...rest} data-type={type} className={[styles.item, className].filter(Boolean).join(' ')} style={{ ...vars, ...style }}>
      <div className={styles.thumbnail} aria-hidden="true" />
      <div className={styles.body}>
        <p className={[styles.category, 'text-body3'].join(' ')}>{type}</p>
        <p className={[styles.title, 'text-h2'].join(' ')}>{title}</p>
        {type === '지압 방법' && description && (
          <p className={[styles.description, 'text-body3'].join(' ')}>{description}</p>
        )}
        <Button {...DEFAULT_BUTTON} {...button} className={styles.button} />
      </div>
    </article>
  );
}
