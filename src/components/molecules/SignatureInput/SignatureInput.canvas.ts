import { fitInside, inkBox, keepInk, type Box, type Point } from './SignatureInput.ink';

export const PAD = { width: 800, height: 320 };

const MARGIN = 32;
const LINE_WIDTH = 5;

const INNER = { width: PAD.width - MARGIN * 2, height: PAD.height - MARGIN * 2 };

const contextOf = (canvas: HTMLCanvasElement): CanvasRenderingContext2D => {
  const context = canvas.getContext('2d', { willReadFrequently: true });

  if (!context) {
    throw new Error('Canvas is not available');
  }

  return context;
};

const newCanvas = ({ width, height }: Pick<Box, 'width' | 'height'>) =>
  Object.assign(document.createElement('canvas'), { width, height });

const readImage = async (source: string): Promise<HTMLImageElement> => {
  const image = new Image();
  image.src = source;
  await image.decode();

  return image;
};

const inkColorOf = (canvas: HTMLCanvasElement): number[] => {
  const context = contextOf(newCanvas({ width: 1, height: 1 }));
  context.fillStyle = getComputedStyle(canvas).color;
  context.fillRect(0, 0, 1, 1);

  return [...context.getImageData(0, 0, 1, 1).data];
};

export const clearPad = (canvas: HTMLCanvasElement): void =>
  contextOf(canvas).clearRect(0, 0, PAD.width, PAD.height);

export const pointOnPad = (canvas: HTMLCanvasElement, clientX: number, clientY: number): Point => {
  const { left, top, width, height } = canvas.getBoundingClientRect();

  return {
    x: ((clientX - left) * PAD.width) / width,
    y: ((clientY - top) * PAD.height) / height,
  };
};

export const drawStroke = (canvas: HTMLCanvasElement, from: Point, to: Point): void => {
  const context = contextOf(canvas);
  context.strokeStyle = getComputedStyle(canvas).color;
  context.lineWidth = LINE_WIDTH;
  context.lineCap = 'round';
  context.beginPath();
  context.moveTo(from.x, from.y);
  context.lineTo(to.x, to.y);
  context.stroke();
};

const cropTo = (sheet: HTMLCanvasElement, box: Box, size: Pick<Box, 'width' | 'height'>) => {
  const cropped = newCanvas(size);
  contextOf(cropped).drawImage(
    sheet,
    box.x,
    box.y,
    box.width,
    box.height,
    0,
    0,
    size.width,
    size.height,
  );

  return cropped.toDataURL('image/png');
};

export const readPad = (canvas: HTMLCanvasElement): string | null => {
  const box = inkBox(contextOf(canvas).getImageData(0, 0, PAD.width, PAD.height));

  return box && cropTo(canvas, box, box);
};

export const showOnPad = async (
  canvas: HTMLCanvasElement,
  value: string,
  isCurrent: () => boolean,
): Promise<void> => {
  const image = await readImage(value);

  if (isCurrent()) {
    const { x, y, width, height } = fitInside(image, INNER);
    clearPad(canvas);
    contextOf(canvas).drawImage(image, x + MARGIN, y + MARGIN, width, height);
  }
};

export const signatureFromFile = async (
  canvas: HTMLCanvasElement,
  file: File,
): Promise<string | null> => {
  const url = URL.createObjectURL(file);

  try {
    const image = await readImage(url);
    const { width, height } = fitInside(image, { width: PAD.width * 2, height: PAD.width * 2 });
    const sheet = newCanvas({ width: Math.ceil(width), height: Math.ceil(height) });
    const context = contextOf(sheet);
    context.drawImage(image, 0, 0, sheet.width, sheet.height);

    const pixels = context.getImageData(0, 0, sheet.width, sheet.height);
    keepInk(pixels, inkColorOf(canvas));
    context.putImageData(pixels, 0, 0);

    const box = inkBox(pixels);
    const fitted = box && fitInside(box, INNER);

    return (
      fitted &&
      cropTo(sheet, box, { width: Math.ceil(fitted.width), height: Math.ceil(fitted.height) })
    );
  } finally {
    URL.revokeObjectURL(url);
  }
};
