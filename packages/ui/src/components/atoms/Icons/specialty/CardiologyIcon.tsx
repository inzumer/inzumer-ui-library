import type { SVGProps } from 'react';

/** cardiology — Notedoc specialty line icon (20×20). Takes the current text color. */
export const CardiologyIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.25}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    {...props}
  >
    <path d="M10 16.6667C10 16.6667 4.16667 13 4.16667 8.33333C4.17432 7.65951 4.38603 7.00383 4.77387 6.45275C5.16171 5.90168 5.70746 5.4811 6.33916 5.24646C6.97086 5.01183 7.65885 4.97417 8.31239 5.13845C8.96592 5.30272 9.55433 5.66122 10 6.16667C10.4457 5.66122 11.0341 5.30272 11.6876 5.13845C12.3412 4.97417 13.0291 5.01183 13.6608 5.24646C14.2925 5.4811 14.8383 5.90168 15.2261 6.45275C15.614 7.00383 15.8257 7.65951 15.8333 8.33333C15.8333 13 10 16.6667 10 16.6667Z" />
    <path d="M5.83333 10H7.91667L9.16667 7.5L10.8333 12.5L12.0833 10H14.1667" />
  </svg>
);
