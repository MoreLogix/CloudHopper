# Cloud Hopper (`קופצני העננים`) — Issues & Builds Tracker

## Snapshot

| Field | Value |
| --- | --- |
| **Written** | 2026-12-15 |
| **Updated** | 2026-12-15 |
| **Version** | `0.1.0` |
| **Build** | `#32` (`2026-12-15T14:54:04.771Z`) |
| **Branch** | `main` |
| **Git** | `011c21f` |

---

## CH-0034: 100% Keyboard Control for Profile Picker & Modals (No Mouse Required) [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0034` |
| **Status** | `Closed` |
| **Severity** | `Medium` |
| **Component** | `controls` / `ui` |
| **Opened At** | `2026-12-15 16:53 (local)` |
| **Opened In Version** | `0.1.0` (Build `#31`) |
| **Opened Git SHA** | `011c21f` (`main`) |
| **Closed At** | `2026-12-15 16:54 (local)` |
| **Closed In Build** | `0.1.0` (Build `#32`) |
| **Last Updated** | `2026-12-15 16:54 (local)` |

- **Request:** All controls—including profile cards and modals—must work by keyboard, not only mouse.
- **Resolution:** Added `1`–`4` keycap badges on all 4 profile cards in `syncProfileUI()`, wired `1`–`4`, `ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown` (`WASD`), and `Enter`/`Space` inside the Profile Picker modal (`P`), wired `Enter`/`Space` to close the Help modal (`H`), and added `[` / `]` alongside `L` and `5`–`0` for previous/next stage selection in `src/main.ts`.

---

## CH-0033: Elevator Sticky Grounding, Wide-Gap Reachability, Sinking Hazard Guard & Rainbow Gate Bounds [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0033` |
| **Status** | `Closed` |
| **Severity** | `High` |
| **Component** | `physics` / `levels` |
| **Opened At** | `2026-12-15 16:50 (local)` |
| **Opened In Version** | `0.1.0` (Build `#30`) |
| **Opened Git SHA** | `87745e7` (`main`) |
| **Closed At** | `2026-12-15 16:51 (local)` |
| **Closed In Build** | `0.1.0` (Build `#31`) |
| **Last Updated** | `2026-12-15 16:51 (local)` |

- **Request:** Fix bugs in physics, reachability, and stage obstacles.
- **Resolution:**
  1. Added `stickyMargin = 0.14` in `resolvePlatformCollisions` (`src/main.ts`) so standing on downward-moving `"elevator"` platforms no longer drops `onGround` every other frame or spams dust/squash.
  2. Clamped upward jump gaps (`stepY > 1.0 && !prevWasSpring` -> `gap <= 2.85`) and made mid-gap Spring Pads deterministic (`100%`) whenever `gap > 2.85`, guaranteeing every platform is reachable by all 4 characters.
  3. Prevented monsters/obstacles from spawning on `isSinking` platforms (so they never float when a cloud sinks) and excluded `isSinking` platforms from Gold Switch placement.
  4. Widened locked Rainbow Gate collision bounds (`gateMaxX = gatePosition.x + 1.2`).

---

## CH-0032: Multilingual Voice Technology Skill & Improved TTS Voice Selection [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0032` |
| **Status** | `Closed` |
| **Severity** | `Low` |
| **Component** | `audio` / `skills` |
| **Opened At** | `2026-12-15 16:48 (local)` |
| **Opened In Version** | `0.1.0` (Build `#29`) |
| **Opened Git SHA** | `f4347fd` (`main`) |
| **Closed At** | `2026-12-15 16:50 (local)` |
| **Closed In Build** | `0.1.0` (Build `#30`) |
| **Last Updated** | `2026-12-15 16:50 (local)` |

- **Request:** Add the use of voice technology as a skill and in relevant languages.
- **Resolution:** Added `.agents/skills/voice-technology-multilingual/SKILL.md` documenting the bilingual/multilingual Web Speech API (`he-IL`, `en-US`, extensible `LANG_BCP47` mapping), `voiceschanged` caching, local-service voice priority, child-friendly prosody, and safety toggles; upgraded `src/audio.ts` with `LANG_BCP47`, `refreshVoices()`, `pickVoiceForLanguage()`, and `getAvailableVoiceLanguages()`.

---

## CH-0031: Mutual-Exclusion Hazard Pacing (At Most One Hazard Per Platform) [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0031` |
| **Status** | `Closed` |
| **Severity** | `Medium` |
| **Component** | `levels` |
| **Opened At** | `2026-12-15 16:44 (local)` |
| **Opened In Version** | `0.1.0` (Build `#28`) |
| **Opened Git SHA** | `d8f24cb` (`main`) |
| **Closed At** | `2026-12-15 16:46 (local)` |
| **Closed In Build** | `0.1.0` (Build `#29`) |
| **Last Updated** | `2026-12-15 16:46 (local)` |

- **Request:** Make sure there are not too many objects at the same time on a platform.
- **Resolution:** Replaced independent hazard rolls in `generateRandomizedStage` with a single mutually exclusive hazard selection (either a Monster, a Bumper, a Sweeper, or a Wind Zone — never stacked together) plus a `prevHadHazard` cooldown so hazards do not crowd consecutive platforms.

---

## CH-0030: Guaranteed Return Spring Bridge Before Last Platform & Solid Switch Placement [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0030` |
| **Status** | `Closed` |
| **Severity** | `Medium` |
| **Component** | `levels` |
| **Opened At** | `2026-12-15 16:43 (local)` |
| **Opened In Version** | `0.1.0` (Build `#27`) |
| **Opened Git SHA** | `2bbcfd8` (`main`) |
| **Closed At** | `2026-12-15 16:44 (local)` |
| **Closed In Build** | `0.1.0` (Build `#28`) |
| **Last Updated** | `2026-12-15 16:44 (local)` |

