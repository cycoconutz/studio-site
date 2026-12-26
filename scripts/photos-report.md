# Photo set report

Curated CC0 photos for the showcase demo sites. Source: StockSnap.io. Output: local WebP files in `public/photos/`, metadata in `src/photos.ts`, provenance in `PHOTO-CREDITS.md`.

- Photos: 36 across 7 demos (pulse has no photos by design).
- Total WebP payload: 1,120,288 bytes (1094.0 KB, 1.07 MB), under the 3.5 MB budget.
- Largest slot: 960x600 hero images; thumbnails and avatars are smaller.
- All outputs verified with `node scripts/fetch-photos.mjs --check`.

## Entries

| Key | Final dimensions | File size | Scene and placement note |
| --- | --- | --- | --- |
| `north-supply/hero` | 960x600 | 73,294 B (71.6 KB) | Couple sitting beside a yellow tent with green packs in an autumn meadow, warm daylight, subject centred. |
| `north-supply/backpacking` | 720x540 | 31,868 B (31.1 KB) | Hiker with a green and orange backpack walking through open golden meadow, seen from behind, centred. |
| `north-supply/camp-coffee` | 720x540 | 22,402 B (21.9 KB) | Top-down view of hands pouring coffee from a kettle into an enamel mug beside a camp stove, centred. |
| `north-supply/tent-dusk` | 720x540 | 55,016 B (53.7 KB) | Green tent glowing beside a warm campfire among pine trees at dusk, tent left of centre. |
| `saffron/hero` | 960x600 | 55,618 B (54.3 KB) | Rustic pizza on a peel in front of a wood-fired oven with flames behind, centred, warm amber light. |
| `saffron/gallery-pizza` | 720x540 | 85,326 B (83.3 KB) | Overhead sliced pizza on dark slate with a wine glass and scattered olives, centred. |
| `saffron/gallery-pasta` | 720x540 | 41,078 B (40.1 KB) | Bowl of spaghetti bolognese topped with parmesan on a dark table, centred. |
| `saffron/gallery-grill` | 720x540 | 57,558 B (56.2 KB) | Charred pepper and vegetable skewers on dark stone, vertical composition centred in the crop. |
| `saffron/gallery-dessert` | 720x540 | 17,940 B (17.5 KB) | Slice of layered chocolate cake on a white plate with a gold spoon, subject right, cropped from the top. |
| `saffron/gallery-cocktail` | 720x540 | 24,964 B (24.4 KB) | Martini glass with a lemon twist on dark wood, centred right. |
| `saffron/gallery-interior` | 720x540 | 54,212 B (52.9 KB) | Warm wood-panelled restaurant interior with a bar and pendant lights, centred. |
| `mono/project-1` | 800x600 | 64,418 B (62.9 KB) | Dramatic low-angle view of city skyscrapers against blue sky, high contrast editorial architecture. |
| `mono/project-2` | 800x600 | 12,850 B (12.5 KB) | Abstract black and white curved slats forming bold diagonal stripes, graphic and high contrast. |
| `mono/project-3` | 800x600 | 10,880 B (10.6 KB) | Grid of eight framed monochrome prints on a pale gallery wall, minimal editorial layout. |
| `mono/project-4` | 800x600 | 22,818 B (22.3 KB) | Wireframe sketches and a smartphone on a warm wooden desk, top-down design studio process. |
| `mono/project-5` | 800x600 | 23,738 B (23.2 KB) | Dark moody close-up of a portafilter filled with ground coffee on a worn table, low key high contrast, subject centred. |
| `mono/project-6` | 800x600 | 22,540 B (22.0 KB) | White potted cactus framed by black geometric chair struts against a pale wall, stark high contrast editorial still life. |
| `mono/studio` | 720x900 | 55,788 B (54.5 KB) | Modern loft living room with floor-to-ceiling city-view windows, portrait crop. |
| `fieldnote/featured` | 960x600 | 66,244 B (64.7 KB) | Solar panels on the roof of a brick house in warm low sun under a blue sky, centred. |
| `fieldnote/article-solar` | 720x480 | 28,714 B (28.0 KB) | Rows of solar panels across a green hillside under a clear blue sky, centred. |
| `fieldnote/article-heating` | 720x480 | 24,216 B (23.6 KB) | White wall light switch on a pale wall, minimal home control, centred. |
| `fieldnote/article-insulation` | 720x480 | 20,420 B (19.9 KB) | Bright renovated hallway with a glass sliding door, pale walls and wood floors, centred. |
| `fieldnote/article-windows` | 720x480 | 21,052 B (20.6 KB) | Bright neutral living room with large windows and dining chairs, calm daylight, centred. |
| `fieldnote/article-radiator` | 720x480 | 39,086 B (38.2 KB) | Cozy wood-panelled room with a lit fireplace and large windows, warm home heating, centred. |
| `tempo/hero` | 960x600 | 16,438 B (16.1 KB) | Man lifting a dumbbell in a warm sunlit gym with golden light, subject right of centre. |
| `tempo/instructor-1` | 480x480 | 26,742 B (26.1 KB) | Smiling woman in sportswear sitting on outdoor concrete steps, friendly and relaxed, centred. |
| `tempo/instructor-2` | 480x480 | 17,012 B (16.6 KB) | Older man lifting dumbbells in a bright gym, upper body centred and friendly. |
| `tempo/instructor-3` | 480x480 | 16,294 B (15.9 KB) | Woman in athletic wear drinking water in a sunny green field, smiling, centred. |
| `tempo/class-yoga` | 720x480 | 12,232 B (11.9 KB) | Woman practising a standing yoga pose on lakeside rocks under an open bright sky, centred. |
| `tempo/class-strength` | 720x480 | 57,482 B (56.1 KB) | Man in a red top holding a lunge stretch on outdoor stone steps, dynamic, centred. |
| `atlas/nadia` | 240x240 | 11,898 B (11.6 KB) | Smiling woman leaning on a white fence outside a house in soft daylight, subject right. |
| `atlas/tomas` | 240x240 | 8,700 B (8.5 KB) | Young man in a beige shirt outdoors against dark greenery, head and shoulders centred. |
| `atlas/priya` | 240x240 | 4,912 B (4.8 KB) | Smiling woman with long dark hair, hands near her face, close portrait centred. |
| `relay/billing` | 240x240 | 3,800 B (3.7 KB) | Professional woman with short dark hair smiling against a bright blurred window, head and shoulders. |
| `relay/technical` | 240x240 | 5,984 B (5.8 KB) | Young man in a navy polo shirt standing against a brick wall, friendly, centred. |
| `relay/onboarding` | 240x240 | 6,754 B (6.6 KB) | Smiling blonde woman seated at an outdoor cafe in warm daylight, head and shoulders centred. |

