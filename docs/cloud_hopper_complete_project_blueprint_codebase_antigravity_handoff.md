# Cloud Hopper (`קופצני העננים`) — Complete Project Blueprint & Codebase

## 1. Project Overview & Goals
* **Target Audience:** 5-year-old children (age-appropriate, forgiving platformer UX).
* **Core Tech Stack:** **Vite**, **TypeScript** (`vanilla-ts`), and **Three.js** (`three`) only (no heavy game engines or external `.glb` dependencies required).
* **Visual & Performance Standards:**
  * **Excellent Animation:** Expressive squash-and-stretch physics, velocity-responsive ear/fin flap, idle breathing, spring bounce reactions, goal celebration choreography, and pooled particle bursts.
  * **Hi-Res Graphics:** High-DPI rendering (`devicePixelRatio` up to `2`), `ACESFilmicToneMapping`, `SRGBColorSpace`, `2048x2048` soft shadow maps, hemisphere + directional lighting, and high-segment smooth silhouettes.
  * **Lightweight Bundle:** Production `npm run build` output (`dist/`) stays well under **10 MB**.
  * **Zero Per-Frame Allocations:** All `THREE.Geometry`, `THREE.Material`, `THREE.Texture`, and `THREE.Vector3` instances are pre-allocated or pooled outside `requestAnimationFrame`.
* **Multi-Sensory & Hebrew (`he-IL`) Support:**
  * Full Hebrew RTL HUD (`index.html`), 4 selectable characters (`בחירת דמויות`), and 2 selectable stages (`בחירת שלבים`).
  * Synthesized **Web Audio API** sound effects (jump, spring bounce, star pickup, safe respawn, celebration fanfare) paired with **Hebrew voice feedback** (`speechSynthesis` with `he-IL` and safe fallback), plus independent mute and Hebrew voice toggles.

---

## 2. Terminal Setup & Verification Commands

Run these commands in your project workspace terminal:

```bash
# 1. Initialize Vite + TypeScript project
npm create vite@latest cloud-hopper -- --template vanilla-ts
cd cloud-hopper

# 2. Install dependencies
npm install
npm install three
npm install -D @types/three

# 3. Start local dev server
npm run dev

# 4. Type-check and build lightweight production bundle (dist/)
npx tsc --noEmit
npm run build
```

---

## 3. Antigravity Master Handoff Prompt

Paste this prompt into Antigravity alongside this document to scaffold or verify the entire repository automatically:

```text
Set up and verify the complete "Cloud Hopper" (קופצני העננים) 3D browser platformer for 5-year-old children using Vite, TypeScript, and Three.js based on the files in this specification.

Requirements:
1. Create the skill files under `skills/threejs-kids-platformer/SKILL.md` and `skills/child-ux-qa/SKILL.md`.
2. Write `index.html`, `src/audio.ts`, `src/scene.ts`, `src/player.ts`, `src/levels.ts`, and `src/main.ts` exactly as specified, preserving:
   - Excellent animation and hi-res graphics (ACESFilmicToneMapping, SRGBColorSpace, 2048x2048 PCFSoftShadowMap, high-DPI pixel ratio scaling, squash-and-stretch, and pooled particle bursts).
   - Multi-sensory Hebrew (he-IL) UI, Hebrew spoken voice feedback (SpeechSynthesis he-IL with graceful fallback), Web Audio API sound effects, and reliable mute/voice toggles.
   - 4 selectable characters (קופצני, ענן שמש, נבט מנטה, תות כוכב) and 2 selectable stages (שלב 1, שלב 2) with moving cloud platforms and safe instant respawn (no punitive Game Over screen).
   - Zero per-frame geometry, material, texture, or vector allocations inside `requestAnimationFrame`.
3. Run `npx tsc --noEmit` and `npm run build`, and confirm the production `dist/` bundle builds cleanly and stays under 10 MB.
```

---

## 4. Agent Skill Files

### `skills/threejs-kids-platformer/SKILL.md`
```markdown
---
name: threejs-kids-platformer
description: Architecture, animation quality, hi-res graphics, performance, and multi-sensory standards for building lightweight 3D browser platformers for 5-year-old children using Vite, TypeScript, and Three.js.
---

# Three.js Kids Platformer Skill

## Tech Stack & Build Constraints
- Use **Vite**, **TypeScript** (`vanilla-ts`), and **Three.js** (`three`) as the core 3D engine. Avoid heavy game engines or bloated dependencies.
- Deliver **excellent animation** and **hi-res graphics** while keeping the production build (`npm run build` -> `dist/`) fast to load in a browser (target under 10 MB).
- Keep code modular across `src/scene.ts`, `src/player.ts`, `src/levels.ts`, `src/audio.ts`, and `src/main.ts`.

## Excellent Animation & Hi-Res Graphics Standards
- **Excellent Animation:** Craft expressive, fluid motion—smooth squash-and-stretch, anticipation/follow-through on jumps and landings, spring bounce reactions, star-pickup pops, goal celebration choreography, and pooled particle bursts—driven by clamped `delta` time.
- **Hi-Res Graphics:** Configure high-DPI renderer scaling (`renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))`), `ACESFilmicToneMapping`, `SRGBColorSpace`, crisp `2048x2048` shadow maps, balanced lighting, and smooth mesh segments.
- **Zero Per-Frame Allocations:** Never allocate new `THREE.Geometry`, `THREE.Material`, `THREE.Texture`, or `THREE.Vector3` instances inside `requestAnimationFrame`; reuse pre-allocated objects and pools.
- **Responsive Controls & Cleanup:** Implement `coyoteTime` and `jumpBuffer`, support keyboard and pointer/touch inputs, and dispose geometries, materials, textures, and renderers cleanly.

## Multi-Sensory & Hebrew Audio Rules
- Combine visual animation and hi-res cues with Web Audio API sound effects and Hebrew UI/speech cues (`he-IL` via `window.speechSynthesis` with safe fallback).
- Include clear, child-safe mute and Hebrew voice toggles in the corner and avoid external links or popups.
```

### `skills/child-ux-qa/SKILL.md`
```markdown
---
name: child-ux-qa
description: UX design guardrails and QA checklist for 5-year-old players in browser 3D games with excellent animation and hi-res graphics.
---

# Child UX & QA Skill (Age 5)

## Design Guardrails
- **Excellent animation & hi-res clarity:** Pair high-resolution, vibrant visuals and expressive animations with immediate feedback so a 5-year-old child clearly reads movement, bounce, collectible stars, and goal celebration.
- **Forgiving gameplay:** No punitive "Game Over" screens. Falling off a platform smoothly returns the character to the last safe platform with a playful animation.
- **Simple controls & clear landmarks:** High-contrast colors, clear platform edges, and an obvious goal landmark.
- **Multi-sensory clarity:** Combine visual cues with gentle Web Audio tones and concise Hebrew prompts/audio (`he-IL`).

## QA Checklist
- [ ] TypeScript compiles cleanly (`npx tsc --noEmit`) and production bundle builds (`npm run build`, target under 10 MB).
- [ ] Animations (hop, landing squash-and-stretch, spring bounce, particles, goal celebration) stay smooth across display refresh rates.
- [ ] Hi-res rendering (`devicePixelRatio` scaling, crisp lighting/materials) looks sharp without hurting frame rate.
- [ ] Moving cloud platforms carry the character smoothly without jitter or edge clipping.
- [ ] Character selector (`בחירת דמויות`) and stage selector (`בחירת שלבים`) switch cleanly with Hebrew voice feedback.
- [ ] Rapid key presses, multi-key mash, and repeated pointer/touch taps do not break player state or physics.
- [ ] Respawning and level restarts preserve frame rate without WebGL memory or texture leaks.
- [ ] Mute toggle silences Web Audio effects and Hebrew speech prompts reliably.
```

