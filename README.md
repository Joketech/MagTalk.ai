# MagTalk.ai

MagTalk.ai is a standalone magazine studio for product and service business owners. Creators replace sample pictures and words while keeping the magazine arrangement, framing and typography. The app uses coral, cream and deep brown with an M and voice-wave logo; each magazine keeps its own palette.

## Selected collection

The active collection contains **225 user-selected covers: 54 current looks, 47 previous designs and 124 expansion covers**. The latest approval added all twenty Batch 12 covers, New 220–239, preserving the earlier 205 selections. The studio, lookbook and selected review use this collection. Unpicked covers from finalized batches are removed from browsing; pending drafts remain available in their separate expansion review. Historical assets, styles and IDs remain for saved-project compatibility without adding to gallery totals.

Current and previous editions have independent collection-qualified IDs, preserving both when the user picked both versions. The selection snapshot records the chosen cover numbers and fourteen excluded entries, including Previous P023, New 145 Saffron Atelier, New 179 Metro Lime and New 187 Orchid Afloat. New 150 Tidal Eclat is pending review, not selected or excluded. Selected covers use versioned AI person replacements while retaining the chosen backgrounds, layouts and framing.

**The 500-design target is unfinished, with 275 designs remaining.** Historical variations and compatibility assets are not additional completed covers. Technical checks do not establish artistic originality, distinct model identities or legal rights.

The visual direction is an expensive high-fashion cover shoot: young adult models, striking couture, polished hair and makeup, bold jewellery, powerful poses and richly lit sets. Models remain prominent in intentional full, seated, medium or close-up compositions. Main photos fill the cover. No product box is forced into business-shoot templates.

Large mastheads remain a selling point. Previous covers use a lowered 960 by 224 title area at x=60, y=112 on a 1080 by 1350 cover, behind a source-specific subject silhouette. Models retain their original position, size and crop, with clear eyes and speaking mouths. New replacement models have uncovered hair without glasses, sunglasses or headwraps.

## Studio

- Dashboard: magazine entrance, product/service entry and current draft.
- My Magazines: browser-stored issue snapshots.
- Brand Kit: business name, logo, colours and website.
- Magazine Templates: selected covers, filters, search, full previews and pagination.
- Creative Director: two local script/layout directions with production notes.
- Cover Studio: replaceable copy, colours, images and speaking area.
- Inside Pages: editable company, product/service and directory pages; add, reorder or remove up to twelve pages.
- Voice & Motion: narration upload or recording, captions and page-transition preview.
- Export Studio: PNG/JPEG, printable magazine/PDF, portable projects and worker jobs.

Previewing a template does not overwrite the current draft. Creator-photo mode clears sample pictures while retaining layout styling. Replacing the main photograph replaces its complete photographed scene. Collection totals describe cover designs, not full magazine packs; inside pages use the publication layouts with the chosen issue's palette and artwork.

## Run and test

Use Node.js 22 or newer from this directory:

```sh
npm ci
npm start
```

Open http://127.0.0.1:4270/. The server binds only to the local computer; set PORT to choose another port. All sample artwork is bundled locally.

On Windows, double-click `Start MagTalk.cmd` to start the local site again, or run `npm run preview`. Keep its server window open while using the site. The launcher reuses an already healthy MagTalk.ai server and keeps the same `http://127.0.0.1:4270` address so saved browser projects and choices retain their existing origin. After restarting Windows, use the launcher to open the local site again.

```sh
npm test
```

The development dependency @napi-rs/canvas supplies actual pixel checks for masthead layering. Application runtime uses Node built-in modules and browser APIs. Scratch tools, dependencies, environment files and local logs are excluded from Git.

Checks cover the exact selected collection, excluded entries, independent edition IDs, local images and crops, speaking areas, large mastheads, editable copy, portable saves, malformed imports, archived projects, captions and the mock worker bridge. Software checks do not replace visual review or demonstrate real talking-video quality.

## Local editing and storage

The studio exports 1080 by 1350 PNG/JPEG images and printable pages. Portable projects embed deduplicated images, logos and audio, with an 80 MB import limit. Legacy raw version 1 JSON remains supported. Editing supports independent layers, dragging, size controls, thirty-step undo/redo and IndexedDB autosave.

