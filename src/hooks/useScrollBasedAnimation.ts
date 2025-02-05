import { useEffect, useRef, RefObject } from 'react';

interface ScrollBasedAnimationProps {
  containerRef: RefObject<HTMLElement>;
  scrollContainerRef: RefObject<HTMLElement>;
  onScrollEnd?: () => void;
}

export function useScrollBasedAnimation({ 
  containerRef, 
  scrollContainerRef,
  onScrollEnd 
}: ScrollBasedAnimationProps) {
  const progressRef = useRef(0);
  const isScrollingRef = useRef(false);
  const lastScrollTopRef = useRef(0);
  const isInViewRef = useRef(false);
  const startScrollPosRef = useRef(0);
  const scrollVelocityRef = useRef(0);
  const lastTimeRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    const scrollContainer = scrollContainerRef.current;
    if (!container || !scrollContainer) return;

    const viewObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          isInViewRef.current = true;
          startScrollPosRef.current = window.scrollY;
          lastTimeRef.current = performance.now();
        } else {
          isInViewRef.current = false;
          scrollContainer.scrollLeft = 0;
          scrollVelocityRef.current = 0;
        }
      },
      { 
        threshold: 0.15, // Start when 15% of the section is visible
        rootMargin: "0px"
      }
    );

    viewObserver.observe(container);

    const handleScroll = () => {
      if (!isInViewRef.current) return;

      if (!isScrollingRef.current) {
        window.requestAnimationFrame(() => {
          const currentTime = performance.now();
          const currentScrollY = window.scrollY;
          const timeDelta = currentTime - lastTimeRef.current;
          const scrollDelta = currentScrollY - lastScrollTopRef.current;
          
          // Calculate scroll velocity
          if (timeDelta > 0) {
            scrollVelocityRef.current = (scrollDelta / timeDelta) * 16; // Normalize to 60fps
          }

          // Calculate total scroll progress
          const totalScrollDelta = currentScrollY - startScrollPosRef.current;
          const sensitivity = window.innerHeight * 0.8; // Adjust sensitivity based on viewport height
          const scrollRatio = Math.min(Math.max(totalScrollDelta / sensitivity, 0), 1);
          
          // Apply velocity-based easing
          const velocityFactor = Math.min(Math.abs(scrollVelocityRef.current) / 10, 1);
          const easingFactor = 0.08 + (velocityFactor * 0.12); // Faster easing with higher velocity
          
          // Calculate target scroll position
          const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;
          const targetScroll = maxScroll * scrollRatio;
          
          // Apply smooth scrolling with dynamic easing
          const currentScroll = scrollContainer.scrollLeft;
          const scrollDiff = targetScroll - currentScroll;
          const smoothScroll = currentScroll + (scrollDiff * easingFactor);
          
          scrollContainer.scrollLeft = smoothScroll;
          progressRef.current = scrollRatio;

          // Check if we've reached the end of scrolling
          if (scrollRatio >= 0.95 && currentScrollY > lastScrollTopRef.current && onScrollEnd) {
            onScrollEnd();
          }

          lastScrollTopRef.current = currentScrollY;
          lastTimeRef.current = currentTime;
          isScrollingRef.current = false;
        });
      }
      isScrollingRef.current = true;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      viewObserver.disconnect();
    };
  }, [containerRef, scrollContainerRef, onScrollEnd]);

  return progressRef.current;
}