- **Request:** Ensure the player cannot get stuck on the last platform with no way to go back (e.g., if the Rainbow Gate is locked or stars were missed).
- **Resolution:** Tracked `mainPlatforms` separately in `generateRandomizedStage` so `lastPlat` and `switchPlat` always reference main-path platforms (preferring a non-moving, non-spring platform for the Gold Switch), and added a guaranteed Return Spring Bridge (`isSpring: true`, `width: 2.6`) in the gap before `lastPlat` so the player can always bounce back to earlier platforms.

---

## CH-0029: De-Condensed Airy Background Scenery [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0029` |
| **Status** | `Closed` |
| **Severity** | `Low` |
| **Component** | `scenery` |
| **Opened At** | `2026-12-15 16:42 (local)` |
| **Opened In Version** | `0.1.0` (Build `#26`) |
| **Opened Git SHA** | `fca97cd` (`main`) |
| **Closed At** | `2026-12-15 16:43 (local)` |
| **Closed In Build** | `0.1.0` (Build `#27`) |
| **Last Updated** | `2026-12-15 16:43 (local)` |

- **Request:** Reduce background clutter so the sky and horizon feel spacious instead of condensed.
- **Resolution:** Cut background clouds (`36 → 14`), fluttering butterflies (`36 → 14`), floating islands (`14 → 6`), mountain pairs (`7 → 4` spaced every `36` units), and city buildings (`24 → 12` in 3 open clusters) in `src/levels.ts`.

---

## CH-0028: Wider Gaps, Mid-Gap Spring Objects & Spring Coil Visuals [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0028` |
| **Status** | `Closed` |
| **Severity** | `Low` |
| **Component** | `levels` / `player` |
| **Opened At** | `2026-12-15 16:40 (local)` |
| **Opened In Version** | `0.1.0` (Build `#25`) |
| **Opened Git SHA** | `0d696f8` (`main`) |
| **Closed At** | `2026-12-15 16:42 (local)` |
| **Closed In Build** | `0.1.0` (Build `#26`) |
| **Last Updated** | `2026-12-15 16:42 (local)` |

- **Request:** Add more gaps and the ability to jump between platforms using spring objects.
- **Resolution:** Widened randomized gaps (`2.2–3.85`) with more compact normal platforms (`3.2–4.8`), added mid-gap floating spring pad objects across wide gaps (`gap > 2.75`), added 3D golden spring coil visuals (`springCoilGeo`, `springCoilMat`) on all spring platforms, and boosted `springVelocity` from `14.8` to `15.6` in `src/player.ts`.

---

## CH-0027: More Varied & Randomized Moving Platform Patterns [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0027` |
| **Status** | `Closed` |
| **Severity** | `Low` |
| **Component** | `levels` |
| **Opened At** | `2026-12-15 16:40 (local)` |
| **Opened In Version** | `0.1.0` (Build `#24`) |
| **Opened Git SHA** | `07861c9` (`main`) |
| **Closed At** | `2026-12-15 16:41 (local)` |
| **Closed In Build** | `0.1.0` (Build `#25`) |
| **Last Updated** | `2026-12-15 16:41 (local)` |

- **Request:** Add more random moves of platforms.
- **Resolution:** Increased moving platform frequency to `34%` in `generateRandomizedStage`, added 4 randomized motion patterns (`"horizontal"`, `"elevator"`, `"figure8"`, `"lissajous"`) with wider randomized amplitudes and speeds (`1.05–2.1+`), and updated `StarterLevel.update` to animate each pattern smoothly with zero allocations.

---

## CH-0026: Wider Platform Gaps & Higher Vertical Clearance Between Tiers [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0026` |
| **Status** | `Closed` |
| **Severity** | `Low` |
| **Component** | `levels` |
| **Opened At** | `2026-12-15 16:39 (local)` |
| **Opened In Version** | `0.1.0` (Build `#23`) |
| **Opened Git SHA** | `41722ac` (`main`) |
| **Closed At** | `2026-12-15 16:40 (local)` |
| **Closed In Build** | `0.1.0` (Build `#24`) |
| **Last Updated** | `2026-12-15 16:40 (local)` |

- **Request:** Increase horizontal gaps between platforms and raise vertical clearance between upper and lower platform tiers.
- **Resolution:** Increased randomized `gap` to `1.9–3.45`, raised upper path bias (`y` up to `14.5`), increased lower-tier vertical separation to `3.9–5.1` units (`catchY` to `4.0–5.1` units), and kept safety catch clouds on `45%` of wide/hazard segments so real jump gaps remain.

---

## CH-0025: Spread Mountains, 3D Cityscapes, Longer/Lower Multi-Platforms, Safety Catch Clouds & Stage-Scaled Push-Out [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0025` |
| **Status** | `Closed` |
| **Severity** | `Medium` |
| **Component** | `levels` / `scenery` / `physics` |
| **Opened At** | `2026-12-15 16:37 (local)` |
| **Opened In Version** | `0.1.0` (Build `#22`) |
| **Opened Git SHA** | `3af84a0` (`main`) |
| **Closed At** | `2026-12-15 16:39 (local)` |
| **Closed In Build** | `0.1.0` (Build `#23`) |
| **Last Updated** | `2026-12-15 16:39 (local)` |

- **Request:** Spread out mountains, add distant cities and buildings, make longer platforms randomly, add lower multi-platforms in higher stages, add safety catch platforms below to save the figure from falling, and scale monster push-out in higher grades of levels.
- **Resolution:** Reduced mountain pairs from 16 to 7 spread at 24-unit intervals; added 24 instanced 3D city buildings with glowing window strips (`bgCityBuildings`, `bgCityWindows`); added randomly longer platforms (`6.4–9.2`), lower multi-platform routes (`stage >= 1`), and forgiving safety catch clouds (`catchY`) below hazards/gaps in `generateRandomizedStage`; and scaled `resolveMonsters` knockback force & stun by `level.currentStageIndex`.

---

