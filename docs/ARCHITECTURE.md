# Architecture

Ghar Energy Tools is a static-first Next.js application deployed through Sites. Public content is server-rendered at build time; only the calculator forms and searchable directory hydrate in the browser.

Calculator metadata lives in `src/lib/registry.ts`. Pure formula functions live in `src/lib/calculations.ts`, independent from React and covered by Vitest.

The shared calculator boundary normalises non-finite and out-of-range values
against the registry definition before calling a formula. Number fields retain
native keyboard controls, expose their allowed ranges and announce validation
and result changes to assistive technology.

Every generated calculator route is included in the static sitemap. The service
worker app shell explicitly precaches each calculator route so the forms and
their client-side formulas remain available offline after installation.

There is no database, calculation API, authentication system, paid API or runtime AI dependency. Calculator inputs and results stay in the visitor's browser.

Advertising code is dormant unless the required public environment variables are configured. Ad slots render after results and away from form controls.
