# AVENOR V3 — Image asset library

Production manifest for every image the site uses or still needs, with a generation prompt for each
(written for Google's Gemini image model, "Nano Banana"). The code reads image metadata from
`src/data/images.json`; this document is the brief behind it.

## Rules that apply to every asset

1. **Concept visualisation, never record photography.** Every generated building is a concept. Nothing
   generated may be captioned, tagged or described as a completed, photographed AVENOR development. The
   site footer states that all imagery is conceptual visualisation; keep it that way until real
   photography replaces it.
2. **No text, logos, signage, watermarks or numbers in any image.** Add "no text, no signage, no logos,
   no watermark" to every prompt and reject any output that contains lettering, even if it is illegible.
3. **People.** Only small, distant, non-identifiable figures, used for scale. Leadership portraits are
   **photographed, never generated** (see P-01 to P-04).
4. **One visual world.** Same grade throughout: natural daylight; soft contrast; warm-neutral whites;
   charcoal shadows that hold detail; slightly lifted blacks; no HDR halos; no teal-and-orange grade.
   Lens language: 35–50mm equivalent at eye level, architectural verticals kept straight.
5. **Place.** Indian context: native trees (rain tree, frangipani, neem, coconut palm in Alibaug),
   Indian materials (Kota stone, laterite, exposed brick, terracotta jali, teak, lime plaster), monsoon-
   weathered surfaces. No snow, no Western suburban cues, no glass-box towers.
6. **Delivery.** Generate at or above the listed size. Export from the **lossless master** (PNG or
   maximum-quality JPEG, never re-encoded from a compressed file) to sRGB WebP at quality 80–82, aiming
   for under 300 KB (heroes under 450 KB). Put the `.webp` in `public/images/`, add or update its entry in
   `src/data/images.json` (width, height, alt, objectPosition = focal point, caption), and check the
   crop at 1440×900, 1536×730 and 390×844. `next/image` then serves AVIF or WebP at the right width
   for each device. The social share image (`og-image.jpg`) stays JPEG for platform compatibility.

### Shared prompt suffix

Append this to every prompt below:

> Shot as architectural photography, natural daylight, 35mm lens at eye level, verticals corrected,
> soft contrast, warm neutral whites, deep charcoal shadows with detail, fine natural film grain,
> realistic materials and weathering, Indian context. No text, no signage, no logos, no numbers,
> no watermark, no people facing camera.

### Field key

- **Use:** D = desktop, M = mobile.
- **Focal:** the point that must survive every crop. It maps to `objectPosition` in `images.json`.
- **Crop:** the safe area to keep clear, and what may be cropped away.

---

## A. Assets in use (generated; replace or upscale)

### IMG-01 — Antara facade (hero, desktop)

- **File:** `img-01-antara-facade.webp`. **Now:** 1920×823. **Target:** 2880×1234 (21:9).
- **Section:** home hero; Antara detail hero.
- **Purpose:** the first image of the site. It establishes the architecture, the grade and the
  restraint of the brand.
- **Use:** D (≥768px). Mobile uses IMG-01-M.
- **Focal:** 50% 38%, the upper floor slabs and teak screens.
- **Crop:** keep the bottom 40% calm and darker, because the headline and CTA sit there. The left 45%
  needs low detail behind the headline. Sky and the top strip may be cropped.
- **Prompt:** A four-storey residential building in Bengaluru seen from across a quiet street in early
  morning light. Deep horizontal board-formed concrete floor slabs, recessed verandahs about three
  metres deep, full-height operable teak slat screens, trailing planting over the slab edges, a honed
  granite base wall at street level, rain trees framing the left edge. Calm, horizontal, low-key
  composition with generous darker foreground street. Panoramic 21:9.

### IMG-01-M — Antara facade (hero, mobile)

- **File:** `img-01m-antara-facade-mobile.webp`. **Now:** 1200×1500. **Target:** 1290×1720 (3:4).
- **Section:** home hero (<768px); the menu overlay's preview image.
- **Purpose:** a portrait recomposition of IMG-01. It is not a crop of IMG-01; it is generated as its
  own frame.
- **Use:** M.
- **Focal:** 58% 50%.
- **Crop:** the lower 45% carries the headline, lead and full-width CTA, so it needs a dark, low-detail
  base. The top 15% sits under the navigation.
- **Prompt:** The same building as IMG-01 composed vertically: three facade bays stacked, concrete slabs
  and teak screens, trailing planting, sky at top, dark street and granite base wall at bottom.
  Portrait 3:4.

### IMG-02 — Antara courtyard

- **File:** `img-02-antara-courtyard.webp`. **Now:** 1080×1350. **Target:** 1600×2000 (4:5).
- **Section:** home Lifestyle (06:30 moment).
- **Use:** D + M.
- **Focal:** 50% 55%.
- **Crop:** the frangipani canopy must stay in frame.
- **Prompt:** A planted internal courtyard seen from a shaded honed-stone verandah, a single frangipani
  tree in flower at centre, lime-plaster walls, soft early-morning light falling into the court, the
  verandah floor in shadow in the foreground. Portrait 4:5.

### IMG-03 — Talav villa

- **File:** `img-03-talav-villa.webp`. **Now:** 1440×960. **Target:** 2400×1600 (3:2).
- **Section:** Talav card and hero; Alibaug city image (stand-in, see C-04); Lifestyle.
- **Use:** D + M.
- **Focal:** 50% 50%.
- **Crop:** keep the pool reflection; the sides may crop to 4:5 for cards.
- **Prompt:** A low single-storey villa of laterite stone and timber beside a still reflecting pool,
  coconut palms around, flat concrete roof with deep overhang, late-afternoon light, reflection of the
  house in the water. Landscape 3:2.

### IMG-04 — Sthir tower

- **File:** `img-04-sthir-tower.webp`. **Now:** 1000×1250. **Target:** 1600×2000 (4:5).
- **Section:** Sthir card and hero; Mumbai city image (stand-in, see C-02).
- **Use:** D + M.
- **Focal:** 50% 30%.
- **Crop:** the full tower height must be visible in 4:5; at 3:2 crop to the upper floors.
- **Prompt:** A slender residential tower of pale concrete in Mumbai, every floor with deep planted
  balconies and slim metal railings, an old low-rise building with arched windows at its foot, mature
  street trees, clear pale sky. Portrait 4:5.

### IMG-05 and IMG-05-W — Prakar arcade

- **Files:** `img-05-prakar-arcade.webp` (1000×1250; target 1600×2000, 4:5) and
  `img-05w-prakar-arcade-wide.webp` (1920×823; target 2880×1234, 21:9).
- **Section:**
  - IMG-05: Prakar card; Ahmedabad city image (stand-in, see C-03); journal entry.
  - IMG-05-W: Prakar detail hero; About hero.
- **Use:** D + M.
- **Focal:** 50% 45%.
- **Crop:** the arcade vanishing point must stay central.
- **Prompt:** A long exposed-brick arcade with deep square piers, strong sun casting bars of light
  across a terracotta-tile floor, looking out to a green garden at the end. Generate a 4:5 portrait
  and a 21:9 panorama as separate generations from the same prompt.

### IMG-06 — Chhaya stair

- **File:** `img-06-chhaya-stair.webp`. **Now:** 1440×1440. **Target:** 2000×2000 (1:1).
- **Section:** Chhaya card and hero; Pune city image (stand-in, see C-05).
- **Use:** D + M.
- **Focal:** 45% 50%.
- **Prompt:** A cantilevered stair of thick grey basalt treads rising along a lime-plaster wall, a single
  shaft of morning light from a high slot window, the rest of the space in soft shadow. Square 1:1.

### IMG-07 — Jali light study

- **File:** `img-07-jali-light.webp`. **Now:** 1440×960. **Target:** 2400×1600 (3:2).
- **Section:** Philosophy; Lifestyle; journal; detail galleries (captioned as "Material study").
- **Use:** D + M.
- **Focal:** 50% 50%.
- **Prompt:** Diamond-shaped patches of afternoon sun projected through a perforated terracotta jali
  screen onto a pale stone floor and wall, one small distant figure in white for scale, no face
  visible. Landscape 3:2.

### IMG-08 — Travertine sample

- **File:** `img-08-travertine.webp`. **Now:** 1080×1080. **Target:** 1600×1600 (1:1).
- **Section:** material texture; galleries ("Material study").
- **Use:** D + M.
- **Focal:** centre; the whole frame is texture.
- **Prompt:** Close study of honed, unfilled travertine, natural voids and soft banding, raking daylight
  from the left, edge-to-edge texture with no objects. Square 1:1.

### IMG-09 — Bengaluru street

- **File:** `img-09-bengaluru-street.webp`. **Now:** 1000×1250. **Target:** 1600×2000 (4:5).
- **Section:** Contact; Bengaluru city image; journal.
- **Use:** D + M.
- **Focal:** 50% 60%.
- **Prompt:** A quiet residential street in Bengaluru under arching rain trees in early light, compound
  walls and gates either side, dappled light on the road, one distant pedestrian. Portrait 4:5.

### IMG-10 — Antara living room

- **File:** `img-10-antara-living.webp`. **Now:** 1440×960. **Target:** 2400×1600 (3:2).
- **Section:** Antara gallery; Lifestyle.
- **Focal:** 55% 50%.
- **Prompt:** A sparse living room with Kota stone floor and lime-plaster walls, a low linen sofa, opening
  through full-height teak doors onto a deep shaded verandah with rain trees beyond, mid-morning light.
  Landscape 3:2.

### IMG-11 — Card model

- **File:** `img-11-card-model.webp`. **Now:** 1440×960. **Target:** 2400×1600 (3:2).
- **Section:** About process (Drawing); journal lead; galleries ("Material study").
- **Focal:** 50% 60%.
- **Prompt:** A white card architectural model of a four-storey courtyard building on a pale timber
  table, strong low raking light from one side casting long shadows, a tiny model figure for scale,
  dark studio background. Landscape 3:2.

### IMG-12 — Kota stone floor

- **File:** `img-12-kota-stone.webp`. **Now:** 900×1350. **Target:** 1400×2100 (2:3).
- **Section:** detail specification; galleries ("Material study"); journal.
- **Focal:** 50% 50%.
- **Prompt:** Honed blue-grey Kota stone floor slabs with fine joints, soft daylight from a window out of
  frame, subtle natural veining, top-down three-quarter view. Portrait 2:3.

### IMG-13 to IMG-17 — Antara set

| ID | File | Target | Section | Focal | Prompt (plus the shared suffix) |
|---|---|---|---|---|---|
| IMG-13 | `img-13-antara-verandah.webp` | 2400×1600 | Home Featured; Antara gallery | 50% 50% | A deep west-facing concrete verandah with an operable teak slat screen half open, rain-tree canopy beyond, late-afternoon light filtered into stripes on the stone floor. |
| IMG-14 | `img-14-antara-entrance.webp` | 1600×2000 | Lifestyle; Antara gallery | 50% 50% | A recessed entrance cut into a honed granite base wall, a tall heavy teak pivot door slightly open, soft morning light, a planted bed at the threshold. |
| IMG-15 | `img-15-antara-bedroom.webp` | 2400×1600 | Lifestyle; Antara gallery | 50% 50% | A calm bedroom with lime-plaster walls and teak floor, a low bed with white linen, a tall window onto a green courtyard, early light. |
| IMG-16 | `img-16-antara-roof-garden.webp` | 2400×1600 | Lifestyle; Antara gallery | 50% 50% | A roof terrace garden with a concrete parapet, stone paving, a timber pergola and native planting, the rain-tree canopy at parapet height, dusk light. |
| IMG-17 | `img-17-antara-formwork.webp` | 2400×1600 | About process (Construction); Credibility | 50% 50% | Freshly cast board-formed concrete slab edges with timber formwork and props still in place, construction site in morning light, no workers facing camera, no branding on equipment. |

---

## B. Needed: development galleries

At present Talav, Sthir, Prakar and Chhaya each have one building image. Their galleries are filled
with the shared material studies (IMG-07, IMG-08, IMG-11, IMG-12), which the site captions as
"Material study". Each development needs its own set of four: exterior detail, principal interior,
private room and a material close-up. All are 3:2 at 2400×1600, plus one 4:5 at 1600×2000 for the
detail page's overview column. Use them on D and M.

| ID | File | Focal | Prompt (plus the shared suffix) |
|---|---|---|---|
| G-TAL-1 | `img-g-talav-pavilion.webp` | 50% 55% | Talav, Alibaug: a laterite and timber pavilion opening fully onto a lawn, sliding timber shutters pushed back, palms beyond, afternoon light. |
| G-TAL-2 | `img-g-talav-living.webp` | 50% 50% | An open living space with a polished lime floor, timber ceiling, a low daybed, wide openings to a reflecting pool. |
| G-TAL-3 | `img-g-talav-bath.webp` | 50% 50% | An outdoor-facing bathroom of laterite stone with a planted court and a stone basin, dappled light. |
| G-TAL-4 | `img-g-talav-laterite.webp` | centre | Close study of a hand-cut laterite stone wall, porous red-ochre texture, raking light. |
| G-STH-1 | `img-g-sthir-balcony.webp` | 50% 45% | Sthir, Mumbai: a deep planted balcony on a high floor, slim railing, the city canopy and sea haze beyond, morning light. |
| G-STH-2 | `img-g-sthir-living.webp` | 55% 50% | A high-floor living room with a terrazzo floor and pale timber joinery, full-height windows onto a planted balcony. |
| G-STH-3 | `img-g-sthir-lobby.webp` | 50% 50% | A quiet double-height residential lobby of board-formed concrete and terrazzo, a single bench, soft side light. |
| G-STH-4 | `img-g-sthir-terrazzo.webp` | centre | Close study of hand-laid terrazzo with grey and white chips, honed finish. |
| G-PRA-1 | `img-g-prakar-court.webp` | 50% 50% | Prakar, Ahmedabad: a brick courtyard house, deep shaded otla (raised plinth) along one side, neem tree in the court, hard noon light. |
| G-PRA-2 | `img-g-prakar-living.webp` | 50% 50% | A brick-vaulted living room with lime-washed walls, a swing (hindola) of dark timber, light through a high clerestory. |
| G-PRA-3 | `img-g-prakar-terrace.webp` | 50% 50% | A roof terrace of brick and terracotta tiles at dusk, low parapet, distant city. |
| G-PRA-4 | `img-g-prakar-brick.webp` | centre | Close study of handmade wire-cut brick with wide lime joints, raking light. |
| G-CHH-1 | `img-g-chhaya-exterior.webp` | 50% 40% | Chhaya, Pune: a low-rise building of grey basalt and concrete stepping down a gentle slope, deep overhangs, monsoon-green landscape. |
| G-CHH-2 | `img-g-chhaya-living.webp` | 50% 50% | A living room with a basalt feature wall, oiled timber floor, a large opening to a covered terrace, soft monsoon light. |
| G-CHH-3 | `img-g-chhaya-kitchen.webp` | 50% 50% | A quiet kitchen of oiled timber and honed basalt counters, window onto a garden, no appliances branded. |
| G-CHH-4 | `img-g-chhaya-basalt.webp` | centre | Close study of split-face grey Deccan basalt, raking light. |

After generation, replace the `gallery` arrays in `src/data/developments.json`. Remove the "Material
study" note for those slots by keeping `STUDY_IDS` in `DetailParts.tsx` limited to IMG-07, IMG-08,
IMG-11 and IMG-12.

## C. Needed: city images (Locations section, city plates)

These currently reuse development images (IMG-04, IMG-05, IMG-03, IMG-06). Each city needs its own
image of the city's texture, not of a building. All are 4:5 at 1600×2000, used on D and M, with
focal 50% 55%. Keep the bottom third quiet, because the coordinate label overlaps there.

| ID | File | Prompt (plus the shared suffix) |
|---|---|---|
| C-01 | `img-c-bengaluru.webp` | Optional upgrade of IMG-09: rain-tree avenue in Bengaluru, early light. |
| C-02 | `img-c-mumbai.webp` | A Mumbai street of old art-deco apartment buildings under gulmohar trees, monsoon-washed facades, soft overcast light. No shop signs. |
| C-03 | `img-c-ahmedabad.webp` | An Ahmedabad pol lane: carved timber house fronts and brick, narrow street, hard noon light and deep shadow. No signage. |
| C-04 | `img-c-alibaug.webp` | A coastal lane in Alibaug between laterite walls and coconut palms, sea light at the end. |
| C-05 | `img-c-pune.webp` | A Pune hillside of basalt and monsoon-green trees seen from a quiet residential road. |

## D. Needed: other gaps

| ID | File | Size | Section | Note |
|---|---|---|---|---|
| H-02 | `img-h-antara-dusk.webp` | 2880×1234 | Optional second hero state or OG image | The IMG-01 building at blue hour with interiors softly lit. Focal 50% 40%. |
| OG-01 | `og-default.jpg` | 1200×630 | Social share image | Crop of IMG-01 with a calm left third. The wordmark is added in code or design, **not generated**. |
| L-xx | Lifestyle | 1600×2000 | Lifestyle moments | Uses Antara images now. Once Antara photography exists, swap in real photographs. |

## E. Photographed, never generated

| ID | Subject | Spec | Notes |
|---|---|---|---|
| P-01 to P-04 | Managing Director, Head of Design, Head of Construction, Client Relations | 4:5, 1600×2000, on site, natural light, same lens and grade as rule 4 | Shown on About › People. Placeholders until supplied. Each person consents in writing before publishing. |
| R-xx | Completed or under-construction AVENOR buildings | As section A | When real photography exists, replace the matching concept images and remove the concept wording **for those images only**. |

---

## Review checklist for each generated image

- [ ] No lettering anywhere, including signage, vehicle plates, book spines and labels.
- [ ] Architecture is buildable: slabs line up, stairs have treads and risers, railings are continuous.
- [ ] Materials match the development's specification (`developments.json` → `specs`).
- [ ] Crop checked at 1440×900 and 390×844. Focal point set in `images.json`.
- [ ] Alt text describes the image, not the marketing claim.
- [ ] Caption does not imply a photographed, completed building.
