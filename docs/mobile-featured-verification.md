# Mobile featured experiments — 2026-11-01

The mobile home page now keeps the desktop hierarchy: one prominent full-width experiment, then two secondary cards and the All experiments action in a single horizontal row. At widths up to 760 px the row scrolls natively when needed, with a minimum 220 px card width so titles and favourite controls remain readable. When all items fit, no forced scroll is required. Desktop placement remains unchanged.

The row has a translated accessible region label and keyboard focus. A one-shot focus callback brings the focused card/action fully into view; it does not create an animation loop. Native horizontal swiping stays inside the row, while the page keeps normal vertical scrolling. Snap behaviour was removed after testing focus visibility at intermediate phone widths. The primary card and all existing favourite/open/catalogue actions remain available.

Validation:
- Production build passed. Initial JS gzip: 152,020 bytes, below 250,000 bytes. Existing uncompressed chunk advisory remains.
- Final related UI run: 20/20 passed in installed Chrome and Edge (mobile featured, home layout, navigation/project links, readability).
- New cases cover 360/390/430/600/760/1440 px, all languages, both themes, the larger lead card, same-row secondary items, readable card width, no horizontal document overflow, contrast, focused catalogue action fully visible and navigation to all 18 experiments.
- Actual emulated touch events verify horizontal swiping without moving the page vertically. Keyboard arrows, favourite toggling and Enter navigation are checked. Readability checks also cover 200% text size.
- Initial checks identified the need to explicitly reveal a focused action at 600 px; fixed and verified. A test assumption that every phone width must overflow was corrected because all three cards can fit at 760 px.
- Mobile light/dark featured screenshots and the swiped-to-end 360 px row were reviewed. Captures: docs/screenshots/mobile-featured/.

The entire UI suite and Node physics tests were not rerun for this home-page-only update. Physical phones, old target hardware, Safari and Firefox were not tested. No new dependencies or deployment.
