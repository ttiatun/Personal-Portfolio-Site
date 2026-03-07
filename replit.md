# tiatun.com - Personal Website

## Overview
A personal website for tiatun.com combining the section layout of JEEiEE.com with the visual design style of Manus Year One. Features flowing gradient backgrounds, framer-motion scroll animations, and a purple/blue color scheme.

## Architecture
- **Frontend**: React + TypeScript + Vite (single-page app)
- **Backend**: Express.js (minimal, serves frontend)
- **Styling**: Tailwind CSS + custom CSS utilities
- **Animations**: Framer Motion (fade-in, slide-in, scale-in on scroll)

## Sections
1. **Hero** - Full-screen video background with gradient overlay, animated tagline
2. **About Me** - Roles: Government Contract Advisor, Indie Hacker, Church Youth Leader, FPV Drone Pilot
3. **My Tools** - 3 tool cards in grid layout (GovCon Navigator, Proposal Builder, SAM.gov Tracker)
4. **Free Resources** - 3 free tool list items with slide-in animations
5. **Books & Resources** - 3 resource cards in grid layout
6. **Skills & Interests** - Tags/badges with staggered scale-in animation
7. **CTA / Connect** - Social links (GitHub, X, LinkedIn) with gradient background
8. **Footer** - Simple footer

## Design
- **Color Scheme**: Purple/blue gradient (primary: 260 55% 55%) with cool-toned backgrounds
- **Typography**: Playfair Display (serif headings), Inter (body text), JetBrains Mono (monospace)
- **Animations**: Intersection Observer-based with framer-motion
- **Glass Cards**: Backdrop blur + semi-transparent backgrounds

## Key Files
- `client/src/pages/home.tsx` - Main page with all sections
- `client/src/index.css` - Theme variables + custom utilities
- `client/src/App.tsx` - Router setup
- `tailwind.config.ts` - Tailwind configuration

## Running
- `npm run dev` starts Express + Vite dev server on port 5000