---

## 5. Complete Application Source Files

### `index.html`
```html
<!doctype html>
<html lang="he" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>קופצני העננים - Cloud Hopper</title>
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        font-family: system-ui, -apple-system, sans-serif;
        background: #7ec8ff;
        user-select: none;
        -webkit-user-select: none;
        touch-action: manipulation;
      }
      #app {
        width: 100%;
        height: 100%;
        position: relative;
      }
      .hud {
        position: fixed;
        top: 14px;
        right: 14px;
        left: 14px;
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        z-index: 10;
        pointer-events: none;
      }
      .hud-card {
        background: rgba(255, 255, 255, 0.92);
        color: #1b2a4a;
        padding: 10px 16px;
        border-radius: 16px;
        font-size: 18px;
        font-weight: 700;
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
      }
      .hud-controls {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        pointer-events: auto;
      }
      .selectors-wrap {
        position: fixed;
        top: 72px;
        right: 14px;
        left: 14px;
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 10px;
        z-index: 10;
        pointer-events: none;
      }
      .selector-group {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        pointer-events: auto;
      }
      .selector-label {
        background: rgba(27, 42, 74, 0.85);
        color: #ffffff;
        padding: 8px 12px;
        border-radius: 14px;
        font-size: 14px;
        font-weight: 700;
      }
      button.char-btn, button.stage-btn {
        border: 3px solid transparent;
        border-radius: 14px;
        padding: 8px 14px;
        font-size: 15px;
        font-weight: 800;
        cursor: pointer;
        background: rgba(255, 255, 255, 0.92);
        color: #1b2a4a;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.12);
      }
      button.char-btn.active, button.stage-btn.active {
        border-color: #1b2a4a;
        background: #ffe66d;
        transform: translateY(-2px);
      }
      button.hud-btn {
        border: none;
        border-radius: 16px;
        padding: 10px 16px;
        font-size: 16px;
        font-weight: 700;
        cursor: pointer;
        background: #ffd166;
        color: #1b2a4a;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.14);
      }
      button.hud-btn:active, button.char-btn:active, button.stage-btn:active {
        transform: scale(0.96);
      }
      .touch-bar {
        position: fixed;
        bottom: 18px;
        left: 18px;
        right: 18px;
        display: flex;
        justify-content: space-between;
        z-index: 10;
        pointer-events: none;
      }
      .touch-group {
        display: flex;
        gap: 12px;
        pointer-events: auto;
      }
      button.touch-btn {
        width: 64px;
        height: 64px;
        border-radius: 20px;
        border: none;
        font-size: 24px;
        font-weight: 800;
        background: rgba(255, 255, 255, 0.88);
        color: #1b2a4a;
        box-shadow: 0 5px 14px rgba(0, 0, 0, 0.16);
        touch-action: none;
      }
      button.touch-btn.jump-btn {
        width: 84px;
        background: #06d6a0;
        color: #0b251e;
      }
    </style>
  </head>
  <body>
    <div id="app">
      <div class="hud">
        <div class="hud-card" id="status-banner">קופצים אל הכוכבים!</div>
        <div class="hud-card" id="star-counter">⭐ 0 / 5</div>
        <div class="hud-controls">
          <button class="hud-btn" id="hebrew-voice-btn" type="button">🔊 עברית</button>
          <button class="hud-btn" id="mute-btn" type="button">🔇 השתקה</button>
        </div>
      </div>
      <div class="selectors-wrap">
        <div class="selector-group" id="character-bar" aria-label="בחירת דמויות">
          <span class="selector-label">בחירת דמויות:</span>
          <button class="char-btn active" data-char="coral-hop" type="button">קופצני</button>
          <button class="char-btn" data-char="sunny-cloud" type="button">ענן שמש</button>
          <button class="char-btn" data-char="mint-sprout" type="button">נבט מנטה</button>
          <button class="char-btn" data-char="star-berry" type="button">תות כוכב</button>
        </div>
        <div class="selector-group" id="stage-bar" aria-label="בחירת שלבים">
          <span class="selector-label">בחירת שלבים:</span>
          <button class="stage-btn active" data-stage="0" type="button">שלב 1</button>
          <button class="stage-btn" data-stage="1" type="button">שלב 2</button>
        </div>
      </div>
      <div class="touch-bar">
        <div class="touch-group">
          <button class="touch-btn" id="btn-left" type="button" aria-label="שמאלה">◀</button>
          <button class="touch-btn" id="btn-right" type="button" aria-label="ימינה">▶</button>
        </div>
        <div class="touch-group">
          <button class="touch-btn jump-btn" id="btn-jump" type="button" aria-label="קפיצה">⬆</button>
        </div>
      </div>
    </div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
```

### `src/audio.ts`
```typescript
export class MultiSensoryAudio {
  private ctx: AudioContext | null = null;
  private muted = false;
  private hebrewSpeechEnabled = true;

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
    if (mute && typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  public setHebrewSpeech(enabled: boolean): void {
    this.hebrewSpeechEnabled = enabled;
    if (!enabled && typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  public isHebrewSpeechEnabled(): boolean {
    return this.hebrewSpeechEnabled;
  }

  public unlock(): void {
    if (this.muted) return;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
  }

  public speakHebrew(phrase: string): void {
    if (this.muted || !this.hebrewSpeechEnabled) return;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(phrase);
      utterance.lang = "he-IL";
      utterance.rate = 0.95;
      utterance.pitch = 1.15;

      const voices = window.speechSynthesis.getVoices();
      const hebrewVoice = voices.find((v) => v.lang.toLowerCase().startsWith("he"));
      if (hebrewVoice) {
        utterance.voice = hebrewVoice;
      }
      window.speechSynthesis.speak(utterance);
    } catch {
      // Fallback gracefully if speech synthesis is unavailable
    }
  }

  public playTone(
    startFreq: number,
    endFreq: number,
    durationSec: number,
    type: OscillatorType = "sine",
    gainPeak = 0.14
  ): void {
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + durationSec);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  public onJump(): void {
    this.playTone(280, 560, 0.16, "sine", 0.14);
  }

  public onBounce(): void {
    this.playTone(220, 780, 0.24, "triangle", 0.18);
  }

  public onStarCollect(count: number, total: number): void {
    this.playTone(523.25, 1046.5, 0.2, "sine", 0.15);
    this.speakHebrew(`כל הכבוד! אספת ${count} מתוך ${total} כוכבים`);
  }

  public onSafeRespawn(): void {
    this.playTone(360, 240, 0.2, "sine", 0.12);
    this.speakHebrew("הופ! חוזרים לענן הבטוח");
  }

  public onGoalReached(): void {
    this.playTone(523.25, 659.25, 0.16, "triangle", 0.16);
    setTimeout(() => this.playTone(659.25, 1046.5, 0.3, "triangle", 0.18), 140);
    this.speakHebrew("יש! הגענו ליעד! כל הכבוד!");
  }
}
```

