import { useCallback, useEffect, useRef, useState } from 'react';

export interface UseCarouselOptions {
  itemCount: number;
  reducedMotion: boolean;
}

export interface UseCarouselReturn {
  viewportRef: React.RefObject<HTMLDivElement>;
  trackRef: React.RefObject<HTMLUListElement>;
  activeIndex: number;
  canPrev: boolean;
  canNext: boolean;
  goTo: (index: number) => void;
  prev: () => void;
  next: () => void;
  dragging: boolean;
  onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => void;
}

export function useCarousel({ itemCount, reducedMotion }: UseCarouselOptions): UseCarouselReturn {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLUListElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragging, setDragging] = useState(false);

  const syncFromScroll = useCallback(() => {
    const vp = viewportRef.current;
    const track = trackRef.current;
    if (!vp || !track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    if (cards.length === 0) return;
    const vpRect = vp.getBoundingClientRect();
    const center = vpRect.left + vpRect.width / 2;
    let bestIndex = 0;
    let bestDistance = Infinity;
    cards.forEach((card, idx) => {
      const r = card.getBoundingClientRect();
      const cardCenter = r.left + r.width / 2;
      const d = Math.abs(cardCenter - center);
      if (d < bestDistance) {
        bestDistance = d;
        bestIndex = idx;
      }
    });
    setActiveIndex(bestIndex);
  }, []);

  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    const onScroll = () => {
      requestAnimationFrame(syncFromScroll);
    };
    vp.addEventListener('scroll', onScroll, { passive: true });
    syncFromScroll();
    return () => vp.removeEventListener('scroll', onScroll);
  }, [syncFromScroll, itemCount]);

  const goTo = useCallback(
    (index: number) => {
      const vp = viewportRef.current;
      const track = trackRef.current;
      if (!vp || !track) return;
      const clamped = Math.max(0, Math.min(itemCount - 1, index));
      const cards = Array.from(track.children) as HTMLElement[];
      const target = cards[clamped];
      if (!target) return;
      const targetLeft = target.offsetLeft - vp.offsetLeft;
      vp.scrollTo({
        left: targetLeft,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
      setActiveIndex(clamped);
    },
    [itemCount, reducedMotion],
  );

  const prev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goTo(itemCount - 1);
      }
    },
    [goTo, itemCount, next, prev],
  );

  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    let pointerId: number | null = null;
    let startX = 0;
    let startY = 0;
    let startScrollLeft = 0;
    let axisLocked: 'x' | 'y' | null = null;

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      pointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      startScrollLeft = vp.scrollLeft;
      axisLocked = null;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (pointerId !== e.pointerId) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (axisLocked === null) {
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);
        if (absX < 6 && absY < 6) return;
        axisLocked = absX > absY ? 'x' : 'y';
        if (axisLocked === 'x') {
          setDragging(true);
          try {
            vp.setPointerCapture(e.pointerId);
          } catch {
            // ignore
          }
        } else {
          return;
        }
      }
      if (axisLocked === 'x') {
        vp.scrollLeft = startScrollLeft - dx;
      }
    };

    const endDrag = (e: PointerEvent) => {
      if (pointerId !== e.pointerId) return;
      pointerId = null;
      if (axisLocked === 'x') {
        setDragging(false);
        try {
          vp.releasePointerCapture(e.pointerId);
        } catch {
          // ignore
        }
        syncFromScroll();
        requestAnimationFrame(() => {
          const track = trackRef.current;
          if (!track) return;
          const cards = Array.from(track.children) as HTMLElement[];
          const vpRect = vp.getBoundingClientRect();
          const center = vpRect.left + vpRect.width / 2;
          let bestIndex = 0;
          let bestDistance = Infinity;
          cards.forEach((card, idx) => {
            const r = card.getBoundingClientRect();
            const cardCenter = r.left + r.width / 2;
            const d = Math.abs(cardCenter - center);
            if (d < bestDistance) {
              bestDistance = d;
              bestIndex = idx;
            }
          });
          goTo(bestIndex);
        });
      }
      axisLocked = null;
    };

    vp.addEventListener('pointerdown', onPointerDown);
    vp.addEventListener('pointermove', onPointerMove);
    vp.addEventListener('pointerup', endDrag);
    vp.addEventListener('pointercancel', endDrag);

    return () => {
      vp.removeEventListener('pointerdown', onPointerDown);
      vp.removeEventListener('pointermove', onPointerMove);
      vp.removeEventListener('pointerup', endDrag);
      vp.removeEventListener('pointercancel', endDrag);
    };
  }, [goTo, syncFromScroll]);

  return {
    viewportRef,
    trackRef,
    activeIndex,
    canPrev: activeIndex > 0,
    canNext: activeIndex < itemCount - 1,
    goTo,
    prev,
    next,
    dragging,
    onKeyDown,
  };
}
