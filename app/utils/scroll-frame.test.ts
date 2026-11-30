import { afterEach, describe, expect, it, vi } from 'vitest';
import { onScrollFrame } from './scroll-frame';

function mockFrames() {
  const frames: FrameRequestCallback[] = [];

  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) =>
    frames.push(callback));
  vi.stubGlobal('cancelAnimationFrame', () => frames.splice(0));

  return () => frames.splice(0).forEach(callback => callback(0));
}

afterEach(() => vi.unstubAllGlobals());

describe('onScrollFrame', () => {
  it('updates once a frame, however often the page scrolls', () => {
    const runFrame = mockFrames();
    const update = vi.fn();
    const stop = onScrollFrame(update);

    window.dispatchEvent(new Event('scroll'));
    window.dispatchEvent(new Event('scroll'));

    expect(update).not.toHaveBeenCalled();

    runFrame();

    expect(update).toHaveBeenCalledTimes(1);

    window.dispatchEvent(new Event('scroll'));
    runFrame();

    expect(update).toHaveBeenCalledTimes(2);
    stop();
  });

  it('only follows a resize when asked to', () => {
    const runFrame = mockFrames();
    const update = vi.fn();
    const stopScroll = onScrollFrame(update);
    const stopBoth = onScrollFrame(update, { resize: true });

    window.dispatchEvent(new Event('resize'));
    runFrame();

    expect(update).toHaveBeenCalledTimes(1);
    stopScroll();
    stopBoth();
  });

  it('stops with its cleanup, dropping the frame it asked for', () => {
    const runFrame = mockFrames();
    const update = vi.fn();
    const stop = onScrollFrame(update);

    window.dispatchEvent(new Event('scroll'));
    stop();
    runFrame();
    window.dispatchEvent(new Event('scroll'));
    runFrame();

    expect(update).not.toHaveBeenCalled();
  });
});
