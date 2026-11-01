# Project photos and circuit dashboard — 2026-11-01

All five project detail pages now put the heading, goal and prototype note in the left column and a larger photo in the right. Headings are capped at 40 px on desktop and 28 px on mobile; their column cannot overlap the photo. The Project guide disclosure and all of its rendered contents were removed. The photographed prototype and experiment-connection cards remain.

The electrical circuit builder now groups settings in a full-width dashboard row: two-thirds controls, one-third read-only readings at desktop widths. The component palette, element actions, parameter group and terminal connection fields are aligned separately. The indicator pane contains voltage/current, power/energy, capacitor charge and lamp status where applicable, with no buttons, inputs or selectors. It stays visible when controls fold. The previous standalone Measurements section and U → I → P diagram are gone; the existing measured values were moved into the new pane.

Below this circuit dashboard, How it works, real-life applications and related experiments are three aligned disclosures. All open on demand without remounting the simulation. On narrow screens the dashboard and information panels stack. Other experiment layouts retain their existing information sections. Solver, physical model, fixed timestep and animation loop were not modified.

Verification:
- Production build passed; initial JavaScript gzip 151,147 bytes. Existing uncompressed chunk-size advisory remains.
- Broad related UI run: 48/50 passed in installed Chrome and Edge. The two failures were the same new test comparing innerText line breaks with textContent; readings were identical. Test comparison corrected. Screenshot review also led to an explicit full-width dashboard and uniform information-heading alignment.
- Final production build and eight final layout/compact checks passed in Chrome and Edge. Checked all five projects, three languages, both themes, 360/1440 px, non-overlapping smaller titles/larger images, absence of the guide, display-only readings, preserved paused time/values/canvas identity, lamp operation, control folding and information-panel keyboard interaction. Desktop project and circuit screenshots reviewed.
- The broad run also passed all 18 experiment routes, mouse/touch circuit editing, real connections, short-circuit recovery, optics, legacy routes, fullscreen, fit/zoom, storage, favourites and readability at 100/200% text size. The complete broad run was not repeated after final layout changes.
- No Node physics tests were rerun for this UI-only change. No new dependency or deployment. Real mobile devices, old target hardware, Firefox and Safari were not tested.

Screenshots: docs/screenshots/project-circuit-layout/.
