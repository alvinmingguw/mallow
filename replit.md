# Malligence - Smart Mall Intelligence App

## Overview
Malligence is a next-generation O2O (Online-to-Offline) retail ecosystem prototype that integrates:
- AI-powered indoor navigation
- AR wayfinding (mock)
- Cross-mall parking reservations
- Universal e-vouchers
- Personalized promotions

## Tech Stack
- **Frontend**: React + TypeScript + Vite
- **Styling**: TailwindCSS + shadcn/ui
- **Routing**: Wouter
- **State**: React useState (local state, no backend needed for prototype)
- **Font**: System font stack (`-apple-system, BlinkMacSystemFont, "Segoe UI"`)

## Design System (v2)
### Colors
- **Primary / Blue**: `#3483E9` → HSL `216 79% 55%`
- **Secondary / Orange**: `#F9903D` → HSL `25 94% 61%` (CTAs, Navigate)
- **Accent / Yellow**: `#FFC533` → HSL `42 100% 60%`
- **Navy**: `#102035` → HSL `210 57% 14%` (headers, gradients)
- **Mall Green**: `#388872` → HSL `160 43% 38%` (parking available, positive states)
- **Danger**: `#E84040` → HSL `0 77% 57%` (parking full, errors)
- **Background**: `#F5F6FA` → HSL `220 25% 97%`
- **Card**: `#FFFFFF` (white)

### Border Radius
- sm: 8px (`--radius: 0.5rem`)
- md: 12px
- lg: 16px
- xl: 20px

### Gradient Classes (defined in index.css)
- `.header-gradient` — navy→blue diagonal (`#102035` → `#3483E9`)
- `.voucher-gradient` — orange gradient (`#E8620A` → `#F9903D`)
- `.parking-gradient` — navy gradient (`#102035` → `#1e3d5c`)

## Pages
- `/` — Home (personalized dashboard with gradient header, quick actions, voucher card, promotions, malls)
- `/discover` — Discover Malls (list & filter with left accent borders)
- `/mall/:id` — Mall Detail (hero, parking status, promotions, stores)
- `/map` — Smart Indoor Map Navigation (floor selector, AR mode, orange current position dot)
- `/store/:id` — Store Detail (hero, navigate CTA, promotions)
- `/parking` — Cross-Mall Parking Booking (4-step: mall → date/time → slot → confirm)
- `/vouchers` — Voucher Shop (orange gradient voucher cards)
- `/vouchers/wallet` — My Voucher Wallet (QR code redemption)
- `/promotions` — AI-powered Promotions (tabs: For You / Trending / All)
- `/profile` — User Profile (navy→blue gradient header, expandable sections)

## Bottom Navigation (5 tabs)
- Home `/` — Home icon
- Navigate `/map` — Compass icon
- Parking `/parking` — Car icon
- Voucher `/vouchers` — Ticket icon
- Account `/profile` — User icon

## Data Files (Mock Data)
- `client/src/data/malls.ts` — 4 partner malls
- `client/src/data/stores.ts` — 8 stores across malls
- `client/src/data/promotions.ts` — 9 active promotions
- `client/src/data/parking.ts` — Parking slots & time slots
- `client/src/data/vouchers.ts` — Vouchers & owned vouchers

## AI Logic
- `client/src/lib/recommendations.ts` — Recommendation engine based on user preferences

## Images
All images stored in `client/public/images/`:
- `mall-grand.png`, `mall-plaza.png`, `mall-central.png`, `mall-pondok.png`
- `store-hm.png`, `store-coffee.png`, `store-tech.png`
- `parking-bg.png`, `logo.png`

Logo asset also available at `attached_assets/Malligence_1771683250023.png`
