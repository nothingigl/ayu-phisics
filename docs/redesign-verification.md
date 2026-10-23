# AYU Phisics redesign verification - 2026-10-24

The supplied corporate design image was viewed. The Pinterest short link was inaccessible through the browsing tool. The implemented design takes broad principles from the attachment: large typography, rounded dark modules, light surfaces, modular composition and green accents. No reference logo, text, image or distinctive decorative asset was copied. The scientific SVG and line icons are original code assets.

## Changes

- Shared colour, spacing, radius, shadow and focus tokens in `src/styles/main.css`; local Segoe UI/Arial font stack, with no font downloads.
- Dark scientific hero, compact discipline navigation and featured experiments, lighter project previews, updated catalogues, project details and About page.
- A shared mobile navigation disclosure with translated labels, expanded state, first-link focus, Escape focus return, toggle closing and closing after navigation.
- Larger experiment workspace, compact measurements, clear transport controls and semantic initial/live parameter groups. Applications and explanations remain available as secondary content.
- All 14 physics models, the simulation engine, renderer, pointer coordinate conversion, particle limits, DPR limits and lazy module loading are unchanged. Experiment component changes concern parameter grouping only.
- No dependencies or runtime network services were added.

## Executed checks

- `npm.cmd test`: 26 tests passed, including all existing physics, lifecycle, geometry, photo and translation checks.
- `npm.cmd run build`: TypeScript, production build and size budget passed. Initial JS gzip: 121813 bytes / 250000 bytes budget. Vite retains its uncompressed entry chunk warning (approximately 399 kB against the existing 300 kB warning threshold).
- `PROJECTS_PRODUCTION=1 npm.cmd run test:ui`: the complete 66-test Chrome/Edge production run passed after fixing heading line-height and parameter panel spacing.
- A final 6-test design-only production run passed after the last mobile card and menu-focus refinements.
- All 14 experiments opened and passed start/pause/reset checks in both browsers. Existing mouse dragging, CDP touch, pointercancel, keyboard controls, quality modes, background pause and language-state preservation passed.
- All 8 project details, catalogue search and filters, three-language content, direct hash links and refresh checks passed.
- New checks cover 360/768/1440 px for Home, both catalogues, experiment 9, a project detail and About, in all three languages. Existing suites also cover all experiment/project layouts at 360/768/1280 px.
- Visible HTML text contrast was calculated against composited backgrounds using WCAG AA thresholds (4.5:1 normal text, 3:1 large text), including the open mobile menu. This is a scoped contrast check, not a complete WCAG conformance audit.
- Visible links, buttons, inputs, selects and disclosure summaries were checked for at least 44 by 44 CSS px. No horizontal page overflow was found in the tested layouts. Reduced-motion styles, keyboard menu operation and visible focus passed.
- New resize-drag tests verify world coordinates after 1440 → 360 → 1280 viewport changes; dragging does not autostart the experiment.
- Console errors and unhandled page errors are captured by the relevant suites; passing scenarios reported none.
- Home, catalogue, experiment and project screenshots were captured on desktop and mobile and visually reviewed. Lazy application photos are loaded before final screenshot capture.

## Screenshots

| Page | Desktop | 360 px |
| --- | --- | --- |
| Home | [View](screenshots/redesign/chrome-home-1440.png) | [View](screenshots/redesign/chrome-home-360.png) |
| Experiments | [View](screenshots/redesign/chrome-experiments-1440.png) | [View](screenshots/redesign/chrome-experiments-360.png) |
| Experiment | [View](screenshots/redesign/chrome-experiment-9-1440.png) | [View](screenshots/redesign/chrome-experiment-9-360.png) |
| Projects | [View](screenshots/redesign/chrome-projects-1440.png) | [View](screenshots/redesign/chrome-projects-360.png) |
| Project detail | [View](screenshots/redesign/chrome-project-solar-angle-1440.png) | [View](screenshots/redesign/chrome-project-solar-angle-360.png) |

[Mobile menu](screenshots/redesign/mobile-menu.png). Equivalent Edge captures use the `edge-` prefix. Before screenshots are also retained in that directory.

## Reproduce

```powershell
npm.cmd test
npm.cmd run build
$env:PROJECTS_PRODUCTION='1'
npm.cmd run test:ui
```

For the visual and accessibility checks alone, append `-- tests/redesign.spec.ts` to the UI command.

## Verification limits

No physical phone, low-end physical device, Safari, Firefox or screen-reader session was tested. Desktop browser viewports and CDP touch emulate mobile conditions. Internal Canvas graphics were visually reviewed and interaction-tested, not included in the HTML text contrast calculation. No public deployment was made or live hosting URL tested. Physical project prototypes and outcomes remain unverified ideas as described in the catalogue.
