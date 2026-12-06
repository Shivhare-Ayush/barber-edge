I’ll review the spec against the one-shot and zero-purchase constraints, checking current Cloudflare, Square, and Google product limits where they affect the verdict and command runbook.# Stage 1: Zoom Out — Scope & Invariants

**Verdict on the stated constraints:** a $0 hosting deployment on a Cloudflare-provided `*.pages.dev` address is feasible. A complete, working booking site cannot be deployed in one shot from this specification alone: it lacks the actual hero image, shop identity and contact details, Square catalog and staff IDs, and production credentials. Those are required inputs, not details a scaffold command can invent.

The specification also contradicts the requested budget:

- **Remove Cloudflare Registrar from Phase 5.** A domain purchase costs money, and Cloudflare Registrar does not provide a free custom domain. Use the Pages `*.pages.dev` address for $0 upfront and ongoing domain cost.
- **Hosting can be free within Cloudflare’s limits.** Pages serves static assets; Pages Functions run on Workers. KV and R2 have free allowances and limits, not an unconditional promise of unlimited zero-cost operation. R2 is optional for this site and can be omitted initially.
- **Google Places is not a guaranteed $0 dependency.** Caching cuts request volume but does not guarantee zero billable requests. Places requires a Google Cloud project with billing configured, and the applicable SKU, quotas, and caching rules need checking before relying on review data. For a strict no-billing setup, ship manually supplied review content or omit live Google reviews.
- **The locked hero image is an unresolved blocker.** No image or reference image is included in the reviewed materials. A one-to-one recreation cannot be verified or delivered without it. Replacing it with a generated image would violate the spec; using a free licensed image would change the requirement.
- **“Zero PII retained” needs qualification.** The site can avoid storing customer records in its own database, but booking requests pass through the edge function and may appear in operational logs. Do not log request bodies or customer details; define retention and access controls.

“Zero recurring cost” is achievable only as a **best-effort design within free tiers**, with optional services and usage kept within their free allowances. It is not a guarantee against overages, changed provider terms, or payment-processing fees.

# Stage 2: Comprehension & Architecture Flow

Use **Vite + React static output on Cloudflare Pages, with same-origin Pages Functions** for the API. This fits the no-server, free-hosting goal and keeps the frontend and API in one deployable project.

A separate Worker is unnecessary for this app. Pages Functions are Worker code deployed with the Pages project; they can call Square and, if retained, Google APIs using server-side secrets. The browser calls `/api/availability`, `/api/booking`, and `/api/reviews` on the same origin. This avoids browser-to-Square CORS issues and keeps secret keys out of the client.

Do **not** use Next.js SSR for this requirement. The spec’s `output: 'export'` removes SSR, so Next.js adds complexity without providing server rendering. Use Vite static output and Pages Functions for the small server-side API surface.

The spec overstates the availability batching design. Square’s `SearchAvailability` is a query for a particular service variation and booking criteria; it is not a general “all services, all staff, rolling seven-day batch” operation. Model the API calls around the chosen service and eligible staff, and check Square’s current endpoint limits. A 30-second cache may reduce calls, but it can briefly show a slot that has since been booked.

The 2D slider’s `touch-action: pan-y` and pointer capture are a reasonable gesture boundary. Keep the slider independent from desktop-only gallery tilt and hero motion, and provide a usable static layout when animation code is unavailable or reduced motion is preferred. Three.js for a single hero image is a significant added cost in bundle size and implementation effort; CSS transform/parallax is more proportionate unless the supplied asset genuinely requires a 3D scene.

# Stage 3: Adversarial Critic & Edge Cases

## Square: sandbox, production, and booking flow

Sandbox credentials are for testing against Square’s sandbox environment. They do not create real appointments or demonstrate real customer SMS delivery. Production booking requires a Square seller account, production credentials, a configured location, services and variations, eligible team members, and booking settings. Production confirmation behavior depends on the Square account configuration and customer contact details; “instant Square SMS confirmation” is not guaranteed merely by calling `CreateBooking`.

The proposed booking payload is also incomplete as an implementation contract. A robust flow must create or identify a Square customer, use the correct location, service variation, team member or supported “any team member” behavior, start time, and idempotency key. Handle validation and Square errors without exposing secrets or raw provider responses. Do not describe a `CreateBooking` conflict response as automatically returning adjacent slots unless the function actually re-queries availability and confirms those slots.

`ENABLE_CARD_DEPOSIT` is only a feature flag in the current plan. Turning it on also requires production payment configuration, a server-side payment flow, and clear handling of payment failures and booking conflicts. It is not a one-click activation solely from rendering the Web Payments SDK.