## CH-0024: Strong Monster & Obstacle Knockback Push-Out Physics [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0024` |
| **Status** | `Closed` |
| **Severity** | `Medium` |
| **Component** | `player` / `physics` |
| **Opened At** | `2026-12-15 16:35 (local)` |
| **Opened In Version** | `0.1.0` (Build `#21`) |
| **Opened Git SHA** | `3e55601` (`main`) |
| **Closed At** | `2026-12-15 16:37 (local)` |
| **Closed In Build** | `0.1.0` (Build `#22`) |
| **Last Updated** | `2026-12-15 16:37 (local)` |

- **Request:** Make monsters genuinely push the player figure out on side contact.
- **Resolution:** Added `knockbackTimer` and `applyKnockback(vx, vy, stunSec)` in `src/player.ts` (reducing horizontal input override while stunned) and updated `resolveMonsters` and `resolveBumperObstacles` in `src/main.ts` to separate `player.position.x` outside the monster and launch the player with `10.6` horizontal knockback + `7.6` upward pop + particle burst.

---

## CH-0023: Randomized Monster Types & Fur Colors Per Stage [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0023` |
| **Status** | `Closed` |
| **Severity** | `Low` |
| **Component** | `levels` |
| **Opened At** | `2026-12-15 16:34 (local)` |
| **Opened In Version** | `0.1.0` (Build `#20`) |
| **Opened Git SHA** | `4cd31bd` (`main`) |
| **Closed At** | `2026-12-15 16:35 (local)` |
| **Closed In Build** | `0.1.0` (Build `#21`) |
| **Last Updated** | `2026-12-15 16:35 (local)` |

- **Request:** Randomize monster types instead of spawning species in fixed sequential order.
- **Resolution:** Extended `StageDefinition["monsters"]` with `species` and `colorIndex`, updated `createMonsterGroup(speciesIndex, colorIndex)` to mix any of the 4 animal monster species with any of the 4 fur colors (16 combinations), and randomized both in `generateRandomizedStage` and `loadStage`.

---

## CH-0022: 4 Distinct Animal Monster Types, Grounded Positioning & Player-Facing Rotation [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0022` |
| **Status** | `Closed` |
| **Severity** | `Medium` |
| **Component** | `levels` |
| **Opened At** | `2026-12-15 16:29 (local)` |
| **Opened In Version** | `0.1.0` (Build `#19`) |
| **Opened Git SHA** | `5804d32` (`main`) |
| **Closed At** | `2026-12-15 16:34 (local)` |
| **Closed In Build** | `0.1.0` (Build `#20`) |
| **Last Updated** | `2026-12-15 16:34 (local)` |

- **Reported Issue:** User reported: *"more monster types, looking to the user/player not looking to the computer front, they are not positioned right."*
- **Root Cause / Triage:** All monsters shared one silhouette (`createMonsterGroup` only swapped fur color), faced `+Z` straight at the camera (`rotation.y = 0`), and sat slightly high (`y + 1.25`) above platform surfaces.
- **Implementation & Fix:** In progress — building 4 distinct animal monster species (Fluffy Yeti, Winged Dragon-Dino, 6-Legged Octo-Crab, Horned Bull-Bear), grounding paws flush on platform tops (`platTopY + 0.78`), and rotating monsters to face the player (`±0.38π`).

---

## CH-0021: More Verbal Instructions, Alerts & Gameplay Advice (HE/EN) [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0021` |
| **Status** | `Closed` |
| **Severity** | `Medium` |
| **Component** | `audio` |
| **Opened At** | `2026-12-15 16:28 (local)` |
| **Opened In Version** | `0.1.0` (Build `#18`) |
| **Opened Git SHA** | `63c46c5` (`main`) |
| **Closed At** | `2026-12-15 16:35 (local)` |
| **Closed In Build** | `0.1.0` Build `#19` |
| **Last Updated** | `2026-12-15 16:35 (local)` |

- **Reported Issue:** User requested: *"more verbal instructions and alerts and advices."*
- **Root Cause / Triage:** Speech synthesis only spoke on star pickups, respawns, goal reached, and neighbor greetings—missing proactive instructions, obstacle alerts, wind/gate alerts, and idle tips.
- **Implementation & Fix:**
  - Added bilingual (`he-IL` / `en-US`) spoken phrases in `src/i18n.ts`: welcome instruction (`welcomeSpeak`), idle advice (`idleAdviceSpeak`), approaching monster alert (`monsterNearAlert`), side-bump coaching (`monsterSideBump`), bumper/sweeper advice (`bumperSpeak`), wind gust alert (`windAlert`), spring bounce cheer (`springSpeak`), and locked Rainbow Gate alert (`gateLocked`).
  - Wired `speakAlert(key, phrase, cooldownMs)` into `src/main.ts` so every alert respects Mute (`M`) and Voice (`V`) toggles without flooding speech synthesis.
- **Validation:** Verified with `npm run docs:html` and `npm run build`.

---

## CH-0020: Dark Starry Night Skies, Twinkling Starfield & 3D Mountain Ranges [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0020` |
| **Status** | `Closed` |
| **Severity** | `High` |
| **Component** | `scene` |
| **Opened At** | `2026-12-15 16:27 (local)` |
| **Opened In Version** | `0.1.0` (Build `#17`) |
| **Opened Git SHA** | `b9f8723` (`main`) |
| **Closed At** | `2026-12-15 16:33 (local)` |
| **Closed In Build** | `0.1.0` Build `#18` |
| **Last Updated** | `2026-12-15 16:33 (local)` |

- **Reported Issue:** User requested: *"change the levels background a lot, like with stars, like black/dark, and like mountains and more."*
- **Root Cause / Triage:** All 6 stages had bright pastel skies with no starfield or distant mountain ranges.
- **Implementation & Fix:**
  - Added a 320-star `THREE.Points` starfield, Moon/Sun switching, and dark/black cosmic & sunset sky gradients in `src/scene.ts` (`setSkyTheme`).
  - Configured distinct stage atmospheres in `src/levels.ts` & `src/main.ts` (Morning Day, Dark Starry Night, Rainbow Day, Midnight Indigo + Stars, Sunset + Stars, Deep Black Space + Moon) plus 32 snow-capped 3D mountain peaks (`InstancedMesh`) across two parallax rows.
