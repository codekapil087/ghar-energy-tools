# Ghar Energy Tools Agent Instructions

## Authority

- This repository is the single source of truth.
- Modify the existing project in place.
- Keep `main` deployable and preserve unrelated work.

## Architecture

- Use strict TypeScript and React server components by default.
- Keep calculator formulas in pure TypeScript functions.
- Hydrate only interactive calculator and directory components.
- Do not add a database, authentication, runtime API, or AI dependency without an explicit requirement.
- Centralise calculator metadata in one typed registry.

## Content and accuracy

- Never fabricate tariffs, subsidies, prices, savings, or government claims.
- Prefer user-entered changing prices and tariffs.
- Show assumptions and limitations with every calculation.
- Never present a planned calculator as functional.

## Required checks

- `npm run lint`
- `npm run typecheck`
- `npm test`
- `npm run build`
- `npm run validate`
