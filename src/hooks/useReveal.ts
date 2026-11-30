import { useEffect, useRef, useState } from 'react';

import { prefersReducedMotion } from '../utils/motion';

// at build time there is no window: the HTML shows everything revealed, so it reads whole before the app starts
const canAnimate = () =>
  typeof window !== 'undefined' &&
  'IntersectionObserver' in window &&
  !prefersReducedMotion();

/**
 * Reveals an element once a quater of it is in view.
 * If reduced motion or without IntersectionObserver the element starts revealed.
 */
export const useReveal = <T extends Element>() => {
  const ref = useRef<T>(null);
  const [revealed, setRevealed] = useState(() => !canAnimate());

  useEffect(() => {
    const element = ref.current;

    if (revealed || !element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.25,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [revealed]);

  return [ref, revealed] as const;
};
