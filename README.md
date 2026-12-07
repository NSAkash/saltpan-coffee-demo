# Saltpan Coffee Roasters: client demo website

A design demonstration for a **fictional** small-batch coffee roaster in Gozo, Malta.
Saltpan is not a real business. No orders are taken, and the contact address uses the reserved `.example` domain.

## What it shows
- **Roast dial hero.** Drag the dial, use the arrow keys, or tap Light, Medium or Dark. The page colours, headline, tasting notes and roast-curve chart all change with it.
- **Pinned "From green bean to your cup" section** (desktop). The steps stay fixed while the illustration changes as you scroll. On phones, and with reduced motion, it becomes a simple list.
- **Draggable bean rail.** Bags tilt with drag speed, and Add to order goes to an order drawer that shows a € total.
- **Smooth scrolling** with Lenis, a giant background wordmark with parallax, split-word headline reveals, and wavy section edges.

## Stack
Vite, React 19, TypeScript, GSAP + ScrollTrigger, Lenis, Framer Motion. Fonts are self-hosted with Fontsource (Big Shoulders Display, Hanken Grotesk; SIL Open Font License).
No images, videos or 3D: every illustration is inline SVG drawn in code, so there are no third-party image licences to clear.

## Run
```
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Deploy
GitHub Pages from the `gh-pages` branch, which holds the built `dist/` folder. To redeploy: `npm run deploy`.

## Origin
The techniques were picked from a reference analysis of 24 short design videos (roast-dial theming, pinned scroll steps, drag rail, wavy dividers). The design, code, copy and illustrations here are original.
