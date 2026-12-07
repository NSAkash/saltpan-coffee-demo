import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { BEANS, type Bean } from './data';

type Cart = {
  items: Record<string, number>;
  count: number;
  total: number;
  open: boolean;
  setOpen: (o: boolean) => void;
  add: (id: string) => void;
  change: (id: string, delta: number) => void;
  lines: { bean: Bean; qty: number }[];
};

const CartContext = createContext<Cart | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);

  const value = useMemo<Cart>(() => {
    const lines = BEANS.filter((b) => items[b.id]).map((bean) => ({ bean, qty: items[bean.id] }));
    return {
      items,
      open,
      setOpen,
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.bean.price, 0),
      add: (id) => setItems((s) => ({ ...s, [id]: (s[id] ?? 0) + 1 })),
      change: (id, delta) =>
        setItems((s) => {
          const q = Math.max(0, (s[id] ?? 0) + delta);
          const next = { ...s };
          if (q === 0) delete next[id];
          else next[id] = q;
          return next;
        }),
    };
  }, [items, open]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error('useCart outside CartProvider');
  return c;
}
