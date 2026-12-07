import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CartProvider } from './cart';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Process } from './components/Process';
import { BeanRail } from './components/BeanRail';
import { Visit } from './components/Visit';
import { CartDrawer } from './components/CartDrawer';
import { prefersReducedMotion } from './theme';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    // Smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync.
    const lenis = new Lenis({ lerp: 0.12, anchors: { offset: -64 } });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <CartProvider>
      <a className="skip" href="#process">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Process />
        <BeanRail />
        <Visit />
      </main>
      <CartDrawer />
    </CartProvider>
  );
}
