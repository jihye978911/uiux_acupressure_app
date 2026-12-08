import { useState } from 'react';
import { AcupointItem, Header, Legend, Tag, type SensationName } from '../../components';
import { ACUPOINTS, EXPLORE_SENSES, IMAGES, TODAY_SENSATION } from '../data';
import { goBack, navigate, to } from '../router';
import { Screen } from '../Screen';
import styles from './Explore.module.css';

const art = (name: string) => new URL(`${import.meta.env.BASE_URL}images/explore/${name}.svg`, document.baseURI).href;

/*
  몸 그림 위 레이어 (Figma 117:286 순서 그대로, 아래에서 위로).
  위치·크기는 component-sizes의 --ex-<id>-x/y/w/h, 회전 레이어는 --ex-<id>-iw/ih.
*/
type Layer = { id: string; file: string; rotate?: 'a' | 'b' | 'c'; flip?: boolean };
const LAYERS: Layer[] = [
  { id: 'e27', file: 'ellipse-27' },
  { id: 'v6', file: 'vector-6' },
  { id: 'v8', file: 'vector-8', flip: true },
  { id: 'v4', file: 'vector-4', rotate: 'a' },
  { id: 'v9', file: 'vector-9', rotate: 'a' },
  { id: 'v10', file: 'vector-10', rotate: 'b' },
  { id: 'v5', file: 'vector-5', rotate: 'c' },
  { id: 'e15', file: 'ellipse-15' },
  { id: 'g3', file: 'group-3' },
  { id: 'v7', file: 'vector-7' },
  { id: 'e21', file: 'ellipse-21' },
  { id: 'e29', file: 'ellipse-29' },
  { id: 'e30', file: 'ellipse-30' },
];

/** 강조 대상 혈자리 (Figma S3: 합곡을 펼치면 오른팔 선과 손 점이 바뀜) */
const HIGHLIGHT_POINT = '합곡';

/** S2·S3 감각 탐색 (Figma 117:286, 145:900) */
export function Explore({ sense, point }: { sense?: string; point?: string }) {
  const selected: SensationName = EXPLORE_SENSES.find((s) => s === sense) ?? TODAY_SENSATION;
  const open = ACUPOINTS.find((a) => a.name === point && a.expanded)?.name;
  const highlighted = open === HIGHLIGHT_POINT;
  const [bookmarks, setBookmarks] = useState<Set<string>>(() => new Set());

  // 태그·혈자리 상태는 주소에 남기되, 뒤로가기 기록은 쌓지 않음
  const update = (nextSense: string, nextPoint?: string) => navigate(to.explore(nextSense, nextPoint), { replace: true });

  const toggleBookmark = (name: string) =>
    setBookmarks((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });

  return (
    <Screen
      background={{ kind: 'dark' }}
      header={<Header type="Sub" tone="Dark" title="감각 탐색" onBack={() => goBack(to.home())} />}
    >
      <section className={styles.stage} aria-label="몸 그림">
        {/* 몸 그림은 보기 전용 (02 결정 D4: 몸을 눌러도 바뀌지 않음) */}
        <div className={styles.layers} aria-hidden="true">
          {LAYERS.filter((l) => l.id !== 'e21' || highlighted).flatMap((l) => {
            const file = l.id === 'v6' && highlighted ? 'vector-6-active' : l.file;
            const img = <img src={art(file)} alt="" />;
            const layer = (
              <span key={l.id} className={styles.layer} data-layer={l.id} data-flip={l.flip || undefined}>
                {l.rotate ? (
                  <span className={styles.rotated} data-rotate={l.rotate}>
                    {img}
                  </span>
                ) : (
                  img
                )}
              </span>
            );
            // Figma: 몸 사진은 Ellipse 27 바로 위
            return l.id === 'e27' ? [layer, <img key="body" className={styles.body} src={IMAGES.body} alt="" />] : [layer];
          })}
        </div>
        {highlighted && (
          <p className={[styles.pointLabel, 'text-body3'].join(' ')}>{HIGHLIGHT_POINT}</p>
        )}

        <p className={[styles.guide, 'text-body1'].join(' ')}>통증이 느껴지는 부분을 손으로 선택해주세요</p>
        {/* 세로 글자는 보기용, 화면 읽기 프로그램에는 아래 숨은 글자로 알림 (04 검증 V2) */}
        <p className={[styles.name, 'text-h1'].join(' ')} aria-hidden="true">
          {[...selected].map((ch, i) => (
            <span key={i}>{ch}</span>
          ))}
        </p>
        <p className="sr-only" aria-live="polite">
          선택한 감각: {selected}
        </p>
        <Legend className={styles.legend} aria-label="감각의 정도" />

        {/* 고른 감각은 Tag Selected로 표시 (DESIGN.md) */}
        <div className={styles.tags} role="group" aria-label="감각 고르기">
          {EXPLORE_SENSES.map((s) => (
            <Tag
              key={s}
              label={s}
              state={s === selected ? 'Selected' : 'Default'}
              onClick={() => update(s, open)}
            />
          ))}
        </div>
      </section>

      <section className={styles.acupoints} aria-label="추천 혈자리">
        {ACUPOINTS.map((a) => {
          const isOpen = open === a.name;
          return (
            <AcupointItem
              key={a.name}
              className={styles.acupoint}
              name={a.name}
              state={isOpen ? 'Expanded' : 'Collapsed'}
              expandable={Boolean(a.expanded)}
              photoSrc={isOpen && a.expanded ? a.expanded.photo : a.collapsedPhoto}
              illustrationSrc={a.expanded?.illustration}
              illustrationAlt={a.expanded?.illustrationAlt}
              steps={a.expanded?.steps}
              videos={a.expanded?.videos}
              onToggle={a.expanded ? () => update(selected, isOpen ? undefined : a.name) : undefined}
              onBookmark={() => toggleBookmark(a.name)}
              bookmarked={bookmarks.has(a.name)}
            />
          );
        })}
      </section>
    </Screen>
  );
}
