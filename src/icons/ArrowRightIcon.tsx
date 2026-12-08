import type { SVGProps } from 'react';

/** Figma: Icon/Arrow Right (20×20). 색은 부모의 color(currentColor)를 따릅니다. */
export function ArrowRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M5 10H14.5M10.5 6L14.5 10L10.5 14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