### `src/scene.ts`
```typescript
import * as THREE from "three";

export class GameScene {
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;
  public readonly renderer: THREE.WebGLRenderer;

  private readonly desiredCamPos = new THREE.Vector3();
  private readonly targetLookAt = new THREE.Vector3();

  constructor(container: HTMLElement) {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x7ec8ff);
    this.scene.fog = new THREE.FogExp2(0x9ad5ff, 0.012);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    this.camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 180);
    this.camera.position.set(0, 6.5, 13);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(this.renderer.domElement);

    const hemiLight = new THREE.HemisphereLight(0xeef8ff, 0x6999b8, 0.9);
    this.scene.add(hemiLight);

    const ambient = new THREE.AmbientLight(0xffffff, 0.45);
    this.scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xfff6dc, 1.25);
    dirLight.position.set(10, 18, 12);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(2048, 2048);
    dirLight.shadow.camera.near = 1;
    dirLight.shadow.camera.far = 75;
    const d = 32;
    dirLight.shadow.camera.left = -d;
    dirLight.shadow.camera.right = d;
    dirLight.shadow.camera.top = d;
    dirLight.shadow.camera.bottom = -d;
    dirLight.shadow.bias = -0.0005;
    this.scene.add(dirLight);

    window.addEventListener("resize", this.handleResize);
  }

  private handleResize = (): void => {
    const parent = this.renderer.domElement.parentElement;
    const width = parent?.clientWidth || window.innerWidth;
    const height = parent?.clientHeight || window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
  };

  public updateCamera(playerPos: THREE.Vector3, dt: number): void {
    this.desiredCamPos.set(
      playerPos.x + 1.5,
      Math.max(4.5, playerPos.y + 4.8),
      playerPos.z + 12.5
    );
    const lerpFactor = 1 - Math.exp(-6.5 * dt);
    this.camera.position.lerp(this.desiredCamPos, lerpFactor);

    this.targetLookAt.set(playerPos.x + 1.5, playerPos.y + 1.15, playerPos.z);
    this.camera.lookAt(this.targetLookAt);
  }

  public render(): void {
    this.renderer.render(this.scene, this.camera);
  }

  public dispose(): void {
    window.removeEventListener("resize", this.handleResize);
    this.renderer.dispose();
    if (this.renderer.domElement.parentElement) {
      this.renderer.domElement.parentElement.removeChild(this.renderer.domElement);
    }
  }
}
```

