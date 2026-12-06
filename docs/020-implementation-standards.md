# 020 — Implementation Standards & Technical Contracts

## 1. Technology Baseline
- **Runtime & Framework**: Next.js 15 (App Router) with static export output (`output: 'export'`) or Vite + React 19.
- **Styling**: Tailwind CSS v4 with semantic CSS variables mapped to `theme.config.ts`.
- **Animation Engine**:
  - `gsap` + `ScrollTrigger` for kinetic section entrances.
  - `@studio-freight/lenis` for buttery smooth momentum scrolling.
  - `framer-motion` for UI drawer and modal state transitions.
  - Vanilla Pointer Events (`setPointerCapture`) for 2D transformation slider.
- **Edge Backend**: Cloudflare Workers (TypeScript) with KV namespace bindings.
- **Asset Storage**: Cloudflare R2 (S3-compatible API).

---

## 2. Code Organization & Path Invariants

```
src/
├── config/
│   ├── theme.config.ts        # Central 1-file theme token dictionary (Speakeasy / Minimalist / Heritage)
│   ├── shop.config.ts         # Shop name, address, IANA timezone, hours, phone, Google Place ID
│   └── features.config.ts     # Feature flags (ENABLE_CARD_DEPOSIT, TIME_PICKER_STYLE, SOUND_EFFECTS)
├── components/
│   ├── hero/                  # Hero typography, status pill, primary CTA
│   ├── showcase/              # 2D flat Before/After transformation slider (touch-action: pan-y)
│   ├── vault/                 # Haircut gallery, category filter pills, desktop-only 3D tilt tiles
│   ├── services/              # Service cards, price tags, "What's Included" 4-step sequence
│   ├── scheduler/             # Barber selector, 7-day calendar strip, When2meet timesheet matrix
│   ├── reviews/               # 5.0 Star badge, Google Reviews Bento grid
│   ├── location/              # Dark-mode Google Maps embed + 1-tap navigation action bar
│   └── layout/                # Header, Footer, Noise overlay, Audio toggle
├── lib/
│   ├── square.ts              # Square Bookings API client & availability parser
│   ├── timezone.ts            # IANA-enforced date/time formatting helpers
│   └── sound.ts               # Web Audio API micro-interaction synthesizer
└── worker/
    ├── index.ts               # Cloudflare Worker entrypoint
    ├── routes/
    │   ├── availability.ts    # 7-day batch availability proxy with 30s KV cache
    │   ├── booking.ts         # CreateBooking handler with idempotency keys
    │   └── reviews.ts         # Google Places API (New) proxy with 24h KV cache
    └── bindings.d.ts          # Worker KV and environment bindings
```

---

## 3. Mandatory Contracts & Safeguards

### 3.1. Timezone Invariant
Never use raw `new Date().toLocaleTimeString()` on appointment slots. Always invoke:
```typescript
export function formatShopTime(isoString: string, timeZone: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(isoString));
}
```

### 3.2. Touch-Action Safety
All gesture-driven horizontal dragging containers must carry:
```css
touch-action: pan-y;
user-select: none;
-webkit-user-select: none;
```
This guarantees that vertical thumb scrolling on mobile is never intercepted or locked up.

### 3.4. Grounded Calendar & Booking Widget Architecture (Design A Baseline)
The scheduler adheres to a clean, trustworthy rectangular card architecture:
- **Date Cards**: Clean rectangular day pills (`flex flex-col items-center justify-center p-3 rounded-lg border`):
  - Inactive / Unavailable: `border-zinc-800 bg-zinc-900/40 text-zinc-500`.
  - Active Selected: `border-amber-500/80 bg-amber-500/10 text-white shadow-[0_0_15px_rgba(217,119,6,0.15)]`.
- **Time Slots**: Rendered in the When2meet timesheet layout chunked into Morning, Afternoon, and Evening, styled with amber hover highlights (`hover:border-amber-400 hover:text-amber-300`).
- **Action Button**: Brushed warm amber/gold CTA pill:
  - Background: `linear-gradient(135deg, #d97706, #b45309)` with crisp text `#ffffff` or `#09090b`.
  - Amber glow effect: `box-shadow: 0 4px 20px rgba(217, 119, 6, 0.25)`.

### 3.5. 3D Hero Animation Space
- Container: Dedicated hero canvas utilizing Three.js / React Three Fiber with ambient amber rim lighting (`#d97706`) and soft point lights reflecting off metallic Damascus steel straight razor and shears.
- Smooth mouse-follow parallax tilt with inertia dampening (`lerp: 0.05`).
