import { useEffect, RefObject } from 'react';

interface UseHorizontalScrollProps {
  ref: RefObject<HTMLElement>;
  speed?: number;
}

export function useHorizontalScroll({ ref, speed = 2 }: UseHorizontalScrollProps) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const isTrackpad = Math.abs(e.deltaX) !== 0;
      
      // Use deltaX for trackpads, deltaY for mouse wheels
      const delta = isTrackpad ? e.deltaX : e.deltaY;
      
      // Apply the scroll with smooth behavior
      element.scrollLeft += delta * speed;
    };

    // Add event listener with passive: false to allow preventDefault
    element.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      element.removeEventListener('wheel', handleWheel);
    };
  }, [ref, speed]);
}