- **Validation:** Verified with `npm run docs:html` and `npm run build`.

---

## CH-0019: Big Fluffy 3D Animal Monsters [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0019` |
| **Status** | `Closed` |
| **Severity** | `Medium` |
| **Component** | `levels` |
| **Opened At** | `2026-12-15 16:27 (local)` |
| **Opened In Version** | `0.1.0` (Build `#16`) |
| **Opened Git SHA** | `95ce4a6` (`main`) |
| **Closed At** | `2026-12-15 16:31 (local)` |
| **Closed In Build** | `0.1.0` Build `#17` |
| **Last Updated** | `2026-12-15 16:31 (local)` |

- **Reported Issue:** User requested: *"the monsters should be animal monsters, very fluffy and big."*
- **Root Cause / Triage:** `createMonsterGroup()` in `src/levels.ts` rendered a small single sphere (`0.55` radius) with two cones.
- **Implementation & Fix:** Rebuilt `createMonsterGroup(variantIndex)` in `src/levels.ts` as big, colorful, multi-puff fluffy animal monsters (`1.38x` scale, `0.95` stomp radius) with 9 surrounding fur puffs, soft belly patch, fuzzy animal ears, golden horns, big googly eyes with pupils, cute fangs, and stomping paws across 4 fur colors.
- **Validation:** Verified with `npm run docs:html` and `npm run build`.

---

## CH-0018: Procedural Stage Randomization on Load & Restart [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0018` |
| **Status** | `Closed` |
| **Severity** | `Medium` |
| **Component** | `levels` |
| **Opened At** | `2026-12-15 16:22 (local)` |
| **Opened In Version** | `0.1.0` (Build `#15`) |
| **Opened Git SHA** | `1497be6` (`main`) |
| **Closed At** | `2026-12-15 16:29 (local)` |
| **Closed In Build** | `0.1.0` Build `#16` |
| **Last Updated** | `2026-12-15 16:29 (local)` |

- **Reported Issue:** User requested: *"the game levels need to be randomized more."*
- **Root Cause / Triage:** Stages 1–6 used static coordinates and fixed obstacle placements on every run.
- **Implementation & Fix:**
  - Added `generateRandomizedStage(base)` in `src/levels.ts` (called on every `loadStage`) to randomize platform elevations up and down (`-2.4` to `+1.85`m, higher after springs), gaps, widths, colors, moving/sinking/spring types, monsters, push-out bumper balls, sweepers, wind zones, and stars within safe age-5 reachability.
  - Updated `populateNeighborsForStage` and `resetStage()` in `src/main.ts` so every restart (`R` or stage completion) generates a fresh randomized layout and places neighbors cleanly on the generated platforms.
- **Validation:** Verified with `npm run docs:html` and `npm run build`.

---

## CH-0017: Vivid 7-Band Multicolor Sky Rainbow [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0017` |
| **Status** | `Closed` |
| **Severity** | `Low` |
| **Component** | `levels` |
| **Opened At** | `2026-12-15 16:21 (local)` |
| **Opened In Version** | `0.1.0` (Build `#14`) |
| **Opened Git SHA** | `b3920ff` (`main`) |
| **Closed At** | `2026-12-15 16:26 (local)` |
| **Closed In Build** | `0.1.0` Build `#15` |
| **Last Updated** | `2026-12-15 16:26 (local)` |

- **Reported Issue:** User reported: *"the rainbow in the sky should be a rainbow multicolor."*
- **Root Cause / Triage:** Scene exponential fog and low opacity (`0.45`) washed out the pastel rainbow bands at `z = -34`.
- **Implementation & Fix:** Upgraded the sky rainbow in `src/levels.ts` to 7 vivid bands (Red, Orange, Yellow, Green, Cyan, Blue, Violet) with `fog: false` and `opacity: 0.86`.
- **Validation:** Verified with `npm run docs:html` and `npm run build`.

---

## CH-0016: Include Game Name in Build Badge, Help Footer & Metadata Skill [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0016` |
| **Status** | `Closed` |
| **Severity** | `Low` |
| **Component** | `build` |
| **Opened At** | `2026-12-15 16:19 (local)` |
| **Opened In Version** | `0.1.0` (Build `#13`) |
| **Opened Git SHA** | `c91cb48` (`main`) |
| **Closed At** | `2026-12-15 16:24 (local)` |
| **Closed In Build** | `0.1.0` Build `#14` |
| **Last Updated** | `2026-12-15 16:24 (local)` |

- **Reported Issue:** User requested: *"and name of the game"* alongside version, build, and developer (`MoreLogix`) metadata.
- **Implementation & Fix:** Added `BUILD_META.appName` (`Cloud Hopper (קופצני העננים)`) to `formatBuildBadge()` (`src/version.ts`), `#help-dev-footer` (`src/main.ts`), `help.html`, and `.agents/skills/version-and-build-metadata/SKILL.md`.
- **Validation:** Verified with `npm run docs:html` and `npm run build` (`legal:build` + `tsc --noEmit` + `vite build` + `legal:dist`).

---

## CH-0015: Add Version, Build & Developer Information (MoreLogix) to Skill & App [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0015` |
| **Status** | `Closed` |
| **Severity** | `Medium` |
| **Component** | `build` |
| **Opened At** | `2026-12-15 16:19 (local)` |
| **Opened In Version** | `0.1.0` (Build `#12`) |
| **Opened Git SHA** | `b4d1d40` (`main`) |
| **Closed At** | `2026-12-15 16:28 (local)` |
| **Closed In Build** | `0.1.0` Build `#13` |
| **Last Updated** | `2026-12-15 16:28 (local)` |

