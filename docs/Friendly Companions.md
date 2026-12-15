Response: Adding friendly, living creatures and companions throughout the world is one of the best ways to make a 3D platformer feel warm, alive, and emotionally engaging for a 5-year-old. Instead of feeling like they are jumping alone across empty floating blocks, the child feels like they are exploring a cheerful world full of friendly neighbors and little helpers.
Here is how to design world creatures and companions cleanly in Three.js while keeping the bundle lightweight (< 10 MB), frame-rate smooth (zero per-frame allocations), and deeply multi-sensory in Hebrew (he-IL).
1. Four Types of Friendly Creatures to Include
A. Following Companion Pet (חבר מלווה)
What it is: A tiny flying buddy (like a little glowing firefly, baby cloud-bird, or mini star-sprite) that floats gently beside the player's shoulder.
What it does:
Follows the player with a soft spring-lag (lerp) so it trails gracefully when jumping.
Points or looks toward the nearest uncollected star when the child pauses for more than 4 seconds (a gentle, wordless hint!).
Does a happy loop-the-loop whenever the child collects a star or reaches the goal.
B. Platform Neighbors / Cheerleaders (חברים מעודדים על האיים)
What they are: Cute stationary creatures sitting near the edges of platforms (e.g., a sleepy bunny, a waving turtle, a tiny frog, or a little owl).
What they do:
Idle life: Blink, breathe, wiggle ears, or look toward the player as the child approaches within a 4.5m radius.
High-five / Wave reaction: When the child lands on their platform or hops near them, they jump for joy, wave, emit a small heart/sparkle burst, and trigger a friendly short Hebrew greeting ("שלום!", "קפיצה מעולה!", "איזה יופי!").
C. Interactive Helper Creatures (יצורים עוזרים)
What they are: Friendly creatures that double as playful platforming mechanics:
Bouncy Jelly-Frog / Puff-Whale: Replaces or enhances spring pads—squashes down when the child lands on its back and launches them high with a cheerful "הופ-לה!" sound.
Friendly Sky-Bird / Cloud-Turtle: Gently patrols back and forth, giving the child a ride across gaps while flapping its wings rhythmically.
D. Ambient Background Life (חיים ברקע)
What it is: Distant flocks of tiny origami/cloud birds, floating butterflies around flower platforms, or swimming sky-fish far in the background.
Why it matters: Creates depth and wonder without distracting from the foreground platform edges, using a single THREE.InstancedMesh (only 1 draw call for dozens of butterflies/birds).
2. Design Guardrails for Age 5 (No Stress or Scares)
Zero Enemies / Zero Damage: Every single creature in the world is friendly, round, bright, and safe to touch. Touching any creature either triggers a happy dance, a gentle bounce, or a cheerful Hebrew greeting.
Speech Cooldowns: Creatures must share a speech cooldown (e.g., at least 3.5 seconds between spoken Hebrew greetings) so overlapping creature interactions never flood speechSynthesis.
Zero Per-Frame Allocations: All creature animations (wing flaps, ear wiggles, companion follow offsets, and ambient butterfly orbits) use pre-allocated THREE.Vector3 scratch objects and shared BufferGeometry / Material instances.
3. New Skill File: skills/living-world-companions/SKILL.md
Save this file in your project's skills/ directory so Antigravity follows these rules whenever adding creatures or companions:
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


4. Ready-to-Use Module: src/companions.ts
You can drop this module directly into src/ and call companions.update(dt, elapsed, player.position, ...) inside src/main.ts:
import * as THREE from "three";

export interface PlatformNeighbor {
  group: THREE.Group;
  bodyMesh: THREE.Mesh;
  leftEar: THREE.Mesh;
  rightEar: THREE.Mesh;
  basePosition: THREE.Vector3;
  greeted: boolean;
  hopTimer: number;
  hebrewGreeting: string;
}

export class LivingWorldCompanions {
  public readonly group = new THREE.Group();

  // Following companion sprite
  public readonly companionGroup = new THREE.Group();
  private readonly companionBody: THREE.Mesh;
  private readonly companionLeftWing: THREE.Mesh;
  private readonly companionRightWing: THREE.Mesh;
  private readonly companionTarget = new THREE.Vector3();
  private companionCheerTimer = 0;

