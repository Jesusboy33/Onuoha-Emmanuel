# Onuoha Emmanuel — Luxury Interactive Portfolio

**Branding & implementation:** Made by Qyntrax Tech LTD. Portfolio content and personal identity belong to Onuoha Emmanuel.

A portrait-led portfolio website for software developer **Onuoha Emmanuel**, built around the burgundy, ivory and champagne tones of his embroidered agbada.

## Stack

- React 19 + TypeScript + Vite
- OGL custom WebGL liquid-ripple shader on the hero portrait (with automatic static / CSS-ripple fallback when WebGL is unavailable)
- Framer Motion for physics-based draggable project cards, reveals and overlays
- Lenis smooth scrolling and section-driven palette transitions
- Web Audio API synthesized interface sounds (opt-in, off by default)
- Local self-hosted fonts via Fontsource; no external font or image requests

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

Built static output is written to `dist/`. The downloadable CV PDF is generated at `public/Onuoha-Emmanuel-CV.pdf`.

## Structure and content notes

- `src/data/portfolio.ts` holds CV content, project details, skill levels and open-role mappings. Skill levels intentionally mirror the CV rather than invented percentages.
- GitHub URLs listed on the CV are preserved. Only `farming-dao` and four separately listed repositories were publicly reachable when checked; private/unlisted CV repositories are labelled honestly in case-study dialogs.
- Graduate status (BSc Computer Science, Class of 2026) confirmed by Emmanuel in December 2026; no specific graduation day/month is assumed.
- The contact form validates input and prepares a `mailto:` brief plus a prefilled WhatsApp link. Nothing is stored on the frontend.

## Ownership and third-party credits

The portfolio's custom implementation and Qyntrax Tech LTD branding are identified separately from the portfolio owner's personal content. Third-party libraries, fonts, and assets remain subject to their respective licences and notices.



- Portrait photograph and CV content: supplied by Onuoha Emmanuel.
- Fonts: Cormorant Garamond, Manrope and JetBrains Mono via Fontsource — SIL Open Font License 1.1.
- Libraries: React (MIT), Framer Motion (MIT), OGL (Unlicense/MIT), Lenis (MIT), Lucide icons (ISC).