Projects use the separate magtalk-business-magazines-v1 browser database. Download a portable project for backup or use on another computer. Browser projects are not uploaded to GitHub. Confirm a new speaking area after replacing a creator portrait.

Narration uploads and recordings support one to sixty seconds per page. Captions are editable estimates, with SRT export. Changing a Director script clears old narration.

## Talking-video limits

No image-generation, voice-clone or lip-sync service is connected to the app. Prebuilt sample artwork was created with AI image tools. The Director produces rule-based script and styling directions; it does not automatically generate a creator's wardrobe, pose, makeup or background.

Static templates work without a GPU. Device-voice audition is not a cloned voice or an exportable soundtrack. Page transitions preview layouts, not talking animation. No real talking MP4 has been quality approved, and assembled multi-page MP4 output is not implemented.

The user authorized pushing this curated app to GitHub. This does not deploy a public service or rent a paid GPU.

## Optional worker

Set TALKING_WORKER_URL and optionally TALKING_WORKER_TOKEN in the server environment. The token stays server-side. Without configuration, no worker jobs are submitted.

- GET /health returns ready:true and capabilities including talking-creative only for a loaded renderer.
- POST /jobs accepts animation-job JSON and returns a worker job ID after accepting the job.
- GET /jobs/:id returns queued, running, completed or failed; completed requires a finished MP4.
- GET /jobs/:id/video returns that creative as video/mp4.

A job contains the flattened creative PNG, speaker crop and pixel rectangle, narration, script, brief and captions. The replace-speaker-box-only mode requires preserving typography, products, packaging and pixels outside speaking/optional subtitle regions. The bridge renders one selected page at a time.

Before releasing talking video, review identity, lip sync, teeth, seams, narration timing, captions and unchanged surrounding artwork. Review model and weight licences when choosing a GPU adapter.

The first three expansion batches add twenty-eight separately generated fashion photographs and twenty-eight editable compositions (New 102–129), selected in the live review. They are available in the native studio and at /expansion.html?batch=1, ?batch=2 and ?batch=3. The nine later Batch 5 selections originally brought the collection to 138 selected designs. That earlier collection remains an unchanged prefix of the current 157.

Batch 4 (New 130–139) is now finalized: the user selected all ten covers with their active repairs, and they are available in the studio and at /expansion.html?batch=4. Each has its own AI photograph, fictional adult model and editable arrangement. The batch selector preserves the earlier approved batches and keeps each batch's choices and edited words separate.

Batch 4 anatomy revisions updated only the lower-body poses in 130, 132, 133, 135 and 139. The same faces, couture settings and editable layouts remain. Covers 131, 134, 136, 137 and 138 are unchanged. Original photographs and their matching masks remain available for saved-project compatibility; the approved studio seeds retain the versioned replacements without changing design IDs or saved choices.

Orchid Sovereign (135) now uses a further pose revision with a grounded support leg, a controlled forward step and purposeful hand gestures. Earlier versions remain available for saved projects. Future cover direction combines editorial character with natural, balanced standing and seated poses.

Batch 5 contains ten separate AI fashion shoots and editable native covers, combining close-ups, medium portraits, full-length couture and supported seated poses. The user chose nine: New 140–144 and 146–149. These are active in the studio and at /expansion.html?batch=5 with their exact reviewed artwork preserved. New 145 Saffron Atelier is excluded from browsing and retained only for saved-project compatibility. Large mastheads remain behind the photographic subject. All earlier 129 selected covers, Batch 4 repaired histories and saved choices are preserved.

Batch 6, New 150–159, is available separately at /expansion.html?batch=6. The user selected nine covers, New 151–159; they are active in the studio. New 150 remains pending and available for review, so Batch 6 is not finalized. Its newer reference themes vary camera angles, figure arrangements and body typography: water couture, overhead boat photography, coastal nacre sculpture, expressive glove framing and a human portrait beside a horse, among other directions. Each photograph and face is newly AI-generated; sample pictures and wording remain replaceable.

