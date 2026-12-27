import { describe, expect, it } from 'vitest';
import { fitInside, inkBox, keepInk, type Pixels } from '../SignatureInput.ink';

const INK = [30, 27, 57];
const PAPER = [214, 210, 200, 255];
const PEN = [30, 40, 120, 255];
const SHADOW = [185, 182, 172, 255];

const sheet = (rows: number[][][]): Pixels => ({
  data: Uint8ClampedArray.from(rows.flat(2)),
  width: rows[0]?.length ?? 0,
  height: rows.length,
});

const blank = (width: number, height: number) =>
  Array.from({ length: height }, () => Array.from({ length: width }, () => PAPER));

describe('signature ink', () => {
  it('should keep the ink in one color and make the paper transparent', () => {
    const rows = blank(5, 4);
    rows[1]?.splice(2, 1, PEN);
    const pixels = sheet(rows);

    keepInk(pixels, INK);

    expect([...pixels.data.slice(0, 4)]).toEqual([...INK, 0]);
    expect([...pixels.data.slice(28, 32)]).toEqual([...INK, 255]);
    expect(inkBox(pixels)).toEqual({ x: 2, y: 1, width: 1, height: 1 });
  });

  it('should ignore soft shadows of the paper', () => {
    const rows = blank(5, 4);
    rows[0]?.splice(0, 1, SHADOW);
    const pixels = sheet(rows);

    keepInk(pixels, INK);

    expect(inkBox(pixels)).toBeNull();
  });

  it('should read a transparent image as if it were on white paper', () => {
    const pixels = sheet([
      [
        [0, 0, 0, 0],
        [0, 0, 0, 255],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
      ],
    ]);

    keepInk(pixels, INK);

    expect(inkBox(pixels)).toEqual({ x: 1, y: 0, width: 1, height: 1 });
  });

  it('should find the box around all the ink', () => {
    const rows = blank(6, 6);
    rows[1]?.splice(1, 1, PEN);
    rows[4]?.splice(3, 1, PEN);
    const pixels = sheet(rows);

    keepInk(pixels, INK);

    expect(inkBox(pixels)).toEqual({ x: 1, y: 1, width: 3, height: 4 });
  });

  it('should shrink to fit, centered, and never enlarge', () => {
    const target = { width: 100, height: 40 };

    expect(fitInside({ width: 400, height: 80 }, target)).toEqual({
      x: 0,
      y: 10,
      width: 100,
      height: 20,
    });
    expect(fitInside({ width: 20, height: 10 }, target)).toEqual({
      x: 40,
      y: 15,
      width: 20,
      height: 10,
    });
  });
});
