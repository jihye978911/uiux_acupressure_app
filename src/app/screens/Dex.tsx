import { Header, LegendItem, SensationCard, SensationVisual } from '../../components';
import { SENSATIONS, findSensation } from '../data';
import { goBack, navigate, to } from '../router';
import { Screen } from '../Screen';
import { NotFound } from './NotFound';
import styles from './Dex.module.css';

/** S4 감각 도감 목록 (Figma 119:2204) — 한 단계 화면이라 Tab Bar 없음 */
export function Dex() {
  return (
    <Screen
      background={{ kind: 'light', photoHeight: '--size-photo-dex' }}
      header={<Header type="Sub" title="감각 도감" onBack={() => goBack(to.home())} />}
      padHeader
    >
      <div className={styles.list}>
        <p className={[styles.intro, 'text-body1'].join(' ')}>다양한 신체 감각의 특징과 시각적 표현을 살펴볼 수 있습니다.</p>
        <div className={styles.legendRow}>
          <span className={[styles.legendLabel, 'text-body3'].join(' ')}>감각의 정도에 따라 색이 달라져요</span>
          <div role="list" className={styles.legendItems}>
            <LegendItem role="listitem" level="Low" label="약함" />
            <LegendItem role="listitem" level="Medium" label="보통" />
            <LegendItem role="listitem" level="High" label="심함" />
          </div>
        </div>
        <ul className={styles.grid}>
          {SENSATIONS.map((s) => (
            <li key={s.name}>
              <SensationCard
                type="도감"
                sensation={s.name}
                description={s.summary}
                button={{ onClick: () => navigate(to.dexDetail(s.name)), 'aria-label': `${s.name} 설명 보기` }}
              />
            </li>
          ))}
        </ul>
      </div>
    </Screen>
  );
}

/** S5~S10 감각 상세 (Figma 113:1201 외) */
export function DexDetail({ sensation }: { sensation: string }) {
  const s = findSensation(sensation);
  if (!s) return <NotFound />;
  return (
    <Screen
      background={{ kind: 'light', photoHeight: '--size-photo-detail' }}
      header={<Header type="Sub" title="감각 도감" onBack={() => goBack(to.dex())} />}
      tab="감각 도감"
      padHeader
    >
      <article className={styles.detail}>
        <SensationVisual sensation={s.name} size="Large" className={styles.visual} />
        <div className={styles.text}>
          <header className={styles.titleBlock}>
            {s.kind && <p className={[styles.kind, 'text-body3'].join(' ')}>{s.kind}</p>}
            <h2 className={[styles.name, 'text-h2'].join(' ')}>{s.name}</h2>
            <p className={[styles.short, 'text-body2'].join(' ')}>{s.short}</p>
          </header>
          <section className={styles.block}>
            <h3 className={[styles.blockTitle, 'text-body1'].join(' ')}>구체적인 설명</h3>
            <p className={[styles.body, 'text-body2'].join(' ')}>{s.detail}</p>
          </section>
          <section className={styles.block}>
            <h3 className={[styles.blockTitle, 'text-body1'].join(' ')}>관련될 수 있는 불편감</h3>
            <ul className={[styles.related, 'text-body2'].join(' ')}>
              {s.related.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </section>
        </div>
      </article>
    </Screen>
  );
}
