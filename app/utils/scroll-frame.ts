export interface ScrollFrameOptions {
  /** Also run when the window is resized. */
  resize?: boolean;
}

/**
 * Runs `update` while the page scrolls, once per animation frame at most.
 * Returns the cleanup.
 */
export function onScrollFrame(
  update: () => void,
  { resize = false }: ScrollFrameOptions = {},
) {
  let frame = 0;
  const onScroll = () => {
    frame ||= requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });

  if (resize) {
    window.addEventListener('resize', onScroll);
  }

  return () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    cancelAnimationFrame(frame);
  };
}
