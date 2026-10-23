# Projects verification - 2026-10-24

- `npm.cmd test`: 26/26 passed, including existing physics, lifecycle, geometry, photo and translation coverage plus project content and multilingual search checks.
- `npm.cmd run build`: TypeScript, Vite production output and gzip budget passed. Initial JS gzip: 120239 bytes, budget: 250000 bytes. Vite still warns about the uncompressed entry chunk exceeding 300 kB (approximately 395 kB); this warning was already present before this feature.
- Chrome and Edge, production preview: all 60 unique UI scenarios passed across the complete run and focused reruns. The final project-only run passed 10/10 on the final production build. The first run found undersized English navigation targets and asynchronous URL/layout assertions. Navigation now has a minimum 44 by 44 px target; tests wait for route and responsive layout updates. Existing simulation code and all 14 experiment models are unchanged.
- All 8 project detail pages opened in kk/ru/en, refreshed successfully and returned to the catalogue. The laboratory action opens the existing 14-experiment catalogue; related experiment IDs are validated.
- Search recognises all three languages, combines with categories, retains filters through language changes, reload and detail navigation, and supports empty results with reset. Literal search text `all` remains a query rather than resetting the category.
- At 360, 768 and 1280 CSS px: project grids have 1, 2 and 3 columns; all 8 detail pages fit in all languages. Interactive targets are at least 44 by 44 px. Keyboard search, visible focus and Enter navigation passed. Three featured cards remain visible on the home page.
- Browser tests capture console errors and unhandled page errors; none occurred in passing scenarios. Mobile catalogue and solar project screenshots were visually reviewed.
- No new dependencies, runtime network services, videos or continuous animations were added. Seven proposed projects retain idea status; only the existing site laboratory is marked available. No physical prototype or measured project outcome is claimed.

## Reproduce

```powershell
npm.cmd test
npm.cmd run build
$env:PROJECTS_PRODUCTION='1'
npm.cmd run test:ui
```

`PROJECTS_PRODUCTION` makes Playwright serve `dist` with Vite preview instead of the development server. Remove the environment variable to return to the existing dev test setup.

## Limits of verification

Tests used installed desktop Chrome and Edge with emulated viewport sizes, not a physical phone, Safari or Firefox. No live hosting deployment was changed or tested. Hash links were verified on local production static preview, including direct opens and refreshes; no server rewrite is required. Physical project construction, electronics and experimental outcomes have not been tested.

## Screenshots

- [Catalogue, desktop](screenshots/projects-catalog-1280.png)
- [Catalogue, 360 px](screenshots/projects-catalog-360.png)
- [Project, desktop](screenshots/projects-desktop.png)
- [Project, 360 px](screenshots/project-mobile.png)
