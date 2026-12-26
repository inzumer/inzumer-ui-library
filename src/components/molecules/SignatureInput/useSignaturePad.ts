import { useEffect, useRef, useState, type PointerEvent } from 'react';
import {
  clearPad,
  drawStroke,
  pointOnPad,
  readPad,
  showOnPad,
  signatureFromFile,
} from './SignatureInput.canvas';
import type { Point } from './SignatureInput.ink';

interface SignaturePadOptions {
  value: string | null;
  onChange: (value: string | null) => void;
}

type StrokeEvent = PointerEvent<HTMLCanvasElement>;

export const useSignaturePad = ({ value, onChange }: SignaturePadOptions) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastPoint = useRef<Point | null>(null);
  const shownValue = useRef<string | null>(null);
  const [drawing, setDrawing] = useState(false);
  const [unreadable, setUnreadable] = useState(false);

  useEffect(() => {
    const canvas = value === shownValue.current ? null : canvasRef.current;
    const isCurrent = () => shownValue.current === value;

    if (canvas) {
      shownValue.current = value;
      clearPad(canvas);
    }

    if (canvas && value) {
      showOnPad(canvas, value, isCurrent).catch(() => setUnreadable(true));
    }
  }, [value]);

  const startStroke = ({ currentTarget, pointerId, clientX, clientY }: StrokeEvent) => {
    const point = pointOnPad(currentTarget, clientX, clientY);

    currentTarget.setPointerCapture(pointerId);
    lastPoint.current = point;
    drawStroke(currentTarget, point, point);
    setUnreadable(false);
    setDrawing(true);
  };

  const continueStroke = ({ currentTarget, clientX, clientY }: StrokeEvent) => {
    if (lastPoint.current) {
      const point = pointOnPad(currentTarget, clientX, clientY);
      drawStroke(currentTarget, lastPoint.current, point);
      lastPoint.current = point;
    }
  };

  const endStroke = ({ currentTarget }: StrokeEvent) => {
    if (lastPoint.current) {
      const drawn = readPad(currentTarget);
      lastPoint.current = null;
      shownValue.current = drawn;
      setDrawing(false);
      onChange(drawn);
    }
  };

  const readPhoto = async (file: File) => {
    try {
      const signature = canvasRef.current && (await signatureFromFile(canvasRef.current, file));
      setUnreadable(!signature);

      if (signature) {
        onChange(signature);
      }
    } catch {
      setUnreadable(true);
    }
  };

  const clear = () => {
    setUnreadable(false);
    onChange(null);
  };

  return {
    canvasRef,
    drawing,
    unreadable,
    readPhoto,
    clear,
    strokes: {
      onPointerDown: startStroke,
      onPointerMove: continueStroke,
      onPointerUp: endStroke,
      onPointerCancel: endStroke,
    },
  };
};
