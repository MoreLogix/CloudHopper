---
name: progression-layers-difficulty
description: Star economy, positive 3-star stage grading, Z-layer transitions, and gentle adaptive difficulty for 5-year-old players.
---

# Progression, Depth Layers & Gentle Difficulty Skill

## Points & Positive Stage Grading
- Award 1 to 3 stars per stage using positive-only criteria (1 star for reaching the goal, 2 stars for 50%+ collectibles, 3 stars for 100% collectibles) with celebratory Hebrew audio (`he-IL`) and particle bursts.
- Let cumulative stars unlock fun cosmetic hats, trails, or characters automatically without complex store menus.

## Moving Between Depth Layers & Worlds
- When transitioning between foreground (`z = 0`) and background (`z = -4.5`) layers, use dedicated visual portals/bridges that smoothly interpolate both `player.position.z` and camera offset while locking Z-collisions cleanly to the active layer.
- Provide an interactive visual stage map showing completed islands, earned stars, and the next unlocked island.

## Gradual & Adaptive Difficulty
- Increase challenge across stages using predictable pacing (wider static clouds -> single spring pads -> gentle moving clouds -> multi-layer paths) while keeping all mandatory jumps within 70% of max jump reachability.
- Track consecutive falls on the same segment; after 2 falls in one area, activate a friendly visual helper (such as a wider cloud or gentle bounce pad) paired with an encouraging Hebrew voice prompt.
