# DESIGN.md — Atelier & Blade Design System

> **Mode:** Persuade + Experience (Boutique Speakeasy Atelier)  
> **Single Source of Truth:** [`src/config/theme.config.ts`](src/config/theme.config.ts) & [`src/index.css`](src/index.css)

---

## 1. Visual Direction & Mood
- **Theme:** Speakeasy Atelier — warm matte charcoal, brushed brass/amber accents, editorial serif display typography, and restrained tactile motion.
- **Anti-Patterns:** No full-width corporate SaaS navbars, no 50/50 product-card hero splits, no neon/cyberpunk glows, no eyebrow kickers above section headings, no zero-offset colored halo shadows.

---

## 2. Color & Semantic Tokens
All components MUST consume CSS custom properties injected from `ACTIVE_THEME` in `src/config/theme.config.ts`:

| Token | Speakeasy Value | Usage |
| :--- | :--- | :--- |
| `--bg-primary` | `#121214` | Root canvas background |
| `--bg-surface` | `#18181b` | Elevated sections, drawers, floating pill surface |
| `--bg-card` | `#202024` | Interactive cards, service tiles, date pills |
| `--border-subtle` | `#27272a` | 1px structural hairline borders |
| `--accent-amber` | `#d97706` | Primary warm amber accent, active borders, focus ring |
| `--accent-gold` | `#f59e0b` | Hover highlights, CTA gradient start, active indicators |
| `--text-primary` | `#fafafa` | Headings, primary copy, active slot labels |
| `--text-muted` | `#a1a1aa` | Secondary descriptions, metadata (`>= 4.5:1` contrast) |

---

## 3. Typography Scale
- **Display (`--font-display`):** `Cinzel`, uppercase tracking `0.15em–0.22em` for brand wordmark & hero accent line.
- **Editorial Serif (`--font-serif`):** `Playfair Display`, `-0.02em` tracking for section headings and service titles.
- **UI Sans (`--font-sans`):** `Plus Jakarta Sans`, `65ch` max measure for body copy; `tabular-nums` for prices, dates, and times.

---

## 4. Layout & Surface Contracts
- **Navigation (`Navbar.tsx`):** Centered floating frosted-glass pill (`rounded-full`, `backdrop-blur-xl`), leaving `>80vh` unobstructed hero viewport height. Mobile drawer/menu for all section links.
- **Hero (`HeroPortal.tsx`):** Centered editorial stage showcasing `hero_wooden_razor_shears_locked.jpg` with ambient `#d97706` rim lighting, smooth `requestAnimationFrame` `lerp` parallax, and `prefers-reduced-motion` static fallback.
- **Elevation:** Declare elevation once per surface (either a `1px` border OR a soft offset shadow `0 16px 40px -12px rgba(0,0,0,0.65)`). Card radii stay `12px–16px` (`rounded-xl` / `rounded-2xl`); pills are reserved for small controls and the floating nav.
- **Buttons (`.btn-gold`):** Brushed warm gold gradient (`linear-gradient(135deg, var(--accent-gold), var(--accent-amber))`) with dark `#09090b` text (`>= 7:1` contrast) and offset drop shadow.
- **Browser Surfaces:** Custom dark scrollbar, amber-tinted text selection (`rgba(217, 119, 6, 0.28)`), and `:focus-visible` outline (`2px solid var(--accent-gold)`).
