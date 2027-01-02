const CENTER = 50;
const ALMOST_FULL = 0.99999;

const pointAt = (turn: number): string => {
  const angle = (turn - 0.25) * 2 * Math.PI;
  const x = CENTER + CENTER * Math.cos(angle);
  const y = CENTER + CENTER * Math.sin(angle);

  return `${x.toFixed(4)} ${y.toFixed(4)}`;
};

export const slicePath = (start: number, share: number): string => {
  const end = start + Math.min(share, ALMOST_FULL);
  const largeArc = share > 0.5 ? 1 : 0;

  return `M${CENTER} ${CENTER}L${pointAt(start)}A${CENTER} ${CENTER} 0 ${largeArc} 1 ${pointAt(end)}Z`;
};