- **Reported Issue:** User requested: *"add also in skill: version and build and developer information (MoreLogix)."*
- **Root Cause / Triage:** `version-and-build-metadata` skill and `BUILD_META` / `#build-badge` did not include the `MoreLogix` developer attribution, contact email, and repository metadata.
- **Implementation & Fix:**
  - Updated `.agents/skills/version-and-build-metadata/SKILL.md` and `skills/version-and-build-metadata/SKILL.md` to require `MoreLogix` developer information alongside version, build number, timestamp, and git SHA.
  - Updated `src/version.ts` (`developer: "MoreLogix"`, `contactEmail`, `repository`), `#build-badge`, `#help-dev-footer` (`index.html`, `src/main.ts`), `help.html`, and `README.md`.
- **Validation:** Verified with `npm run docs:html` and `npm run build` (`legal:build` + `tsc --noEmit` + `vite build` + `legal:dist`).

---

## CH-0014: Many More Monsters, Push-Out Balls & Sweeping Pusher Obstacles [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0014` |
| **Status** | `Closed` |
| **Severity** | `High` |
| **Component** | `levels` |
| **Opened At** | `2026-12-15 16:19 (local)` |
| **Opened In Version** | `0.1.0` (Build `#11`) |
| **Opened Git SHA** | `671471d` (`main`) |
| **Closed At** | `2026-12-15 16:25 (local)` |
| **Closed In Build** | `0.1.0` Build `#12` |
| **Last Updated** | `2026-12-15 16:25 (local)` |

- **Reported Issue:** User requested: *"and many more obstacles and monsters and balls that want to push you out."*
- **Root Cause / Triage:** Stages had only 2–4 monsters and 2–5 bumpers with mild knockback, and no sweeping pusher obstacles.
- **Implementation & Fix:**
  - Doubled stomp-to-explode monsters (4–6 per stage) and push-out bumper balls (4–7 per stage) across all 6 stages in `src/levels.ts`.
  - Added rotating `SweepPusher` obstacles (`sweeps`) across all 6 stages (1–4 per stage).
  - Increased push-out knockback (`8.2` horizontal impulse on bumpers, `8.8` on sweepers) in `src/main.ts` (`resolveBumperObstacles`).
- **Validation:** Verified with `npm run docs:html` and `npm run build` (`legal:build` + `tsc --noEmit` + `vite build` + `legal:dist`).

---

## CH-0013: Rich Layered 3D Background (Gradient Sky, Sun, Floating Islands, Rainbow, Butterflies) [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0013` |
| **Status** | `Closed` |
| **Severity** | `High` |
| **Component** | `scene` |
| **Opened At** | `2026-12-15 16:18 (local)` |
| **Opened In Version** | `0.1.0` (Build `#10`) |
| **Opened Git SHA** | `ebf88ae` (`main`) |
| **Closed At** | `2026-12-15 16:22 (local)` |
| **Closed In Build** | `0.1.0` Build `#11` |
| **Last Updated** | `2026-12-15 16:22 (local)` |

- **Reported Issue:** User reported: *"add much more background since it looks so poor."*
- **Root Cause / Triage:** Background only had a flat `THREE.Color` sky and 18 plain white spheres.
- **Implementation & Fix:**
  - Added procedural vertical gradient sky `CanvasTexture` (`paintSkyGradient`) and glowing 3D Sun + halo with gentle parallax in `src/scene.ts`.
  - Added instanced distant floating islands (14), lollipop trees (28), giant 5-band pastel rainbow arch, 36 multi-layer drifting clouds, and 36 fluttering background butterflies in `src/levels.ts` (zero per-frame allocations, clean disposal).
- **Validation:** Verified with `npm run docs:html` and `npm run build` (`legal:build` + `tsc --noEmit` + `vite build` + `legal:dist`).

---

## CH-0012: Varied Up-and-Down Elevation Profiles Across Stages [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0012` |
| **Status** | `Closed` |
| **Severity** | `Medium` |
| **Component** | `levels` |
| **Opened At** | `2026-12-15 15:03 (local)` |
| **Opened In Version** | `0.1.0` (Build `#9`) |
| **Opened Git SHA** | `2e4ac8b` (`main`) |
| **Closed At** | `2026-12-15 15:15 (local)` |
| **Closed In Build** | `0.1.0` Build `#10` |
| **Last Updated** | `2026-12-15 15:15 (local)` |

- **Reported Issue:** User reported: *"the maps only going up — what about different levels going up and down and so on?"*
- **Root Cause / Triage:** Stages 1–6 monotonically climbed upward (`y = 0 -> 18`) with a fixed `fallThresholdY = -8`.
- **Implementation & Fix:**
  - Redesigned Stages 2–6 in `src/levels.ts` with varied up-and-down elevation profiles: Peak & Valley (Stage 2), Rollercoaster Waves (Stage 3), High-Start Deep Canyon Descent `y = -2.0` (Stage 4), Twin Peaks & Low Sunset Bridge `y = 0.0` (Stage 5), and Grand Plunge-and-Climb `y = -1.5` (Stage 6).
  - Updated `StarterLevel.loadStage` to compute `fallThresholdY = minPlatformY - 7.5` dynamically, lowered camera Y floor in `src/scene.ts` (`Math.max(-2.0, playerPos.y + 4.0)`), and updated neighbor heights in `src/main.ts`.
- **Validation:** Verified with `npm run docs:html` and `npm run build` (`legal:build` + `tsc --noEmit` + `vite build` + `legal:dist`).

---

## CH-0011: Add Stomp-to-Explode Cloud Monsters Across Stages 1–6 [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0011` |
| **Status** | `Closed` |
| **Severity** | `Medium` |
| **Component** | `levels` |
| **Opened At** | `2026-12-15 15:01 (local)` |
| **Opened In Version** | `0.1.0` (Build `#8`) |
| **Opened Git SHA** | `fcd5f7d` (`main`) |
| **Closed At** | `2026-12-15 15:12 (local)` |
| **Closed In Build** | `0.1.0` Build `#9` |
| **Last Updated** | `2026-12-15 15:12 (local)` |

