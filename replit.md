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

## SEO
- `client/public/sitemap.xml` - Lists all section anchors with canonical https://tiatun.com/ base URL
- `client/public/robots.txt` - Allows all crawlers, references sitemap
- `client/index.html` includes `<link rel="canonical">` and `og:url` meta tag pointing to https://tiatun.com/
- Vite copies `client/public/` contents to `dist/public/` during build, so both files are served in dev and production

## Domain Configuration (tiatun.com)
The app itself contains no redirects. If tiatun.com redirects to replit.com instead of serving the app, the issue is DNS/custom domain configuration on the Replit platform:

### Troubleshooting Steps
1. Go to the Replit deployment dashboard for this project
2. Under "Custom Domains", verify tiatun.com is linked and shows a green/active status
3. In your DNS provider (e.g., Namecheap, Cloudflare, GoDaddy):
   - For apex domain (tiatun.com): Set an A record or ALIAS/ANAME pointing to the IP provided by Replit
   - For www subdomain: Set a CNAME record pointing to the Replit target (shown in the deployment dashboard)
4. If using Cloudflare, set the proxy status to "DNS only" (grey cloud) — Cloudflare's proxy can interfere with Replit's TLS
5. Wait for DNS propagation (can take up to 48 hours, usually 15-30 minutes)
6. Verify with: `dig tiatun.com` or `nslookup tiatun.com` to confirm DNS resolves to Replit's servers
7. Ensure the app is deployed/published — the custom domain only works when the deployment is active

### Common Causes of Redirect to replit.com
- Custom domain not linked in deployment settings
- DNS records not pointing to Replit's servers
- Deployment is not active (needs re-publish)
- Cloudflare proxy interference (if using Cloudflare)

## Running
- `npm run dev` starts Express + Vite dev server on port 5000
