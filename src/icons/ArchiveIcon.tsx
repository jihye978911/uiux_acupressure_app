import { useId, type SVGProps } from 'react';

/** Figma: iocn/01/보관함 (20×20). 색은 부모의 color(currentColor)를 따릅니다. */
export function ArchiveIcon(props: SVGProps<SVGSVGElement>) {
  const maskId = useId();
  const lid =
    'M12.625 7.0625C12.625 7.34977 12.5571 7.63422 12.4252 7.89962C12.2933 8.16502 12.0999 8.40617 11.8562 8.6093C11.6124 8.81242 11.323 8.97355 11.0045 9.08349C10.6861 9.19342 10.3447 9.25 10 9.25C9.65528 9.25 9.31394 9.19342 8.99546 9.08349C8.67698 8.97355 8.3876 8.81242 8.14384 8.6093C7.90009 8.40617 7.70673 8.16502 7.57482 7.89962C7.4429 7.63422 7.375 7.34977 7.375 7.0625L10 7.0625H12.625Z';
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <rect x="3.5" y="4.5" width="13" height="11.25" rx="1.5" stroke="currentColor" />
      <path d="M3 7.5H17" stroke="currentColor" />
      <mask id={maskId} fill="white">
        <path d={lid} />
      </mask>
      <path d={lid} stroke="currentColor" strokeWidth="2" mask={`url(#${maskId})`} />
    </svg>
  );
}
