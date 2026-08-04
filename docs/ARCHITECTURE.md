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

## FAQ knowledge base

The 200 home-energy FAQs live in the typed registry at `src/lib/faqs.ts`.
Category definitions declare the required allocation, while compact content
seeds are expanded into complete `FaqDefinition` objects with unique slugs,
keywords, sort order, optional safety notes and validated calculator links.

The `/faqs` route is a server component. It emits page metadata and FAQPage
structured data from the same registry passed to the interactive directory.
Only `FaqDirectory` hydrates for search, category filters and accordion state.
The FAQ route is part of the sitemap and service-worker app shell.

When adding or editing an FAQ, keep its answer between 60 and 140 words, retain
the declared category allocation and avoid hard-coded changing tariffs, policy
rates or savings claims. Review time-sensitive statements against current
manufacturer, utility or official guidance. Any related calculator slug must
already exist in `src/lib/registry.ts`.

There is no database, calculation API, authentication system, paid API or runtime AI dependency. Calculator inputs and results stay in the visitor's browser.

Advertising code is dormant unless the required public environment variables are configured. Ad slots render after results and away from form controls.

## Interface system

- The visual system is defined with CSS custom properties in `src/app/globals.css` and supports complete light and dark themes.
- `src/lib/ui.ts` contains pure theme-resolution and active-navigation helpers so preference behaviour can be tested without browser state.
- The inline theme initialisation in the root layout resolves the stored preference before the interface paints, reducing theme flash.
- Only interactive controls are hydrated: the responsive header, theme toggle, calculator experiences, searchable directories and install control.
- Decorative parallax and fluid motion use progressive CSS and are disabled when `prefers-reduced-motion` is active.
- `src/app/loading.tsx` is the genuine route loading boundary; its skeletons reserve stable space and do not introduce artificial delays.
- Glass, clay and neomorphic treatments are decorative layers. Labels, state, focus and calculator explanations remain semantic and readable without them.
