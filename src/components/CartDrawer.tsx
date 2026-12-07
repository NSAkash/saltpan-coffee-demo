import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useCart } from '../cart';
import { euro } from '../data';

export function CartDrawer() {
  const { open, setOpen, lines, total, change } = useCart();
  const [placed, setPlaced] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    setPlaced(false);
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="scrim" onClick={() => setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Your order"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            data-lenis-prevent
          >
            <div className="drawer-head">
              <h2>Your order</h2>
              <button ref={closeRef} className="icon-btn" onClick={() => setOpen(false)} aria-label="Close your order">
                ×
              </button>
            </div>
            {lines.length === 0 ? (
              <div className="drawer-empty">
                <p>No bags yet. Pick a roast from this week's beans.</p>
                <a className="btn" href="#beans" onClick={() => setOpen(false)}>
                  See this week's beans
                </a>
              </div>
            ) : (
              <>
                <ul className="drawer-lines">
                  {lines.map(({ bean, qty }) => (
                    <li key={bean.id}>
                      <div>
                        <strong>{bean.name}</strong>
                        <span>250 g, {bean.roastLabel.toLowerCase()} roast</span>
                      </div>
                      <div className="qty">
                        <button className="icon-btn" onClick={() => change(bean.id, -1)} aria-label={`One fewer ${bean.name}`}>
                          −
                        </button>
                        <span aria-live="polite">{qty}</span>
                        <button className="icon-btn" onClick={() => change(bean.id, 1)} aria-label={`One more ${bean.name}`}>
                          +
                        </button>
                      </div>
                      <span className="line-price">{euro(qty * bean.price)}</span>
                    </li>
                  ))}
                </ul>
                <div className="drawer-foot">
                  <p className="total">
                    <span>Total</span>
                    <strong>{euro(total)}</strong>
                  </p>
                  <p className="small">Free collection at the roastery. Delivery across Malta and Gozo is €3.</p>
                  {placed ? (
                    <p className="demo-note" role="status">
                      This is a design demo, so no order was sent and nothing was charged.
                    </p>
                  ) : (
                    <button className="btn btn-full" onClick={() => setPlaced(true)}>
                      Place order
                    </button>
                  )}
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
