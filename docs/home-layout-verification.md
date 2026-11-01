# Home layout and About us — 2026-11-01

Home sections now have a consistent 64 px gap on desktop and 48 px at widths up to 760 px. Experiment and project grids have 32/24 px gaps. Section headings have more space before cards; the project divider retains its own padding. Shared page boundaries remain unchanged.

A short About us panel after featured projects explains PhysicsMind without invented team or achievement claims and links to the existing About page. All text is in the existing Kazakh, Russian and English compact dictionaries. The panel stacks on mobile and uses current theme variables.

Verification: 68 Node tests, production build and eight related browser checks passed in installed Chrome and Edge. Tests cover 360/1440 px, all three languages, both themes, section gaps and aligned edges, contrast, no horizontal overflow, keyboard navigation, the About link, loaded project photos and absence of previously removed blocks. Desktop dark and mobile light screenshots were reviewed. Initial JS gzip: 149,387 bytes. Existing uncompressed chunk-size advisory remains. Screenshots: docs/screenshots/home-layout/.

The complete browser suite, Safari/Firefox and real mobile/older hardware were not tested. No new dependencies or deployment.


## User-provided About us copy — 2026-11-01

Replaced the short About text with the user's complete five Russian paragraphs, without shortening or rewriting them. Kazakh and English translations are stored alongside the Russian copy. The same paragraphs now appear in the home About panel and the separate About page; paragraph spacing adapts to both layouts. No people, awards or facts were added beyond the supplied text. Future plans remain described as plans.

Production build and six related Chrome/Edge checks passed. Tests cover the five paragraphs on both routes, all languages, 360/1440 px, both themes, contrast, horizontal overflow, section spacing, keyboard navigation and the detail link. Mobile About screenshot reviewed. Home/About are intentionally excluded from the old word-reduction threshold because the user requested this longer text; other pages retain that check. Initial JS gzip: 150,764 bytes. The full browser suite and real devices were not rerun.