- **Reported Issue:** User requested: *"need also some monsters that interfere and need to jump on them and then they will explode."*
- **Root Cause / Triage:** Stages had patrolling bumpers that bounced the player, but no stompable monsters that explode when jumped on.
- **Implementation & Fix:**
  - Added `CloudMonster` entities (`createMonsterGroup`, `monsters` across Stages 1–6) in `src/levels.ts`.
  - Added `resolveMonsters` in `src/main.ts` and localized messages in `src/i18n.ts`: jumping on a monster from above explodes it in a 24-particle burst + pop-boom sound + upward bounce, while touching from the side gently knocks the player back without Game Over.
- **Validation:** Verified with `npm run docs:html` and `npm run build` (`legal:build` + `tsc --noEmit` + `vite build` + `legal:dist`).

---

## CH-0010: Expand to 6 Complex Stages with Wind Zones & Sky Themes [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0010` |
| **Status** | `Closed` |
| **Severity** | `High` |
| **Component** | `levels` |
| **Opened At** | `2026-12-15 14:59 (local)` |
| **Opened In Version** | `0.1.0` (Build `#7`) |
| **Opened Git SHA** | `1308ee0` (`main`) |
| **Closed At** | `2026-12-15 15:09 (local)` |
| **Closed In Build** | `0.1.0` Build `#8` |
| **Last Updated** | `2026-12-15 15:09 (local)` |

- **Reported Issue:** User requested: *"make more stages, many more and more complex!"*
- **Root Cause / Triage:** Only 3 stages existed (`STAGE_DEFINITIONS`).
- **Implementation & Fix:**
  - Expanded `STAGE_DEFINITIONS` in `src/levels.ts` to 6 progressively complex stages (10–15 platforms, 8–15 stars each): Bouncy Clouds, Star Summit, Rainbow Kingdom, Wind Valley, Sunset Bridges, and Cloud Palace.
  - Added swirling `WindZone` push/lift gusts (`resolveWindZones` in `src/main.ts`) and per-stage sky/fog themes (`setSkyTheme` in `src/scene.ts`).
  - Updated `index.html`, `help.html`, `src/i18n.ts`, and `src/main.ts` with Stage 1–6 buttons (`5`–`9`, `0` keys and `L` cycle).
- **Validation:** Verified with `npm run docs:html` and `npm run build` (`legal:build` + `tsc --noEmit` + `vite build` + `legal:dist`).

---

## CH-0009: Redesign Distinct Character Silhouettes & Clean Profile Modal [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0009` |
| **Status** | `Closed` |
| **Severity** | `High` |
| **Component** | `player` |
| **Opened At** | `2026-12-15 14:59 (local)` |
| **Opened In Version** | `0.1.0` (Build `#6`) |
| **Opened Git SHA** | `12db122` (`main`) |
| **Closed At** | `2026-12-15 15:05 (local)` |
| **Closed In Build** | `0.1.0` Build `#7` |
| **Last Updated** | `2026-12-15 15:05 (local)` |

- **Reported Issue:** User reported: *"the figures change and profiles are not good, it's just replicating itself!"*
- **Root Cause / Triage:** All 4 character rigs still shared similar sphere-head + capsule-torso proportions, and the inline 4-button profile bar cluttered the HUD and felt like a duplicate of the character selector.
- **Implementation & Fix:**
  - Redesigned `src/player.ts` silhouettes: Tall Bunny (`coral-hop`), Legless Floating Sun-Cloud (`sunny-cloud`), Horizontal Long-Tailed Dinosaur (`mint-sprout`), and Winged Star-Wizard (`star-berry`).
  - Removed the cluttered inline `#profile-bar` from `index.html` and replaced it with a single HUD Profile Pill (`#profile-open-btn`, `[P]`) that opens a dedicated `#profile-modal` showing each child's total stars, per-stage star badges, favorite character, and distinct per-profile companion pet color (`setCompanionTheme` in `src/companions.ts`).
- **Validation:** Verified with `npm run docs:html` and `npm run build` (`legal:build` + `tsc --noEmit` + `vite build` + `legal:dist`).

---

## CH-0008: Expand into 3 Complex Stages with Bumpers, Sinking Clouds & Rainbow Gate [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0008` |
| **Status** | `Closed` |
| **Severity** | `High` |
| **Component** | `levels` |
| **Opened At** | `2026-12-15 14:58 (local)` |
| **Opened In Version** | `0.1.0` (Build `#5`) |
| **Opened Git SHA** | `c1079f0` (`main`) |
| **Closed At** | `2026-12-15 15:02 (local)` |
| **Closed In Build** | `0.1.0` Build `#6` |
| **Last Updated** | `2026-12-15 15:02 (local)` |

- **Reported Issue:** User reported: *"it's a too simple game — make the platforms much more complex stages, ok?"*
- **Root Cause / Triage:** Stages 1 and 2 had only 5–6 platforms and 5 stars with no interactive obstacles or switch gates.
- **Implementation & Fix:**
  - Expanded `STAGE_DEFINITIONS` in `src/levels.ts` to 3 longer, multi-mechanic stages (10–12 platforms and 8–12 stars each).
  - Added patrolling bouncy bumper obstacles (`BumperObstacle`), sinking/tipping clouds (`isSinking`), high/low branching paths, and a Rainbow Gate + Floor Switch (`gateActive`, `checkSwitchTrigger`) in Stage 3 (`שלב 3: ממלכת הקשת` / `Stage 3: Rainbow Kingdom`).
  - Wired Stage 3 (`7` key), bumper bounce physics (`resolveBumperObstacles`), sinking cloud mechanics, and gate collision/opening into `src/main.ts`, `src/i18n.ts`, `index.html`, and `help.html`.
- **Validation:** Verified with `npm run docs:html` and `npm run build` (`legal:build` + `tsc --noEmit` + `vite build` + `legal:dist`).

---

