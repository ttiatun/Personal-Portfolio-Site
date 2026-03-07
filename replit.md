# tiatun.com - Personal Website

## Overview
A personal website for tiatun.com with a Framer-quality editorial design. Features a canvas-based aurora gradient hero, editorial prose sections with inline highlights, contact form, dark mode, and purple/blue color scheme (amber/orange accents in CTA/footer area).

## Architecture
- **Frontend**: React + TypeScript + Vite (single-page app)
- **Backend**: Express.js with contact form API endpoint
- **Styling**: Tailwind CSS + custom CSS utilities
- **Animations**: Framer Motion (fade-in, scale-in on scroll)
- **Theme**: ThemeProvider context with dark mode toggle (localStorage persisted)

## Sections
1. **Header** - Nav inside hero: tiatun logo image (left), dark mode toggle (right), transparent overlay
2. **Hero** - Canvas-based aurora animation (5 blobs, 60fps) with exact palette (#6372A6, #9981B6, #316497, #586EA2, #6873A7), subscribe button, scroll indicator
3. **About Me** - Editorial prose with bold inline highlights (government contract advisor, indie hacker, church youth leader, FPV drone pilot), pill identity tags at bottom
4. **My Tools** - 3 tool cards (GovBidLab, ContractIQ, ProposalForge) with colored icons, LIVE/BUILDING status badges
5. **Free Resources** - 2-column card grid with icons and FREE badges (SAM.gov Search Guide, Capability Statement Template, NAICS Code Finder, Contract Readiness Checklist)
6. **Books & Resources** - 3 resource cards with type badges (eBook, Guide, Resource)
7. **Skills & Interests** - Pill-style tags with rounded borders
8. **CTA Section** - Gradient transition to dark, "Ready to win your first government contract?" heading, amber/orange "Get in Touch" button
9. **Contact Form** - "LET'S WORK TOGETHER" large bold heading, Name/Email (side-by-side), Budget dropdown, Message textarea, orange Submit button on dark #0a0a0a background
10. **Footer** - 3-column bottom bar: about/email/copyright, nav links, social links; dark bg (#0a0a0a)

## API Endpoints
- `POST /api/contact` - Stores contact form submissions (name, email, budget, message)

## Design
- **Color Scheme**: Purple/blue primary (260 55% 55%) for content sections; amber/orange for CTA/footer accents (no purple in footer area)
- **Typography**: Libre Baskerville (serif headings via global h1-h6 rule), system-ui (body text), JetBrains Mono (monospace)
- **Dark Mode**: Affects white/light background sections only; dark footer and hero remain unchanged
- **Aurora Canvas**: Pure canvas API with requestAnimationFrame, 5 color blobs, sine-wave drift, ResizeObserver
- **Section Pattern**: Uppercase tracking label → serif heading as statement with period → content

## Key Files
- `client/src/pages/home.tsx` - Main page with all sections
- `client/src/components/aurora-canvas.tsx` - Canvas aurora background animation
- `client/src/components/theme-provider.tsx` - Dark mode context provider
- `client/src/index.css` - Theme variables + custom utilities
- `client/src/App.tsx` - Router setup with ThemeProvider
- `shared/schema.ts` - Contact message schema
- `server/routes.ts` - Contact form API route
- `server/storage.ts` - In-memory storage for contact messages

## Running
- `npm run dev` starts Express + Vite dev server on port 5000
