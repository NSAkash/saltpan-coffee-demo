import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  { title: 'Source', text: 'We buy green coffee from four farms we know by name, and pay them before the harvest is shipped.' },
  { title: 'Roast', text: 'Twelve kilos at a time, on Tuesdays and Fridays. Every batch is logged, so a bag tastes the same in March as in May.' },
  { title: 'Rest', text: 'Fresh beans are full of gas. We let them rest for four days so the flavour settles before they reach you.' },
  { title: 'Brew', text: 'Collect from the roastery or get it posted anywhere in Malta and Gozo. Each bag says how we brew it ourselves.' },
];

function Cherries() {
  return (
    <g>
      <path d="M40 70 C110 90 170 120 260 110" className="ill-stroke" />
      {[[90, 80], [150, 104], [210, 112]].map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y - 26} rx="20" ry="9" transform={`rotate(-30 ${x} ${y - 26})`} className="ill-leaf" />
          <circle cx={x - 8} cy={y + 22} r="13" className="ill-cherry" />
          <circle cx={x + 12} cy={y + 26} r="13" className="ill-cherry" />
          <circle cx={x + 2} cy={y + 44} r="13" className="ill-cherry ill-cherry-green" />
        </g>
      ))}
      {[[70, 220], [120, 236], [175, 222], [225, 240]].map(([x, y], i) => (
        <g key={i} transform={`rotate(${i * 40} ${x} ${y})`}>
          <ellipse cx={x} cy={y} rx="14" ry="19" className="ill-green-bean" />
          <path d={`M${x} ${y - 16}c-5 7 5 12 0 18s5 9 0 14`} className="ill-crease" />
        </g>
      ))}
    </g>
  );
}

function Roaster() {
  return (
    <g>
      <circle cx="150" cy="140" r="86" className="ill-stroke ill-fill-soft" />
      <g className="spin">
        {Array.from({ length: 9 }, (_, i) => {
          const a = (i / 9) * Math.PI * 2;
          const x = 150 + Math.cos(a) * 52;
          const y = 140 + Math.sin(a) * 52;
          return <ellipse key={i} cx={x} cy={y} rx="9" ry="13" transform={`rotate(${(a * 180) / Math.PI} ${x} ${y})`} className="ill-roasted-bean" />;
        })}
      </g>
      <circle cx="150" cy="140" r="10" className="ill-stroke" />
      {[110, 150, 190].map((x, i) => (
        <path key={x} d={`M${x} 262 q-12 -18 0 -34 q12 18 0 34z`} className="ill-flame" style={{ animationDelay: `${i * 0.2}s` }} />
      ))}
    </g>
  );
}

function Rest() {
  return (
    <g>
      <path d="M95 70 h110 l12 190 h-134z" className="ill-stroke ill-fill-soft" />
      <path d="M95 70 l10 -18 h90 l10 18" className="ill-stroke" />
      <circle cx="150" cy="120" r="9" className="ill-stroke" />
      <rect x="112" y="160" width="76" height="52" rx="4" className="ill-label" />
      <text x="150" y="192" textAnchor="middle" className="ill-text">
        4 days
      </text>
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={114 + i * 24} cy="240" r="6" className={`ill-day d${i}`} />
      ))}
    </g>
  );
}

function Cup() {
  return (
    <g>
      {[120, 150, 180].map((x, i) => (
        <path key={x} d={`M${x} 120 c-14 -18 14 -30 0 -50 c-10 -14 6 -24 0 -36`} className="ill-steam" style={{ animationDelay: `${i * 0.5}s` }} />
      ))}
      <path d="M80 140 h140 v40 a70 70 0 0 1 -140 0z" className="ill-stroke ill-fill-soft" />
      <path d="M220 160 h18 a22 22 0 0 1 0 44 h-24" className="ill-stroke" />
      <ellipse cx="150" cy="268" rx="100" ry="10" className="ill-stroke" />
    </g>
  );
}

const ILLUSTRATIONS = [Cherries, Roaster, Rest, Cup];

export function Process() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      ScrollTrigger.create({
        trigger: '.process-stage',
        start: 'top top',
        end: '+=300%',
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          setActive(Math.min(3, Math.floor(self.progress * 4)));
          gsap.set('.process-bar span', { scaleX: self.progress });
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="process" id="process" ref={root} aria-labelledby="process-title">
      <div className="process-stage">
        <div className="process-copy">
          <h2 id="process-title">From green bean to your cup</h2>
          <ol className="steps">
            {STEPS.map((s, i) => {
              const Ill = ILLUSTRATIONS[i];
              return (
                <li key={s.title} className={i === active ? 'step on' : 'step'}>
                  <span className="step-n">{i + 1}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                  <svg className="step-ill-inline" viewBox="0 0 300 300" aria-hidden="true">
                    <Ill />
                  </svg>
                </li>
              );
            })}
          </ol>
          <div className="process-bar" aria-hidden="true">
            <span />
          </div>
        </div>
        <div className="process-visual" aria-hidden="true">
          {ILLUSTRATIONS.map((Ill, i) => (
            <svg key={i} viewBox="0 0 300 300" className={i === active ? 'ill on' : 'ill'}>
              <Ill />
            </svg>
          ))}
        </div>
      </div>
    </section>
  );
}
