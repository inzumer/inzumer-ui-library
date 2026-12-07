import type { SVGProps } from 'react';

/** general practice — Notedoc specialty line icon (20×20). Takes the current text color. */
export const GeneralPracticeIcon = (props: SVGProps<SVGSVGElement>) => (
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
    <path d="M5 2.5V6.66667C5 7.55072 5.35119 8.39857 5.97631 9.02369C6.60143 9.64881 7.44928 10 8.33333 10M5 2.5H4.16667M5 2.5H5.83333M8.33333 10C9.21739 10 10.0652 9.64881 10.6904 9.02369C11.3155 8.39857 11.6667 7.55072 11.6667 6.66667V2.5M8.33333 10V12.5C8.33333 13.6051 8.77232 14.6649 9.55372 15.4463C10.3351 16.2277 11.3949 16.6667 12.5 16.6667C13.6051 16.6667 14.6649 16.2277 15.4463 15.4463C16.2277 14.6649 16.6667 13.6051 16.6667 12.5V10.8333M11.6667 2.5H10.8333M11.6667 2.5H12.5" />
    <path d="M18.3333 9.16667C18.3333 10.0871 17.5871 10.8333 16.6667 10.8333C15.7462 10.8333 15 10.0871 15 9.16667C15 8.24619 15.7462 7.5 16.6667 7.5C17.5871 7.5 18.3333 8.24619 18.3333 9.16667Z" />
  </svg>
);