The latest nineteen additions are recorded by the raw Batch 4 and Batch 6 exports in `qa-fixtures/expansion-batch-004-approval.json` and `qa-fixtures/expansion-batch-006-approval.json`, joined by `qa-fixtures/selection-session-004-006.json`. Both exports captured the same earlier total of 138; their distinct picks bring the selected collection to 157 once. Batches 4 and 5 are finalized. New 145 remains excluded.

Tidal Eclat (New 150) now uses a v2 standing pose with planted feet and a clear camera-facing speaking face. The same fictional identity, couture and setting remain, with unchanged native words, layout, oversized masthead, full-cover placement and crop. A fresh mask belongs specifically to the v2 source. The v1 photograph, mask and saved-project mapping remain available for legacy projects. This correction and the nineteen additions preserve all original 138 selected records and native pixels, the other 57 draft records/layouts/native pixels, all 393 pre-existing asset bytes and earlier saved choices and words. The repaired cover does not count toward the selected total until the user picks it.

The subsequent v5 pose captures a natural catwalk step toward the viewer: planted leading foot, supported trailing toes, upright posture, low relaxed arm swing and focused gaze into the camera. The gown is lined beneath its beading. The user explicitly approved this walking image after the unactivated v3 and v4 candidates. V5 has its own subject mask, while both earlier active versions remain valid for saved projects. All 157 selected covers stay unchanged; image approval does not change the captured checkbox collection. New 150 remains available in Batch 6.

The walking version raises only the lower headline and supporting deck, preserving their words and sizes while keeping both feet visible. Its versioned composition key survives portable saves; earlier V1/V2 projects retain their exact original type positions and cover pixels.

Batch 7, New 160–169, is available separately at /expansion.html?batch=7 for review. It contains ten separately generated AI high-fashion photographs and ten independent native editable magazine arrangements. The directions combine intentional medium portraits, beauty close-ups, supported seated poses and natural walking shots with different fictional adult models, couture, physical sets and body-type hierarchies. Each photograph has its own generation provenance and source-specific subject mask; oversized mastheads stay behind the models while the speaking faces remain clear and all eight word fields stay editable.

These ten pending Batch 7 designs do not increase the selected collection or count as completed toward the target before the user picks them. The collection remains 157 selected covers: 54 current, 47 previous and 56 expansion, with 343 remaining toward 500. Earlier covers, asset versions, saved choices and words are preserved, including New 150's approved catwalk image and its unchanged pending checkbox state in Batch 6.

Batch 8, New 170–179, is available separately at /expansion.html?batch=8. The user requested that all ten Batch 7 designs remain exactly as they are and available for review while the later supplied references inspire a new batch. Batch 8 adds ten independently generated AI photographs and ten original native editable arrangements, ranging from rose portrait glamour and crimson patent with low gloves through ivory seating, black-and-gold couture, crimson sculpture, red tailoring and glove beauty to shadow tuxedo, monochrome beauty and monochrome urban photography with lime typography.

The later references guide mood and styling rather than supplying the people, publication marks, wording or exact scenes. The new human speaking faces remain unobstructed by gum, eyewear, lip props or hands, with large mastheads behind their own source-specific silhouettes and all eight word fields editable. Batch 8 stays pending review; the collection remains 157 selected covers with 343 remaining toward 500. Batch 7 artwork and saved choices, all earlier selected covers and New 150's v5 catwalk image and legacy mappings remain preserved.

After the Batch 8 review, the user selected nine covers, New 170–178. Batch 8 is now finalized, extending the earlier collection to 166 selected covers while preserving its original 157 entries. New 179 Metro Lime is excluded from browsing and retained for saved-project compatibility. All ten Batch 7 designs remain separately available exactly as before, with their artwork, saved choices and words unchanged. The earlier Batch 8 paragraphs record its initial pending state.

Batch 9, New 180–189, is available for review at /expansion.html?batch=9. Its ten separately generated AI high-fashion photographs have independent native editable arrangements: plum couture beside a lion, an ivory walking look with a zebra, teal tailoring with a Great Dane, amethyst styling with a cat, cognac couture with a white dog, water-caustic beauty, floral-water couture, copper-and-orchid seating on a carved-stone floating platform, an emerald geometric catwalk step and a supported burgundy-leather portrait. The fictional adult human remains the camera-facing speaker; companion animals stay silent and clear of the speaking face.

