export interface Point {
  x: number;
  y: number;
}

export interface Box extends Point {
  width: number;
  height: number;
}

export type Pixels = Pick<ImageData, 'data' | 'width' | 'height'>;

const CHANNELS = 4;
const OPAQUE = 255;
const FAINT_INK = 0.25;
const SOLID_INK = 0.55;
const VISIBLE_ALPHA = 24;
const PAPER_SHARE = 0.75;

const luminanceAt = ({ data }: Pixels, index: number) => {
  const [red = 0, green = 0, blue = 0, alpha = 0] = data.subarray(index, index + CHANNELS);
  const light = 0.2126 * red + 0.7152 * green + 0.0722 * blue;

  return OPAQUE - ((OPAQUE - light) * alpha) / OPAQUE;
};

const paperLuminance = (luminances: Float32Array) =>
  luminances.slice().sort()[Math.floor(luminances.length * PAPER_SHARE)] ?? OPAQUE;

export const keepInk = (pixels: Pixels, [red, green, blue]: readonly number[]): void => {
  const luminances = Float32Array.from({ length: pixels.width * pixels.height }, (_, pixel) =>
    luminanceAt(pixels, pixel * CHANNELS),
  );
  const paper = Math.max(1, paperLuminance(luminances));

  luminances.forEach((luminance, pixel) => {
    const darkness = 1 - luminance / paper;
    const ink = Math.min(1, Math.max(0, (darkness - FAINT_INK) / (SOLID_INK - FAINT_INK)));

    pixels.data.set([red ?? 0, green ?? 0, blue ?? 0, ink * OPAQUE], pixel * CHANNELS);
  });
};

export const inkBox = ({ data, width, height }: Pixels): Box | null => {
  let left = width;
  let top = height;
  let right = -1;
  let bottom = -1;

  for (let index = 0; index < width * height; index += 1) {
    if ((data[index * CHANNELS + 3] ?? 0) > VISIBLE_ALPHA) {
      const x = index % width;
      const y = Math.floor(index / width);
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  }

  return right < 0 ? null : { x: left, y: top, width: right - left + 1, height: bottom - top + 1 };
};

export const fitInside = (
  source: Pick<Box, 'width' | 'height'>,
  target: Pick<Box, 'width' | 'height'>,
): Box => {
  const scale = Math.min(1, target.width / source.width, target.height / source.height);
  const width = source.width * scale;
  const height = source.height * scale;

  return { x: (target.width - width) / 2, y: (target.height - height) / 2, width, height };
};
