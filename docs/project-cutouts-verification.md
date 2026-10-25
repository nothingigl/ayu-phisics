# Мөлдір жоба фотолары — 2026-10-25

Бес кескіннің үстел/қабырға фоны алынды. Әр құрылғы 1200×900 мөлдір аймақта ортасына қойылды; көрінетін бөлік 1080×810 шегінен аспайды. Карточкаларға 600×450 нұсқалар жасалды. Кескіндердің сұр жолақтары мен CSS жиектері жойылды. Басқа жобалар мен мәтіндер сақталды.

Өңдеу: **built-in imagegen**, әр фотоға жеке сұраныс, transparent_background=true. CLI/API fallback қолданылған жоқ. Одан кейін alpha арнасын сақтап, өлшем мен WebP кодтауын реттеу орындалды. Сайт тәуелділігі қосылмады.

## Дайын файлдар

- [img_0775.webp](../public/images/projects/img_0775.webp) — 1200×900, 116334 bytes, alpha.
- [img_0775-thumb.webp](../public/images/projects/img_0775-thumb.webp) — 600×450, 42676 bytes, alpha.
- [img_0780.webp](../public/images/projects/img_0780.webp) — 1200×900, 144010 bytes, alpha.
- [img_0780-thumb.webp](../public/images/projects/img_0780-thumb.webp) — 600×450, 54386 bytes, alpha.
- [img_0787.webp](../public/images/projects/img_0787.webp) — 1200×900, 154424 bytes, alpha.
- [img_0787-thumb.webp](../public/images/projects/img_0787-thumb.webp) — 600×450, 62580 bytes, alpha.
- [img_0798.webp](../public/images/projects/img_0798.webp) — 1200×900, 113732 bytes, alpha.
- [img_0798-thumb.webp](../public/images/projects/img_0798-thumb.webp) — 600×450, 39440 bytes, alpha.
- [img_0800.webp](../public/images/projects/img_0800.webp) — 1200×900, 111598 bytes, alpha.
- [img_0800-thumb.webp](../public/images/projects/img_0800-thumb.webp) — 600×450, 39908 bytes, alpha.

Жалпы: 879088 bytes. Түпнұсқа HEIC файлдары өзгертілмеді. Алдыңғы JPEG көшірмелері жаңа мөлдір WebP файлдарымен ауыстырылды. JPEG alpha арнасын сақтамайтындықтан қолданылмайды.

## Тексеру

- npm.cmd test: 47/47 өтті. WebP контейнері, alpha жалаушасы, 1200×900/600×450 өлшемдері, әр файлдың <160000 bytes болуы және бұрынғы жобалардың сақталуы тексерілді.
- npm.cmd run build: өтті. Бастапқы JS gzip 146735 bytes <250000 bytes.
- Production Chrome/Edge: tests/photo-projects.spec.ts және tests/projects.spec.ts — 12/12 өтті. Үш тіл, екі тақырып, барлық 13 жоба, 360/1440 px, іздеу/сүзгілер және сілтемелер тексерілді.
- Браузер Canvas-қа жүктелген әр суреттің бұрышында alpha=0 екенін және CSS фоны мөлдір, border=0 екенін тексерді. Жүктелу және alt мәтіндер тексерілді. Өңделмеген консоль қатесі тіркелмеді.
- Кең экрандағы күндізгі және 360 px түнгі скриншоттар қаралды. Скриншоттар screenshots/project-cutouts ішінде.
- Толық UI жиынтығы, нақты ескі құрылғылар және Safari/Firefox осы өзгерісте қайта тексерілмеді.

## Қолданылған сұраныстар

### IMG_0775

