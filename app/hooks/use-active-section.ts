import { useEffect, useState } from 'react';
import { onScrollFrame } from '~/utils/scroll-frame';

/**
 * The last of the given `/#section` links whose section has scrolled into
 * the top third of the screen, or `null` above all of them.
 */
export function useActiveSection(hrefs: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);
  const key = hrefs.join(' ');

  useEffect(() => {
    const sections = key.split(' ').filter(href => href.includes('#'));

    const update = () => {
      let current: string | null = null;

      for (const href of sections) {
        const top = document
          .querySelector(hashOf(href))
          ?.getBoundingClientRect().top;

        if (top !== undefined && top < window.innerHeight / 3) {
          current = href;
        }
      }

      setActive(current);
    };

    update();

    return onScrollFrame(update);
  }, [key]);

  return active;
}

const hashOf = (href: string) => href.slice(href.indexOf('#'));