  // Platform neighbors
  private readonly neighbors: PlatformNeighbor[] = [];

  // Shared GPU resources
  private readonly geometries: THREE.BufferGeometry[] = [];
  private readonly materials: THREE.Material[] = [];

  constructor() {
    this.buildFollowingCompanion();
    this.group.add(this.companionGroup);
  }

  private buildFollowingCompanion(): void {
    const bodyGeo = new THREE.SphereGeometry(0.24, 20, 16);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xffe66d,
      emissive: 0xffb703,
      emissiveIntensity: 0.45,
      roughness: 0.25,
    });
    const wingGeo = new THREE.SphereGeometry(0.14, 12, 10);
    const wingMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xdbeeff,
      emissiveIntensity: 0.3,
      roughness: 0.3,
    });
    const eyeGeo = new THREE.SphereGeometry(0.045, 10, 10);
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1b2a4a });

    this.geometries.push(bodyGeo, wingGeo, eyeGeo);
    this.materials.push(bodyMat, wingMat, eyeMat);

    this.companionBody = new THREE.Mesh(bodyGeo, bodyMat);
    this.companionBody.castShadow = true;
    this.companionGroup.add(this.companionBody);

    this.companionLeftWing = new THREE.Mesh(wingGeo, wingMat);
    this.companionLeftWing.scale.set(0.5, 0.25, 1.35);
    this.companionLeftWing.position.set(-0.04, 0.08, 0.24);

    this.companionRightWing = new THREE.Mesh(wingGeo, wingMat);
    this.companionRightWing.scale.set(0.5, 0.25, 1.35);
    this.companionRightWing.position.set(-0.04, 0.08, -0.24);

    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(0.18, 0.05, 0.1);
    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.18, 0.05, -0.1);

    this.companionBody.add(this.companionLeftWing, this.companionRightWing, leftEye, rightEye);
  }

  public addNeighbor(position: THREE.Vector3, colorHex: number, hebrewGreeting: string): void {
    const neighborGroup = new THREE.Group();
    neighborGroup.position.copy(position);

    const bodyGeo = new THREE.SphereGeometry(0.42, 22, 18);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: colorHex,
      roughness: 0.38,
    });
    const earGeo = new THREE.CapsuleGeometry(0.075, 0.26, 6, 10);
    const eyeGeo = new THREE.SphereGeometry(0.075, 12, 12);
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1b2a4a });

    this.geometries.push(bodyGeo, earGeo, eyeGeo);
    this.materials.push(bodyMat, eyeMat);

    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    neighborGroup.add(bodyMesh);

    const leftEar = new THREE.Mesh(earGeo, bodyMat);
    leftEar.position.set(0, 0.44, 0.14);
    leftEar.rotation.x = 0.2;

    const rightEar = new THREE.Mesh(earGeo, bodyMat);
    rightEar.position.set(0, 0.44, -0.14);
    rightEar.rotation.x = -0.2;

    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.34, 0.1, 0.15);
    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(-0.34, 0.1, -0.15);

    bodyMesh.add(leftEar, rightEar, leftEye, rightEye);
    this.group.add(neighborGroup);

    this.neighbors.push({
      group: neighborGroup,
      bodyMesh,
      leftEar,
      rightEar,
      basePosition: position.clone(),
      greeted: false,
      hopTimer: 0,
      hebrewGreeting,
    });
  }

  public clearNeighbors(): void {
    for (const n of this.neighbors) {
      this.group.remove(n.group);
    }
    this.neighbors.length = 0;
  }

  public triggerCompanionCheer(): void {
    this.companionCheerTimer = 0.85;
  }

  public resetCompanionAt(playerPos: THREE.Vector3): void {
    this.companionGroup.position.set(playerPos.x - 0.95, playerPos.y + 0.85, playerPos.z - 0.35);
    for (const n of this.neighbors) {
      n.greeted = false;
      n.hopTimer = 0;
      n.group.position.copy(n.basePosition);
    }
  }

  public update(
    dt: number,
    elapsedSec: number,
    playerPos: THREE.Vector3,
    hintTargetPos: THREE.Vector3 | null,
    onNeighborGreet: (pos: THREE.Vector3, greeting: string) => void
  ): void {
    // 1. Update following companion
    if (hintTargetPos) {
      this.companionTarget.set(
        THREE.MathUtils.lerp(playerPos.x, hintTargetPos.x, 0.45),
        THREE.MathUtils.lerp(playerPos.y + 0.9, hintTargetPos.y + 0.6, 0.45) + Math.sin(elapsedSec * 5) * 0.15,
        playerPos.z - 0.3
      );
    } else {
      this.companionTarget.set(
        playerPos.x - 0.95,
        playerPos.y + 0.85 + Math.sin(elapsedSec * 4.5) * 0.16,
        playerPos.z - 0.35
      );
    }

    const followLerp = 1 - Math.exp(-5.5 * dt);
    this.companionGroup.position.lerp(this.companionTarget, followLerp);

    const wingFlap = Math.sin(elapsedSec * 18) * 0.55;
    this.companionLeftWing.rotation.x = 0.35 + wingFlap;
    this.companionRightWing.rotation.x = -0.35 - wingFlap;

    if (this.companionCheerTimer > 0) {
      this.companionCheerTimer = Math.max(0, this.companionCheerTimer - dt);
      this.companionBody.rotation.y += 12 * dt;
      this.companionBody.scale.setScalar(1.22);
    } else {
      this.companionBody.rotation.y *= Math.exp(-8 * dt);
      this.companionBody.scale.setScalar(1);
    }

    // 2. Update platform neighbors
    for (const neighbor of this.neighbors) {
      const dist = playerPos.distanceTo(neighbor.group.position);

      // Gentle ear wiggle and look-at player when nearby
      neighbor.leftEar.rotation.z = Math.sin(elapsedSec * 3.5 + neighbor.basePosition.x) * 0.14;
      neighbor.rightEar.rotation.z = -Math.sin(elapsedSec * 3.5 + neighbor.basePosition.x) * 0.14;

      if (dist < 4.5) {
        neighbor.bodyMesh.rotation.y = playerPos.x >= neighbor.group.position.x ? Math.PI : 0;
      }

      if (!neighbor.greeted && dist < 2.4) {
        neighbor.greeted = true;
        neighbor.hopTimer = 0.75;
        onNeighborGreet(neighbor.group.position, neighbor.hebrewGreeting);
      }

      if (neighbor.hopTimer > 0) {
        neighbor.hopTimer = Math.max(0, neighbor.hopTimer - dt);
        const hopPhase = (0.75 - neighbor.hopTimer) / 0.75;
        neighbor.group.position.y = neighbor.basePosition.y + Math.sin(hopPhase * Math.PI * 2) * 0.38;
      } else {
        neighbor.group.position.y = neighbor.basePosition.y;
      }
    }
  }

  public dispose(): void {
    for (const geo of this.geometries) {
      geo.dispose();
    }
    for (const mat of this.materials) {
      mat.dispose();
    }
  }
}


