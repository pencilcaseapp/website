import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '~/utils/motion';
import { onScrollFrame } from '~/utils/scroll-frame';

const DRIFT_DISTANCE = 600;
const MAX_DRIFT_REM = 4;

function hasScrollTimeline() {
  return typeof CSS !== 'undefined'
    && CSS.supports('animation-timeline', 'scroll()');
}

/**
 * Moves the element down as the page scrolls, up to 4rem over the first
 * 600px, so it trails behind the content scrolling past it. Browsers with
 * scroll-driven animations do this in CSS (`.scroll-drift`), which keeps it
 * in step with the page; the scroll listener is only the fallback.
 */
export function useScrollDrift<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;

    if (
      !element
      || hasScrollTimeline()
      || prefersReducedMotion()
    ) {
      return;
    }

    const update = () => {
      const progress = Math.min(1, window.scrollY / DRIFT_DISTANCE);
      element.style.translate = `0 ${(progress * MAX_DRIFT_REM).toFixed(3)}rem`;
    };

    update();

    return onScrollFrame(update);
  }, []);

  return ref;
}
