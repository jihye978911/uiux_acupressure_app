import { Button, Card, Header, SensationVisual } from '../../components';
import { HOME_CARDS, TODAY_SENSATION } from '../data';
import { navigate, to } from '../router';
import { Screen } from '../Screen';
import styles from './Home.module.css';

const glow = (n: number) => new URL(`${import.meta.env.BASE_URL}images/home/glow-${n}.svg`, document.baseURI).href;

/** S1 홈 (Figma 49:781) */
export function Home() {
  return (
    <Screen
      background={{ kind: 'light', photoHeight: '--size-photo-home' }}
      header={<Header type="Home" title="홈" />}
      tab="홈"
      behindPhoto={
        // Figma: Ellipse 22·15는 바탕 사진(45%) 아래, 21·23은 위
        <div className={styles.art}>
          {[22, 15].map((n) => (
            <span key={n} className={styles.glow} data-glow={n}>
              <img src={glow(n)} alt="" />
            </span>
          ))}
        </div>
      }
    >
      <section className={styles.hero} aria-labelledby="today-sensation">
        {/* 그림과 빛 번짐: Figma 390 화면 기준 위치. Figma 레이어 순서대로 감각 그림 위에 Ellipse 21·23 */}
        <div className={styles.art} aria-hidden="true">
          <SensationVisual sensation={TODAY_SENSATION} size="Home" className={styles.visual} />
          {[21, 23].map((n) => (
            <span key={n} className={styles.glow} data-glow={n}>
              <img src={glow(n)} alt="" />
            </span>
          ))}
        </div>

        <p className={[styles.subtitle, 'text-body3'].join(' ')}>몸속에 뭔가 머물러 있는 듯한 감각</p>
        <h2 id="today-sensation" className={[styles.name, 'text-h1'].join(' ')} aria-label={TODAY_SENSATION}>
          {[...TODAY_SENSATION].map((ch, i) => (
            <span key={i} aria-hidden="true">
              {ch}
            </span>
          ))}
        </h2>
        <Button
          type="Main"
          label="통증 해결책 알아보기"
          className={styles.cta}
          onClick={() => navigate(to.explore(TODAY_SENSATION))}
        />
      </section>

      {/* 카드 줄: 가로로 밀어서 봄 (02 결정 D2) */}
      <ul className={styles.cards} aria-label="부위별 감각 제안">
        {HOME_CARDS.map((card) => (
          <li key={card.part}>
            <Card
              part={card.part}
              sensation={card.sensation}
              description={card.description}
              button={{ onClick: () => navigate(to.explore(card.sensation)), 'aria-label': `${card.part} ${card.sensation} 지압 방법 보기` }}
            />
          </li>
        ))}
      </ul>

      <section className={styles.tip} aria-labelledby="tip-title">
        <div className={styles.tipHead}>
          <h2 id="tip-title" className={[styles.tipTitle, 'text-h2'].join(' ')}>
            측두근 마사지
          </h2>
          <p className={[styles.tipLabel, 'text-body3'].join(' ')}>오늘의 직장인 휴식 제안</p>
        </div>
        <p className={[styles.tipText, 'text-body2'].join(' ')}>
          머리가 욱신거린다면, 양쪽 관자놀이에 손가락을 올리고 작은 원을 그리듯 천천히 마사지해 보세요.
        </p>
      </section>
    </Screen>
  );
}
