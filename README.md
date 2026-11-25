# MagTalk.ai

MagTalk.ai is a standalone magazine studio for product and service business owners. Creators replace sample pictures and words while keeping the magazine arrangement, framing and typography. The app uses coral, cream and deep brown with an M and voice-wave logo; each magazine keeps its own palette.

## Selected collection

The active collection contains **138 user-selected covers: 54 current looks, 47 previous designs and 37 newly created covers**. The studio, lookbook and review use the captured selection. Unpicked covers are removed from browsing. Historical assets, styles and IDs remain for saved-project compatibility without adding to gallery totals.

Current and previous editions have independent collection-qualified IDs, preserving both when the user picked both versions. The selection snapshot records the chosen cover numbers and eleven excluded entries. Previous P023 is excluded. Selected covers use versioned AI person replacements while retaining the chosen backgrounds, layouts and framing.

**The 500-design target is unfinished.** Historical variations and compatibility assets are not additional completed covers. Technical checks do not establish artistic originality, distinct model identities or legal rights.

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

The first three expansion batches add twenty-eight separately generated fashion photographs and twenty-eight editable compositions (New 102–129), selected in the live review. They are available in the native studio and at /expansion.html?batch=1, ?batch=2 and ?batch=3. With the nine later Batch 5 selections, the collection contains 138 selected designs, with 362 remaining toward the 500 target.

The next ten covers (New 130–139) are available for review at /expansion.html?batch=4. Each has its own AI photograph, fictional adult model and editable arrangement. The batch selector preserves the earlier approved batches and keeps each batch's choices and edited words separate. These ten pending review designs are not included in the selected total.

Batch 4 anatomy revisions update only the lower-body poses in 130, 132, 133, 135 and 139. The same faces, couture settings and editable layouts remain. Covers 131, 134, 136, 137 and 138 are unchanged. Original photographs and their matching masks remain available for saved-project compatibility; current review photos use versioned replacements without changing design IDs or saved choices.

Orchid Sovereign (135) now uses a further pose revision with a grounded support leg, a controlled forward step and purposeful hand gestures. Earlier versions remain available for saved projects. Future cover direction combines editorial character with natural, balanced standing and seated poses.

Batch 5 contains ten separate AI fashion shoots and editable native covers, combining close-ups, medium portraits, full-length couture and supported seated poses. The user chose nine: New 140–144 and 146–149. These are active in the studio and at /expansion.html?batch=5 with their exact reviewed artwork preserved. New 145 Saffron Atelier is excluded from browsing and retained only for saved-project compatibility. Large mastheads remain behind the photographic subject. All earlier 129 selected covers, Batch 4 review designs and saved choices are preserved.

Batch 6, New 150–159, is available separately at /expansion.html?batch=6. It uses the newer reference themes with changed camera angles, figure arrangements and body typography: floating couture, overhead boat photography, coastal nacre sculpture, expressive glove framing and a human portrait beside a horse, among other directions. Each photograph and face is newly AI-generated; sample pictures and wording remain replaceable. All 138 chosen covers and earlier review choices stay preserved, and these ten pending drafts do not increase the selected total.
