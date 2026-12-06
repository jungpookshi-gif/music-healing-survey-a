# Sky of Listening V4 · music catalogue

## Review and release

The existing private Sites preview hosts Music Library Manager at `/admin/library/`, linked from its Admin gateway. The Google Apps Script Research Observatory retains its six research tabs and existing authentication. The Manager uses an independent browser-local IndexedDB database on the owner-only preview origin. It has no access to survey records. Back up the catalogue before changing browsers. The journal records the last operation and its per-record changes. Undo reverses the latest operation atomically. New imports enter Draft or Pending Review.

Workflow is Draft → Pending Review → Approved → Published in snapshot. A change to approved metadata returns the record to Pending Review. Disabling a record removes it from the next snapshot. The preview and backup actions download JSON locally. Operations in the Manager do not deploy a snapshot automatically. For a proposed release, review the owner backup, run `node tools/build-catalogue.mjs PRIVATE_BACKUP ACCEPTANCE_JSON NEW_OUTPUT_DIRECTORY` and review the resulting manifest and genre shards. The command selects Published only, strips internal fields, and requires an explicit verified audio directory when projecting packaged audio. Publish permitted JSON shards only after release approval. Ship the static public site from an allowlisted build that excludes `private-preview/`, `tests/` and `tools/`. The V4 development manifest contains 128 approved source streams. The official deployment remains a separate release decision.

## Layout and scale

The 13 research genres are navigation roots. Each genre has optional subgenre, artist, vocal type and language facets. Genre shards load on demand and are cached. Per-genre indexing precomputes accent-insensitive text; it retains the original display labels. This approach avoids downloading the full catalogue to open one genre. A very large single genre can later be split by subgenre or backed by a paginated index without changing the music record schema.

The active page uses a golden-angle spiral and a screen-space spatial grid to reject overlapping marks. The adaptive page size is a rendering budget. It does not cap the catalogue. The list exposes the same page of recordings with keyboard controls. Galaxy locations are authored display positions. Fibonacci sphere projection would still need screen-space collision rules. Semantic nearest-neighbour clustering is deferred until a lawful, described audio-feature dataset is available.

## Providers and rights

- **Wikimedia Commons**: verify the specific recording page, the license, credit and rights reservations. Direct playback allows matched files on Wikimedia's media host for the supported CC0/BY/BY-SA licenses. A US-only public-domain result is link-only pending jurisdiction review. Do not confuse the composition's public-domain status with the recording's.
- **Project originals**: controlled files under the existing audio namespace need provenance and compatible permission or license. The 26 Phase 9 preview clips are private assets and absent from export.
- **Jamendo**: use source links in V3. Before adding native API playback, opt into applicable API terms, check each track's license and respect artist settings. Never infer permission to download from permission to stream.
- **Apple**: iTunes excerpts are for promotion of store content and have badge, attribution, and streaming-only conditions. The catalogue has no Apple preview transport.
- **Spotify and YouTube**: V3 exposes only validated track/video links. Platform embeds could be added using their official players and terms. No media is extracted.
- **Media hosting**: start with links or lawful origin streaming. For a growing collection of project-owned audio, use separate object storage with a CDN, byte-range requests, correct content types, cache controls and restricted access for private media. GitHub Pages can keep serving HTML, scripts and JSON metadata. A lossless 20 MB average across 6,500 files would be about 130 GB before traffic.

Sources are recorded per candidate. No lyrics are stored. Unknown vocal language, duration or BPM remain missing. Music Universe records cannot change Data Universe, analytics or surveys.

## Verification

Run `node --test tests/catalogue-v3.test.mjs` for catalogue sizes 130/390/1,300/6,500, duplicate/import checks, licence validation, transitions, rollback, lazy HTTP and desktop/mobile star spacing. Synthetic fixture tracks belong only under `tests/`. The private preparation script verifies Git blob integrity, excludes fixtures, preserves the existing 26 accepted preview audio hashes and accepts a candidate catalogue with Draft/Pending status only.

## Evidence and independent preview

The release command requires playback, source, metadata and rights evidence bound to the track's recorded identity and URLs. Bulk approval uses the same evidence. A change to the recording, source or attribution requires matching evidence before the track can be approved again. `/admin/library/qa/` runs a sequential browser queue with downloadable checkpoints. It pauses on provider rate limiting and supports a single controlled retry of a transient playback failure. Samples verify decode and timeline movement; they do not measure full-duration playback.

`python tools/build-independent-preview.py NEW_DIRECTORY` prepares the GitHub Pages files. Keep Pages configured to serve that output via the approved deployment process. It consists of static files and the existing public aggregate API; neither the owner-only preview credentials nor private IndexedDB contents ship with it. The development candidate keeps survey writes disabled and contains no bundled recording bytes. The owner manager lives only in the gated preview deployment.

The diagnostics URL is `/explore/sky/diagnostics/`. It probes WebGL 1 and 2 on separate canvases, verifies a known pixel after shader compilation, tests browser context loss and restoration where available, and shows the live visualization's Canvas / WebGL mode and frame metrics. A missing context or software GPU does not establish hardware acceptance. Use `?diagnostics=1&canvas=1` for the explicit Canvas baseline.
