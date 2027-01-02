const TARGET_STEPS = 4;
const STEP_SIZES = [1, 2, 5, 10];
const SPACE_BELOW = 0.4;

export interface ChartScaleOptions {
  startAtZero?: boolean | undefined;
}

export interface ChartScale {
  min: number;
  max: number;
  ticks: number[];
  toPercent: (value: number) => number;
}

const roundStep = (span: number): number => {
  const rough = span / TARGET_STEPS;
  const magnitude = 10 ** Math.floor(Math.log10(rough));
  const size = STEP_SIZES.find((option) => option * magnitude >= rough * 0.999) ?? 10;

  return size * magnitude;
};

const withoutNoise = (value: number): number => Number(value.toPrecision(12));

export const chartScale = (
  values: readonly number[],
  { startAtZero = false }: ChartScaleOptions = {},
): ChartScale => {
  const known = startAtZero || values.length === 0 ? [0, ...values] : values;
  const lowest = Math.min(...known);
  const highest = Math.max(...known);
  const span = highest - lowest || Math.abs(highest) || 1;
  const lowered = lowest - span * SPACE_BELOW;
  const floor = lowest >= 0 ? Math.max(0, lowered) : lowered;
  const bottom = startAtZero ? lowest : floor;
  const top = highest === bottom ? bottom + span : highest;
  const step = roundStep(top - bottom);
  const first = Math.floor(withoutNoise(bottom / step));
  const last = Math.ceil(withoutNoise(top / step));
  const ticks = Array.from({ length: last - first + 1 }, (_, index) =>
    withoutNoise((first + index) * step),
  );
  const min = withoutNoise(first * step);
  const max = withoutNoise(last * step);

  return { min, max, ticks, toPercent: (value) => ((value - min) / (max - min)) * 100 };
};
