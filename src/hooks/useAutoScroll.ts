import { useEffect, useRef, RefObject } from 'react';

interface UseAutoScrollProps {
  containerRef: RefObject<HTMLElement>;
  scrollContainerRef: RefObject<HTMLElement>;
  duration?: number; // Duration per card in ms
  enabled: boolean;
  onComplete?: () => void;
}

export function useAutoScroll({
  containerRef,
  scrollContainerRef,
  duration = 1000,
  enabled,
  onComplete
}: UseAutoScrollProps) {
  const animationRef = useRef<number>();
  const startTimeRef = useRef<number>();
  const isScrollingRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    const scrollContainer = scrollContainerRef.current;
    if (!container || !scrollContainer || !enabled) return;

    const totalCards = scrollContainer.children[0]?.children.length || 0;
    const totalDuration = duration * (totalCards - 1); // Time to scroll through all cards
    
    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      
      if (elapsed < totalDuration) {
        const progress = elapsed / totalDuration;
        const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;
        const targetScroll = maxScroll * progress;
        
        scrollContainer.scrollLeft = targetScroll;
        animationRef.current = requestAnimationFrame(animate);
      } else {
        // Animation complete
        if (onComplete) onComplete();
        isScrollingRef.current = false;
      }
    };

    if (!isScrollingRef.current) {
      isScrollingRef.current = true;
      scrollContainer.scrollLeft = 0; // Reset scroll position
      animationRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [containerRef, scrollContainerRef, duration, enabled, onComplete]);

  return isScrollingRef.current;
}
