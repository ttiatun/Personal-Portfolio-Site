# tiatun.com - Personal Website

## Overview
A personal website for tiatun.com combining the section layout of JEEiEE.com with the visual design style of Manus Year One. Features flowing gradient backgrounds, framer-motion scroll animations, purple/blue color scheme, and dark mode support.

## Architecture
- **Frontend**: React + TypeScript + Vite (single-page app)
- **Backend**: Express.js (minimal, serves frontend)
- **Styling**: Tailwind CSS + custom CSS utilities
- **Animations**: Framer Motion (fade-in, slide-in, scale-in on scroll)
- **Theme**: ThemeProvider context with dark mode toggle (localStorage persisted)

## Sections
1. **Header** - Nav inside hero: tiatun logo image (left), dark mode toggle (right), transparent overlay
2. **Hero** - Manus-style animated gradient background (CSS blobs), subscribe button, scroll indicator
3. **About Me** - Personal story (Liberian-American origin), roles: Tech Entrepreneur, Gov Contract Advisor, Church Youth Leader, FPV Drone Pilot; identity tag badges at bottom
4. **My Tools** - 3 tool cards in grid layout (GovCon Navigator, Proposal Builder, SAM.gov Tracker)
5. **Free Resources** - 3 free tool list items with slide-in animations
6. **Books & Resources** - 3 resource cards in grid layout
7. **Skills & Interests** - Tags/badges with staggered scale-in animation
8. **Footer** - Andre-inspired dark footer: large serif CTA ("Let's Work Together" pill button with arrow), bottom bar with tagline, "Start a project" button, email, nav links, social links; hardcoded dark bg (#0a0a0a)

## Design
- **Color Scheme**: Purple/blue gradient (primary: 260 55% 55%) with cool-toned backgrounds
- **Typography**: Libre Baskerville (serif headings via global h1-h6 rule), system-ui (body text), JetBrains Mono (monospace)
- **Dark Mode**: Affects white/light background sections only; purple gradient sections (hero, CTA) remain unchanged
- **Animations**: Intersection Observer-based with framer-motion
- **Glass Cards**: Backdrop blur + semi-transparent backgrounds

## Key Files
- `client/src/pages/home.tsx` - Main page with all sections
- `client/src/components/theme-provider.tsx` - Dark mode context provider
- `client/src/index.css` - Theme variables + custom utilities
- `client/src/App.tsx` - Router setup with ThemeProvider
- `tailwind.config.ts` - Tailwind configuration

## Running
- `npm run dev` starts Express + Vite dev server on port 5000