Edit target: the provided photograph of a yellow gripper robot. Remove ONLY the entire background: tabletop, wall, shadows cast on the tabletop, cable-hole cover and the solid vertical padding strips. Produce a faithful photographic cutout on genuinely transparent alpha. Preserve the exact robot, micro:bit board, two yellow grippers, wheels, gears, all thin wires, holes and original colours and camera angle. Remove background visible BETWEEN wires and through gaps; do not delete the robot's white or grey parts. Do not redesign, simplify, invent, relight, add any text, add any floor or add new shadows. Keep the entire device uncut. Center it at large readable size with about 5 percent transparent margin on a 4:3 landscape canvas for a website project card. This is background removal of the existing photograph, not a new rendering.

### IMG_0780

Edit target: the provided photograph of the blue-and-grey wheeled robot with its front horizontal platform and upright panel. Background-removal task only. Remove the entire tabletop, wall, furniture, room objects, shadows on the table, and any solid padding strips. Output a faithful photographic cutout on genuinely transparent alpha. Preserve precisely the existing device geometry, colours, surface detail, electronics, all thin wires and components, original viewpoint and orientation. Make the spaces between parts, under the chassis and inside wire loops transparent wherever the background was visible. Do not remove light grey, white or translucent device parts. Do not redesign, invent parts, relight or stylise; no text, no floor, no checkerboard painted into the pixels, no new shadow. Keep the entire device, including fine extremities, fully inside a landscape 4:3 frame with about 5 percent transparent margin, centered at large readable size for a website card. This is an edit of the photograph, not a new rendering.

### IMG_0787

Edit target: the provided photograph of the blue insect-shaped wheeled robot, including every leg-like blue appendage and red/green front module. Background-removal task only. Remove the entire tabletop, wall, furniture, room objects, shadows on the table, and any solid padding strips. Output a faithful photographic cutout on genuinely transparent alpha. Preserve precisely the existing device geometry, colours, surface detail, electronics, all thin wires and components, original viewpoint and orientation. Make the spaces between parts, under the chassis and inside wire loops transparent wherever the background was visible. Do not remove light grey, white or translucent device parts. Do not redesign, invent parts, relight or stylise; no text, no floor, no checkerboard painted into the pixels, no new shadow. Keep the entire device, including fine extremities, fully inside a landscape 4:3 frame with about 5 percent transparent margin, centered at large readable size for a website card. This is an edit of the photograph, not a new rendering.

### IMG_0798

Edit target: the provided photograph of the wheeled Arduino robot carrying a blue container and black lid. Background-removal task only. Remove the entire tabletop, wall, furniture, room objects, shadows on the table, and any solid padding strips. Output a faithful photographic cutout on genuinely transparent alpha. Preserve precisely the existing device geometry, colours, surface detail, electronics, all thin wires and components, original viewpoint and orientation. Make the spaces between parts, under the chassis and inside wire loops transparent wherever the background was visible. Do not remove light grey, white or translucent device parts. Do not redesign, invent parts, relight or stylise; no text, no floor, no checkerboard painted into the pixels, no new shadow. Keep the entire device, including fine extremities, fully inside a landscape 4:3 frame with about 5 percent transparent margin, centered at large readable size for a website card. This is an edit of the photograph, not a new rendering.

### IMG_0800

Edit target: the provided photograph of the four-rotor drone, including every propeller, motor, frame arm and all attached wiring. Background-removal task only. Remove the entire tabletop, wall, furniture, room objects, shadows on the table, and any solid padding strips. Output a faithful photographic cutout on genuinely transparent alpha. Preserve precisely the existing device geometry, colours, surface detail, electronics, all thin wires and components, original viewpoint and orientation. Make the spaces between parts, under the chassis and inside wire loops transparent wherever the background was visible. Do not remove light grey, white or translucent device parts. Do not redesign, invent parts, relight or stylise; no text, no floor, no checkerboard painted into the pixels, no new shadow. Keep the entire device, including fine extremities, fully inside a landscape 4:3 frame with about 5 percent transparent margin, centered at large readable size for a website card. This is an edit of the photograph, not a new rendering.
