# THE ASCENSION — Chapter I: Echoes of the Forgotten (0.4.0 — Expanded Skill Tree)
Playable prototype, vanilla HTML/CSS/JavaScript, original layered procedural 2D Canvas graphics and synthesized ambient/battle sounds. No dependency, payment, account, or external service.

## Install on iPhone (GitHub Pages)
1. Export your old FIELD READY JSON backup first. Recommended: keep its repository as-is and create a NEW public GitHub repository named `the-ascension`.
2. Extract the ZIP in Files. Upload all files at repository root (not the ZIP or parent folder).
3. Settings > Pages > Deploy from a branch > main > / (root) > Save.
4. Open the published URL from GitHub Pages in Safari. Share > Add to Home Screen; enable Open as Web App if available.
5. Open once online for the service worker to cache the app. Test offline and local save. Save > Export regularly.

## Play
Create a named character. Explore village, walk/auto walk, talk to the NPC when discovered, travel to forest (30 seconds). Fight the wolf via Combat, collect materials, buy/repair equipment. Three wolf wins unlock automated farming. Training starts in light adaptation; record only actual activity. 70% attribute XP automatic, 30% reserved and mastery-gated. Physical attributes are fiction, not clinical measurements. Health assessment recommended before strength training; rest safely without penalty. Boss requires physical attributes and an offering; failure consumes resources and returns to village. Combat pauses when hidden; interrupted encounters are treated as retreat. Offline travel/gathering are timestamp-based; max 30 min per expedition. No physical XP offline.

## Saves
Separate key `ascension-save-v1`. If a legacy `field-ready-v1` save exists on the same origin, archive it without awarding RPG stats; otherwise import old JSON via settings to archive. Backups are local; no cloud sync. Never publish your private save or photos in the public repository.

## Current scope / limitations
Two playable areas, three enemies (including one boss), 14 item types, 8 skill nodes including hidden node, one unlockable class, simple NPC event, original shaded and textured procedural visuals (still stylized, not final hand-painted assets), synthesized soundscape and combat sounds, limited training adaptation, no photo gallery or full world simulation yet. No iOS device test. Browser testing in an injected HTML page does not prove real-origin persistence or service worker behavior. No full production release yet. The separate single-file preview is not the PWA package.

## Upgrade from 0.1.0 / 0.2.0
Export a JSON backup before changing files. If you already installed The Ascension, upload and replace every file from this package in the SAME GitHub repository (same URL), not the older FIELD READY repository. Save schema version and key remain `ascension-save-v1`. After deployment, open online, close/reopen the Home Screen web app if old visuals remain; verify Settings shows 0.4.0. Do not clear site data unless you have exported and verified a backup. If the save does not appear, import the JSON backup.

## Version 0.2 changes
- Cached multi-layer backgrounds, parallax, detail textures, fog, rain and time-dependent lighting.
- Articulated human animation, equipment-dependent armor/weapon/shield visuals, updated wolf and boss figures.
- Animated sword trails, sparks, dodge afterimage, guard, telegraph and healing effects.
- Original synthesized ambient audio, footsteps, attacks, guard, healing and victory cues; starts after touch/click. Sound toggle preserved.
- Illustrated inventory item icons; aged interface styling. Reduced-motion preference supported for decorative animation.
- Existing content, stat equations, training, allocation, combat outcomes, requirements, rewards and save schema retained. No additional monsters or zones yet.
- Chromium test with injected HTML and simulated storage: creation, wolf victory, training XP claim, serialized state, navigation and canvas output. No runtime errors in those paths. Browser navigation to test origin blocked by environment; real service worker, local storage persistence on iOS, audio on actual iPhone and full long-term balancing unverified.

