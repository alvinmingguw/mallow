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
- **Fonts**: Poppins

## Color Scheme (from logo)
- Primary/Orange: `hsl(18 90% 55%)` — #F4622A style
- Secondary/Blue: `hsl(199 70% 52%)` — #29ABE2 style
- Accent/Yellow: `hsl(43 90% 57%)` — #F7B731 style

## Pages
- `/` — Home (personalized dashboard)
- `/discover` — Discover Malls (list & filter)
- `/mall/:id` — Mall Detail
- `/map` — Smart Indoor Map Navigation
- `/store/:id` — Store Detail
- `/parking` — Cross-Mall Parking Booking (multi-step)
- `/vouchers` — Voucher Shop
- `/vouchers/wallet` — My Voucher Wallet
- `/promotions` — AI-powered Promotions
- `/profile` — User Profile

## Data Files (Mock Data)
- `client/src/data/malls.ts` — 4 partner malls
- `client/src/data/stores.ts` — 8 stores across malls
- `client/src/data/promotions.ts` — 9 active promotions
- `client/src/data/parking.ts` — Parking slots & time slots
- `client/src/data/vouchers.ts` — Vouchers & owned vouchers

## AI Logic
- `client/src/lib/recommendations.ts` — Recommendation engine based on user preferences

## Navigation
- Bottom navigation bar: Home, Discover, Map, Parking, Profile
- All pages interconnected with wouter routing

## Images
All images stored in `client/public/images/`:
- `mall-grand.png`, `mall-plaza.png`, `mall-central.png`, `mall-pondok.png`
- `store-hm.png`, `store-coffee.png`, `store-tech.png`
- `parking-bg.png`, `logo.png`
