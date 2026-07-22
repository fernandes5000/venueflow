# Contributing to VenueFlow

VenueFlow uses a lightweight GitFlow model designed for a small product team. The goal is to keep `main` deployable, give integration work a stable home, and make every production change traceable.

## Branch model

- `main` is the production branch. It only receives tested releases promoted from `dev`.
- `dev` is the integration branch. Completed feature and fix branches merge here first.
- `feature/<concise-kebab-case-name>` is used for product work and branches from `dev`.
- `fix/<concise-kebab-case-name>` is used for non-urgent defects and branches from `dev`.
- `hotfix/<concise-kebab-case-name>` is reserved for production incidents and branches from `main`. After release, it must be merged back into `dev`.

Delete short-lived branches after their changes are merged. Do not reuse an old feature branch for unrelated work.

## Commit convention

Use Conventional Commit-style messages with a clear scope when it adds context:

```text
feat(planner): add area-first route optimization
fix(ssr): allow configured production hostnames
test(api): cover invalid experience identifiers
docs(architecture): record hybrid rendering decision
```

Write the subject in the imperative mood, keep it focused on one logical change, and explain trade-offs in the commit body when the reasoning is not obvious from the diff.

## Pull request flow

1. Create the branch from the latest `dev`.
2. Keep the branch focused on one product outcome.
3. Run `pnpm check` before requesting review.
4. Open a pull request into `dev` and complete the repository checklist.
5. Prefer a merge commit for feature integration so the branch boundary remains visible.
6. Delete the feature branch after the merge.
7. Promote a tested release from `dev` to `main` through a separate pull request.

Repository administrators should require CI and at least one approval on `main`. Apply the same checks to `dev` when more than one contributor is active.

## Quality gate

`pnpm check` is the local equivalent of the CI pipeline. It verifies:

- Angular test source type safety
- Angular component behavior in Chrome Headless
- NestJS domain behavior
- Angular browser and SSR production bundles
- NestJS production compilation

Do not bypass a failing check. If a test is intentionally changed, document why the previous behavior is no longer valid in the pull request.

## Engineering expectations

- Keep source code, code comments, documentation, branch names, and commit messages in English.
- Prefer explicit domain names over framework-oriented names.
- Preserve SSR compatibility; browser globals must not run during server rendering.
- Treat accessibility, loading, empty, error, and degraded states as part of the feature.
- Update tests and architecture records when behavior or a significant technical decision changes.
- Never commit credentials, local environment files, generated output, dependency directories, or local caches.

## Translation workflow

US English is the source locale. User-facing template text and TypeScript messages require stable custom IDs so catalog changes remain reviewable.

1. Mark new source messages with Angular `i18n` metadata or `$localize`.
2. Run `pnpm extract:i18n` to refresh `messages.en-US.xlf`.
3. Add both target translations to `scripts/sync-i18n.mjs` using the extracted ID.
4. Run `pnpm sync:i18n`; it rejects missing, stale, or misordered placeholders.
5. Run `pnpm build:i18n` to compile US English, Spanish, and Brazilian Portuguese SSR artifacts.

Do not edit generated target catalogs directly. Keeping translation intent in one reviewed map makes source-message drift and placeholder changes visible in the feature diff.