## Advanced combat (0.3.0)
- Three encounter-specific attack sequences, wind-up HUD, parryable vs dodge/guard attacks.
- Manual parry: 8 stamina, 0.65s window (0.85s with Iron Guard), 2.4s cooldown in game time. Successful parry counters with a guaranteed critical.
- Critical strikes, poise/stagger openings, bleed/poison damage over time, curse reducing attack, and temporary player stagger. All are fictional game states.
- Rootbound phases at 60% and 25% HP, escalating patterns; wolf susceptible to bleed, revenant armored.
- Synthesized effects and Canvas animation; no external dependencies.
- Same save key/schema, stat gates, rewards, training and offline progression. Back up before replacing files.
- Browser checks: normal wolf victory, training reward, controlled parry/counter/stagger, boss gate and offering, phases, poison/curse, defeat and save validation. Chromium with simulated storage; iOS, live service-worker installation, audio playback and long-term balance still unverified.

## Version 0.3 changes
- Rule-based enemy AI: distinct telegraphed attack patterns for wolf, revenant and Rootbound. Revenant has armor mitigation; boss changes behavior across three phases at 60% and 25% HP.
- Timed parry (0.65 game seconds, 0.85 with Iron Guard), stamina cost and cooldown; successful parry counters critically. Some attacks cannot be parried but can be dodged or guarded.
- Critical hits, stagger meter, enemy openings, player stagger, bleed, poison, curse and status timers. Status effects are game-only and cleared at encounter end.
- Expanded HUD, action cooldowns, directional warning cues, impact effects and original synthesized sounds. Basic attack and auto-potion remain available; boss fights are not fully automated.
- Same save schema, stat gates, rewards, training 70:30, offline resource rules, and existing content. Combat damage and defense timings were deliberately retuned. Back up your save before updating.
- Chromium injected-page tests: normal wolf victory, creation, training 70:30, parry and critical counter, stagger, boss requirements and offering consumption, three phases, poison and curse, defeat and save validation, navigation. Targeted tests use simulated state to reach the boss. Real iOS, audio playback quality, service worker caching, and long-term balance still require device testing.

## Expanded Skill Tree (0.4.0)

- 70 nodes in nine paths: Physical (10), Weapons (8), Martial Arts (7), Defense (8), Survival (8), Crafting (7), Lore (8), Arcane (7), Class (7). All eight legacy IDs retained; 62 new nodes. Seven hidden nodes (including the old relic node), eight keystones and seven unlockable classes (including Warden).
- Skills > Skill tree: select a path, scroll or drag the graph, use +/- zoom, or pinch on touch screens. Tap a node to inspect effects and requirements. Cross-path prerequisite buttons navigate to those nodes. Skills > Attributes retains manual XP allocation. Skills > Mastery shows physical MXP, logged exercise sessions, weapon mastery, and victories.
- Base stat, mastery, prerequisite, discoveries, victories, and SP gates are enforced by the unlock handler. Hidden nodes become visible after relevant victories/discovery; all rewards are fictional game modifiers. Unlocks do not grant real physical proficiency or medical readiness.
- New effects are wired into attack, HP, defense, stamina, critical, heavy slash, parry, dodge, stagger, status effects, potion healing, gold, gathering, farming, travel, repair and recipe costs. Arcane is passive wards/ritual modifiers in this version, not an active spell system. Equipment and weapon catalog remain unchanged.
- Classes are unlocked and selected in the Class path. New class bonuses apply only to the active class; the old Warden +10 HP unlock remains permanent for save compatibility. Advanced Iron Warden and Ashbound require prior classes/skills.
- Existing 70:30 training claim and exercise plan preserved. Exercise mastery records are derived from completed non-stop session logs, not automatically verified technique. The game does not reward additional physical training outside the plan.
- Save schema/key unchanged; optional activeClass field added. New skills remain valid on v0.4.0. A v0.4.0 save containing new node IDs is NOT backward compatible with v0.3.0. Keep a pre-update backup.
- Tested Chromium (430x932) via standalone HTML and simulated localStorage: character creation, graph selection/zoom, locked nodes, mastery/forge tabs, 70:30 training, legacy schema, unlock effect and duplicate prevention, hidden reveal, cross-path craft requirements and discount, class unlock/switch, parry/critical/stagger, boss offering/phases/poison/defeat, save validation. No page errors during these checks. Actual iOS touch pinch, audio, persistent storage and installed PWA cache have not been verified. Long-term balance remains untested.
