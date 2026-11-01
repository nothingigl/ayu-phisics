# Content cleanup — 2026-11-01

Removed the home resume panel, six discipline shortcuts, and the generic three-step action strip (including its help/about copies). The experiment catalogue and its category filters remain available. Detailed experiment instructions, physics, controls, translations, themes, favourites and stored ID migration are retained.

The public project catalogue now contains only the five supplied photographed prototypes. The eight projects without photos were removed from catalogue data, search, categories and detail lookup. Their former routes show the existing translated not-found view. Featured projects refer to three of the retained photographed prototypes. Photo files were preserved.

Validation:
- 68 Node calculation/content tests passed, including five-project coverage, translated content and real local photo assets.
- TypeScript and production build passed. Initial JS gzip is 149,056 bytes; the uncompressed chunk-size advisory remains.
- 26 related browser checks passed in installed Chrome and Edge (projects, photo projects, compact UI and readability). The initial readability route list still included a removed project; it was then updated to an existing photo project. Other dedicated photo checks covered all five actual detail pages.
- Four targeted browser checks passed for absent home blocks, all five loaded photos, old project not-found views, legacy experiment routes and stored ID migration. The two cleanup cases were repeated after making screenshot capture wait for lazy-loaded home photos; both passed.
- 360/1440 px, three languages, two themes, page overflow, search, refresh, keyboard and console checks covered by these runs. Screenshots are in docs/screenshots/catalog-cleanup/.
- No deployment performed. Real phones, old target hardware, Safari and Firefox were not tested. The complete browser suite was not rerun.