## Skipped and substituted slots

- **pulse**: skipped by design; the brief lists no photos for this demo.
- **fieldnote/article-heating**: the brief suggested a thermostat or heat pump photo. StockSnap searches for thermostat, heat pump, heating, boiler, hvac, furnace and related terms returned no relevant photos (0 results or unrelated images). Substituted a clean minimal white wall light switch as a home controls/energy article thumbnail (720x480).
- **fieldnote/article-insulation**: the brief suggested insulation or an attic. StockSnap searches for insulation returned 0 and attic returned 2 unrelated photos. Substituted a bright renovated hallway interior with a glass sliding door (House Interior, 720x480).
- **fieldnote/article-radiator**: the brief suggested a radiator or home heating. StockSnap radiator results were 2 unrelated photos. Used a warm wood-panelled room with a lit fireplace (Vacation Room, 720x480) for home heating.
- **mono/studio**, **tempo/class-yoga**, **tempo/class-strength** and **relay** avatars: optional slots were all filled, so nothing else was skipped.

## Notes on individual entries

- **mono/project-5** and **mono/project-6**: added to give all six Mono portfolio projects a distinct preview: project-5 is the dark coffee still life for Kestrel Coffee, and project-6 is the stark potted cactus for Halden Botanics. Both match the high-contrast editorial look of project-1 to project-4, with no warm lifestyle scenes or visible logos.
- **saffron/gallery-grill** and **tempo/instructor-1**: the StockSnap photo pages redirected to the homepage during metadata fetch, so the author is recorded as "Unknown (StockSnap CC0)" and the title is derived from the photo slug (Barbecue Peppers, Female Fitness). Both images downloaded from the StockSnap CDN and are covered by the site-wide CC0 license.
- **saffron/gallery-dessert**: the source is a portrait photo full of white negative space with the cake slice on the right; the crop uses position "top" to frame the cake and plate.
- **saffron/gallery-grill**: portrait source cropped with cover fit and centre position; the vertical skewers stay centered in the 4:3 frame.
- **mono/studio**: output is 720x900 portrait to match the portrait source interior without upscaling.
- **atlas/nadia**: square avatar uses position "right" to center the subject against the fence.
- **relay**: three clean head-and-shoulders portraits exist (billing, technical, onboarding), so all three persona avatars were included.
- **tempo**: hero plus three instructor portraits (480x480) and two optional class thumbnails (720x480). Instructor 2 features an older adult for age variety; instructors 1 and 3 are women in different settings.

## Regenerate and verify

```bash
npm run photos
node scripts/fetch-photos.mjs --check
```