## Browser, edge, and secrets

Same-origin Pages Functions avoid browser CORS configuration for the site’s own API. If the frontend calls Square or Google directly, it would expose credentials or run into CORS restrictions; keep those calls server-side.

Store Square and Google credentials as Pages secrets, never in `VITE_*` variables or committed config. Add request validation, size limits, basic abuse controls, and generic client-facing errors. Public endpoints can still be abused to consume Square limits or Google quota even when the browser UI is well behaved. KV caching helps with repeated reads but is not a rate limiter and is not transaction locking.

A 30-second availability cache can create stale slots. Treat Square’s booking response as authoritative, show a clear conflict message, and refresh availability after a conflict. Do not promise a re-query of adjacent ±1-hour slots unless the selected service duration, staff eligibility, and opening hours are all applied to that query.

## Reviews and Maps

A KV cache does not make Places API use free or automatically permitted. Verify the current Places API SKU costs, quota, and content caching and attribution rules before caching review text. For a strict $0 plan, use static review content that the shop has permission to publish, or leave the live reviews integration out. A Google Maps embed may also have separate requirements from a plain outbound directions link; verify its current setup and billing terms before making it a required feature.

## Other scope conflicts

- The specification says both “2.5D parallax on the locked image” and a dedicated Three.js/R3F 3D scene with metallic lighting. The latter cannot reproduce physically lit material from a flat image without a real 3D asset.
- The production plan calls for a custom domain, but the task requires no domain purchase. Use `*.pages.dev`.
- “Test live booking with test mobile number” is a production action that can create real customer records and send real notifications. Keep sandbox verification separate from an explicitly authorized production booking.
- “95+ Mobile Lighthouse” is a target, not a guarantee; large gallery assets, animation libraries, and a 3D runtime can work against it.
- “24+ months with zero maintenance” is not an architectural guarantee. Provider limits, APIs, account settings, and dependencies can change.

# Stage 4: Implementation Readiness & Verdict

## [APPROVED WITH MODIFICATIONS]

The project is ready for a **one-shot static site plus Pages Functions deployment** after required inputs and the production integration choice are supplied. It is **not ready for a one-shot, fully working live-booking launch** as written.

Required changes for the $0 domain and hosting constraint:

1. Choose Vite + React, Cloudflare Pages, and same-origin Pages Functions.
2. Use the free `*.pages.dev` hostname. Remove Registrar purchase and custom-domain steps.
3. Treat Square production booking as conditional on a configured Square seller account and supplied production IDs and secrets. Sandbox proves integration behavior, not production SMS.
4. Omit Google Places live reviews unless the owner accepts Google billing setup and verifies current pricing and caching terms. Use permitted static review content for a strict no-billing launch.
5. Supply the locked hero asset and reference image before claiming a one-to-one match.
6. Keep R2, card deposits, Three.js, and optional sound out of the first deploy unless they are concretely needed; none is required for the free-hosted booking page.
7. Before deployment, provide shop name, address, phone, timezone, hours, services and prices, Square location/service/team-member identifiers, and the intended booking fallback URL.

## Exact command runbook

These commands scaffold a Vite project, build it locally, create the Pages project, and deploy static output. The deployment creates a `*.pages.dev` URL and does not require a paid domain. They do **not** implement the site’s missing design assets or booking logic; those need to be added to the project before the final build.

```bash
npm create vite@latest barber-edge -- --template react-ts
cd barber-edge
npm install
npm install lucide-react
npm run build
```

For local preview of the static build:

```bash
npm run preview
```

To deploy to Cloudflare Pages, authenticate Wrangler with a Cloudflare account and create the Pages project once:

```bash
npx wrangler login
npx wrangler pages project create barber-edge
npm run build
npx wrangler pages deploy dist --project-name barber-edge
```

The deploy command prints the production `*.pages.dev` URL. For later deployments, repeat:

```bash
npm run build
npx wrangler pages deploy dist --project-name barber-edge
```

For a project that includes Pages Functions under `functions/`, configure its bindings in the Pages Wrangler configuration before deployment. Add credentials as Pages secrets after creating the project; these are interactive commands and should be run only when the owner has supplied the corresponding credentials:

```bash
npx wrangler pages secret put SQUARE_ACCESS_TOKEN --project-name barber-edge
npx wrangler pages secret put GOOGLE_PLACES_API_KEY --project-name barber-edge
```

Do not set the Google secret if live Places reviews are omitted. Configure Square sandbox credentials for sandbox testing and production credentials only for an explicitly planned production launch. Build and preview commands verify the frontend build and local static output; they do not verify real Square bookings, SMS delivery, Google billing, or production behavior.