### `src/player.ts`
```typescript
import * as THREE from "three";

export type CharacterId = "coral-hop" | "sunny-cloud" | "mint-sprout" | "star-berry";
export type CrestStyle = "cone" | "crown" | "leaf" | "star";

export interface CharacterPreset {
  id: CharacterId;
  hebrewName: string;
  bodyHex: number;
  crestHex: number;
  cheekHex: number;
  crestStyle: CrestStyle;
  maxSpeed: number;
  jumpVelocity: number;
}

export const CHARACTER_PRESETS: Record<CharacterId, CharacterPreset> = {
  "coral-hop": {
    id: "coral-hop",
    hebrewName: "קופצני",
    bodyHex: 0xff6b6b,
    crestHex: 0xffd166,
    cheekHex: 0xff9e9e,
    crestStyle: "cone",
    maxSpeed: 6.2,
    jumpVelocity: 10.4,
  },
  "sunny-cloud": {
    id: "sunny-cloud",
    hebrewName: "ענן שמש",
    bodyHex: 0xfff3b0,
    crestHex: 0xff9f1c,
    cheekHex: 0xffb5a7,
    crestStyle: "crown",
    maxSpeed: 6.4,
    jumpVelocity: 10.7,
  },
  "mint-sprout": {
    id: "mint-sprout",
    hebrewName: "נבט מנטה",
    bodyHex: 0x06d6a0,
    crestHex: 0x118ab2,
    cheekHex: 0x80ed99,
    crestStyle: "leaf",
    maxSpeed: 6.5,
    jumpVelocity: 10.3,
  },
  "star-berry": {
    id: "star-berry",
    hebrewName: "תות כוכב",
    bodyHex: 0xc77dff,
    crestHex: 0xffbe0b,
    cheekHex: 0xff85a1,
    crestStyle: "star",
    maxSpeed: 6.1,
    jumpVelocity: 10.6,
  },
};

export interface PlayerInputState {
  moveX: number;
  jumpPressed: boolean;
}

export class PlayerCharacter {
  public readonly group: THREE.Group;
  private readonly bodyMesh: THREE.Mesh;
  private readonly bodyMaterial: THREE.MeshStandardMaterial;
  private readonly cheekMaterial: THREE.MeshStandardMaterial;
  private readonly crestMaterial: THREE.MeshStandardMaterial;

  private readonly crestMeshes: Record<CrestStyle, THREE.Object3D>;
  private activeCrest: THREE.Object3D;

  private readonly leftEar: THREE.Mesh;
  private readonly rightEar: THREE.Mesh;

  public readonly position: THREE.Vector3;
  public readonly velocity = new THREE.Vector3();
  public readonly radius = 0.55;

  public characterId: CharacterId = "coral-hop";
  public onGround = false;

  private coyoteTimer = 0;
  private jumpBufferTimer = 0;
  private squashTimer = 0;

  private readonly squashScale = new THREE.Vector3(1, 1, 1);
  private readonly idleScale = new THREE.Vector3(1, 1, 1);
  private readonly neutralScale = new THREE.Vector3(1, 1, 1);

  private maxSpeed = CHARACTER_PRESETS["coral-hop"].maxSpeed;
  private jumpVelocity = CHARACTER_PRESETS["coral-hop"].jumpVelocity;
  private readonly gravity = -22;
  private readonly springVelocity = 14.8;
  private readonly coyoteDuration = 0.14;
  private readonly jumpBufferDuration = 0.15;

  private readonly geometries: THREE.BufferGeometry[] = [];
  private readonly materials: THREE.Material[] = [];

  constructor(spawnPoint: THREE.Vector3, initialCharacter: CharacterId = "coral-hop") {
    this.group = new THREE.Group();
    this.position = this.group.position;

    const bodyGeo = new THREE.SphereGeometry(this.radius, 40, 32);
    this.bodyMaterial = new THREE.MeshStandardMaterial({
      color: 0xff6b6b,
      roughness: 0.32,
      metalness: 0.04,
    });
    this.geometries.push(bodyGeo);
    this.materials.push(this.bodyMaterial);

    this.bodyMesh = new THREE.Mesh(bodyGeo, this.bodyMaterial);
    this.bodyMesh.castShadow = true;
    this.bodyMesh.receiveShadow = true;
    this.group.add(this.bodyMesh);

    this.crestMaterial = new THREE.MeshStandardMaterial({
      color: 0xffd166,
      roughness: 0.32,
      emissive: 0x332200,
      emissiveIntensity: 0.15,
    });
    this.materials.push(this.crestMaterial);

    this.crestMeshes = {
      cone: this.buildConeCrest(),
      crown: this.buildCrownCrest(),
      leaf: this.buildLeafCrest(),
      star: this.buildStarCrest(),
    };

    for (const crest of Object.values(this.crestMeshes)) {
      crest.visible = false;
      this.bodyMesh.add(crest);
    }
    this.activeCrest = this.crestMeshes.cone;
    this.activeCrest.visible = true;

    const earGeo = new THREE.CapsuleGeometry(0.09, 0.24, 6, 12);
    this.geometries.push(earGeo);

    this.leftEar = new THREE.Mesh(earGeo, this.bodyMaterial);
    this.leftEar.position.set(0.04, this.radius * 0.68, this.radius * 0.86);
    this.leftEar.rotation.x = 0.55;
    this.leftEar.castShadow = true;

    this.rightEar = new THREE.Mesh(earGeo, this.bodyMaterial);
    this.rightEar.position.set(0.04, this.radius * 0.68, -this.radius * 0.86);
    this.rightEar.rotation.x = -0.55;
    this.rightEar.castShadow = true;

    this.bodyMesh.add(this.leftEar, this.rightEar);

    const eyeGeo = new THREE.SphereGeometry(0.11, 18, 18);
    const eyeMat = new THREE.MeshStandardMaterial({
      color: 0x1b2a4a,
      roughness: 0.18,
    });
    const highlightGeo = new THREE.SphereGeometry(0.04, 12, 12);
    const highlightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.geometries.push(eyeGeo, highlightGeo);
    this.materials.push(eyeMat, highlightMat);

    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(0.25, 0.14, 0.42);
    const leftGlint = new THREE.Mesh(highlightGeo, highlightMat);
    leftGlint.position.set(0.045, 0.045, 0.08);
    leftEye.add(leftGlint);

    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.25, 0.14, -0.42);
    const rightGlint = new THREE.Mesh(highlightGeo, highlightMat);
    rightGlint.position.set(0.045, 0.045, -0.08);
    rightEye.add(rightGlint);

    const cheekGeo = new THREE.SphereGeometry(0.085, 14, 14);
    this.cheekMaterial = new THREE.MeshStandardMaterial({
      color: 0xff9e9e,
      roughness: 0.5,
    });
    this.geometries.push(cheekGeo);
    this.materials.push(this.cheekMaterial);

    const leftCheek = new THREE.Mesh(cheekGeo, this.cheekMaterial);
    leftCheek.scale.set(0.55, 0.75, 1.15);
    leftCheek.position.set(0.28, -0.04, 0.46);

    const rightCheek = new THREE.Mesh(cheekGeo, this.cheekMaterial);
    rightCheek.scale.set(0.55, 0.75, 1.15);
    rightCheek.position.set(0.28, -0.04, -0.46);

    this.bodyMesh.add(leftEye, rightEye, leftCheek, rightCheek);

    this.setCharacter(initialCharacter);
    this.respawnAt(spawnPoint);
  }

  private buildConeCrest(): THREE.Object3D {
    const geo = new THREE.ConeGeometry(0.21, 0.38, 24);
    this.geometries.push(geo);
    const mesh = new THREE.Mesh(geo, this.crestMaterial);
    mesh.position.set(0, this.radius + 0.12, 0);
    mesh.castShadow = true;
    return mesh;
  }

  private buildCrownCrest(): THREE.Object3D {
    const group = new THREE.Group();
    group.position.set(0, this.radius + 0.08, 0);

    const baseGeo = new THREE.CylinderGeometry(0.22, 0.25, 0.14, 24);
    const spikeGeo = new THREE.ConeGeometry(0.07, 0.22, 12);
    this.geometries.push(baseGeo, spikeGeo);

    const baseMesh = new THREE.Mesh(baseGeo, this.crestMaterial);
    baseMesh.castShadow = true;
    group.add(baseMesh);

    const offsets: [number, number][] = [
      [0.14, 0.14],
      [0.14, -0.14],
      [-0.14, 0.14],
      [-0.14, -0.14],
    ];
    for (const [ox, oz] of offsets) {
      const spike = new THREE.Mesh(spikeGeo, this.crestMaterial);
      spike.position.set(ox, 0.14, oz);
      spike.castShadow = true;
      group.add(spike);
    }
    return group;
  }

  private buildLeafCrest(): THREE.Object3D {
    const group = new THREE.Group();
    group.position.set(0, this.radius + 0.06, 0);

    const stemGeo = new THREE.CylinderGeometry(0.045, 0.055, 0.2, 12);
    const leafGeo = new THREE.SphereGeometry(0.18, 18, 14);
    this.geometries.push(stemGeo, leafGeo);

    const stem = new THREE.Mesh(stemGeo, this.crestMaterial);
    stem.position.y = 0.08;
    group.add(stem);

    const leaf = new THREE.Mesh(leafGeo, this.crestMaterial);
    leaf.scale.set(1.4, 0.35, 0.85);
    leaf.position.set(0.14, 0.18, 0);
    leaf.rotation.z = -0.25;
    leaf.castShadow = true;
    group.add(leaf);

    return group;
  }

  private buildStarCrest(): THREE.Object3D {
    const geo = new THREE.OctahedronGeometry(0.24, 0);
    this.geometries.push(geo);
    const mesh = new THREE.Mesh(geo, this.crestMaterial);
    mesh.scale.set(0.75, 1.2, 1.2);
    mesh.position.set(0, this.radius + 0.16, 0);
    mesh.castShadow = true;
    return mesh;
  }

  public setCharacter(id: CharacterId): CharacterPreset {
    const preset = CHARACTER_PRESETS[id] ?? CHARACTER_PRESETS["coral-hop"];
    this.characterId = preset.id;
    this.maxSpeed = preset.maxSpeed;
    this.jumpVelocity = preset.jumpVelocity;

    this.bodyMaterial.color.setHex(preset.bodyHex);
    this.crestMaterial.color.setHex(preset.crestHex);
    this.cheekMaterial.color.setHex(preset.cheekHex);

    this.activeCrest.visible = false;
    this.activeCrest = this.crestMeshes[preset.crestStyle];
    this.activeCrest.visible = true;

    this.triggerSquash(1.26, 0.78);
    return preset;
  }

  public respawnAt(point: THREE.Vector3): void {
    this.position.copy(point);
    this.velocity.set(0, 0, 0);
    this.onGround = false;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.triggerSquash(1.3, 0.72);
  }

  public triggerSquash(scaleX: number, scaleY: number): void {
    this.squashScale.set(scaleX, scaleY, scaleX);
    this.squashTimer = 0.18;
  }

  public applySpringBounce(): void {
    this.velocity.y = this.springVelocity;
    this.onGround = false;
    this.coyoteTimer = 0;
    this.triggerSquash(0.75, 1.35);
  }

  public update(dt: number, input: PlayerInputState, elapsedSec: number, onJumpTriggered: () => void): void {
    if (input.jumpPressed) {
      this.jumpBufferTimer = this.jumpBufferDuration;
    } else if (this.jumpBufferTimer > 0) {
      this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - dt);
    }

    if (this.onGround) {
      this.coyoteTimer = this.coyoteDuration;
    } else if (this.coyoteTimer > 0) {
      this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
    }

    const targetVx = input.moveX * this.maxSpeed;
    const accel = this.onGround ? 18 : 11;
    this.velocity.x += (targetVx - this.velocity.x) * (1 - Math.exp(-accel * dt));

    if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
      this.velocity.y = this.jumpVelocity;
      this.onGround = false;
      this.coyoteTimer = 0;
      this.jumpBufferTimer = 0;
      this.triggerSquash(0.8, 1.28);
      onJumpTriggered();
    }

    this.velocity.y += this.gravity * dt;
    this.position.x += this.velocity.x * dt;
    this.position.y += this.velocity.y * dt;

    if (Math.abs(this.velocity.x) > 0.25) {
      this.bodyMesh.rotation.z -= (this.velocity.x * dt) / this.radius;
    } else {
      this.bodyMesh.rotation.z *= Math.exp(-10 * dt);
    }

    const flap = Math.sin(elapsedSec * 12) * 0.22 + THREE.MathUtils.clamp(-this.velocity.y * 0.045, -0.45, 0.45);
    this.leftEar.rotation.x = 0.55 + flap;
    this.rightEar.rotation.x = -0.55 - flap;

    this.activeCrest.rotation.z = Math.sin(elapsedSec * 6.5) * 0.16;

    if (this.squashTimer > 0) {
      this.squashTimer = Math.max(0, this.squashTimer - dt);
      this.bodyMesh.scale.lerp(this.squashScale, 1 - Math.exp(-14 * dt));
    } else if (this.onGround && Math.abs(this.velocity.x) < 0.2) {
      const breath = Math.sin(elapsedSec * 4.2) * 0.045;
      this.idleScale.set(1 - breath * 0.6, 1 + breath, 1 - breath * 0.6);
      this.bodyMesh.scale.lerp(this.idleScale, 1 - Math.exp(-10 * dt));
    } else {
      this.bodyMesh.scale.lerp(this.neutralScale, 1 - Math.exp(-12 * dt));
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
```

