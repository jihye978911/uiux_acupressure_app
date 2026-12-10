import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { Button, FolderCard, Header, PlusIcon, SensationCard } from '../../components';
import { WEEKLY, type Folder } from '../data';
import { goBack, to } from '../router';
import { Screen } from '../Screen';
import styles from './Archive.module.css';

interface ArchiveProps {
  folders: Folder[];
  onCreateFolder: (name: string) => void;
}

/** S11·S12 보관함 + 새 폴더 만들기 시트 (Figma 113:2423, 113:2580) — 한 단계 화면이라 Tab Bar 없음 */
export function Archive({ folders, onCreateFolder }: ArchiveProps) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const plusRef = useRef<HTMLButtonElement>(null);

  const wasOpen = useRef(false);

  const closeSheet = () => setSheetOpen(false);

  // 시트가 닫히면 "+" 버튼으로 초점을 돌려줌 (뒤 화면 잠금이 풀린 뒤라야 초점이 들어감)
  useEffect(() => {
    if (wasOpen.current && !sheetOpen) plusRef.current?.focus();
    wasOpen.current = sheetOpen;
  }, [sheetOpen]);

  return (
    <Screen
      background={{ kind: 'light', photoHeight: '--size-photo-archive' }}
      header={<Header type="Sub" title="보관함" onBack={() => goBack(to.home())} />}
      padHeader
    >
      <div className={styles.page}>
        <section className={[styles.section, styles.weeklySection].join(' ')} aria-labelledby="weekly-title">
          <div className={[styles.head, styles.weeklyHead].join(' ')}>
            <h2 id="weekly-title" className={[styles.title, 'text-h2'].join(' ')}>
              이번 주 감각
            </h2>
            <p className={[styles.caption, 'text-body3'].join(' ')}>이번 주에 자주 찾아본 감각이에요.</p>
          </div>
          <ul className={styles.weekly}>
            {WEEKLY.map((w) => (
              <li key={w.sensation}>
                <SensationCard type="이번 주" sensation={w.sensation} count={w.count} href={to.dexDetail(w.sensation)} />
              </li>
            ))}
          </ul>
        </section>

        <section className={[styles.section, styles.foldersSection].join(' ')} aria-labelledby="folders-title">
          <div className={styles.headRow}>
            <h2 id="folders-title" className={[styles.title, 'text-h2'].join(' ')}>
              나의 모음집
            </h2>
            <button
              ref={plusRef}
              type="button"
              className={styles.plus}
              aria-label="새 폴더 만들기"
              aria-haspopup="dialog"
              aria-expanded={sheetOpen}
              onClick={() => setSheetOpen(true)}
            >
              <PlusIcon />
            </button>
          </div>
          <ul className={styles.folders}>
            {folders.map((f) => (
              <li key={f.slug}>
                <FolderCard
                  name={f.name}
                  count={`${f.count}개`}
                  href={to.folder(f.slug)}
                  thumbnail1Src={f.thumbnails[0]}
                  thumbnail2Src={f.thumbnails[1]}
                />
              </li>
            ))}
          </ul>
        </section>
      </div>

      {sheetOpen && (
        <NewFolderSheet
          onCancel={closeSheet}
          onCreate={(name) => {
            onCreateFolder(name);
            closeSheet();
          }}
        />
      )}
    </Screen>
  );
}

/** 새 폴더 만들기 시트 (Figma 113:2580). 이름이 비어 있으면 만들기를 막음 (DESIGN.md: 비활성은 실제로 막는다) */
function NewFolderSheet({ onCancel, onCreate }: { onCancel: () => void; onCreate: (name: string) => void }) {
  const [name, setName] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const descId = useId();
  const trimmed = name.trim();
  const cancelRef = useRef(onCancel);
  cancelRef.current = onCancel;

  // 열릴 때 한 번: 뒤 화면 잠금(Tab·클릭·화면 읽기 모두), 입력칸에 초점, Esc로 닫기, 뒤 화면 스크롤 막기 (04 검증 V3)
  useEffect(() => {
    const app = document.getElementById('root');
    app?.setAttribute('inert', '');
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') cancelRef.current();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      app?.removeAttribute('inert');
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (trimmed) onCreate(trimmed);
  };

  // 앱 바깥(body)에 그려서, 앱 전체를 잠가도 시트는 쓸 수 있게 함
  return createPortal(
    <div className={styles.sheetLayer}>
      <div className={styles.dim} onClick={onCancel} aria-hidden="true" />
      <form
        className={styles.sheet}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        onSubmit={submit}
      >
        <div className={styles.sheetHead}>
          <h2 id={titleId} className={[styles.title, 'text-h2'].join(' ')}>
            새 폴더 만들기
          </h2>
          <p id={descId} className={[styles.caption, 'text-body3'].join(' ')}>
            자주 찾는 증상이나 관심 있는 정보로 폴더를 만들어 보세요.
          </p>
        </div>
        <input
          ref={inputRef}
          className={[styles.input, 'text-body2'].join(' ')}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="폴더 이름을 입력하세요"
          aria-label="폴더 이름"
          maxLength={20}
        />
        <div className={styles.actions}>
          <Button type="Outlined" label="취소" showIcon={false} className={styles.action} onClick={onCancel} />
          <Button
            type="Main"
            label="만들기"
            showIcon={false}
            htmlType="submit"
            state={trimmed ? 'Default' : 'Disabled'}
            className={styles.action}
          />
        </div>
      </form>
    </div>,
    document.body,
  );
}
