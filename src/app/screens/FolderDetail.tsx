import { useState } from 'react';
import { ContentItem, Header, Tag } from '../../components';
import type { Folder, FolderContent } from '../data';
import { goBack, navigate, to } from '../router';
import { Screen } from '../Screen';
import { NotFound } from './NotFound';
import styles from './FolderDetail.module.css';

const FILTERS = ['전체', '지압 방법', '영상'] as const;
type Filter = (typeof FILTERS)[number];

/* '자세히 보기'와 줄 누르기는 같은 동작 (02 결정 D4) */
function open(content: FolderContent) {
  if (content.type === '영상') window.open(content.href, '_blank', 'noopener,noreferrer');
  else navigate(to.explore(content.sense));
}

/** S13 폴더 상세 (Figma 113:2729) */
export function FolderDetail({ folder }: { folder?: Folder }) {
  const [filter, setFilter] = useState<Filter>('전체');
  if (!folder) return <NotFound />;

  const contents = folder.contents ?? [];
  const shown = filter === '전체' ? contents : contents.filter((c) => c.type === filter);

  return (
    <Screen
      background={{ kind: 'folder' }}
      header={<Header type="Sub" tone="Dark" title={folder.name} onBack={() => goBack(to.archive())} />}
      tab="보관함"
      padHeader
    >
      <div className={styles.page}>
        <h2 className={[styles.count, 'text-h2'].join(' ')}>저장한 정보 {contents.length}개</h2>
        <div className={styles.filters} role="group" aria-label="종류 고르기">
          {FILTERS.map((f) => (
            <Tag key={f} label={f} state={f === filter ? 'Selected' : 'Default'} onClick={() => setFilter(f)} />
          ))}
        </div>

        {shown.length > 0 ? (
          <ul className={styles.list}>
            {shown.map((c) => (
              <li key={c.id}>
                {/* 버튼 클릭도 여기로 올라와서 한 번만 실행됨 */}
                {c.type === '지압 방법' ? (
                  <ContentItem
                    type="지압 방법"
                    title={c.title}
                    description={c.description}
                    thumbnailSrc={c.thumbnailSrc}
                    className={styles.item}
                    onClick={() => open(c)}
                    button={{ 'aria-label': `${c.title} 자세히 보기` }}
                  />
                ) : (
                  <ContentItem
                    type="영상"
                    title={c.title}
                    thumbnailSrc={c.thumbnailSrc}
                    className={styles.item}
                    onClick={() => open(c)}
                    button={{ 'aria-label': `${c.title} 영상 새 창에서 보기` }}
                  />
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className={[styles.empty, 'text-body2'].join(' ')}>
            {contents.length === 0 ? '아직 저장한 정보가 없어요.' : '이 종류로 저장한 정보가 없어요.'}
          </p>
        )}
      </div>
    </Screen>
  );
}
