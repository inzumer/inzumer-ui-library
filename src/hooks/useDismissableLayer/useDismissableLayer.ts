import { useEffect, type RefObject } from 'react';

const openLayers: symbol[] = [];

export const useDismissableLayer = (
  open: boolean,
  onClose: () => void,
  panelRef: RefObject<HTMLElement | null>,
  closeOnBackdropClick = true,
) => {
  useEffect(() => {
    if (!open) {
      return;
    }

    const layer = Symbol('layer');
    openLayers.push(layer);
    const isOnTop = () => openLayers.at(-1) === layer;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOnTop()) {
        onClose();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const clickedOutside = !panelRef.current || !panelRef.current.contains(event.target as Node);
      if (closeOnBackdropClick && clickedOutside && isOnTop()) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      openLayers.splice(openLayers.indexOf(layer), 1);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [open, onClose, closeOnBackdropClick, panelRef]);
};
