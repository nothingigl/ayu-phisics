# Wide experiment workspace — 2026-10-30

All 18 canonical experiments align with the site content boundaries inside the existing centered 1320 px outer container (including its normal padding), rather than extending to the browser edges. Start/reset actions sit below the scene; settings and the circuit component palette share one collapsible Controls panel, initially open. Help remains available in the explanation accordion. Full-screen expansion uses the browser API, with a CSS fallback when unavailable. Escape restores the page, focus remains inside the expanded workspace, and controls scroll below the scene without shrinking or clipping it.

The circuit board fits its logical 720 × 520 drawing into the available area. Zoom and fit buttons preserve circuit topology and terminal coordinates. Terminal targets remain at least 44 CSS pixels. Dragging uses the inverse view transform; displayed positions are rounded to 0.1 logical pixel. The electrical solver is independent of display positions. Folding and expansion retain the mounted simulation; they create no additional animation loop.

## Checks performed

- `npm.cmd test`: 67/67 calculation and geometry tests passed.
- `npm.cmd run build`: TypeScript and production build passed. Initial JavaScript gzip: 164,473 bytes, below the 250,000-byte budget. Vite still reports an advisory about an uncompressed chunk over 300 kB.
- Broad production-browser run: 108/110 passed in installed Chrome and Edge. The two failures were the same new board test: navigating to the same URL correctly retained the previous preset, while the test expected the original resistor. The test now explicitly selects its starting preset.
- After that correction, the eight workspace tests passed in both browsers. Screenshot review then found flex shrinking in full-screen mode; fixed with a non-shrinking scene and a containment assertion. The final production build and final eight workspace tests passed again.
- All 18 routes checked at 360, 1440 and 1920 px: scene aligned with both content edges, controls below, working keyboard fold, no page-wide horizontal overflow. Native full screen and denied-API fallback, Escape/focus, paused state and running generator continuity checked. Board fit/zoom/drag and 44 px terminals checked at 360 and 1440 px.
- Related broad-run checks cover touch dragging, lamp visibility, magnetic induction, pulley controls, all languages and both themes, text zoom and unavailable storage. No unhandled page/console errors in the final workspace suite.
- Final screenshots reviewed for the mobile circuit builder, full-screen generator and dark mobile optics. Review images are in `docs/screenshots/workspace/`.

The full 110-test run was not repeated after the final CSS containment fix; the final eight workspace tests cover that change. Firefox, Safari, real phones and the target older hardware were not tested. This is not a claim of measured performance on those devices. No dependencies were added, and no deployment was performed.

Follow-up: restored the shared site container and header spacing at the user’s request. Production build and all eight workspace tests were repeated; the layout assertion now compares each scene with the actual main-content edges instead of the viewport width.


## Circuit scrollbar fix — 2026-10-30

The fit view now measures fractional CSS bounds rather than rounded client dimensions, floors the backing layout size to stay within those bounds, and uses non-scrolling overflow only in fit mode. Manual zoom retains native scrolling. This avoids scrollbar feedback when fractional viewport heights round upward. Topology, parameters, paused state and simulation time are unchanged.

Validation: 68 calculation/geometry tests passed, production build passed (initial JS gzip 164,476 bytes), and all 10 workspace browser tests passed in installed Chrome and Edge. The new regression covers fractional dimensions, both themes, manual zoom followed by fit, unchanged component position, and no vertical or horizontal overflow in fit mode. Dark-theme screenshot reviewed. Real devices and Safari/Firefox were not tested.
