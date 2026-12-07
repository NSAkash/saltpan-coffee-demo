import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../cart';

export function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        {/* a salt crystal: a cube seen from the corner */}
        <path d="M12 2 21 7v10l-9 5-9-5V7z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M3 7l9 5 9-5M12 12v10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      Saltpan
    </span>
  );
}

export function Header() {
  const { count, setOpen } = useCart();
  return (
    <header className="site-header">
      <a href="#top" aria-label="Saltpan Coffee Roasters, back to top">
        <Logo />
      </a>
      <nav aria-label="Main">
        <a href="#process">How we roast</a>
        <a href="#beans">Beans</a>
        <a href="#visit">Visit</a>
      </nav>
      <button className="cart-btn" onClick={() => setOpen(true)} aria-label={`Open your order, ${count} ${count === 1 ? 'bag' : 'bags'}`}>
        Your order
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={count}
            className="cart-count"
            initial={{ y: -12, opacity: 0, scale: 0.6 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 12, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 26 }}
          >
            {count}
          </motion.span>
        </AnimatePresence>
      </button>
    </header>
  );
}
