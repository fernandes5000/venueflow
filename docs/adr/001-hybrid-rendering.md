# ADR-001: Server-render public discovery routes

- Status: accepted
- Date: 2026-07-21

## Context

VenueFlow is a customer-facing discovery product. Its first useful view contains editorial content and experience data that should be visible to people, crawlers, and link unfurlers without waiting for the browser bundle. The planner is interactive immediately after that content appears.

## Decision

Render all public routes with Angular SSR and hydrate them in the browser with event replay. Eligible `HttpClient` GET responses use Angular's transfer cache. The browser calls a relative `/api` path, while the server receives an environment-configured absolute API URL.

## Consequences

### Benefits

- Meaningful HTML and route metadata arrive in the first response.
- Hydration reuses the server-rendered DOM instead of discarding it.
- Event replay captures user input that occurs before hydration finishes.
- Transfer cache avoids immediately repeating public API calls.
- Detail pages can carry route-specific SEO metadata.

### Costs

- Components must remain safe when browser globals are unavailable.
- The SSR process depends on API reachability for fresh content.
- Request-time rendering has higher infrastructure cost than static generation.

## Resilience

The Angular data store falls back to a read-only fixture set if the API cannot be reached. That behavior is intentionally visible in the UI. Production deployments should add request tracing, stale-while-revalidate caching, and a defined freshness SLO before replacing the fixture fallback.
