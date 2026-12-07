export type Bean = {
  id: string;
  name: string;
  origin: string;
  notes: string;
  roast: number; // 0–100, same scale as the dial
  roastLabel: string;
  price: number; // € per 250 g bag
};

export const BEANS: Bean[] = [
  { id: 'noon-salt', name: 'Noon Salt', origin: 'Guji, Ethiopia', notes: 'Apricot, jasmine, lemon peel', roast: 10, roastLabel: 'Light', price: 10.5 },
  { id: 'sea-fog', name: 'Sea Fog Decaf', origin: 'Huila, Colombia', notes: 'Milk chocolate, plum', roast: 45, roastLabel: 'Medium', price: 9.5 },
  { id: 'harbour-round', name: 'Harbour Round', origin: 'Huila, Colombia', notes: 'Caramel, almond, red apple', roast: 52, roastLabel: 'Medium', price: 9 },
  { id: 'fig-season', name: 'Fig Season', origin: 'Nyamasheke, Rwanda', notes: 'Fig, black tea, brown sugar', roast: 64, roastLabel: 'Medium-dark', price: 11 },
  { id: 'limestone', name: 'Limestone Blend', origin: 'Brazil and Guatemala', notes: 'Hazelnut, cocoa, toffee', roast: 78, roastLabel: 'Espresso', price: 8.5 },
  { id: 'winter-wall', name: 'Winter Wall', origin: 'Cerrado, Brazil', notes: 'Cocoa, molasses, dried fig', roast: 92, roastLabel: 'Dark', price: 8.5 },
];

export const euro = (n: number) =>
  new Intl.NumberFormat('en-MT', { style: 'currency', currency: 'EUR' }).format(n);
