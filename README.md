# Prosira Adtech Pvt. Ltd. — Website

Architectural 3D Next.js website built with modular components, responsive layouts for every device, and separate API routes for each page.

## Quick Start

> Note: Node.js (v18.18+ or v20/v22 LTS) is required to install packages and run the Next.js server.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To run a production build:

```bash
npm run typecheck
npm run build
npm run start
```

## 3D & Interactive Features

- **Hero Section (`components/sections/HeroSection.tsx`)**
  - Giant white ghost watermark (`PROSIRA`), scrambling amber display code (`EXM`), bracket mark (`(26 P1)`), stacked glowing dark shipping containers with breathing amber door glow, mouse-reactive 3D tilt, and scroll-linked parallax overlap into the sea map.
- **Brand Philosophy Compass Map (`components/sections/CompassMapSection.tsx`)**
  - Clean full-bleed white 3D topographic relief map with faint chart grid lines.
  - Scroll-linked container ship sailing north into the strait.
  - Real-time HTML5 `<canvas>` animated foamy V-wake, radar pulse, and degree dial.
  - Cursor / touch steering with damped angular inertia, subtle 3D banking roll, dynamic shadow shift, and interactive `N · E · S · W` compass locks.
- **Ecosystem Split Showcase (`components/sections/EcosystemSection.tsx`)**
  - Split matte-gray / translucent frosted-glass vertical panel overlapping the right half of the 3D circular container ring.
  - Giant vertical white `2026` watermark running down the split seam.
  - Continuously rotating + scroll-scrubbed + interactively lockable container ring synced with the 2×2 platform grid (`doexim`, `doexim expo`, `doexim NETWORK`, `PROSIRA TECH`).
- **What We Do (`components/sections/WhatWeDoSection.tsx`)**
  - 6-card architectural capability grid with mouse-reactive 3D tilt (`Tilt3DCard`).
- **Our Approach (`components/sections/ApproachSection.tsx`)**
  - Scroll-animated amber horizontal bearing rail through `01 DISCOVER` → `02 CONNECT` → `03 COLLABORATE` → `04 GROW`.
- **Why Prosira Adtech (`components/sections/WhyProsiraSection.tsx`)**
  - Split showcase pairing the generated 3D modular trade hub render with 5 hairline-ruled pillars.
- **Final CTA & Footer**
  - High-contrast dark carbon CTA slab with slow-spinning ecosystem ring and multi-column Pune office footer.

## Separate Page APIs

Every page has its own dedicated Next.js App Router API route:

| Page | Route | API Endpoint | Methods |
| :--- | :--- | :--- | :--- |
| Home | `/` | `/api/home` | `GET` |
| About Us | `/about` | `/api/about` | `GET` |
| Our Ecosystem | `/ecosystem` | `/api/ecosystem` | `GET` |
| What We Do & Approach | `/services` | `/api/services` | `GET` |
| Contact Us | `/contact` | `/api/contact` | `GET`, `POST` |
| Privacy Policy | `/privacy-policy` | `/api/legal/privacy` | `GET` |
| Terms & Conditions | `/terms` | `/api/legal/terms` | `GET` |

`POST /api/contact` validates `name`, `email`, and `message`, logs submissions in `lib/contactStore.ts`, and returns a unique reference ID (`PRS-...`). Swap `saveContactSubmission` inside `lib/contactStore.ts` to connect your database or email service in production.

## Editing Content Later

- **Global nav, footer & Pune contact details:** `data/site.ts`
- **Home page copy:** `data/home.ts`
- **About, Ecosystem, Services, Contact, Legal copy:** `data/about.ts`, `data/ecosystem.ts`, `data/services.ts`, `data/contact.ts`, `data/legal.ts`
- **Individual visual sections:** `components/sections/*.tsx`
- **Visual assets:** `public/assets/` (`containers-stack.png`, `containers-ring.png`, `ship.png`, `topo-map-clean.jpg`, `trade-hub.jpg`)
