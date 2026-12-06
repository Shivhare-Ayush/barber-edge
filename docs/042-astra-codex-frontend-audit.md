**Astra on Codex audit: the implementation needs substantial hero and scheduler corrections, but the rectangular date picker follows the approved contract you supplied.** Replacing it with neon radar dials would contradict that contract.

There is a specification conflict to resolve in the audit itself: the earlier brief describes §3.4 as a “1-to-1 Availability Radar Dial,” while the supplied approved `020-implementation-standards.md` explicitly specifies **rectangular amber date cards**. This analysis uses the supplied approved document as the controlling standard. The earlier floating navigation and centered hero requirements remain relevant design direction, but neither appears explicitly in this excerpt of `020`.

This is a source-level audit of the three supplied components. I have not inspected the running page, asset contents, shared CSS, configuration files, or backend. Findings below distinguish confirmed defects from items that need repository or browser verification. No implementation changes have been made.

| Priority | Area | Finding | Evidence strength |
|---|---|---|---|
| P0 | Booking availability | Hardcoded times are presented as real-time availability | Confirmed in scheduler |
| P1 | Hero rendering | CSS-transformed image substitutes for the required Three.js/R3F scene | Confirmed §3.5 violation |
| P1 | Hero composition | Two-column layout confines the locked asset to a framed side card | Confirmed against earlier design direction |
| P1 | Navigation | Full-width header replaces the planned floating frosted pill | Confirmed against earlier design direction |
| P1 | Timesheet | Independent button groups lack shared time alignment and availability states | Confirmed structural gap |
| P1 | Booking dates and barber | Browser-local day generation and silent barber fallback undermine reliable selection | Confirmed code behavior; downstream effects need verification |
| P2 | Date picker | Correct rectangular architecture, incorrect exact styling and missing unavailable states | Confirmed partial §3.4 compliance |
| P2 | Theme and interaction | Hardcoded visual tokens, incomplete selected-state semantics, and event cleanup issues | Confirmed locally; application-wide compliance unverified |

**1. P0 — “Real-Time Availability” is currently a static presentation**

The scheduler declares three fixed arrays of time strings and offers those same times for every date, barber, and service. Changing `selectedService` changes the description, but does not change these candidate slots.

Consequences:

- Closed days, elapsed times, occupied slots, and insufficient service-duration windows can remain selectable.
- Choosing a different barber does not change availability.
- “Real-Time Availability” is unsupported by this component.
- “Instant SMS confirmation” cannot be verified from the supplied code.

**Required remediation:** Feed the scheduler from the prescribed seven-day availability proxy backed by Square, with the specified 30-second KV cache. Availability must depend on the selected service, barber policy, and shop dates. Represent each slot with its actual appointment instant and provider identifiers; derive the display label from that data.

Include loading, unavailable, empty, error, and selected states. Clear a selected slot when a change of service, barber, or date invalidates it. Revalidate booking availability when submitting, and use the required idempotency key in the booking handler.

**Acceptance:** A service or barber change can change the selectable cells; unavailable slots cannot advance booking; a stale slot produces a recoverable message. Backend implementation itself remains outside the supplied evidence.

**2. P1 — The hero does not implement §3.5’s required 3D scene**

`HeroPortal` renders an `<img>` with CSS `perspective`, rotation, and translation. The blurred amber background and gradient overlay are visual effects on HTML elements; they are not scene lights illuminating geometry.

The current implementation lacks:

- A Three.js / React Three Fiber canvas.
- Razor and shears geometry/materials.
- Amber rim and soft point lighting.
- Frame-based inertia using the required `lerp: 0.05`.

The comment “Smooth mouse parallax interpolation” does not match the implementation. Pointer updates set React state directly, and smoothing comes from CSS transitions.

**Required remediation:** Implement a dedicated Three.js/R3F hero scene with the prescribed razor and shears, `#d97706` amber rim lighting, and soft point lights. Store pointer targets in refs and interpolate scene rotation in the animation loop with the specified `0.05` factor.

Preserve the locked asset’s identity and composition. Keep the supplied image as the loading, reduced-motion, and rendering-failure fallback. A matching approved 3D asset must be identified before claiming one-to-one visual fidelity; the supplied code does not establish that such an asset exists.

**Acceptance:** The default supported experience renders an actual lit scene; motion visibly eases toward its target; the fallback preserves the composition without layout shift.

**3. P1 — The hero’s hierarchy conflicts with the planned center-stage composition**

