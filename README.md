# THE ASCENSION v0.5.0 — Deep RPG Systems
Chapter I: Echoes of the Forgotten. Single-player PWA based on v0.4.0.

## Installation / update
1. Export your existing JSON save in Settings; keep it outside the public repository.
2. Extract this ZIP and upload all ten files at the root of the same `the-ascension` repository, replacing the prior versions. Commit; GitHub Pages should use main / root.
3. Open the deployed site online; close/reopen the Home Screen web app if needed. Confirm Settings says 0.5.0. Do not clear website data before verifying a backup. Import the old JSON if needed.
4. Keep the previous ZIP and save backup for rollback. A new save with v0.5 gear templates is not guaranteed to work in earlier releases.

## What's new
- 27 item templates (14 previous + 13 new). Individual weapon, armor and shield instances have separate rarity, random affixes, upgrade tier and enchantment. Common, Uncommon, Rare, Epic, Legendary, Mythic. Rare and higher have a small rarity bonus; uncommon has one affix, rare two, epic and higher three (unique per instance). Equipment retains base STR/DEX/END/MOB gates. No purchases with real money or conversion of gold into physical XP.
- Loot rolls are independent per entry; original guaranteed loot stays. Gear rarity is rolled conditional on each additional gear drop. The bestiary reveals behavior after an encounter and loot probabilities after victory. The original three enemies remain; no region expansion in this release.
- Weapon family mastery: sword, greatsword, dagger, axe, mace (unarmed fallback). Each victory credits the currently equipped family and the original aggregate mastery. +1 attack per eight family victories, capped at +3. Previous aggregate mastery is archived as legacy (family cannot be inferred) and still counts toward all original skill requirements.
- Forge: 12 recipes, temper equipment to +5, one permanent enchantment per gear item, repair with existing discount. Crafting and merchant gear is Common. Alchemy: healing draughts, antidote (clears game poison and bleed in combat), salve (recovers 20 points in each fictional limb). No real-world medical treatment implied.
- Merchants: village and forest; stock tracked by local date (2 per gear template, 8 per non-gear item); forest price +15%; sale price varies with rarity and upgrade. Crafting, repair, purchases and upgrades consume gold and materials.
- Carry weight: 20 + 3*Base STR kg. Equipped load is included in total pack weight. Overweight slows travel and combat stamina regeneration using a bounded multiplier (minimum 55%); no loot is discarded. Shared equipment durability from the older game remains unchanged.
- Inventory UI: item cards with rarity borders, filters, equipment slots and animated paper doll. Dagger, axe and mace are now drawn with distinct shapes. New armor/shield variants reuse base art families; visuals are still procedural stylized 2D, not fully bespoke semi-realistic artwork.

## Save compatibility
Key and original version remain `ascension-save-v1` / `version:1`. Optional `rpg` section contains individual gear, selected gear IDs, weapon mastery, bestiary, merchant stock and crafting count. On old-save migration each previously owned equipment copy becomes Common, with no random bonus; existing equipped templates remain selected. Original stats, skills, logs, gold, materials, durability and aggregate mastery remain. v0.5 new saves are validated for gear identity, affixes and consistency. Backup/restore is still local JSON. No cloud sync.

## Tests and limitations
Node syntax checks for both scripts. Chromium tests using inline HTML and a simulated localStorage (direct file navigation blocked): v0.4 save migration, individual gear purchase, base stat gate, equip, temper, enchant, alchemy and weapon crafting, Mythic roll instance structure, combat victory/mastery, bestiary rendering, simulated save reload, training XP 70:30, original 70 skill nodes and unlock, parry, stagger, boss phases, antidote, defeat, travel, offline gathering, encumbrance. No JS page errors in these scenarios. Some test data and combat states are intentionally simulated. Actual iOS installation, persistent storage, service-worker caching, audio, full skill-tree/economy balancing and every possible interaction have not been tested. Preview HTML is for desktop testing and has service-worker registration disabled; use full ZIP for GitHub Pages.

Physical progression is still based on self-reported scheduled exercise, not game activity; readiness/recovery and no-extra-XP policies are unchanged. Do not exercise beyond your safe plan to earn rewards. Game injury and combat statistics are fictional.
