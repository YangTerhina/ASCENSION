# THE ASCENSION v0.7.0 — Real-Life Transformation
Chapter I: Echoes of the Forgotten. Incremental dark fantasy RPG / training PWA.

## Update from v0.6.0
This release extends the existing game.js and style.css, retains art.js unchanged and keeps the existing `ascension-save-v1` key. All six regions, 11 enemies (five bosses), 70 RPG skills, seven classes, 40 item templates, faction and quest systems remain in the source. New training data lives in the existing save; photo blobs are stored separately in IndexedDB (`ascension-private-photos-v1`). No backend or remote upload.

### Deploy on GitHub Pages
1. Export your current RPG save from Settings, and keep a copy of the previous release.
2. Extract the ZIP. Upload all ten files to the same repository root and commit. Keep the existing GitHub Pages URL and installation.
3. Open the app online after deployment. Check Settings for v0.7.0. Close and reopen if cached. Do not clear site data until you have backed up your save and photos.
4. Use Training → Today / Mastery / Library / Calendar / Records / Gallery. The Status page links to Records and Gallery.
5. For gallery backup, use Training → Gallery → Backup foto. Keep that file private; it contains image data. Import backup merges matching IDs. RPG export alone does not contain images.

### Training
- 37 catalogue entries (36 movement/breathing activities and one rest check-in), divided across nine groups. Default is light adaptation. Only activate strength training after health assessment. The app is not medical advice or automatic verification of physical readiness/technique.
- Daily readiness: Siap, Lelah, Keluhan/sakit. Fatigue or symptoms change the session to recovery. Symptoms prevent resuming activity that day. Scheduled rest days remain. No real-world XP from combat or rest, no XP from photos/weight, and no additional claims from extra sessions.
- Enter the actual comfortable reps or seconds (for bilateral exercises use the lower result per side), confirm technique and record each performed movement. Partial sessions are allowed; the existing ledger awards 20 XP per recorded movement (except rest), 70% automatic/30% reserve, not per repetition. Record once per date. A stopped session receives no physical XP. Hard sessions return to light adaptation under the old recovery rule.
- Adaptive progression is rule-based: the most recent three easy sessions that meet target and report comfortable technique allow a small increase (1 rep / 5 sec, bounded) and three such sessions of a prerequisite unlock its next variation after health readiness. It is not proof of mastery. Alternatives are restricted by movement family, readiness and the day's plan; they do not add extra exercises.
- Animated schematic guides (some static hold poses), muscle illustrations, elapsed-time countdown with pause/resume/reset, calendar, weight and circumference records, exercise-specific comfortable records and eight weekly consistency totals. The timer does not automatically mark exercise completion or persist after a full reload.
- Prior claimed training and records are retained. Old pending checkmarks are archived in `legacyPendingDone`; re-enter actual results before claiming. Legacy records are listed in Records; old push-up counts are not treated as comparable to a specific new movement.

### Photos and privacy
- Gallery supports front/side/back date tags, local compressed JPEGs (up to 1000 pixels long side), comparison, delete, separate backup/import. Day 1 is the earliest photo currently retained, not the game creation date. 120-photo cap. Browser must be able to decode chosen image (JPEG/PNG recommended; HEIC support depends on browser).
- No image or body-stat reward. No daily photo obligation. Photos are not encrypted by the app; keep both device and backup secure. Deleting site data, switching origin or browser, or storage eviction may remove images and game data. Retain independent copies. Never upload photo backup or personal save into a public GitHub repository.

### Validation / known limitations
- Node syntax checked. Chromium interactive tests using injected HTML, simulated localStorage, and in-memory photo database adapter: XP split and duplicate claim, movement result validation, recovery no XP, mastery gate and target increase, safe substitution, timer, guide, calendar, body record, image compression, photo comparison/backup/import/delete, save serialization, migration from v0.6.0 (including existing RPG progress), malformed new metric rejection, basic wolf fight and navigation. No runtime errors in final scenarios.
- Localhost and test-origin navigation were blocked by test environment. Actual IndexedDB persistence, service worker, offline cache, iOS photo picker, real device performance/audio and long-term balancing are NOT verified. These require real deployment tests. Regression testing covers sampled paths, not every combination of existing RPG mechanics. Guide diagrams are simplified and not instructor demonstrations. Bodyweight-only training has limitations for pulling/back/biceps. Not a substitute for individual health assessment.
- Reference for gradually starting activity: CDC https://www.cdc.gov/healthy-weight-growth/physical-activity/getting-started.html and NIDDK https://www.niddk.nih.gov/health-information/weight-management/tips-get-active/tips-starting-physical-activity .