The desktop layout explicitly divides the hero into two equal `lg:col-span-6` regions. The asset sits inside `max-w-[480px] aspect-[4/5]`, with a rounded frame, border, heavy shadow, overlay, and internal information badge.

That composition makes the asset read as a supporting product card. Meanwhile, the introductory badge, headline, paragraph, social proof, and two CTAs compete for attention beside it.

`object-cover` can also crop the locked image, and `group-hover:scale-105` increases that risk. Actual cropping cannot be determined without the image.

**Remediation aligned with the earlier approved direction:**

- Replace the equal two-column layout with a centered composition and a dedicated, generously sized asset stage.
- Center the headline and concise supporting copy; position the primary booking CTA within the same clear visual hierarchy.
- Remove the outer product-card frame and move the tooling information outside the asset stage.
- Preserve the full locked composition through appropriate image fitting or 3D camera framing.
- Use responsive spacing so the asset, headline, and primary action remain legible without overlap.

The earlier brief’s **greater-than-80vh hero-space target** should be checked in browser at agreed viewport sizes. `min-h-screen` alone does not prove that the visible first viewport meets it, particularly with `pt-28`, a fixed header, and stacked mobile content.

**Acceptance:** The asset is the central visual anchor, its essential details remain visible, and the navigation and supporting copy do not crowd it.

**4. P1 — Navigation uses the wrong container and information density**

`fixed top-0 left-0 right-0` produces a full-width header. After scrolling, the background, bottom border, and shadow span the viewport.

`backdrop-blur-md` does not make this a floating pill. The component also packs in a brand subtitle, opening-hours badge, five links, sound toggle, and booking action. At the `md` breakpoint, that full desktop inventory appears; overflow or compression requires browser testing.

**Remediation aligned with Option B Space Management:**

- Use an inset, horizontally centered, content-bounded navigation shell.
- Apply a fully rounded translucent surface, backdrop blur, and restrained border.
- Keep the visible inventory minimal: compact brand, essential navigation, and booking action.
- Move secondary destinations and utility controls into an accessible compact menu where needed.
- Move opening status to the hero’s status treatment and derive it from shop configuration and timezone.
- Preserve the pill silhouette when scrolled instead of switching to a full-width bar.

The brand’s clickable `<div>` should become an anchor. A mobile menu must expose destinations currently hidden by `hidden md:flex`.

**Acceptance:** The shell visibly floats away from viewport edges, remains compact across breakpoints, and preserves the hero-space target. Exact pill dimensions are implementation choices, not values specified in the supplied contract.

**5. P1 — Time slots are grouped cards, not a coherent timesheet**

The section comments call this a “Grouped Timesheet Matrix,” but the rendered groups use different column counts:

- Morning: four columns on larger screens.
- Afternoon: up to six columns.
- Evening: four columns.

Each slot is a rounded, separated card with a chevron. A slot’s position therefore does not share a consistent time coordinate across groups. There are no unavailable cells, persistent selection styling, or shared time axis.

The supplied contract **does approve Morning, Afternoon, and Evening grouping**. Removing those groups is unnecessary. The defect is the missing matrix structure inside that arrangement.

**Required remediation:** Render a coherent time-aligned matrix with a consistent interval scale and contiguous cells. Preserve Morning, Afternoon, and Evening as labeled sections of that timesheet. Keep unavailable intervals visible where needed to preserve time alignment, and use server-returned availability to determine which start cells are selectable.

Apply the specified `hover:border-amber-400 hover:text-amber-300` treatment. Provide clear selected, unavailable, and focus states. Selection should identify one valid appointment start; the brief does not establish a requirement for users to paint arbitrary time ranges.

If horizontal dragging is introduced, apply §3.2’s `touch-action: pan-y`, `user-select: none`, and `-webkit-user-select: none`.

**Acceptance:** Time positions remain consistent, unavailable intervals cannot be booked, and keyboard and touch users can select a valid start time. Final matrix axes and interval granularity should be documented in the reviewable design; the excerpt does not fully specify them.

**6. P1 — Date generation and barber resolution need correction**

`rollingDays` uses `new Date()` and `setDate()` in the browser’s timezone. Formatting those dates later does not guarantee that the generated seven-day range starts on the shop’s current date.

The component also initializes `selectedBarberId` to `"first_available"` and resolves any unmatched identifier to `SHOP_CONFIG.barbers[0]`. If `"first_available"` is absent from configuration, booking silently proceeds with the first barber even though no corresponding visible selection may be active.

