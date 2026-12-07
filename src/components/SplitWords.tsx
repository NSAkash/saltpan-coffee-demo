import { Fragment, useLayoutEffect, useRef, type ElementType } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '../theme';

// Splits a line into words and slides each word up from behind a mask.
// Re-runs whenever `text` changes (used for the roast headline).
export function SplitWords({ text, as: Tag = 'h1', className }: { text: string; as?: ElementType; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!ref.current || prefersReducedMotion()) return;
    const words = ref.current.querySelectorAll('.w > span');
    const tw = gsap.fromTo(words, { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: 'power3.out', stagger: 0.05 });
    return () => {
      tw.kill();
    };
  }, [text]);

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <Fragment key={`${text}-${i}`}>
          <span className="w" aria-hidden="true">
            <span>{w}</span>
          </span>{' '}
        </Fragment>
      ))}
    </Tag>
  );
}
