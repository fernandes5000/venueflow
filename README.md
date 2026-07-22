# VenueFlow

> A customer-facing, SSR-first experience planner for Central Florida — built to demonstrate production-minded Angular and NestJS engineering.

VenueFlow turns a noisy list of things to do into a day that feels intentional. Visitors can discover curated experiences, search and filter in real time, inspect detail pages, assemble an itinerary, and optimize stops by area while always seeing the cost, walking distance, and time impact of each choice.

This is a portfolio product, not a booking service. The data and conditions are intentionally demo-only.

## Why this project exists

This repository is deliberately aligned with a senior front-end role building modern customer-facing and informational experiences:

- **Angular 20** standalone components, strict templates, Signals, computed state, lazy routes, modern control flow, and deferred content.
- **Hybrid-ready SSR** using `@angular/ssr`, request-time server rendering, hydration, event replay, and HTTP transfer cache.
- **Native internationalization** with compile-time Angular catalogs, locale-scoped SSR routes, and localized API content for US English, Spanish, and Brazilian Portuguese.
- **TypeScript end to end** with strict compiler settings and explicit domain contracts.
- **NestJS 11 API** with DTO validation, cache headers/interceptors, structured modules, OpenAPI/Swagger, and unit tests.
- **Product-level UX** with responsive layouts, keyboard-visible focus, semantic landmarks, live status announcements, reduced-motion support, loading/empty/fallback states, and resilient data behavior.
- **Delivery discipline** through a GitHub Actions pipeline, container definitions, deterministic workspace installs, architecture records, and production build budgets.

## Product highlights

- Real-time search, category filters, and multiple sort modes
- Signal-based itinerary state with transparent time, cost, and walking totals
- Area-first route optimization on both the client and the API
- SEO-friendly detail routes with per-experience title and description metadata
- Locale-preserving navigation across `/en-US/`, `/es/`, and `/pt-BR/`
- Graceful read-only fallback when the API is offline
- Mobile planner tray and desktop sticky planning surface
- No external image dependency; the visual system is rendered entirely with resilient CSS

## Architecture

```mermaid
flowchart LR
  Browser[Browser] -->|hydrates + event replay| Angular[Angular 20 application]
  Request[Initial request] --> SSR[Angular SSR / Express]
  SSR -->|rendered HTML| Browser
  SSR -->|server-side GET| API[NestJS API]
  Angular -->|typed HTTP / transfer cache| API
  Locale[Locale route + LOCALE_ID] --> Angular
  Locale --> SSR
  Angular -->|locale contract| API
  API --> Validation[DTO validation]
  API --> Cache[response cache]
  API --> Domain[experience + planner services]
  API --> Docs[OpenAPI /docs]
```

The Angular app is the repository root, and the NestJS service is a pnpm workspace package under `api/`. Public discovery and detail pages render on the server. Angular serializes eligible HTTP GET responses into the HTML so hydration does not repeat the initial API request.

See [ADR-001](docs/adr/001-hybrid-rendering.md) for the rendering decision and [ADR-002](docs/adr/002-native-internationalization.md) for the locale delivery model and trade-offs.

## Run locally

### Prerequisites

- Node.js 22+
- pnpm 11 (Corepack is recommended)

```bash
corepack enable
pnpm install
pnpm dev
```

Then open:

- Web app: `http://localhost:4200`
- API: `http://localhost:3000/api`
- Interactive API docs: `http://localhost:3000/docs`

The default local environment builds the complete SSR application so locale switching behaves exactly as it does in production. It serves all three locale paths through port `4200`.

For fast English-only authoring with hot reload, use:

```bash
pnpm dev:watch
```

Angular's development server compiles one locale at a time. The following focused commands are useful when authoring one translated bundle, but cross-locale navigation requires the default `pnpm dev` environment:

```bash
pnpm start:es
pnpm start:pt-BR
```

To verify the production SSR bundle:

```bash
pnpm build:all
API_URL=http://localhost:3000/api pnpm serve:ssr:venueflow
```

