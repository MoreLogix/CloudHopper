---
name: living-world-companions
description: Friendly following companions, reactive platform neighbors, helper creatures, and instanced ambient wildlife for age-5 3D platformers.
---

# Living World & Companions Skill (Age 5)

## Friendly-Only Creature Rule
- Never include hostile enemies, hazards, or creatures that hurt or knock back the player. Every creature must be welcoming, expressive, and safe to touch.

## Creature Archetypes & Behaviors
1. **Following Companion:** Smoothly trails behind and slightly above the player using frame-rate-independent exponential damping. If the player stands still for >4 seconds, the companion gently drifts toward the nearest uncollected star as a non-verbal hint.
2. **Platform Neighbors:** Stationary expressive creatures on islands that turn their head/body toward the player within proximity (`< 4.5` units) and trigger a joyful hop, heart/star particle burst, and short Hebrew greeting (`he-IL`) on first greeting.
3. **Helper Creatures:** Organic replacements for mechanical pads (e.g., bouncy frog/whale or ferrying sky-turtle) with clear squash-and-stretch anticipation and rebound.
4. **Ambient Wildlife:** Use `THREE.InstancedMesh` for distant butterflies or sky-birds to add background life in a single draw call.

## Performance & Audio Hygiene
- Pre-allocate all creature geometries, materials, and scratch `THREE.Vector3` instances during stage load; never allocate inside `update(dt)`.
- Enforce a global speech cooldown (`>= 3.5s`) on creature greetings so `window.speechSynthesis` never queues overlapping phrases.