### `src/levels.ts`
```typescript
import * as THREE from "three";

export interface MovingPlatformMotion {
  baseX: number;
  baseY: number;
  amplitudeX: number;
  amplitudeY: number;
  speed: number;
  phase: number;
}

export interface PlatformBox {
  mesh: THREE.Object3D;
  width: number;
  height: number;
  minX: number;
  maxX: number;
  topY: number;
  bottomY: number;
  deltaX: number;
  deltaY: number;
  isSpring: boolean;
  safeSpawn: THREE.Vector3;
  motion?: MovingPlatformMotion;
}

export interface CollectibleStar {
  mesh: THREE.Mesh;
  collected: boolean;
  baseY: number;
}

export interface StageDefinition {
  index: number;
  hebrewTitle: string;
  startSpawn: THREE.Vector3;
  goalPosition: THREE.Vector3;
  platforms: {
    x: number;
    y: number;
    width: number;
    height: number;
    depth: number;
    color: number;
    isSpring: boolean;
    motion?: MovingPlatformMotion;
  }[];
  stars: THREE.Vector3[];
}

export const STAGE_DEFINITIONS: StageDefinition[] = [
  {
    index: 0,
    hebrewTitle: "שלב 1: עננים קופצניים",
    startSpawn: new THREE.Vector3(0, 2.2, 0),
    goalPosition: new THREE.Vector3(26.8, 6.3, 0),
    platforms: [
      { x: 0, y: 0, width: 5.6, height: 0.75, depth: 3.2, color: 0x4ecdc4, isSpring: false },
      { x: 6.2, y: 1.1, width: 4.2, height: 0.75, depth: 3.2, color: 0xffe66d, isSpring: false },
      { x: 12.2, y: 2.2, width: 2.8, height: 0.75, depth: 2.8, color: 0xff9f1c, isSpring: true },
      {
        x: 18.2,
        y: 4.1,
        width: 4.4,
        height: 0.75,
        depth: 3.2,
        color: 0xffffff,
        isSpring: false,
        motion: {
          baseX: 18.2,
          baseY: 4.1,
          amplitudeX: 1.75,
          amplitudeY: 0.22,
          speed: 1.25,
          phase: 0,
        },
      },
      { x: 25.2, y: 4.7, width: 5.6, height: 0.75, depth: 3.2, color: 0x4ecdc4, isSpring: false },
    ],
    stars: [
      new THREE.Vector3(3.2, 1.9, 0),
      new THREE.Vector3(6.2, 2.7, 0),
      new THREE.Vector3(12.2, 5.3, 0),
      new THREE.Vector3(18.2, 5.8, 0),
      new THREE.Vector3(24.2, 6.3, 0),
    ],
  },
  {
    index: 1,
    hebrewTitle: "שלב 2: פסגת הכוכבים",
    startSpawn: new THREE.Vector3(0, 2.4, 0),
    goalPosition: new THREE.Vector3(31.5, 9.4, 0),
    platforms: [
      { x: 0, y: 0.2, width: 5.2, height: 0.75, depth: 3.2, color: 0x06d6a0, isSpring: false },
      {
        x: 6.2,
        y: 2.2,
        width: 4.0,
        height: 0.75,
        depth: 3.2,
        color: 0xffffff,
        isSpring: false,
        motion: {
          baseX: 6.2,
          baseY: 2.2,
          amplitudeX: 1.4,
          amplitudeY: 0.35,
          speed: 1.45,
          phase: 0.6,
        },
      },
      { x: 12.2, y: 3.6, width: 2.8, height: 0.75, depth: 2.8, color: 0xff9f1c, isSpring: true },
      { x: 18.2, y: 5.8, width: 4.2, height: 0.75, depth: 3.2, color: 0xffe66d, isSpring: false },
      {
        x: 24.4,
        y: 7.2,
        width: 4.2,
        height: 0.75,
        depth: 3.2,
        color: 0xffffff,
        isSpring: false,
        motion: {
          baseX: 24.4,
          baseY: 7.2,
          amplitudeX: 1.6,
          amplitudeY: 0.3,
          speed: 1.55,
          phase: 1.9,
        },
      },
      { x: 30.2, y: 7.8, width: 5.4, height: 0.75, depth: 3.2, color: 0x4ecdc4, isSpring: false },
    ],
    stars: [
      new THREE.Vector3(3.1, 2.1, 0),
      new THREE.Vector3(6.2, 4.1, 0),
      new THREE.Vector3(12.2, 6.9, 0),
      new THREE.Vector3(18.2, 7.6, 0),
      new THREE.Vector3(24.4, 9.1, 0),
    ],
  },
];

interface PooledParticle {
  mesh: THREE.Mesh;
  velocity: THREE.Vector3;
  age: number;
  lifetime: number;
  active: boolean;
}

export class ParticleBurstPool {
  public readonly group = new THREE.Group();
  private readonly geometry: THREE.OctahedronGeometry;
  private readonly materials: THREE.MeshStandardMaterial[];
  private readonly pool: PooledParticle[] = [];
  private cursor = 0;

  constructor(poolSize = 72) {
    this.geometry = new THREE.OctahedronGeometry(0.16, 0);
    this.materials = [
      new THREE.MeshStandardMaterial({ color: 0xffd166, emissive: 0xffaa00, emissiveIntensity: 0.35 }),
      new THREE.MeshStandardMaterial({ color: 0x06d6a0, emissive: 0x049a73, emissiveIntensity: 0.25 }),
      new THREE.MeshStandardMaterial({ color: 0xff6b6b, emissive: 0xd94848, emissiveIntensity: 0.25 }),
      new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xcceeff, emissiveIntensity: 0.3 }),
    ];

    for (let i = 0; i < poolSize; i++) {
      const mat = this.materials[i % this.materials.length];
      const mesh = new THREE.Mesh(this.geometry, mat);
      mesh.visible = false;
      this.group.add(mesh);
      this.pool.push({
        mesh,
        velocity: new THREE.Vector3(),
        age: 0,
        lifetime: 0.5,
        active: false,
      });
    }
  }

  public spawnBurst(origin: THREE.Vector3, count = 10, speed = 4.5, upwardBias = 2.6, lifetime = 0.55): void {
    for (let i = 0; i < count; i++) {
      const particle = this.pool[this.cursor];
      this.cursor = (this.cursor + 1) % this.pool.length;

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const radialSpeed = speed * (0.55 + Math.random() * 0.65);

      particle.mesh.position.copy(origin);
      particle.mesh.scale.setScalar(1);
      particle.mesh.visible = true;

      particle.velocity.set(
        Math.cos(angle) * radialSpeed,
        upwardBias + Math.random() * speed * 0.6,
        Math.sin(angle) * radialSpeed * 0.6
      );
      particle.age = 0;
      particle.lifetime = lifetime * (0.85 + Math.random() * 0.3);
      particle.active = true;
    }
  }

  public update(dt: number): void {
    for (const particle of this.pool) {
      if (!particle.active) continue;

      particle.age += dt;
      if (particle.age >= particle.lifetime) {
        particle.active = false;
        particle.mesh.visible = false;
        continue;
      }

      particle.velocity.y -= 11.5 * dt;
      particle.mesh.position.addScaledVector(particle.velocity, dt);
      particle.mesh.rotation.x += 6 * dt;
      particle.mesh.rotation.y += 8 * dt;

      const remaining = 1 - particle.age / particle.lifetime;
      particle.mesh.scale.setScalar(Math.max(0.05, remaining));
    }
  }

  public dispose(): void {
    this.geometry.dispose();
    for (const mat of this.materials) {
      mat.dispose();
    }
  }
}

export class StarterLevel {
  public readonly group = new THREE.Group();
  private readonly stageContentGroup = new THREE.Group();
  public readonly platforms: PlatformBox[] = [];
  public readonly stars: CollectibleStar[] = [];
  public readonly goalMesh: THREE.Mesh;
  public readonly particles = new ParticleBurstPool(72);

  public currentStageIndex = 0;
  public readonly startSpawn = new THREE.Vector3(0, 2.2, 0);
  public readonly fallThresholdY = -8;

  private goalBaseY = 6.3;
  private celebrating = false;

  private readonly deckGeo: THREE.BoxGeometry;
  private readonly puffGeo: THREE.SphereGeometry;
  private readonly starGeo: THREE.OctahedronGeometry;
  private readonly starMat: THREE.MeshStandardMaterial;
  private readonly goalGeo: THREE.TorusGeometry;
  private readonly goalMat: THREE.MeshStandardMaterial;
  private readonly cloudMat: THREE.MeshStandardMaterial;
  private readonly platformMaterials = new Map<number, THREE.MeshStandardMaterial>();

  constructor(initialStageIndex = 0) {
    this.group.add(this.particles.group);
    this.group.add(this.stageContentGroup);

    this.deckGeo = new THREE.BoxGeometry(1, 1, 1);
    this.puffGeo = new THREE.SphereGeometry(0.62, 20, 16);
    this.cloudMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xdff2ff,
      emissiveIntensity: 0.18,
      roughness: 0.42,
    });

    this.starGeo = new THREE.OctahedronGeometry(0.42, 0);
    this.starMat = new THREE.MeshStandardMaterial({
      color: 0xffd166,
      emissive: 0xffaa00,
      emissiveIntensity: 0.28,
      roughness: 0.28,
    });

    this.goalGeo = new THREE.TorusGeometry(0.95, 0.22, 16, 32);
    this.goalMat = new THREE.MeshStandardMaterial({
      color: 0x06d6a0,
      emissive: 0x048a68,
      emissiveIntensity: 0.22,
      roughness: 0.28,
    });

    this.goalMesh = new THREE.Mesh(this.goalGeo, this.goalMat);
    this.goalMesh.castShadow = true;
    this.stageContentGroup.add(this.goalMesh);

    this.loadStage(initialStageIndex);
  }

  private getPlatformMaterial(color: number): THREE.MeshStandardMaterial {
    let mat = this.platformMaterials.get(color);
    if (!mat) {
      mat = new THREE.MeshStandardMaterial({ color, roughness: 0.5 });
      this.platformMaterials.set(color, mat);
    }
    return mat;
  }

  private clearStageItems(): void {
    for (const plat of this.platforms) {
      this.stageContentGroup.remove(plat.mesh);
    }
    this.platforms.length = 0;

    for (const star of this.stars) {
      this.stageContentGroup.remove(star.mesh);
    }
    this.stars.length = 0;
  }

  public loadStage(stageIndex: number): StageDefinition {
    const safeIndex = ((stageIndex % STAGE_DEFINITIONS.length) + STAGE_DEFINITIONS.length) % STAGE_DEFINITIONS.length;
    const def = STAGE_DEFINITIONS[safeIndex];
    this.currentStageIndex = safeIndex;
    this.celebrating = false;

    this.clearStageItems();
    this.startSpawn.copy(def.startSpawn);
    this.goalBaseY = def.goalPosition.y;
    this.goalMesh.position.copy(def.goalPosition);
    this.goalMesh.scale.setScalar(1);

    for (const p of def.platforms) {
      if (p.motion) {
        this.createMovingCloudPlatform(p.x, p.y, p.width, p.height, p.depth, p.motion);
      } else {
        this.createPlatform(p.x, p.y, p.width, p.height, p.depth, p.color, p.isSpring);
      }
    }

    for (const pos of def.stars) {
      const mesh = new THREE.Mesh(this.starGeo, this.starMat);
      mesh.position.copy(pos);
      mesh.castShadow = true;
      this.stageContentGroup.add(mesh);
      this.stars.push({ mesh, collected: false, baseY: pos.y });
    }

    return def;
  }

  public getCurrentStageDefinition(): StageDefinition {
    return STAGE_DEFINITIONS[this.currentStageIndex];
  }

  private createPlatform(
    x: number,
    y: number,
    width: number,
    height: number,
    depth: number,
    color: number,
    isSpring: boolean
  ): void {
    const mesh = new THREE.Mesh(this.deckGeo, this.getPlatformMaterial(color));
    mesh.scale.set(width, height, depth);
    mesh.position.set(x, y, 0);
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    this.stageContentGroup.add(mesh);

    const topY = y + height * 0.5;
    this.platforms.push({
      mesh,
      width,
      height,
      minX: x - width * 0.5,
      maxX: x + width * 0.5,
      topY,
      bottomY: y - height * 0.5,
      deltaX: 0,
      deltaY: 0,
      isSpring,
      safeSpawn: new THREE.Vector3(x, topY + 0.9, 0),
    });
  }

  private createMovingCloudPlatform(
    x: number,
    y: number,
    width: number,
    height: number,
    depth: number,
    motion: MovingPlatformMotion
  ): void {
    const cloudGroup = new THREE.Group();
    cloudGroup.position.set(x, y, 0);

    const deckMesh = new THREE.Mesh(this.deckGeo, this.cloudMat);
    deckMesh.scale.set(width, height, depth);
    deckMesh.receiveShadow = true;
    deckMesh.castShadow = true;
    cloudGroup.add(deckMesh);

    const puffPositions: [number, number, number, number][] = [
      [-width * 0.36, -0.18, depth * 0.34, 1.05],
      [0, -0.24, depth * 0.38, 1.15],
      [width * 0.36, -0.18, depth * 0.34, 1.05],
      [-width * 0.36, -0.18, -depth * 0.34, 1.05],
      [0, -0.24, -depth * 0.38, 1.15],
      [width * 0.36, -0.18, -depth * 0.34, 1.05],
    ];

    for (const [px, py, pz, scale] of puffPositions) {
      const puff = new THREE.Mesh(this.puffGeo, this.cloudMat);
      puff.position.set(px, py, pz);
      puff.scale.setScalar(scale);
      puff.receiveShadow = true;
      cloudGroup.add(puff);
    }

    this.stageContentGroup.add(cloudGroup);

    const topY = y + height * 0.5;
    this.platforms.push({
      mesh: cloudGroup,
      width,
      height,
      minX: x - width * 0.5,
      maxX: x + width * 0.5,
      topY,
      bottomY: y - height * 0.5,
      deltaX: 0,
      deltaY: 0,
      isSpring: false,
      safeSpawn: new THREE.Vector3(x, topY + 0.9, 0),
      motion,
    });
  }

  public setGoalCelebrating(celebrating: boolean): void {
    this.celebrating = celebrating;
    if (!celebrating) {
      this.goalMesh.position.y = this.goalBaseY;
      this.goalMesh.scale.setScalar(1);
    }
  }

  public update(elapsedSec: number, dt: number): void {
    for (const plat of this.platforms) {
      if (!plat.motion) continue;

      const prevX = plat.mesh.position.x;
      const prevY = plat.mesh.position.y;

      const nextX =
        plat.motion.baseX + Math.sin(elapsedSec * plat.motion.speed + plat.motion.phase) * plat.motion.amplitudeX;
      const nextY =
        plat.motion.baseY +
        Math.cos(elapsedSec * plat.motion.speed * 1.4 + plat.motion.phase) * plat.motion.amplitudeY;

      plat.mesh.position.set(nextX, nextY, 0);
      plat.deltaX = nextX - prevX;
      plat.deltaY = nextY - prevY;
      plat.minX = nextX - plat.width * 0.5;
      plat.maxX = nextX + plat.width * 0.5;
      plat.topY = nextY + plat.height * 0.5;
      plat.bottomY = nextY - plat.height * 0.5;
      plat.safeSpawn.set(nextX, plat.topY + 0.9, 0);
    }

    for (const star of this.stars) {
      if (star.collected) continue;
      star.mesh.rotation.y = elapsedSec * 2.2;
      star.mesh.position.y = star.baseY + Math.sin(elapsedSec * 3 + star.baseY) * 0.16;
    }

    if (this.celebrating) {
      this.goalMesh.rotation.y = elapsedSec * 6.5;
      this.goalMesh.position.y = this.goalBaseY + Math.abs(Math.sin(elapsedSec * 8)) * 0.55;
      const pulse = 1.15 + Math.sin(elapsedSec * 12) * 0.14;
      this.goalMesh.scale.setScalar(pulse);
    } else {
      this.goalMesh.rotation.y = elapsedSec * 1.4;
      this.goalMesh.position.y = this.goalBaseY + Math.sin(elapsedSec * 2.2) * 0.1;
      this.goalMesh.scale.setScalar(1);
    }

    this.particles.update(dt);
  }

  public resetStars(): void {
    for (const star of this.stars) {
      star.collected = false;
      star.mesh.visible = true;
    }
    this.setGoalCelebrating(false);
  }

  public dispose(): void {
    this.particles.dispose();
    this.deckGeo.dispose();
    this.puffGeo.dispose();
    this.starGeo.dispose();
    this.starMat.dispose();
    this.goalGeo.dispose();
    this.goalMat.dispose();
    this.cloudMat.dispose();
    for (const mat of this.platformMaterials.values()) {
      mat.dispose();
    }
    this.platformMaterials.clear();
  }
}
```

