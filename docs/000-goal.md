# 000 — Goal: Ultra-Luxe Barber Web Experience

## Objective
Architect, construct, and deploy a high-conversion, boutique barber web application with zero recurring monthly infrastructure overhead ($0/mo hosting + ~$10/yr domain). The platform delivers an editorial luxury aesthetic with 60fps kinetic micro-interactions while maintaining dead-simple front-end maintainability, Square appointment scheduling, and friction-free "Pay in Chair" booking.

## Core Capabilities
1. **Frictionless In-Chair Checkout & Pinned No-Show Defense**:
   - Zero-card booking by default: Name + Mobile + Email $\rightarrow$ Instant Square SMS confirmation.
   - Pinned feature flag (`ENABLE_CARD_DEPOSIT`) pre-plumbed with Square Web Payments SDK for instant one-click activation if no-shows emerge.
2. **Grounded Luxury Aesthetic (Design A: Speakeasy Atelier / Blind Barber & Murdock London)**:
   - Primary Visual Direction: Classic, trustworthy, "normal" high-end gentleman's atelier aesthetic (Matte dark charcoal `#121214`, warm vintage amber `#d97706`, rich leather tones, brass/gold metallic highlights, high-contrast serif typography).
   - Restructured cleanly to host all animation ideas without feeling experimental, gamified, or fragile.
3. **1-to-1 Locked Hero Asset & Layout**:
   - The hero section replicates the user-selected reference image 1-to-1 without AI regeneration.
   - Canonical asset locked at `hero_wooden_razor_shears_locked.jpg`: Open straight razor with warm polished wooden handle crossed over vintage stainless steel barber shears, floating with amber studio rim lighting and soft shadows on dark charcoal slate.
   - Exact typography & button:
     - Headline: `PRECISION CRAFT • STREET LUXE` (high-contrast luxury serif font with warm amber bullet `•`).
     - Subheading: `A sophisticated editorial barber experience, combining classic scissor craft with contemporary fade mastery.`
     - CTA Button: `BOOK YOUR EXPERIENCE` (brushed gold gradient pill button).
4. **Structured Animation Spaces**:
   - **Hero Parallax**: Gentle 2.5D/3D mouse parallax tilt applied directly to the locked 1-to-1 hero razor/shears asset with subtle floating ambient drift.
   - **Transformation Showcase**: 100% 2D flat Before/After split slider with smooth touch-drag physics (`touch-action: pan-y`).
   - **Haircut Vault**: Vertical Bento masonry grid with category filters and desktop-only 3D card tilt.
   - **Barber ASMR Sound Design (Toggle)**: Optional micro-sound click on slot selection (Web Audio API).
4. **Intuitive, Grounded Booking Scheduler**:
   - Clean, trustworthy rectangular calendar cards with warm amber/gold active highlights and When2meet-style timesheet grouping (Morning / Afternoon / Evening) to prevent chip fatigue.
5. **Square Bookings & Edge API**:
   - Real-time calendar synchronization via Cloudflare Worker proxying Square Bookings API with 7-day batch availability queries (30s Edge cache).
6. **Zero-Overhead Social Proof & Navigation**:
   - Google Places API (New) edge-cached in Cloudflare KV (refreshed 1x/24h) for verified 5-star reviews without API bill shock.
   - Dark-mode Google Maps embed + 1-tap deep links to Apple Maps, Google Maps, and Waze.
7. **$0/mo Production Infrastructure**:
   - Cloudflare Pages (Frontend CDN), Cloudflare Workers (Edge API), Cloudflare R2 (Media/WebP storage), and Cloudflare Registrar domain.