All eight cover-word fields remain editable, the main photographs fill the cover and the oversized mastheads stay behind the models. These ten Batch 9 directions are pending choices, not selected additions or completion of the 500-design target. The collection remains 166 selected covers, with 334 remaining. Earlier selected covers, Batch 7's ten designs, finalized Batch 8 artwork and New 150's approved v5 catwalk image and saved-project history remain preserved.

The user subsequently completed Batch 9 review on 2026-11-26, choosing New 180–186, 188 and 189. The actual exported list and empty word-edit object are stored in `qa-fixtures/expansion-batch-009-approval.json`, with the captured session in `selection-session-009.json`. These nine reviewed projects are now frozen in the studio collection. New 187 Orchid Afloat is removed from browsing and retained for saved-project compatibility. The original 166 selected covers, all earlier draft artwork and asset histories remain unchanged. The collection now contains 175 selected covers, with 325 remaining toward 500; the earlier Batch 9 paragraphs describe its initial pending state.

Batch 10, New 190–199, adds ten pending review designs at /expansion.html?batch=10. Each pairs a separately generated original built-in AI photograph with a new native magazine arrangement and eight editable word fields. Midnight Poise uses navy silk, copper and emerald glass with a Borzoi; Scarlet Regent combines crimson tailoring, basalt and a low lion; Apricot Muse is pearl-cream beauty with a low cat. Copper Cadence places black-and-copper couture on pink marble steps beside a zebra, while Rubellite Noir explores oxblood-leather beauty against amber rain glass. Electric Reverie brings silver and cobalt to a wet-city catwalk; Crimson Bloom combines scarlet petals and red sculpture; Indigo Accord uses supported cobalt-and-ivory water-garden seating with a cat. Prism Obsidian explores iridescent couture and refraction glass, and Pearl Nocturne places black silk and pearls on a moonlit sea-cliff terrace.

The main photographs fill their covers, with the huge lowered mastheads behind actual source-shaped human foregrounds. Models keep clear camera-facing eyes and speaking mouths; complete figures retain coherent hands, feet and support, while medium and beauty portraits continue naturally through the cover edges. Companion animals remain silent. Sample photographs and words stay replaceable. These ten pending designs do not change the 175 selected covers or the 325 remaining toward 500.

Batch 10 retains all 175 selected records, the 88 earlier draft records, 89 earlier compositions and 489 earlier asset versions, together with saved choices and word edits. Batch 7 remains unchanged, Batches 8 and 9 retain their finalized choices, and New 145, 179 and 187 remain archived for compatibility. New 150 keeps its approved v5 catwalk image and remains pending. The existing Windows startup helper is unchanged: use `Start MagTalk.cmd` or `npm run preview` to return to the same http://127.0.0.1:4270/ browser origin.

At the correction request, the user had kept eight Batch 10 covers, New 190 and 192–198, and requested two corrections. New 191 now uses v2 with the lion fully clear of a narrow separate arm-support stone and no overhead slab; New 199 uses v2 with a natural forward catwalk stride. Both preserve their styling, full-cover layout and clear speaking faces. The eight chosen covers and all earlier selections remain unchanged. Both v1 sources and their own masthead masks remain available for saved projects. Batch 10 remains open for review; static-pose improvements do not establish animated output.

The user subsequently selected and approved all ten Batch 10 covers, New 190–199. The actual browser export is stored in `qa-fixtures/expansion-batch-010-approval.json`, with its captured session in `qa-fixtures/selection-session-010.json`. Batch 10 is now finalized. New 191 and 199 use their reviewed v2 photographs and masks, while the other eight covers, New 190 and 192–198, retain their exact reviewed artwork. Both v1 histories remain available for saved projects, and all earlier 175 selected covers, saved choices and word edits remain preserved. There are no new exclusions.

This captured selection brings the collection to 185 selected covers: 54 current looks, 47 previous designs and 84 expansion covers, with 315 remaining toward 500. Generated photographs alone do not increase this total. Batch 7 remains pending and unchanged, and New 150 keeps its approved v5 catwalk image and pending checkbox state. Earlier Batch 10 paragraphs document its initial review and correction stages; this approval does not start another batch.

