type Props = { className?: string };

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, 'aria-hidden': true } as const;

export const Play = ({ className = 'size-4' }: Props) => (
  <svg viewBox="0 0 16 16" className={className} fill="currentColor" aria-hidden>
    <path d="M3.5 1.8v12.4L14 8z" />
  </svg>
);
export const Arrow = ({ className = 'size-4' }: Props) => (
  <svg viewBox="0 0 16 16" className={className} {...stroke}>
    <path d="M1.5 8h12M8.5 3l5 5-5 5" />
  </svg>
);
export const Close = ({ className = 'size-5' }: Props) => (
  <svg viewBox="0 0 16 16" className={className} {...stroke}>
    <path d="M2.5 2.5l11 11M13.5 2.5l-11 11" />
  </svg>
);
