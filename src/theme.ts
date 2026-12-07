import { gsap } from 'gsap';

// The roast dial (0 = lightest, 100 = darkest) drives the whole page palette.
// Three stops; values in between are interpolated by GSAP.
export type Theme = {
  bg: string;
  ink: string;
  muted: string;
  accent: string;
  accentInk: string;
  card: string;
  bean: string;
  line: string;
};

export const STOPS: Theme[] = [
  // Light roast: salt-pan white with a sea-blue accent
  { bg: '#E6ECE8', ink: '#11293A', muted: '#3F5868', accent: '#245F7D', accentInk: '#F3F7F5', card: 'rgba(255,255,255,0.6)', bean: '#B49A5C', line: 'rgba(17,41,58,0.2)' },
  // Medium roast: caramel
  { bg: '#C48A52', ink: '#22120A', muted: '#45291A', accent: '#22120A', accentInk: '#F6E9D6', card: 'rgba(255,238,214,0.34)', bean: '#6E3F1F', line: 'rgba(34,18,10,0.26)' },
  // Dark roast: espresso
  { bg: '#1B1310', ink: '#F1E6D8', muted: '#BCA893', accent: '#E3A35F', accentInk: '#1B1310', card: 'rgba(255,235,210,0.08)', bean: '#40271A', line: 'rgba(241,230,216,0.2)' },
];

export function themeAt(v: number): Theme {
  const t = Math.min(Math.max(v, 0), 100) / 50;
  const i = Math.min(Math.floor(t), 1);
  const f = t - i;
  const a = STOPS[i];
  const b = STOPS[i + 1];
  const out = {} as Theme;
  (Object.keys(a) as (keyof Theme)[]).forEach((k) => {
    out[k] = gsap.utils.interpolate(a[k], b[k], f) as string;
  });
  return out;
}

export function applyTheme(v: number, el: HTMLElement = document.documentElement) {
  const th = themeAt(v);
  (Object.keys(th) as (keyof Theme)[]).forEach((k) => el.style.setProperty(`--${k}`, th[k]));
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', th.bg);
}

export type Stage = {
  name: string;
  value: number;
  title: string;
  notes: string;
  origin: string;
  brew: string;
};

export const STAGES: Stage[] = [
  { name: 'Light', value: 8, title: 'Bright as the salt pans at noon.', notes: 'Apricot, jasmine and lemon peel', origin: 'Guji, Ethiopia', brew: 'Filter or pour-over' },
  { name: 'Medium', value: 50, title: 'Round, sweet and easy all day.', notes: 'Caramel, almond and red apple', origin: 'Huila, Colombia', brew: 'Moka pot or AeroPress' },
  { name: 'Dark', value: 92, title: 'Dark enough for a Gozo winter.', notes: 'Cocoa, molasses and dried fig', origin: 'Cerrado, Brazil', brew: 'Espresso, with or without milk' },
];

export const stageIndex = (v: number) => (v < 34 ? 0 : v < 67 ? 1 : 2);

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
