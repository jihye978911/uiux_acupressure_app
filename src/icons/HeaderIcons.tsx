import { useId, type SVGProps } from 'react';

/* Figma: Header 안의 아이콘. 색은 부모의 color(currentColor)를 따릅니다. */

/** Figma: Header › Back (25×25) */
export function BackIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 25 25" fill="none" aria-hidden="true" {...props}>
      <path
        d="M16.0714 5.35717L8.92855 12.5L16.0714 19.6429"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Figma: Header › Notification › Icon (16.4×20.5 — 그림 크기와 딱 맞는 상자라 가운데 정렬이 정확함) */
export function BellIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16.4 20.5" fill="none" aria-hidden="true" {...props}>
      <path
        d="M0 17.425V15.375H2.05V8.2C2.05 6.78208 2.47708 5.52219 3.33125 4.42031C4.18542 3.31844 5.29583 2.59667 6.6625 2.255V1.5375C6.6625 1.11042 6.81198 0.747396 7.11094 0.448438C7.4099 0.149479 7.77292 0 8.2 0C8.62708 0 8.9901 0.149479 9.28906 0.448438C9.58802 0.747396 9.7375 1.11042 9.7375 1.5375V2.255C11.1042 2.59667 12.2146 3.31844 13.0687 4.42031C13.9229 5.52219 14.35 6.78208 14.35 8.2V15.375H16.4V17.425H0ZM8.2 20.5C7.63625 20.5 7.15365 20.2993 6.75219 19.8978C6.35073 19.4964 6.15 19.0137 6.15 18.45H10.25C10.25 19.0137 10.0493 19.4964 9.64781 19.8978C9.24635 20.2993 8.76375 20.5 8.2 20.5ZM4.1 15.375H12.3V8.2C12.3 7.0725 11.8985 6.10729 11.0956 5.30437C10.2927 4.50146 9.3275 4.1 8.2 4.1C7.0725 4.1 6.10729 4.50146 5.30437 5.30437C4.50146 6.10729 4.1 7.0725 4.1 8.2V15.375Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Figma: Header › Profile (26×26). 안은 Surface/Neutral/Secondary로 채우고, 테두리는 currentColor */
export function ProfileIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId().replace(/:/g, '');
  const shape =
    'M13 13C14.246 13 15.4641 12.6188 16.5001 11.9046C17.5361 11.1903 18.3436 10.1752 18.8204 8.98744C19.2973 7.79972 19.422 6.49279 19.1789 5.23192C18.9358 3.97104 18.3358 2.81285 17.4548 1.90381C16.5737 0.994767 15.4511 0.375702 14.2291 0.124899C13.007 -0.125905 11.7403 0.00281635 10.5891 0.494786C9.43791 0.986755 8.45398 1.81988 7.76173 2.8888C7.06948 3.95772 6.69999 5.21442 6.69999 6.5C6.69999 8.22391 7.36374 9.87721 8.54521 11.0962C9.72669 12.3152 11.3291 13 13 13ZM13 14.8571C9.09511 14.8571 1.29999 17.3457 1.29999 22.2857V26H24.7V22.2857C24.7 17.3457 16.9049 14.8571 13 14.8571Z';
  return (
    <svg viewBox="0 0 26 26" fill="none" aria-hidden="true" {...props}>
      <path d={shape} style={{ fill: 'var(--surface-neutral-secondary)' }} />
      <mask id={id} fill="white">
        <path d={shape} />
      </mask>
      <path d={shape} stroke="currentColor" strokeWidth="4" mask={`url(#${id})`} />
    </svg>
  );
}