Antigravity Prompt to Integrate Living World Companions
If you want Antigravity to wire this straight into your project, copy and paste this prompt into Antigravity:
Add living, friendly world creatures and a following companion to our Three.js kids platformer (age 5):
1. Save `skills/living-world-companions/SKILL.md` with rules for friendly-only creatures, following companions that hint toward uncollected stars when idle, reactive platform neighbors, instanced ambient wildlife, zero per-frame allocations, and a 3.5s Hebrew speech cooldown.
2. Create `src/companions.ts` implementing `LivingWorldCompanions` (a flying golden sprite companion that trails the player, cheers on star pickups, and gently drifts toward the nearest uncollected star if the player stands still for >4 seconds, plus cute platform neighbors that wave, hop, emit sparkle bursts, and say short encouraging Hebrew greetings like "שלום חבר!" or "קפיצה נהדרת!").
3. Wire `LivingWorldCompanions` into `src/main.ts` across Stage 1 and Stage 2, ensuring clean disposal on unload and respecting the mute and Hebrew voice toggles.



User prompt: warp it in md doc
Response: I will now generate a downloadable Markdown document () containing the living-world-companions skill file, src/companions.ts, and the Antigravity integration prompt.
living_world_companions_blueprint.md
I have created living_world_companions_blueprint.md with the living-world-companions skill specification, the complete src/companions.ts module, and an Antigravity integration prompt. You can download it directly from the document editor on the right.