The user's next request starts Batch 11, New 200–219, and changes new creation batches to twenty designs. These twenty review directions are available separately at `/expansion.html?batch=11`, pairing separate original built-in AI photographs with independent native arrangements and eight editable word fields. The requirement is fresh design direction throughout: new fictional adult faces, physical sets, garment construction and materials, purposeful supported poses, framing and typography, assessed against the actual earlier cover sheets and source photographs. The new dry fashion worlds move beyond the recent water and animal families, using tactile architectural settings such as ceramic relief, woven leather, timber marquetry, glazed salon tiles and sculptural cane. Models remain prominent with clear speaking faces, complete hands/footwear in full figures and huge mastheads behind their own source-shaped foregrounds.

Batch 11's twenty designs remain pending until the user selects them. The collection stays at 185 selected covers, with 315 remaining toward 500. All earlier 98 draft records, 99 compositions, 525 asset versions, saved choices and word edits are retained, including finalized Batch 10's current v2 New 191 and 199 and their v1 histories. Batch 7 and New 150 keep their pending states and artwork; the archived exclusions remain unchanged. Earlier paragraphs record the collection's creation, correction and selection history. Neither generation counts nor software checks substitute for the user's review.

The user's live-review pose corrections advance only New 205 Topaz Rhythm and New 219 Velvet Harmonic to v2 photographs. Built-in image edits retain their original fictional adult models, couture, jewellery, physical sets and cover styling while correcting the supported seated legs, knees, calves, ankles and grounded pumps. Each corrected photograph has its own measured face and fresh source-specific mask. Their v1 photos, masks and saved-project mappings remain available; existing choices and words are preserved. These static pose corrections remain under review and have not been tested as animation.

The user subsequently approved and selected all twenty Batch 11 covers, New 200–219. The actual browser-exported choices are stored in `qa-fixtures/expansion-batch-011-approval.json`, with the captured session in `qa-fixtures/selection-session-011.json`; all twenty are picked and there are no word edits. Batch 11 is now finalized. Its reviewed artwork and native arrangements are frozen, including the current v2 seated-pose corrections for New 205 and 219 and New 214's independent v2 Ivory Frequency portrait. All v1 sources, masks and saved-project histories remain available, and all earlier 185 selected covers, choices and words remain preserved.

This captured selection brings the collection to 205 selected covers: 54 current looks, 47 previous designs and 104 expansion covers, with 295 remaining toward 500. Batch 7 and New 150 retain their pending states and unchanged artwork, while the existing archived exclusions remain unchanged. Earlier Batch 11 paragraphs record its initial review and correction stages. This approval does not start another batch or request a GitHub push or paid GPU work.

Batch 12, New 220–239, introduces twenty original AI fashion directions for review at `/expansion.html?batch=12`. The latest references inspire animal companions in city and desert settings, luxury and ember-lit couture, and editorial salons, backstage glamour and folios held low below the face; their people, publication marks and exact designs are not reused. Models remain prominent in natural supported full-frame poses or intentional medium/beauty crops, with complete hands and footwear in full figures, clear camera-facing eyes and speaking mouths, eight editable word fields and huge mastheads behind their actual source-specific silhouettes. New 230 uses an active v2 photograph with a distinctly new East African identity to avoid resemblance within this batch, retaining its original v1 photo, mask and saved-project history. These twenty designs are pending selection: the collection stays at 205 selected covers, including 104 expansion covers, with 295 remaining toward 500. All original 205 selections, 118 prior drafts, 119 earlier arrangements, 594 earlier asset versions, saved choices and word edits remain preserved. Batch 11 retains its finalized twenty-cover selection; Batch 7 and New 150 remain pending, and the existing exclusions remain unchanged. Earlier paragraphs retain their historical states. This request does not start Batch 13 or request a GitHub push or paid GPU work.

On 2026-12-04 the user approved all twenty Batch 12 covers, New 220–239, in chat. The approval is recorded in `qa-fixtures/expansion-batch-012-approval.json` with no word edits, so the reviewed default words are kept. This brings the collection to 225 selected covers: 54 current looks, 47 previous designs and 124 expansion covers, with 275 remaining toward 500. New 230 keeps its current v2 photograph and mask, with v1 preserved. Batch 7 and New 150 remain pending, and the existing exclusions are unchanged.
