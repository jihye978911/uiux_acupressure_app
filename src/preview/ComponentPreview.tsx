import { useState } from 'react';
import {
  AcupointItem,
  Button,
  Card,
  ContentItem,
  FolderCard,
  Header,
  Legend,
  LegendItem,
  SensationCard,
  SensationVisual,
  TabBar,
  Tag,
  VideoCard,
  type SensationName,
  type TabBarActive,
  type ButtonState,
  type ButtonType,
  type LegendLevel,
} from '../components';
import styles from './ComponentPreview.module.css';

const TYPES: ButtonType[] = ['Main', 'Alternative', 'Outlined'];
const STATES: ButtonState[] = ['Default', 'Pressed', 'Disabled'];
const LEVELS: LegendLevel[] = ['Low', 'Medium', 'High'];
const SENSES = ['답답함', '욱신거림', '찌릿함', '저림', '붓기'];
const SENSATIONS: SensationName[] = ['답답함', '욱신거림', '찌릿함', '압박감', '저림', '붓기'];
const TAB_HREFS: Record<TabBarActive, string> = { 홈: '#', '감각 탐색': '#', '감각 도감': '#', 보관함: '#' };

const STEPS = [
  '손등을 위로 향하게 한 뒤, 엄지와 검지 사이에서 접었을 때 튀어나옵니다. 도톰한 살집을 눌렀을 때 오목한 곳이 합곡혈이에요.',
  '반대쪽 엄지손가락을 합곡혈에 올리고, 검지 쪽을 향해 지그시 눌러주세요.',
  '약 5초간 눌렀다가 3초 정도 힘을 빼주세요. 이때 손가락을 완전히 떼기보다는 압력을 풀어주는 느낌으로 진행해 주세요.',
  '누르고 힘을 빼는 동작을 5~10회 정도 반복해 주세요.',
];

/** 컴포넌트 미리보기 — Figma Design system 페이지와 같은 순서 */
export function ComponentPreview() {
  const [selected, setSelected] = useState('답답함');
  const [open, setOpen] = useState('합곡');

  return (
    <main className={styles.page}>
      <h1 className="text-h1">지압 앱 컴포넌트</h1>

      <section className={styles.section}>
        <h2 className="text-h2">Button</h2>
        <div className={styles.grid}>
          {TYPES.map((type) =>
            STATES.map((state) => <Button key={type + state} type={type} state={state} label="버튼" />),
          )}
        </div>
        <div className={styles.row}>
          <Button label="통증 해결책 알아보기" />
          <Button type="Alternative" label="지압 방법" />
          <Button type="Outlined" label="아이콘 없음" showIcon={false} />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="text-h2">Tag</h2>
        <div className={styles.row}>
          {SENSES.map((sense) => (
            <Tag
              key={sense}
              label={sense}
              state={selected === sense ? 'Selected' : 'Default'}
              onClick={() => setSelected(sense)}
            />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="text-h2">Card</h2>
        <div className={styles.row}>
          <Card />
          <Card part="손" sensation="찌릿함" description="손을 오래 사용하셨나요? 손가락을 천천히 펴고 오므려 보세요." />
          <Card showPart={false} sensation="저림" showButton={false} />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="text-h2">Legend Item · Legend</h2>
        <div className={styles.row}>
          {LEVELS.map((level, i) => (
            <LegendItem key={level} level={level} label={['약함', '보통', '심함'][i]} />
          ))}
          <Legend />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="text-h2">Video Card</h2>
        <div className={styles.row}>
          <VideoCard title="합곡혈 지압 영상" href="#" />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="text-h2">Header</h2>
        <div className={styles.stack}>
          <Header type="Home" title="홈" />
          <Header type="Sub" title="감각 도감" onBack={() => history.back()} />
          <div className={styles.darkBg}>
            <Header type="Sub" tone="Dark" title="감각 탐색" onBack={() => history.back()} />
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="text-h2">Tab Bar</h2>
        <div className={styles.stack}>
          {(['홈', '감각 탐색', '감각 도감', '보관함'] as TabBarActive[]).map((tab) => (
            <TabBar key={tab} active={tab} hrefs={TAB_HREFS} />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="text-h2">Sensation Visual</h2>
        <div className={styles.row}>
          {SENSATIONS.map((s) => (
            <SensationVisual key={s} sensation={s} />
          ))}
        </div>
        <div className={styles.row}>
          <SensationVisual sensation="욱신거림" size="Large" />
          <SensationVisual sensation="답답함" size="Home" />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="text-h2">Sensation Card</h2>
        <div className={styles.row}>
          <SensationCard type="도감" sensation="답답함" description="신체 내부의 흐름이 정체되거나 갇힌 듯한 감각" />
          <SensationCard type="도감" sensation="욱신거림" description="특정 부위를 중심으로 파동이 반복적으로 퍼져 나가는 감각" />
        </div>
        <div className={styles.row}>
          <SensationCard type="이번 주" sensation="답답함" count="이번 주 7번" href="#" />
          <SensationCard type="이번 주" sensation="붓기" count="이번 주 4번" href="#" />
          <SensationCard type="이번 주" sensation="압박감" count="이번 주 2번" href="#" />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="text-h2">Folder Card</h2>
        <div className={styles.row}>
          <FolderCard name="소화 불편" count="3개" href="#" />
          <FolderCard name="눈 피로" count="1개" href="#" />
          <FolderCard name="썸네일 1장" count="1개" showThumbnail2={false} href="#" />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="text-h2">Content Item</h2>
        <div className={styles.stack}>
          <ContentItem type="지압 방법" title="족삼리" description="무릎 아래 오목한 곳을 천천히 눌러 주세요." />
          <ContentItem type="영상" title="소화를 돕는 족삼리 지압법" />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className="text-h2">Acupoint Item</h2>
        <div className={styles.stack}>
          {['족삼리', '내협', '합곡'].map((name) => (
            <AcupointItem
              key={name}
              name={name}
              state={open === name ? 'Expanded' : 'Collapsed'}
              onToggle={() => setOpen(open === name ? '' : name)}
              steps={STEPS}
              videos={[1, 2, 3, 4].map((n) => ({ title: `${name} 추천 영상 ${n}`, href: '#' }))}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