## CH-0007: Add Hebrew / English Language Selector (UI & Voice) [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0007` |
| **Status** | `Closed` |
| **Severity** | `Medium` |
| **Component** | `hud` |
| **Opened At** | `2026-12-15 14:56 (local)` |
| **Opened In Version** | `0.1.0` (Build `#4`) |
| **Opened Git SHA** | `97eed6a` (`main`) |
| **Closed At** | `2026-12-15 14:59 (local)` |
| **Closed In Build** | `0.1.0` Build `#5` |
| **Last Updated** | `2026-12-15 14:59 (local)` |

- **Reported Issue:** User requested a language selection option between Hebrew and English (*"make selection Hebrew or English"*).
- **Root Cause / Triage:** All UI labels, character/stage/profile names, help modal, and speech synthesis were hardcoded to Hebrew (`he-IL`).
- **Implementation & Fix:**
  - Created `src/i18n.ts` with full Hebrew (`he`, RTL) and English (`en`, LTR) strings for HUD, characters, stages, profiles, neighbor greetings, and help modal.
  - Persisted `language` (`"he" | "en"`) in `src/storage.ts` and updated `src/audio.ts` to speak in `he-IL` or `en-US`.
  - Added `🌐` language toggle button (`G` key) to `index.html`, `help.html`, and `src/main.ts` (`applyLanguage`).
- **Validation:** Verified with `npm run docs:html` and `npm run build` (`legal:build` + `tsc --noEmit` + `vite build` + `legal:dist`).

---

## CH-0006: Increase 3D Figure Size & Camera Framing for Better Visibility [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0006` |
| **Status** | `Closed` |
| **Severity** | `Medium` |
| **Component** | `player` |
| **Opened At** | `2026-12-15 14:56 (local)` |
| **Opened In Version** | `0.1.0` (Build `#3`) |
| **Opened Git SHA** | `6e17979` (`main`) |
| **Closed At** | `2026-12-15 14:58 (local)` |
| **Closed In Build** | `0.1.0` Build `#4` |
| **Last Updated** | `2026-12-15 14:58 (local)` |

- **Reported Issue:** User reported: *"make the figures much larger, they are still small."*
- **Root Cause / Triage:** Player rig (`radius = 0.55`), companion/neighbor rigs, and camera distance (`z = +12.5`) made the 3D characters appear too small on screen.
- **Implementation & Fix:**
  - Scaled `PlayerCharacter` in `src/player.ts` (`radius = 0.85`, `baseScale = 1.62` preserved across squash/stretch and idle breathing).
  - Scaled `LivingWorldCompanions` in `src/companions.ts` (companion bird `1.5x`, platform neighbors `1.65x`) and adjusted neighbor Y offsets in `src/main.ts`.
  - Moved `GameScene.updateCamera` closer in `src/scene.ts` (`z = +10.2`, `y = +4.0`).
- **Validation:** Verified with `npm run docs:html` and `npm run build` (`legal:build` + `tsc --noEmit` + `vite build` + `legal:dist`).

---

## CH-0005: Replace Identical Ball Figures with Real Distinct Articulated 3D Characters & Animals [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0005` |
| **Status** | `Closed` |
| **Severity** | `High` |
| **Component** | `player` |
| **Opened At** | `2026-12-15 14:54 (local)` |
| **Opened In Version** | `0.1.0` (Build `#2`) |
| **Opened Git SHA** | `b3cc5d7` (`main`) |
| **Closed At** | `2026-12-15 14:57 (local)` |
| **Closed In Build** | `0.1.0` Build `#3` |
| **Last Updated** | `2026-12-15 14:57 (local)` |

- **Reported Issue:** User reported: *"the animated figures look awfull, all the same — I want real figures!"* All 4 playable characters and platform neighbors were sharing the same plain sphere body with minor crest/color swaps.
- **Root Cause / Triage:** `PlayerCharacter` in `src/player.ts` used a single `SphereGeometry` body and capsule ears for all 4 presets, and `LivingWorldCompanions` in `src/companions.ts` used a single sphere+ear template for all neighbors.
- **Implementation & Fix:**
  - Replaced the single sphere body in `src/player.ts` with 4 distinct articulated 3D character rigs (`buildBunnyRig`, `buildCloudSpiritRig`, `buildMintDinoRig`, `buildStarFairyBearRig`), each with torso, head, face, arms, legs, boots, and species-specific animated features (bunny ears & cotton tail, cloud puffs & rotating sun-ray halo, dino snout/spikes/wagging tail/leaves, fairy-bear ears/star gem/fluttering wings), plus directional facing yaw and walk/jump limb animation.
  - Upgraded `src/companions.ts` with a sculpted bird-sprite following companion (head, beak, tail, flapping wings) and 4 distinct neighbor species (`bunny`, `owl`, `frog`, `bear`) with waving arms, wired in `src/main.ts`.
- **Validation:** Verified with `npm run docs:html` and `npm run build` (`legal:build` + `tsc --noEmit` + `vite build` + `legal:dist`).

---

## CH-0004: Living World Companions, Local Save Profiles, and Lifecycle Sub-Stepping [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0004` |
| **Status** | `Closed` |
| **Severity** | `Medium` |
| **Component** | `player` |
| **Opened At** | `2026-12-15 13:28 (local)` |
| **Opened In Version** | `0.1.0` (Build `#1`) |
| **Opened Git SHA** | `5c004d3` (`main`) |
| **Closed At** | `2026-12-15 13:33 (local)` |
| **Closed In Build** | `0.1.0` Build `#1` (`5c004d3`) |
| **Last Updated** | `2026-12-15 13:33 (local)` |

- **Reported Issue:** Add skills and developments from `docs/Friendly Companions.md` and master blueprint (`living-world-companions`, `local-save-profiles`, `progression-layers-difficulty`, `game-architecture-lifecycle`, `camera-parent-safety`, plus `src/companions.ts`, `src/storage.ts`, `src/lifecycle.ts`).
- **Implementation & Fix:**
  - Added 5 skills in `skills/` and `.agents/skills/`: `living-world-companions`, `local-save-profiles`, `progression-layers-difficulty`, `game-architecture-lifecycle`, and `camera-parent-safety`.
  - Implemented `src/companions.ts` (`LivingWorldCompanions`), `src/storage.ts` (`SaveProfileManager`), and `src/lifecycle.ts` (`GameLifecycleController`, `attachWebGlContextGuard`).
  - Wired into `index.html`, `help.html`, and `src/main.ts` with 4 local profiles (`P` key + HUD buttons), 1–3 star grading, idle star-hint companion, platform neighbor greetings with 3.5s speech cooldown, and `1/120`s fixed-step physics.
