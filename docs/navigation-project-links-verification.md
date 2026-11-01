# Catalogue, project links and featured experiments — 2026-11-01

Experiment categories and favourites are grouped in one 48 px ellipsis disclosure on desktop and mobile. The popup contains normal filter buttons, retains counts and selection, closes after a selection/outside click/focus leaving, and supports Escape with focus restoration. Project catalogue filters retain their existing layout.

Each retained photo project now has a separate explanation for every linked stable experiment ID in Kazakh, Russian and English. The cards describe which parameter to vary and how the principle relates to the prototype. They do not claim to simulate robot controllers or rotating propellers. The project Research flow strip was removed; the full project guide remains available.

The home page features projectile motion as one wide lead card. Pendulum, pipe flow and the All experiments action share the row below on wide screens; they stack below 600 px. Existing cards, favourites, illustrations and routes are reused. The short About panel and its link remain available.

Validation:
- 69 Node tests passed, including exact explanation coverage for each project/experiment pair in all three languages.
- Production build passed. Initial JavaScript gzip: 151,399 bytes, within 250,000 bytes. The existing uncompressed chunk advisory remains.
- Initial related Chrome/Edge browser run: 26/30 passed. Four failures identified overflow at 200% text size and the filter popup intercepting a subsequent favourite-card click. Labels now wrap, the hero stacks earlier, and the popup closes when a filter is selected.
- Final production build and 14 targeted browser checks passed in Chrome/Edge. These reran all readability/favourites checks and the new navigation/project layout checks. Other previously passing project/compact checks were not repeated after those final fixes.
- Checked 360/390/768/1440 px, 100/200% text size, all languages, both themes, contrast, keyboard/open/close behaviour, selected filters, all five project pages and links, removed flow, lead-card proportions and desktop row alignment. No unhandled page/console errors in the final suite. Desktop home, mobile project and mobile dropdown screenshots reviewed.
- Screenshots: docs/screenshots/navigation-project-links/. No new dependencies, server work or deployment. Safari, Firefox, real phones and old hardware were not tested; the entire UI suite was not rerun.
