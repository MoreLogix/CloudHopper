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
