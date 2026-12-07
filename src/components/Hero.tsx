import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { applyTheme, prefersReducedMotion, stageIndex, STAGES } from '../theme';
import { RoastDial } from './RoastDial';
import { RoastChart } from './RoastChart';
import { SplitWords } from './SplitWords';

const BEAN_SPOTS = [
  { left: '6%', top: '14%', r: -20, s: 1 },
  { left: '84%', top: '8%', r: 35, s: 0.8 },
  { left: '90%', top: '62%', r: 70, s: 1.1 },
  { left: '2%', top: '70%', r: 120, s: 0.9 },
  { left: '48%', top: '-2%', r: 10, s: 0.7 },
];

function Bean({ style }: { style: React.CSSProperties }) {
  return (
    <svg className="bean" viewBox="0 0 40 52" style={style} aria-hidden="true">
      <ellipse cx="20" cy="26" rx="17" ry="23" />
      <path d="M20 5c-6 8 6 16 0 24s6 14 0 18" />
    </svg>
  );
}

export function Hero() {
  const [target, setTarget] = useState(STAGES[1].value);
  const [shown, setShown] = useState(STAGES[1].value);
  const proxy = useRef({ v: STAGES[1].value });
  const root = useRef<HTMLElement>(null);
  const stage = STAGES[stageIndex(target)];

  // Tween the displayed value (theme, chart, beans) towards the dial's target.
  useEffect(() => {
    const reduce = prefersReducedMotion();
    const tw = gsap.to(proxy.current, {
      v: target,
      duration: reduce ? 0 : 0.6,
      ease: 'power2.out',
      onUpdate: () => {
        applyTheme(proxy.current.v);
        setShown(proxy.current.v);
      },
    });
    return () => {
      tw.kill();
    };
  }, [target]);

  // Giant wordmark drifts slower than the page.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to('.wordmark', {
        yPercent: 35,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => ScrollTrigger.refresh(), []);

  return (
    <section className="hero" id="top" ref={root}>
      <p className="wordmark" aria-hidden="true">
        SALTPAN
      </p>
      <div className="hero-copy">
        <p className="kicker">Small-batch coffee, roasted in Gozo</p>
        <SplitWords text={stage.title} className="hero-title" />
        <dl className="profile" aria-live="polite">
          <div>
            <dt>Tastes like</dt>
            <dd>{stage.notes}</dd>
          </div>
          <div>
            <dt>This week's bean</dt>
            <dd>{stage.origin}</dd>
          </div>
          <div>
            <dt>Best for</dt>
            <dd>{stage.brew}</dd>
          </div>
        </dl>
        <div className="hero-actions">
          <a className="btn" href="#beans">
            Order beans
          </a>
          <a className="btn btn-ghost" href="#visit">
            Visit the roastery
          </a>
        </div>
      </div>
      <div className="hero-visual">
        {BEAN_SPOTS.map((b, i) => (
          <Bean key={i} style={{ left: b.left, top: b.top, transform: `rotate(${b.r + shown * 0.4}deg) scale(${b.s})` }} />
        ))}
        <RoastDial value={target} label={stage.name} onChange={(v) => setTarget(v)} />
        <RoastChart value={shown} />
      </div>
    </section>
  );
}