The SSR server runs on `http://localhost:4000`.

For a deployed SSR hostname, set `NG_ALLOWED_HOSTS` to a comma-separated allowlist (for example, `venueflow.example.com`). Localhost is allowed by default. This protects the server-rendering engine from host-header injection and SSRF-style requests.

## Useful commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Build and run the complete multilingual SSR application and API |
| `pnpm dev:watch` | Run the English source locale and API in watch mode |
| `pnpm start:es` | Run the Angular application in Spanish |
| `pnpm start:pt-BR` | Run the Angular application in Brazilian Portuguese |
| `pnpm build:all` | Produce optimized web SSR and API builds |
| `pnpm extract:i18n` | Extract stable source messages into the English XLIFF catalog |
| `pnpm sync:i18n` | Validate message coverage and regenerate translated XLIFF catalogs |
| `pnpm test:types` | Type-check Angular test sources |
| `pnpm test` | Run Angular component tests in Chrome Headless |
| `pnpm test:api` | Run NestJS domain tests |
| `pnpm check` | Run the complete CI validation sequence |

## API surface

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Lightweight readiness response |
| `GET` | `/api/experiences` | Search and filter curated experiences |
| `GET` | `/api/experiences/:id` | Fetch one experience |
| `POST` | `/api/planner/optimize` | Validate selections and return an area-first plan |

Experience endpoints accept `locale=en-US|es|pt-BR`. The planner accepts the same locale in its JSON body so optimized stop labels remain consistent with the current interface.

Example:

```bash
curl -X POST http://localhost:3000/api/planner/optimize \
  -H 'Content-Type: application/json' \
  -d '{"locale":"es","experienceIds":["celebration-lakeside-loop","winter-park-waterways"]}'
```

## Engineering decisions

- **Signals over a global state library:** the domain is intentionally compact; writable and computed signals keep updates explicit without adding a second state model.
- **SSR for public routes:** discovery content and detail metadata matter before JavaScript runs. Event replay protects early interactions during hydration.
- **Explicit SSR host allowlist:** local hosts work out of the box; deployed hostnames are supplied through `NG_ALLOWED_HOSTS` instead of disabling Angular's request validation.
- **Transfer cache for public GETs:** the API response used by SSR is reused by the hydrated client, avoiding a duplicate round trip.
- **Compile-time locale bundles:** Angular validates template placeholders during the build and emits independently cacheable locale trees. The NestJS boundary receives an explicit locale instead of inferring language from mutable process state.
- **Fallback fixtures:** a portfolio reviewer can still explore the complete interface when only the Angular process is running. The UI clearly labels this preview state.
- **Pure optimization policy:** grouping by area is deterministic, explainable, and easy to test. A production version could swap this service for a travel-time provider without changing the client contract.
- **CSS-first art direction:** there are no third-party image calls, layout shifts, attribution issues, or broken portfolio assets.

## Quality strategy

The repository currently tests filtering, localized search and detail content, locale-preserving navigation, browser-to-API locale mapping, lookup failure behavior, route ordering, itinerary summaries, application creation, accessible navigation, and menu state. CI separately type-checks the Angular test suite and builds all locale bundles plus the API artifact.

The interface includes semantic HTML, a skip link, keyboard focus styles, `aria-pressed` selection state, an `aria-live` planner announcement, high-contrast controls, and reduced-motion behavior. A production team should add automated accessibility checks and real-device testing as the next layer.

## Container workflow

```bash
docker compose up --build
```

This starts the NestJS API on port `3000` and the Angular SSR server on port `4000`.

## What I would build next

1. Real travel-time optimization backed by a maps provider and a time-window constraint solver
2. Contract generation from OpenAPI so browser and API types cannot drift
3. Persistent shared itineraries with optimistic updates and expiry controls
4. Playwright journeys, automated accessibility audits, and Core Web Vitals telemetry
5. Locale-aware distance conversion and plural rules for international visitors

## License

[MIT](LICENSE)