- **Validation:** Verified with `npm run docs:html` and `npm run build` (`legal:build` + `tsc --noEmit` + `vite build` + `legal:dist`).

---

## CH-0003: Advanced Kids 3D Game Skills & Runtime Polish [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0003` |
| **Status** | `Closed` |
| **Severity** | `Medium` |
| **Component** | `levels` |
| **Opened At** | `2026-12-15 13:15 (local)` |
| **Opened In Version** | `0.1.0` (Build `#1`) |
| **Opened Git SHA** | `652be25` (`main`) |
| **Closed At** | `2026-12-15 13:20 (local)` |
| **Closed In Build** | `0.1.0` Build `#1` (`652be25`) |
| **Last Updated** | `2026-12-15 13:20 (local)` |

- **Reported Issue:** Add advanced relevant kids 3D game skills (`docs/advanced_kids_3d_game_skills_bundle_antigravity.md` + browser QA smoke + reward FX) and apply their runtime polish to Cloud Hopper.
- **Implementation & Fix:**
  - Added 7 skills under `.agents/skills/` (and 5 under `skills/`): `threejs-visual-polish`, `kids-accessibility-safety`, `web-audio-hebrew-tts`, `threejs-performance-budget`, `procedural-level-director`, `browser-game-qa-playwright-smoke`, and `kids-reward-and-celebration-fx`.
  - Applied procedural `CanvasTexture` platform stripes & radial drop-shadow blob (`src/levels.ts`), `THREE.InstancedMesh` drifting background clouds (`src/levels.ts`), pentatonic star chimes + `"interrupted"` AudioContext recovery + 600ms debounced Hebrew TTS (`src/audio.ts`), adaptive FPS `pixelRatio` guard (`src/scene.ts`), and `PointerEvent.pointerId` multi-touch + `contextmenu` prevention (`src/main.ts`).
- **Validation:** Verified with `npm run docs:html` and `npm run build` (`legal:build` + `tsc --noEmit` + `vite build` + `legal:dist`).

---

## CH-0002: Keyboard-First Controls, Fullscreen (F), Graphical Help (HTML), and Colourful README.html [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0002` |
| **Status** | `Closed` |
| **Severity** | `High` |
| **Component** | `hud` |
| **Opened At** | `2026-12-15 13:14 (local)` |
| **Opened In Version** | `0.1.0` (Build `#1`) |
| **Opened Git SHA** | `c23958d` (`main`) |
| **Closed At** | `2026-12-15 13:17 (local)` |
| **Closed In Build** | `0.1.0` Build `#1` (`c23958d`) |
| **Last Updated** | `2026-12-15 13:17 (local)` |

- **Reported Issue:** Kids cannot reliably control a mouse, so all game management must work 100% by keyboard (mouse/touch as separate optional handling). Add Fullscreen key (`F`), a graphical Help section in `index.html` + standalone `help.html`, a skill to always keep `README.md` updated and generate a colourful `README.html`.
- **Implementation & Fix:**
  - Added skills `.agents/skills/keyboard-first-kids-controls/SKILL.md`, `.agents/skills/fullscreen-and-graphical-help/SKILL.md`, and `.agents/skills/readme-and-html-docs/SKILL.md`, and updated `.agents/rules/cloudhopper-guardrails.md` and `pre-commit-docs-refresh/SKILL.md`.
  - Updated `index.html` and `src/main.ts` with full keyboard management (`1`–`4` characters, `C` cycle, `5`–`6`/`L` stages, `R` restart, `M` mute, `V` Hebrew voice, `F` fullscreen, `H`/`?`/`F1` graphical Help modal, `Escape` close) and keycap badges.
  - Added standalone `help.html` (copied to `dist/help.html`) and `scripts/export-readme-html.mjs` (`npm run docs:html`) to generate colourful `README.html`.
- **Validation:** Verified with `npm run docs:html` and `npm run build` (`legal:build` + `tsc --noEmit` + `vite build` + `legal:dist`).

---

## CH-0001: Initial Cloud Hopper 3D Game, Legal Bundle, Skills & CI Setup [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0001` |
| **Status** | `Closed` |
| **Severity** | `Medium` |
| **Component** | `build` |
| **Opened At** | `2026-12-15 13:11 (local)` |
| **Opened In Version** | `0.1.0` (Build `#1`) |
| **Opened Git SHA** | `initial` (`main`) |
| **Closed At** | `2026-12-15 13:18 (local)` |
| **Closed In Build** | `0.1.0` Build `#1` |
| **Last Updated** | `2026-12-15 13:18 (local)` |

- **Reported Issue:** Scaffold Cloud Hopper (`קופצני העננים`) from `docs/cloud_hopper_complete_project_blueprint_codebase_antigravity_handoff.md` with version/build metadata, replicated SimPanel legal & skills, ticket reporting skill, and GitHub backup/CI build workflow.
- **Implementation & Fix:** Created Vite + TypeScript + Three.js project (`index.html`, `src/audio.ts`, `src/scene.ts`, `src/player.ts`, `src/levels.ts`, `src/version.ts`, `src/main.ts`), legal pipeline (`legal/*`, `scripts/generate-*.mjs`, `scripts/legal-*.mjs`), skills (`skills/*`, `.agents/skills/*`, `.agents/rules/*`), and `.github/workflows/ci-build.yml`.
- **Validation:** Verified with `npm run legal:build`, `npx tsc --noEmit`, and `npm run build` (`dist/` under 10 MB).
