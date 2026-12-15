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
  private readonly deckTexture: THREE.CanvasTexture;
  private readonly shadowTexture: THREE.CanvasTexture;
  private readonly shadowGeo: THREE.CircleGeometry;
  private readonly shadowMat: THREE.MeshBasicMaterial;
  private readonly shadowMesh: THREE.Mesh;
  private readonly bgCloudGeo: THREE.SphereGeometry;
  private readonly bgCloudMat: THREE.MeshStandardMaterial;
  private readonly bgClouds: THREE.InstancedMesh;
  private readonly bgCloudDummy = new THREE.Object3D();
  private readonly bgCloudCount = 18;
  private readonly bgCloudSeeds: { x: number; y: number; z: number; scaleX: number; scaleY: number; speed: number }[] = [];
  private readonly platformMaterials = new Map<number, THREE.MeshStandardMaterial>();

  constructor(initialStageIndex = 0) {
    this.group.add(this.particles.group);
    this.group.add(this.stageContentGroup);

    this.deckTexture = this.createDeckTexture();
    this.shadowTexture = this.createShadowTexture();

    this.shadowGeo = new THREE.CircleGeometry(0.62, 24);
    this.shadowMat = new THREE.MeshBasicMaterial({
      map: this.shadowTexture,
      transparent: true,
      depthWrite: false,
      opacity: 0.55,
    });
    this.shadowMesh = new THREE.Mesh(this.shadowGeo, this.shadowMat);
    this.shadowMesh.rotation.x = -Math.PI / 2;
    this.shadowMesh.visible = false;
    this.group.add(this.shadowMesh);

    this.bgCloudGeo = new THREE.SphereGeometry(1, 14, 12);
    this.bgCloudMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xe6f5ff,
      emissiveIntensity: 0.25,
      roughness: 0.85,
    });
    this.bgClouds = new THREE.InstancedMesh(this.bgCloudGeo, this.bgCloudMat, this.bgCloudCount);
    for (let i = 0; i < this.bgCloudCount; i++) {
      this.bgCloudSeeds.push({
        x: -8 + i * 3.2,
        y: 1.5 + ((i * 7) % 9),
        z: -9 - (i % 4) * 3.5,
        scaleX: 1.8 + (i % 3) * 0.7,
        scaleY: 0.75 + (i % 2) * 0.25,
        speed: 0.25 + (i % 3) * 0.12,
      });
    }
    this.group.add(this.bgClouds);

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

  private createDeckTexture(): THREE.CanvasTexture {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, 512, 512);
      ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
      for (let i = 0; i < 512; i += 64) {
        ctx.fillRect(i, 0, 24, 512);
      }
      ctx.fillStyle = "rgba(0, 0, 0, 0.06)";
      ctx.fillRect(0, 440, 512, 72);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private createShadowTexture(): THREE.CanvasTexture {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 120);
      grad.addColorStop(0, "rgba(20, 35, 65, 0.65)");
      grad.addColorStop(0.65, "rgba(20, 35, 65, 0.24)");
      grad.addColorStop(1, "rgba(20, 35, 65, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 256);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private getPlatformMaterial(color: number): THREE.MeshStandardMaterial {
    let mat = this.platformMaterials.get(color);
    if (!mat) {
      mat = new THREE.MeshStandardMaterial({ color, map: this.deckTexture, roughness: 0.48 });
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

    for (let i = 0; i < this.bgCloudCount; i++) {
      const seed = this.bgCloudSeeds[i];
      const wrappedX = ((seed.x + elapsedSec * seed.speed + 12) % 58) - 12;
      this.bgCloudDummy.position.set(wrappedX, seed.y + Math.sin(elapsedSec * 0.7 + i) * 0.22, seed.z);
      this.bgCloudDummy.scale.set(seed.scaleX, seed.scaleY, seed.scaleY * 1.15);
      this.bgCloudDummy.updateMatrix();
      this.bgClouds.setMatrixAt(i, this.bgCloudDummy.matrix);
    }
    this.bgClouds.instanceMatrix.needsUpdate = true;

    this.particles.update(dt);
  }

  public updatePlayerShadow(playerX: number, playerY: number, playerRadius: number): void {
    let bestTopY = -Infinity;
    for (const plat of this.platforms) {
      if (playerX >= plat.minX - 0.35 && playerX <= plat.maxX + 0.35 && plat.topY <= playerY - playerRadius + 0.2) {
        if (plat.topY > bestTopY) {
          bestTopY = plat.topY;
        }
      }
    }
    if (bestTopY > -Infinity) {
      const heightAbove = Math.max(0, playerY - playerRadius - bestTopY);
      const scale = Math.max(0.35, 1.05 - heightAbove * 0.12);
      this.shadowMesh.visible = true;
      this.shadowMesh.position.set(playerX, bestTopY + 0.02, 0);
      this.shadowMesh.scale.setScalar(scale);
      this.shadowMat.opacity = Math.max(0.18, 0.58 - heightAbove * 0.07);
    } else {
      this.shadowMesh.visible = false;
    }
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
    this.deckTexture.dispose();
    this.shadowTexture.dispose();
    this.shadowGeo.dispose();
    this.shadowMat.dispose();
    this.bgCloudGeo.dispose();
    this.bgCloudMat.dispose();
    for (const mat of this.platformMaterials.values()) {
      mat.dispose();
    }
    this.platformMaterials.clear();
  }
}
