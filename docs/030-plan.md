# 030 — Implementation Plan: Ultra-Luxe Barber Web Experience (Sweet Spot Architecture)

## Phase 1: Environment Setup, Theme Engine & Scaffolding
- [ ] **Step 1.1: Project Initialization & Build Rigging**
  - Initialize Vite + React 19 + TypeScript repository with Tailwind CSS v4, Lucide Icons, and Framer Motion in `C:\Users\veks9\Github-Repos\barber-edge`.
  - Configure single-shot Cloudflare Pages deployment with same-origin Pages Functions (`functions/api/`).
- [ ] **Step 1.2: Foolproof 1-File Theme Engine**
  - Create `src/config/theme.config.ts` exporting `THEMES` (Speakeasy Atelier baseline, Minimalist, Heritage) and active theme tokens.
  - Bind semantic CSS variables (`--bg-primary: #121214`, `--bg-surface: #18181b`, `--accent-amber: #d97706`, `--accent-gold: #f59e0b`, `--text-primary: #fafafa`, `--text-muted: #a1a1aa`).
- [ ] **Step 1.3: Core Configuration Files**
  - Create `src/config/shop.config.ts` (Shop name, address, IANA timezone `America/Chicago`, hours, phone, Instagram).
  - Create `src/config/features.config.ts` (`ENABLE_CARD_DEPOSIT: false`, `SOUND_EFFECTS_DEFAULT: false`, `TIME_PICKER_STYLE: 'grouped-drawer'`).
  - Create `src/config/reviews.config.ts` (Curated 5.0-star client testimonials with verified quotes).

---

## Phase 2: Visual Interface & Decoupled Animation Engine
- [ ] **Step 2.1: 1-to-1 Locked Hero Section & 2.5D Parallax**
  - Implement top navigation bar with luxury branding, live opening hours status pill, and quick "Book Experience" button.
  - Implement `HeroPortal.tsx`:
    - Locked visual asset: `hero_wooden_razor_shears_locked.jpg` with gentle 2.5D mouse parallax and ambient lighting drift.
    - Headline: `PRECISION CRAFT • STREET LUXE` in high-contrast editorial serif (`font-serif`, tracking-wide).
    - Subtitle: `A sophisticated editorial barber experience, combining classic scissor craft with contemporary fade mastery.`
    - CTA: `BOOK YOUR EXPERIENCE` brushed gold gradient pill button with smooth scroll to scheduler.
- [ ] **Step 2.2: 2D Transformation Showcase (Before / After Slider)**
  - Implement `TransformationShowcase.tsx`: Clean 2D flat container with dual-layer clip-path divider.
  - Implement Pointer Capture (`pointerdown`, `pointermove`, `pointerup`, `setPointerCapture`) and `touch-action: pan-y;` to guarantee zero mobile scroll collision.
  - Accessible range input slider with ARIA value labels.
- [ ] **Step 2.3: Haircut Vault (Filterable Bento Gallery + Desktop 3D Tilt)**
  - Implement `HaircutVault.tsx`: Category filter pills (`[All] [Skin Fades] [Low Tapers] [Beard Sculpt] [Scissor Work]`).
  - Responsive Bento masonry grid with warm studio rim lighting cards.
  - Restrict 3D card tilt exclusively to desktop hover via `@media (hover: hover) and (pointer: fine)`.
  - Lightbox inspection on image click.
- [ ] **Step 2.4: Service Menu & "What's Included" Breakdown**
  - Implement `ServiceMenu.tsx`: Pricing cards ($45–$85) with duration badges.
  - Render the 4-step sequence (`Consultation ➔ Cut ➔ Razor Hot Towel ➔ Styling Tonic`) for each card.
  - *"Select Service"* button pre-selects the service in the booking state and opens the scheduler.

---

## Phase 3: Appointment Scheduling & Square Edge Engine
- [ ] **Step 3.1: Cloudflare Pages Functions Edge API**
  - Implement `functions/api/availability.ts`: 7-day batch availability proxy with fallback mock/Square integration and shop IANA timezone.
  - Implement `functions/api/booking.ts`: `CreateBooking` handler with idempotency key, customer validation, and conflict recovery.
  - Implement `functions/api/reviews.ts`: Cached Google Places API proxy with instant fallback to curated reviews.
- [ ] **Step 3.2: Rectangular Calendar & Barber Selector**
  - Implement `BarberSelector.tsx`: Quick toggle between *"First Available"* and named master barbers.
  - Implement `CalendarStrip.tsx`: Clean 7-day rectangular date card strip with warm amber active borders.
- [ ] **Step 3.3: Grouped Time-Slot Picker (Anti-Chip Fatigue)**
  - Implement `TimesheetPicker.tsx`: Grouped Morning (9am–12pm), Afternoon (12pm–4pm), and Evening (4pm–7pm) slots with generous touch hitboxes.
  - Enforce IANA shop timezone formatting across all displays via `formatShopTime()`.
- [ ] **Step 3.4: Fast Checkout Drawer (Pay in Chair Default)**
  - Implement `BookingDrawer.tsx`: Name, Mobile Phone, Email input.
  - Submit button: *"Confirm Appointment (Pay in Chair)"* with double-tap prevention.
  - Feature flag check: If `ENABLE_CARD_DEPOSIT: true`, prompt for card; otherwise instant confirmed state.
  - Success modal with SMS confirmation notice and Add to Google Calendar / Apple Calendar (.ics) download.

---

## Phase 4: Google Reviews, Maps & Navigation
- [ ] **Step 4.1: Curated & Live Social Proof Wall**
  - Implement `ReviewsWall.tsx`: 5.0 Star badge, total review count, and Bento grid of authentic testimonials with Google Maps attribution.
- [ ] **Step 4.2: Studio Map & Turn-by-Turn Navigation**
  - Implement `LocationCoordinates.tsx`: Dark-mode Google Maps embed with CSS inversion filter.
  - 1-Tap Action Bar with device detection (Apple Maps on iOS, Google Maps on Android, Waze link).

---

## Phase 5: Production Deployment & Verification
- [ ] **Step 5.1: Build & Deploy to Free Cloudflare Pages**
  - Execute `npm run build` to verify clean static bundling in `dist/`.
  - Deploy to Cloudflare Pages (`*.pages.dev`) with $0 domain and hosting cost.
- [ ] **Step 5.2: Verification & Usability Testing**
  - Verify 2D slider gesture isolation on touch device simulation.
  - Verify booking confirmation flow end-to-end.
