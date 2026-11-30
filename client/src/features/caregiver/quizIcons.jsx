const props = {
  width: 44,
  height: 44,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

export const TickIcon = () => (
  <svg {...props}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);

export const CrossIcon = () => (
  <svg {...props}><path d="M6 6l12 12M18 6L6 18" /></svg>
);