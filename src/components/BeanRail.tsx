import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from 'framer-motion';
import { BEANS, euro, type Bean } from '../data';
import { themeAt } from '../theme';
import { useCart } from '../cart';

function Bag({ bean }: { bean: Bean }) {
  const roastColour = themeAt(bean.roast).bean;
  return (
    <svg className="bag" viewBox="0 0 160 200" aria-hidden="true">
      <path d="M22 26 h116 l10 166 h-136z" className="bag-body" />
      <path d="M22 26 l8 -16 h100 l8 16" className="bag-top" />
      <rect x="34" y="80" width="92" height="64" rx="3" fill={roastColour} />
      <text x="80" y="108" textAnchor="middle" className="bag-name">
        {bean.name.split(' ')[0]}
      </text>
      <text x="80" y="128" textAnchor="middle" className="bag-sub">
        {bean.roastLabel}
      </text>
      <circle cx="80" cy="52" r="7" className="bag-valve" />
    </svg>
  );
}

function Card({ bean, rotate }: { bean: Bean; rotate: ReturnType<typeof useSpring> }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  return (
    <motion.article className="bean-card" style={{ rotate }}>
      <Bag bean={bean} />
      <h3>{bean.name}</h3>
      <p className="origin">{bean.origin}</p>
      <p className="notes">{bean.notes}</p>
      <div className="card-foot">
        <span className="price">
          {euro(bean.price)} <small>/ 250 g</small>
        </span>
        <motion.button
          className="btn btn-small"
          whileTap={{ scale: 0.92 }}
          onClick={() => {
            add(bean.id);
            setAdded(true);
            window.setTimeout(() => setAdded(false), 1400);
          }}
          aria-label={`Add ${bean.name} to your order`}
        >
          {added ? 'Added' : 'Add to order'}
        </motion.button>
      </div>
    </motion.article>
  );
}

export function BeanRail() {
  const viewport = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const velocity = useVelocity(x);
  // Cards swing like bags on hooks: the faster the drag, the bigger the tilt.
  const rotate = useSpring(useTransform(velocity, [-2000, 0, 2000], [7, 0, -7]), { stiffness: 220, damping: 14 });

  return (
    <section className="beans" id="beans" aria-labelledby="beans-title">
      <svg className="wave wave-top" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 80 V40 C180 0 360 0 540 30 S900 80 1080 46 S1320 6 1440 30 V80z" />
      </svg>
      <div className="beans-inner">
        <div className="beans-head">
          <h2 id="beans-title">This week's beans</h2>
          <p>Roasted on Tuesday, posted on Thursday. Drag the row to see every bag.</p>
        </div>
        <div className="rail-viewport" ref={viewport}>
          <motion.div className="rail" drag="x" dragConstraints={viewport} dragElastic={0.12} style={{ x }}>
            {BEANS.map((b) => (
              <Card key={b.id} bean={b} rotate={rotate} />
            ))}
          </motion.div>
        </div>
      </div>
      <svg className="wave wave-bottom" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0 V40 C200 80 420 80 620 50 S1000 0 1200 30 S1380 70 1440 50 V0z" />
      </svg>
    </section>
  );
}