**Required remediation:**

- Generate the seven calendar dates in the shop’s configured IANA timezone.
- Store selected shop dates as stable date keys instead of array indexes.
- Keep appointment values as provider-backed timestamps, and display them through `formatShopTime(isoString, timeZone)`.
- Model “first available” explicitly and resolve it through availability, or initialize to a valid specific barber.
- Remove silent fallback behavior for invalid selections.

There is **no demonstrated use of the prohibited raw `toLocaleTimeString()`** here. The problem is browser-local date construction and the use of display strings as slot values.

**Acceptance:** Visitors in different timezones see the same shop-date range and appointment labels. “First available” yields a genuinely available barber, and invalid selections cannot silently change the booked person.

**7. P2 — Rectangular date cards are correct; their exact treatment is not**

Under the supplied §3.4, the date strip should remain rectangular and amber. **Do not replace it with 44×44 dashed SVG rings or neon green availability dots.** Those belong to the conflicting earlier description.

| Property | Approved contract | Current implementation |
|---|---|---|
| Shape | `rounded-lg` | `rounded-xl` |
| Padding | `p-3` | `p-3 sm:p-4` |
| Selected border | `border-amber-500/80` | `border-amber-500` plus extra ring |
| Selected glow | `15px`, alpha `0.15` | `18px`, alpha `0.3` |
| Inactive surface/text | `border-zinc-800 bg-zinc-900/40 text-zinc-500` | Different border opacity and lighter text |
| Unavailable behavior | Unavailable state contemplated | Every date clickable |

The day-number child also forces `text-zinc-100`, preventing it from inheriting the intended muted inactive treatment.

**Required remediation:** Apply the exact prescribed date-card classes, remove the extra selected ring, and let child text follow the appropriate state. Distinguish unavailable dates behaviorally with disabled controls and accessible state descriptions.

**Acceptance:** Rectangular date pills match §3.4, selected styling stays restrained, and a fully booked or closed date cannot initiate a slot selection.

**8. P2 — Supporting implementation defects**

- **Theme token usage:** These components embed backgrounds, amber colors, and shadow values directly. That creates visible coupling to one theme. Route theme-dependent values through semantic CSS variables backed by `theme.config.ts`. The existence and completeness of that theme file remain unverified.
- **Hero event cleanup:** The anonymous `mouseenter` and `mouseleave` handlers are never removed. Use named handlers with complete cleanup, or React pointer handlers.
- **Selection accessibility:** Barber and date buttons expose their selected state only visually. Add appropriate radio-group semantics or consistent pressed-state semantics, meaningful accessible names, and explicit focus treatments.
- **Hardcoded shop information:** The header embeds brand, location, and “Open Today: 9 AM – 7 PM” instead of using the imported configuration for those fields. Its green status indicator is not tied to actual opening state.
- **Hero copy:** “Zero SaaS friction” is implementation language in customer-facing copy. Replace it with a concrete customer benefit, subject to copy approval.
- **CTA compliance:** `btn-gold` is defined elsewhere, so the required gradient cannot be verified. The hero’s explicit shadow differs from §3.4’s prescribed action shadow; confirm where that booking-widget rule applies before treating every gold button as an exact-style violation.

**Remediation and approval sequence**

1. **Establish the visual baseline:** Retain §3.4’s rectangular amber dates and grouped timesheet requirement; retain the earlier floating-pill and centered-hero direction; implement §3.5’s genuine 3D scene.
2. **Prepare reviewable visual changes:** Navigation, centered hero framing, date-state styling, and a coherent timesheet with representative loading, unavailable, and selected states.
3. **Correct booking behavior:** Shop-timezone dates, explicit barber selection, live availability, stable slot identities, and submission validation.
4. **Verify the result:** Desktop and mobile composition, locked-asset framing, keyboard interaction, reduced motion, timezone boundaries, service-duration fit, and stale-slot recovery.

Framework versions, Tailwind v4 setup, GSAP/ScrollTrigger, Lenis, Framer Motion, Worker bindings, cache behavior, R2 storage, and booking idempotency cannot be certified from these snippets.

**Approval recommendation:** Approve the floating navigation, centered 3D hero, coherent amber timesheet, and booking-data corrections. Retain the approved rectangular date architecture and correct its styling and states. A radar-dial replacement would require an explicit revision to the supplied §3.4 contract.