import { Button, Header } from '../../components';
import { goBack, navigate, to } from '../router';
import { Screen } from '../Screen';
import styles from './NotFound.module.css';

/** 없는 주소 (Figma에 없는 화면 — 02 결정 D3) */
export function NotFound() {
  return (
    <Screen
      background={{ kind: 'light', photoHeight: '--size-photo-detail' }}
      header={<Header type="Sub" title="찾을 수 없음" onBack={() => goBack(to.home())} />}
      padHeader
    >
      <div className={styles.box}>
        <p className={[styles.text, 'text-body1'].join(' ')}>찾는 화면이 없어요.</p>
        <Button type="Main" label="홈으로" onClick={() => navigate(to.home(), { replace: true })} />
      </div>
    </Screen>
  );
}
