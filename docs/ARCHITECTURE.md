# Architecture

Ghar Energy Tools is a static-first Next.js application deployed through Sites. Public content is server-rendered at build time; only the calculator forms and searchable directory hydrate in the browser.

Calculator metadata lives in `src/lib/registry.ts`. Pure formula functions live in `src/lib/calculations.ts`, independent from React and covered by Vitest.

There is no database, calculation API, authentication system, paid API or runtime AI dependency. Calculator inputs and results stay in the visitor's browser.

Advertising code is dormant unless the required public environment variables are configured. Ad slots render after results and away from form controls.