### `src/main.ts`
```typescript
import * as THREE from "three";
import { GameScene } from "./scene";
import { CharacterId, PlayerCharacter, PlayerInputState } from "./player";
import { StarterLevel } from "./levels";
import { MultiSensoryAudio } from "./audio";

const container = document.getElementById("app");
if (!container) {
  throw new Error("Missing #app container");
}

const statusBanner = document.getElementById("status-banner");
const starCounter = document.getElementById("star-counter");
const muteBtn = document.getElementById("mute-btn");
const hebrewVoiceBtn = document.getElementById("hebrew-voice-btn");
const charButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("button.char-btn"));
const stageButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("button.stage-btn"));
const btnLeft = document.getElementById("btn-left");
const btnRight = document.getElementById("btn-right");
const btnJump = document.getElementById("btn-jump");

const gameScene = new GameScene(container);
const level = new StarterLevel(0);
gameScene.scene.add(level.group);

const audio = new MultiSensoryAudio();
const player = new PlayerCharacter(level.startSpawn, "coral-hop");
gameScene.scene.add(player.group);

let currentSafeSpawn = level.startSpawn.clone();
let collectedCount = 0;
let stageCompleted = false;
let celebrationTimer = 0;
let celebrationBurstTimer = 0;
let wasOnGround = false;

const burstOrigin = new THREE.Vector3();
const keysDown = new Set<string>();
let touchMoveX = 0;
let touchJumpPending = false;
let prevJumpHeld = false;

function setStatus(text: string): void {
  if (statusBanner) statusBanner.textContent = text;
}

function updateStarCounter(): void {
  if (starCounter) {
    starCounter.textContent = `⭐ ${collectedCount} / ${level.stars.length}`;
  }
}

function updateStageButtons(activeIndex: number): void {
  for (const btn of stageButtons) {
    btn.classList.toggle("active", Number(btn.dataset.stage) === activeIndex);
  }
}

function spawnFeetBurst(count: number, speed: number, upwardBias: number): void {
  burstOrigin.set(player.position.x, player.position.y - player.radius * 0.85, player.position.z);
  level.particles.spawnBurst(burstOrigin, count, speed, upwardBias, 0.45);
}

function selectCharacter(id: CharacterId): void {
  audio.unlock();
  const preset = player.setCharacter(id);
  for (const btn of charButtons) {
    btn.classList.toggle("active", btn.dataset.char === id);
  }
  spawnFeetBurst(12, 4.2, 2.6);
  audio.playTone(440, 660, 0.16, "sine", 0.14);
  setStatus(`נבחרה דמות: ${preset.hebrewName}`);
  audio.speakHebrew(`נבחרה הדמות ${preset.hebrewName}`);
}

for (const btn of charButtons) {
  btn.addEventListener("click", () => {
    const id = btn.dataset.char as CharacterId | undefined;
    if (id) {
      selectCharacter(id);
    }
  });
}

function switchStage(stageIndex: number, announceInHebrew = true): void {
  audio.unlock();
  const stageDef = level.loadStage(stageIndex);
  updateStageButtons(stageDef.index);
  collectedCount = 0;
  stageCompleted = false;
  celebrationTimer = 0;
  celebrationBurstTimer = 0;
  wasOnGround = false;
  player.group.rotation.y = 0;
  currentSafeSpawn.copy(level.startSpawn);
  player.respawnAt(level.startSpawn);
  spawnFeetBurst(12, 4.2, 2.6);
  updateStarCounter();
  setStatus(stageDef.hebrewTitle);
  if (announceInHebrew) {
    audio.speakHebrew(`עוברים אל ${stageDef.hebrewTitle}`);
  }
}

for (const btn of stageButtons) {
  btn.addEventListener("click", () => {
    const idx = Number(btn.dataset.stage);
    if (!Number.isNaN(idx)) {
      switchStage(idx, true);
    }
  });
}

function resetStage(): void {
  level.resetStars();
  collectedCount = 0;
  stageCompleted = false;
  celebrationTimer = 0;
  celebrationBurstTimer = 0;
  wasOnGround = false;
  player.group.rotation.y = 0;
  currentSafeSpawn.copy(level.startSpawn);
  player.respawnAt(level.startSpawn);
  spawnFeetBurst(10, 4.0, 2.4);
  updateStarCounter();
  setStatus(level.getCurrentStageDefinition().hebrewTitle);
  audio.speakHebrew("מתחילים מההתחלה! קופצים אל הכוכבים");
}

window.addEventListener("keydown", (e) => {
  keysDown.add(e.code);
  audio.unlock();
});

window.addEventListener("keyup", (e) => {
  keysDown.delete(e.code);
});

btnLeft?.addEventListener("pointerdown", () => {
  audio.unlock();
  touchMoveX = -1;
});
btnLeft?.addEventListener("pointerup", () => {
  if (touchMoveX === -1) touchMoveX = 0;
});
btnLeft?.addEventListener("pointerleave", () => {
  if (touchMoveX === -1) touchMoveX = 0;
});

btnRight?.addEventListener("pointerdown", () => {
  audio.unlock();
  touchMoveX = 1;
});
btnRight?.addEventListener("pointerup", () => {
  if (touchMoveX === 1) touchMoveX = 0;
});
btnRight?.addEventListener("pointerleave", () => {
  if (touchMoveX === 1) touchMoveX = 0;
});

btnJump?.addEventListener("pointerdown", () => {
  audio.unlock();
  touchJumpPending = true;
});

muteBtn?.addEventListener("click", () => {
  const isMuted = audio.toggleMute();
  if (muteBtn) {
    muteBtn.textContent = isMuted ? "🔊 הפעל צליל" : "🔇 השתקה";
  }
});

hebrewVoiceBtn?.addEventListener("click", () => {
  audio.unlock();
  const next = !audio.isHebrewSpeechEnabled();
  audio.setHebrewSpeech(next);
  if (hebrewVoiceBtn) {
    hebrewVoiceBtn.textContent = next ? "🔊 עברית" : "🗣️ דיבור כבוי";
  }
  if (next) {
    audio.speakHebrew("קול בעברית פעיל");
  }
});

function readInput(): PlayerInputState {
  if (stageCompleted) {
    prevJumpHeld = false;
    touchJumpPending = false;
    return { moveX: 0, jumpPressed: false };
  }

  const rightKey = keysDown.has("ArrowRight") || keysDown.has("KeyD");
  const leftKey = keysDown.has("ArrowLeft") || keysDown.has("KeyA");
  const jumpHeld = keysDown.has("Space") || keysDown.has("ArrowUp") || keysDown.has("KeyW") || touchJumpPending;

  let moveX = touchMoveX;
  if (rightKey && !leftKey) moveX = 1;
  else if (leftKey && !rightKey) moveX = -1;

  const jumpPressed = jumpHeld && !prevJumpHeld;
  prevJumpHeld = jumpHeld;
  touchJumpPending = false;

  return { moveX, jumpPressed };
}

function resolvePlatformCollisions(dt: number): void {
  const prevBottom = player.position.y - player.velocity.y * dt - player.radius;
  player.onGround = false;

  for (const plat of level.platforms) {
    const withinX =
      player.position.x + player.radius * 0.65 >= plat.minX &&
      player.position.x - player.radius * 0.65 <= plat.maxX;
    const currentBottom = player.position.y - player.radius;

    if (withinX && player.velocity.y <= 0 && currentBottom <= plat.topY && prevBottom >= plat.topY - 0.65) {
      currentSafeSpawn.copy(plat.safeSpawn);

      if (plat.isSpring) {
        player.position.y = plat.topY + player.radius;
        player.applySpringBounce();
        audio.onBounce();
        spawnFeetBurst(14, 5.5, 3.8);
        setStatus("קפיצה גבוהה על מקפצה!");
      } else {
        player.position.x += plat.deltaX;
        player.position.y = plat.topY + player.radius;
        if (!wasOnGround) {
          player.triggerSquash(1.24, 0.78);
          spawnFeetBurst(8, 3.4, 1.8);
        }
        player.velocity.y = 0;
        player.onGround = true;
      }
      break;
    }
  }

  wasOnGround = player.onGround;
}

function checkPickupsAndGoal(): void {
  for (const star of level.stars) {
    if (star.collected) continue;
    if (player.position.distanceTo(star.mesh.position) < player.radius + 0.65) {
      star.collected = true;
      star.mesh.visible = false;
      collectedCount += 1;
      updateStarCounter();
      player.triggerSquash(1.28, 1.28);
      level.particles.spawnBurst(star.mesh.position, 16, 5.4, 3.4, 0.65);
      audio.onStarCollect(collectedCount, level.stars.length);
      setStatus(`כל הכבוד! כוכב ${collectedCount}`);
    }
  }

  if (!stageCompleted && player.position.distanceTo(level.goalMesh.position) < player.radius + 1.1) {
    stageCompleted = true;
    celebrationTimer = 2.4;
    celebrationBurstTimer = 0;
    level.setGoalCelebrating(true);
    player.triggerSquash(1.38, 1.38);
    level.particles.spawnBurst(level.goalMesh.position, 24, 6.4, 4.4, 0.8);
    audio.onGoalReached();
    setStatus("יש! הגענו ליעד! כל הכבוד!");
  }
}

function updateGoalCelebration(dt: number): void {
  if (!stageCompleted) return;

  celebrationTimer -= dt;
  celebrationBurstTimer -= dt;

  player.group.rotation.y += 7.5 * dt;
  if (player.onGround) {
    player.velocity.y = 7.4;
    player.onGround = false;
    wasOnGround = false;
    player.triggerSquash(0.8, 1.3);
  }

  if (celebrationBurstTimer <= 0) {
    celebrationBurstTimer = 0.45;
    level.particles.spawnBurst(level.goalMesh.position, 14, 5.6, 4.0, 0.7);
  }

  if (celebrationTimer <= 0) {
    resetStage();
  }
}

let lastTime = performance.now();
let elapsed = 0;

function loop(now: number): void {
  const rawDt = (now - lastTime) / 1000;
  lastTime = now;
  const dt = Math.min(Math.max(rawDt, 0), 0.05);
  elapsed += dt;

  level.update(elapsed, dt);

  const input = readInput();
  player.update(dt, input, elapsed, () => {
    audio.onJump();
    spawnFeetBurst(7, 3.2, 1.6);
  });

  resolvePlatformCollisions(dt);

  if (!stageCompleted && player.position.y < level.fallThresholdY) {
    player.respawnAt(currentSafeSpawn);
    wasOnGround = false;
    spawnFeetBurst(10, 3.8, 2.4);
    audio.onSafeRespawn();
    setStatus("הופ! חוזרים לענן הבטוח");
  }

  checkPickupsAndGoal();
  updateGoalCelebration(dt);
  gameScene.updateCamera(player.position, dt);
  gameScene.render();

  requestAnimationFrame(loop);
}

updateStarCounter();
requestAnimationFrame(loop);

window.addEventListener("beforeunload", () => {
  level.dispose();
  player.dispose();
  gameScene.dispose();
});
```