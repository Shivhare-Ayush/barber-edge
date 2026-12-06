# 010 — Requirements Analysis & Codex Audit Synthesis

## 1. Context & Architectural Problem
Modern barber booking pages frequently suffer from two opposing failure modes:
1. **Generic, ugly SaaS booking widgets**: Clunky default iframes (e.g. raw Square/Vagaro booking links) that kill local luxury brand positioning and charge recurring monthly SaaS fees ($30–$80/mo).
2. **Fragile, over-engineered web apps**: Custom full-stack web apps requiring dedicated Node.js servers, paid database instances, heavy video downloads, and finicky UI animations that break on mobile touch devices.

This task resolves both by establishing a **serverless edge architecture** with **strict gesture decoupling** and **proportional, foolproof styling**.

---

## 2. Five Invariant Anchors (Lifecycle Analysis)

### 2.1. Operational Horizon
The system must run autonomously for 24+ months with zero recurring maintenance cost beyond the ~$10/year domain registration renewal. No database maintenance, no container patch cycles, no server SSL renewals (handled automatically by Cloudflare).

### 2.2. Invalidation Metric (When to Revisit)
- If Square deprecates Bookings API v2 or changes webhook verification signatures.
- If Google modifies the Places API (New) free-credit tier or `X-Goog-FieldMask` structure.
- If shop staff expands to >5 barbers with overlapping complex shifts exceeding the single-location Square Free tier.

### 2.3. Permitted Shortcuts (Speed-to-Market Tradeoffs)
- **Pay in Chair without mandatory card capture**: Reduces onboarding friction to near zero. Legitimate cancellation disclaimer text is displayed, but card capture is intentionally bypassed in Phase 1.
- **Client-Side Image Optimization**: Using static pre-processed WebP/AVIF assets stored in Cloudflare R2 rather than building an on-the-fly dynamic image resizing microservice.
- **Maps Embed API vs. Paid Vector Map Styling**: Utilizing standard Google Maps Embed with CSS inversion filters (`invert(90%) hue-rotate(180deg)`) to achieve dark luxury styling at $0.00 cost rather than paying for custom Mapbox/Google Vector styles.

### 2.4. Degraded Modes & Kill Switches
- **Square API Degraded / Down**: Worker catches 5xx errors and serves a static fallback contact drawer with phone click-to-call (`tel:`) and the official hosted Square Appointment fallback URL.
- **Google Reviews API Stale / Failed**: Worker serves `reviews-fallback.json` from Edge KV if Google Cloud Place Details fails or runs out of monthly quota.
- **Before/After Touch Fails**: CSS fallback ensures standard side-by-side photo inspection if JavaScript fails to initialize.

### 2.5. State Egress
All customer and appointment records are stored canonically in Square Customer Directory and Square Appointments. Zero proprietary customer PII is retained on the website or edge database, ensuring zero GDPR/CCPA compliance overhead.

---

## 3. Codex Adversarial Audit Synthesis & Directives

| Audit Finding | Architectural Risk | Mandatory Implementation Directive |
| :--- | :--- | :--- |
| **Slot Race Condition** | Two customers book same time slot simultaneously; second customer gets 400 error. | Frontend treats `CreateBooking` optimistically; catches slot conflict error, shows polite modal, and re-queries adjacent $\pm 1$hr slots. |
| **API Rate-Limiting** | Rapid date clicks trigger Square `429 Too Many Requests`. | Worker queries rolling 7-day windows in one `SearchAvailability` batch call, cached in Edge KV for 30s. |
| **Timezone Drift** | Client device clock formats wrong appointment hour. | Enforce canonical shop IANA timezone (`America/Chicago`) across all date/time chips via `Intl.DateTimeFormat`. |
| **Slider Gesture Collision** | 3D card tilt and horizontal swipe fight each other on mobile. | Decouple completely: Slider is 100% 2D flat container with `touch-action: pan-y; setPointerCapture()`. 3D tilt restricted to static desktop tiles. |
| **Slot Chip Fatigue** | 20–30 chips per day cause endless vertical scrolling. | Implement When2meet-style interactive timesheet (Morning / Afternoon / Evening) or compact grouped bottom drawer. |
