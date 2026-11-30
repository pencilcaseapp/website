import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '~/utils/motion';
import { onScrollFrame } from '~/utils/scroll-frame';

const PANEL = '.stack-panel';

function hasViewTimeline() {
  return typeof CSS !== 'undefined'
    && CSS.supports('animation-timeline', 'view()');
}

/**
 * Drives the sticky panels of a `.stack`. Every panel learns its own height
 * (`--panel-height`), so one taller than the screen sticks by its bottom
 * edge instead of hiding it. Browsers with scroll-driven animations tip each
 * panel back in CSS as the next one covers it; elsewhere this hands the
 * panel how far it is covered (`--leave`, 0 to 1) and marks it
 * `data-leave-fallback`.
 */
export function useStackedPanels<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const panels = [
      ...ref.current?.querySelectorAll<HTMLElement>(PANEL) ?? [],
    ];
    const observer = new ResizeObserver(() => {
      panels.forEach(panel => panel.style.setProperty(
        '--panel-height',
        `${panel.offsetHeight}px`,
      ));
    });

    panels.forEach(panel => observer.observe(panel));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const panels = [
      ...ref.current?.querySelectorAll<HTMLElement>(PANEL) ?? [],
    ];

    if (
      panels.length < 2
      || hasViewTimeline()
      || prefersReducedMotion()
    ) {
      return;
    }

    const leaving = panels.slice(0, -1);
    const update = () => {
      const height = window.innerHeight;
      leaving.forEach((panel, index) => {
        const next = panels[index + 1].getBoundingClientRect().top;
        const leave = Math.min(1, Math.max(0, (height - next) / height));
        panel.style.setProperty('--leave', leave.toFixed(3));
      });
    };

    leaving.forEach(panel => panel.dataset.leaveFallback = '');
    update();

    return onScrollFrame(update, { resize: true });
  }, []);

  return ref;
}
