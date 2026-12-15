import * as THREE from "three";

export type CharacterId = "coral-hop" | "sunny-cloud" | "mint-sprout" | "star-berry";

export interface CharacterPreset {
  id: CharacterId;
  hebrewName: string;
  bodyHex: number;
  accentHex: number;
  cheekHex: number;
  maxSpeed: number;
  jumpVelocity: number;
}

export const CHARACTER_PRESETS: Record<CharacterId, CharacterPreset> = {
  "coral-hop": {
    id: "coral-hop",
    hebrewName: "קופצני",
    bodyHex: 0xff6b6b,
    accentHex: 0xffd166,
    cheekHex: 0xff9e9e,
    maxSpeed: 6.2,
    jumpVelocity: 10.4,
  },
  "sunny-cloud": {
    id: "sunny-cloud",
    hebrewName: "ענן שמש",
    bodyHex: 0xfff8dc,
    accentHex: 0xff9f1c,
    cheekHex: 0xffb5a7,
    maxSpeed: 6.4,
    jumpVelocity: 10.7,
  },
  "mint-sprout": {
    id: "mint-sprout",
    hebrewName: "נבט מנטה",
    bodyHex: 0x06d6a0,
    accentHex: 0x80ed99,
    cheekHex: 0xa7f3d0,
    maxSpeed: 6.5,
    jumpVelocity: 10.3,
  },
  "star-berry": {
    id: "star-berry",
    hebrewName: "תות כוכב",
    bodyHex: 0xc77dff,
    accentHex: 0xffbe0b,
    cheekHex: 0xff85a1,
    maxSpeed: 6.1,
    jumpVelocity: 10.6,
  },
};

export interface PlayerInputState {
  moveX: number;
  jumpPressed: boolean;
}

interface ArticulatedRig {
  root: THREE.Group;
  leftArm: THREE.Object3D;
  rightArm: THREE.Object3D;
  leftLeg: THREE.Object3D;
  rightLeg: THREE.Object3D;
  earOrWingA: THREE.Object3D;
  earOrWingB: THREE.Object3D;
  tailOrHalo?: THREE.Object3D;
}

export class PlayerCharacter {
  public readonly group: THREE.Group;
  private readonly rigContainer: THREE.Group;
  private readonly rigs: Record<CharacterId, ArticulatedRig>;
  private activeRig: ArticulatedRig;

  public readonly position: THREE.Vector3;
  public readonly velocity = new THREE.Vector3();
  public readonly radius = 0.85;
  private readonly baseScale = 1.62;

  public characterId: CharacterId = "coral-hop";
  public onGround = false;

  private coyoteTimer = 0;
  private jumpBufferTimer = 0;
  private squashTimer = 0;
  private facingYaw = 0;
  private walkCycle = 0;

  private readonly squashScale = new THREE.Vector3(1.62, 1.62, 1.62);
  private readonly idleScale = new THREE.Vector3(1.62, 1.62, 1.62);
  private readonly neutralScale = new THREE.Vector3(1.62, 1.62, 1.62);

  private maxSpeed = CHARACTER_PRESETS["coral-hop"].maxSpeed;
  private jumpVelocity = CHARACTER_PRESETS["coral-hop"].jumpVelocity;
  private readonly gravity = -22;
  private readonly springVelocity = 14.8;
  private readonly coyoteDuration = 0.14;
  private readonly jumpBufferDuration = 0.15;

  private readonly geometries: THREE.BufferGeometry[] = [];
  private readonly materials: THREE.Material[] = [];

  private readonly eyeMat: THREE.MeshStandardMaterial;
  private readonly glintMat: THREE.MeshBasicMaterial;
  private readonly whiteMat: THREE.MeshStandardMaterial;
  private readonly eyeGeo: THREE.SphereGeometry;
  private readonly glintGeo: THREE.SphereGeometry;
  private readonly cheekGeo: THREE.SphereGeometry;

  constructor(spawnPoint: THREE.Vector3, initialCharacter: CharacterId = "coral-hop") {
    this.group = new THREE.Group();
    this.position = this.group.position;

    this.rigContainer = new THREE.Group();
    this.rigContainer.scale.setScalar(this.baseScale);
    this.group.add(this.rigContainer);

    this.eyeMat = new THREE.MeshStandardMaterial({ color: 0x1b2a4a, roughness: 0.18 });
    this.glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45 });
    this.eyeGeo = new THREE.SphereGeometry(0.068, 14, 14);
    this.glintGeo = new THREE.SphereGeometry(0.024, 10, 10);
    this.cheekGeo = new THREE.SphereGeometry(0.06, 12, 12);

    this.materials.push(this.eyeMat, this.glintMat, this.whiteMat);
    this.geometries.push(this.eyeGeo, this.glintGeo, this.cheekGeo);

    this.rigs = {
      "coral-hop": this.buildBunnyRig(),
      "sunny-cloud": this.buildCloudSpiritRig(),
      "mint-sprout": this.buildMintDinoRig(),
      "star-berry": this.buildStarFairyBearRig(),
    };

    for (const rig of Object.values(this.rigs)) {
      rig.root.visible = false;
      this.rigContainer.add(rig.root);
    }
    this.activeRig = this.rigs["coral-hop"];
    this.activeRig.root.visible = true;

    this.setCharacter(initialCharacter);
    this.respawnAt(spawnPoint);
  }

  private addFaceToHead(head: THREE.Object3D, headRadius: number, cheekHex: number, noseHex = 0xff758f): void {
    const cheekMat = new THREE.MeshStandardMaterial({ color: cheekHex, roughness: 0.55 });
    const noseMat = new THREE.MeshStandardMaterial({ color: noseHex, roughness: 0.35 });
    const noseGeo = new THREE.SphereGeometry(0.042, 12, 12);
    this.materials.push(cheekMat, noseMat);
    this.geometries.push(noseGeo);

    const leftEye = new THREE.Mesh(this.eyeGeo, this.eyeMat);
    leftEye.position.set(headRadius * 0.82, headRadius * 0.16, headRadius * 0.44);
    const leftGlint = new THREE.Mesh(this.glintGeo, this.glintMat);
    leftGlint.position.set(0.042, 0.028, 0.02);
    leftEye.add(leftGlint);

    const rightEye = new THREE.Mesh(this.eyeGeo, this.eyeMat);
    rightEye.position.set(headRadius * 0.82, headRadius * 0.16, -headRadius * 0.44);
    const rightGlint = new THREE.Mesh(this.glintGeo, this.glintMat);
    rightGlint.position.set(0.042, 0.028, -0.02);
    rightEye.add(rightGlint);

    const leftCheek = new THREE.Mesh(this.cheekGeo, cheekMat);
    leftCheek.scale.set(0.55, 0.75, 1.15);
    leftCheek.position.set(headRadius * 0.78, -headRadius * 0.12, headRadius * 0.62);

    const rightCheek = new THREE.Mesh(this.cheekGeo, cheekMat);
    rightCheek.scale.set(0.55, 0.75, 1.15);
    rightCheek.position.set(headRadius * 0.78, -headRadius * 0.12, -headRadius * 0.62);

    const nose = new THREE.Mesh(noseGeo, noseMat);
    nose.scale.set(0.9, 0.7, 1.15);
    nose.position.set(headRadius * 0.96, -headRadius * 0.04, 0);

    head.add(leftEye, rightEye, leftCheek, rightCheek, nose);
  }

  private buildBunnyRig(): ArticulatedRig {
    const root = new THREE.Group();
    const furMat = new THREE.MeshStandardMaterial({ color: 0xff6b6b, roughness: 0.42 });
    const bellyMat = new THREE.MeshStandardMaterial({ color: 0xffe5ec, roughness: 0.5 });
    const bootMat = new THREE.MeshStandardMaterial({ color: 0xffd166, roughness: 0.35 });
    this.materials.push(furMat, bellyMat, bootMat);

    const torsoGeo = new THREE.CapsuleGeometry(0.26, 0.24, 10, 18);
    const headGeo = new THREE.SphereGeometry(0.31, 28, 22);
    const bellyGeo = new THREE.SphereGeometry(0.21, 18, 16);
    const armGeo = new THREE.CapsuleGeometry(0.075, 0.18, 6, 12);
    const legGeo = new THREE.CapsuleGeometry(0.09, 0.16, 6, 12);
    const earGeo = new THREE.CapsuleGeometry(0.085, 0.34, 8, 14);
    const innerEarGeo = new THREE.CapsuleGeometry(0.045, 0.24, 6, 10);
    const tailGeo = new THREE.SphereGeometry(0.13, 14, 14);
    this.geometries.push(torsoGeo, headGeo, bellyGeo, armGeo, legGeo, earGeo, innerEarGeo, tailGeo);

    const torso = new THREE.Mesh(torsoGeo, furMat);
    torso.position.set(0, -0.1, 0);
    torso.castShadow = true;
    root.add(torso);

    const belly = new THREE.Mesh(bellyGeo, bellyMat);
    belly.scale.set(0.7, 1.05, 0.9);
    belly.position.set(0.14, -0.02, 0);
    torso.add(belly);

    const head = new THREE.Mesh(headGeo, furMat);
    head.position.set(0.03, 0.31, 0);
    head.castShadow = true;
    root.add(head);
    this.addFaceToHead(head, 0.31, 0xff9e9e, 0xff4d6d);

    const leftEarPivot = new THREE.Group();
    leftEarPivot.position.set(-0.02, 0.25, 0.14);
    const leftEar = new THREE.Mesh(earGeo, furMat);
    leftEar.position.set(0, 0.22, 0);
    leftEar.castShadow = true;
    const leftInner = new THREE.Mesh(innerEarGeo, bellyMat);
    leftInner.position.set(0.055, 0.2, 0);
    leftEarPivot.add(leftEar, leftInner);
    leftEarPivot.rotation.set(0.18, 0, -0.12);
    head.add(leftEarPivot);

    const rightEarPivot = new THREE.Group();
    rightEarPivot.position.set(-0.02, 0.25, -0.14);
    const rightEar = new THREE.Mesh(earGeo, furMat);
    rightEar.position.set(0, 0.22, 0);
    rightEar.castShadow = true;
    const rightInner = new THREE.Mesh(innerEarGeo, bellyMat);
    rightInner.position.set(0.055, 0.2, 0);
    rightEarPivot.add(rightEar, rightInner);
    rightEarPivot.rotation.set(-0.18, 0, -0.12);
    head.add(rightEarPivot);

    const tail = new THREE.Mesh(tailGeo, this.whiteMat);
    tail.position.set(-0.27, -0.16, 0);
    tail.castShadow = true;
    root.add(tail);

    const leftArm = new THREE.Group();
    leftArm.position.set(0.02, 0.04, 0.28);
    const leftArmMesh = new THREE.Mesh(armGeo, furMat);
    leftArmMesh.position.set(0, -0.12, 0);
    leftArmMesh.castShadow = true;
    leftArm.add(leftArmMesh);

    const rightArm = new THREE.Group();
    rightArm.position.set(0.02, 0.04, -0.28);
    const rightArmMesh = new THREE.Mesh(armGeo, furMat);
    rightArmMesh.position.set(0, -0.12, 0);
    rightArmMesh.castShadow = true;
    rightArm.add(rightArmMesh);

    const leftLeg = new THREE.Group();
    leftLeg.position.set(0.02, -0.32, 0.14);
    const leftLegMesh = new THREE.Mesh(legGeo, bootMat);
    leftLegMesh.position.set(0.04, -0.11, 0);
    leftLegMesh.scale.set(1.25, 0.85, 1.0);
    leftLegMesh.castShadow = true;
    leftLeg.add(leftLegMesh);

    const rightLeg = new THREE.Group();
    rightLeg.position.set(0.02, -0.32, -0.14);
    const rightLegMesh = new THREE.Mesh(legGeo, bootMat);
    rightLegMesh.position.set(0.04, -0.11, 0);
    rightLegMesh.scale.set(1.25, 0.85, 1.0);
    rightLegMesh.castShadow = true;
    rightLeg.add(rightLegMesh);

    root.add(leftArm, rightArm, leftLeg, rightLeg);

    return {
      root,
      leftArm,
      rightArm,
      leftLeg,
      rightLeg,
      earOrWingA: leftEarPivot,
      earOrWingB: rightEarPivot,
      tailOrHalo: tail,
    };
  }

  private buildCloudSpiritRig(): ArticulatedRig {
    const root = new THREE.Group();
    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xdff2ff,
      emissiveIntensity: 0.2,
      roughness: 0.4,
    });
    const sunMat = new THREE.MeshStandardMaterial({
      color: 0xffb703,
      emissive: 0xff9f1c,
      emissiveIntensity: 0.35,
      roughness: 0.28,
    });
    const bootMat = new THREE.MeshStandardMaterial({ color: 0xff9f1c, roughness: 0.35 });
    this.materials.push(cloudMat, sunMat, bootMat);

    const puffGeo = new THREE.SphereGeometry(0.24, 20, 16);
    const headGeo = new THREE.SphereGeometry(0.3, 28, 22);
    const armGeo = new THREE.SphereGeometry(0.11, 14, 14);
    const bootGeo = new THREE.CapsuleGeometry(0.085, 0.14, 6, 12);
    const rayGeo = new THREE.ConeGeometry(0.07, 0.22, 12);
    this.geometries.push(puffGeo, headGeo, armGeo, bootGeo, rayGeo);

    const bodyGroup = new THREE.Group();
    bodyGroup.position.set(0, -0.08, 0);
    const puffOffsets: [number, number, number, number][] = [
      [0, 0, 0, 1.15],
      [-0.18, -0.05, 0.12, 0.88],
      [-0.18, -0.05, -0.12, 0.88],
      [0.16, -0.06, 0.12, 0.84],
      [0.16, -0.06, -0.12, 0.84],
    ];
    for (const [x, y, z, s] of puffOffsets) {
      const puff = new THREE.Mesh(puffGeo, cloudMat);
      puff.position.set(x, y, z);
      puff.scale.setScalar(s);
      puff.castShadow = true;
      bodyGroup.add(puff);
    }
    root.add(bodyGroup);

    const head = new THREE.Mesh(headGeo, cloudMat);
    head.position.set(0.04, 0.3, 0);
    head.castShadow = true;
    root.add(head);
    this.addFaceToHead(head, 0.3, 0xffb5a7, 0xff9f1c);

    // Radiant Sun Halo behind head
    const haloGroup = new THREE.Group();
    haloGroup.position.set(-0.08, 0.38, 0);
    for (let i = 0; i < 8; i++) {
      const angle = (Math.PI * 2 * i) / 8;
      const ray = new THREE.Mesh(rayGeo, sunMat);
      ray.position.set(0, Math.cos(angle) * 0.36, Math.sin(angle) * 0.36);
      ray.rotation.x = angle;
      ray.castShadow = true;
      haloGroup.add(ray);
    }
    root.add(haloGroup);

    const leftArm = new THREE.Group();
    leftArm.position.set(0.04, 0.0, 0.33);
    const lArmMesh = new THREE.Mesh(armGeo, cloudMat);
    lArmMesh.scale.set(1.2, 0.9, 1.1);
    lArmMesh.castShadow = true;
    leftArm.add(lArmMesh);

    const rightArm = new THREE.Group();
    rightArm.position.set(0.04, 0.0, -0.33);
    const rArmMesh = new THREE.Mesh(armGeo, cloudMat);
    rArmMesh.scale.set(1.2, 0.9, 1.1);
    rArmMesh.castShadow = true;
    rightArm.add(rArmMesh);

    const leftLeg = new THREE.Group();
    leftLeg.position.set(0.02, -0.32, 0.14);
    const lBoot = new THREE.Mesh(bootGeo, bootMat);
    lBoot.position.set(0.04, -0.1, 0);
    lBoot.scale.set(1.3, 0.8, 1);
    lBoot.castShadow = true;
    leftLeg.add(lBoot);

    const rightLeg = new THREE.Group();
    rightLeg.position.set(0.02, -0.32, -0.14);
    const rBoot = new THREE.Mesh(bootGeo, bootMat);
    rBoot.position.set(0.04, -0.1, 0);
    rBoot.scale.set(1.3, 0.8, 1);
    rBoot.castShadow = true;
    rightLeg.add(rBoot);

    root.add(leftArm, rightArm, leftLeg, rightLeg);

    return {
      root,
      leftArm,
      rightArm,
      leftLeg,
      rightLeg,
      earOrWingA: haloGroup,
      earOrWingB: bodyGroup,
      tailOrHalo: haloGroup,
    };
  }

  private buildMintDinoRig(): ArticulatedRig {
    const root = new THREE.Group();
    const skinMat = new THREE.MeshStandardMaterial({ color: 0x06d6a0, roughness: 0.38 });
    const bellyMat = new THREE.MeshStandardMaterial({ color: 0xd8f3dc, roughness: 0.48 });
    const spikeMat = new THREE.MeshStandardMaterial({ color: 0x118ab2, roughness: 0.32 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x80ed99, roughness: 0.35 });
    this.materials.push(skinMat, bellyMat, spikeMat, leafMat);

    const torsoGeo = new THREE.SphereGeometry(0.3, 26, 20);
    const headGeo = new THREE.SphereGeometry(0.28, 26, 20);
    const snoutGeo = new THREE.SphereGeometry(0.18, 18, 16);
    const tailGeo = new THREE.ConeGeometry(0.14, 0.42, 16);
    const spikeGeo = new THREE.ConeGeometry(0.065, 0.16, 10);
    const armGeo = new THREE.CapsuleGeometry(0.065, 0.14, 6, 10);
    const legGeo = new THREE.CapsuleGeometry(0.095, 0.14, 6, 12);
    const leafGeo = new THREE.SphereGeometry(0.13, 14, 12);
    this.geometries.push(torsoGeo, headGeo, snoutGeo, tailGeo, spikeGeo, armGeo, legGeo, leafGeo);

    const torso = new THREE.Mesh(torsoGeo, skinMat);
    torso.scale.set(1.05, 1.0, 0.92);
    torso.position.set(0, -0.1, 0);
    torso.castShadow = true;
    root.add(torso);

    const belly = new THREE.Mesh(torsoGeo, bellyMat);
    belly.scale.set(0.6, 0.78, 0.72);
    belly.position.set(0.16, -0.02, 0);
    torso.add(belly);

    const head = new THREE.Mesh(headGeo, skinMat);
    head.position.set(0.08, 0.28, 0);
    head.castShadow = true;
    root.add(head);

    const snout = new THREE.Mesh(snoutGeo, skinMat);
    snout.scale.set(1.1, 0.8, 1.1);
    snout.position.set(0.22, -0.04, 0);
    head.add(snout);

    this.addFaceToHead(head, 0.28, 0xa7f3d0, 0x118ab2);

    // Sprout leaves on top
    const leafPivot = new THREE.Group();
    leafPivot.position.set(0, 0.26, 0);
    const leaf1 = new THREE.Mesh(leafGeo, leafMat);
    leaf1.scale.set(1.3, 0.35, 0.8);
    leaf1.position.set(0.1, 0.08, 0.06);
    leaf1.rotation.set(0.2, 0, 0.3);
    const leaf2 = new THREE.Mesh(leafGeo, leafMat);
    leaf2.scale.set(1.3, 0.35, 0.8);
    leaf2.position.set(-0.08, 0.08, -0.06);
    leaf2.rotation.set(-0.2, 0, -0.35);
    leafPivot.add(leaf1, leaf2);
    head.add(leafPivot);

    // Cute dino back spikes
    for (let i = 0; i < 3; i++) {
      const spike = new THREE.Mesh(spikeGeo, spikeMat);
      spike.position.set(-0.22 - i * 0.04, 0.14 - i * 0.14, 0);
      spike.rotation.z = 1.1;
      spike.castShadow = true;
      root.add(spike);
    }

    // Wagging tail
    const tailPivot = new THREE.Group();
    tailPivot.position.set(-0.24, -0.2, 0);
    const tailMesh = new THREE.Mesh(tailGeo, skinMat);
    tailMesh.rotation.z = 1.25;
    tailMesh.position.set(-0.18, 0.02, 0);
    tailMesh.castShadow = true;
    tailPivot.add(tailMesh);
    root.add(tailPivot);

    const leftArm = new THREE.Group();
    leftArm.position.set(0.12, 0.02, 0.24);
    const lArmMesh = new THREE.Mesh(armGeo, skinMat);
    lArmMesh.position.set(0.06, -0.08, 0);
    lArmMesh.rotation.z = 0.5;
    lArmMesh.castShadow = true;
    leftArm.add(lArmMesh);

    const rightArm = new THREE.Group();
    rightArm.position.set(0.12, 0.02, -0.24);
    const rArmMesh = new THREE.Mesh(armGeo, skinMat);
    rArmMesh.position.set(0.06, -0.08, 0);
    rArmMesh.rotation.z = 0.5;
    rArmMesh.castShadow = true;
    rightArm.add(rArmMesh);

    const leftLeg = new THREE.Group();
    leftLeg.position.set(0.02, -0.33, 0.15);
    const lLegMesh = new THREE.Mesh(legGeo, spikeMat);
    lLegMesh.position.set(0.04, -0.1, 0);
    lLegMesh.scale.set(1.25, 0.82, 1.0);
    lLegMesh.castShadow = true;
    leftLeg.add(lLegMesh);

    const rightLeg = new THREE.Group();
    rightLeg.position.set(0.02, -0.33, -0.15);
    const rLegMesh = new THREE.Mesh(legGeo, spikeMat);
    rLegMesh.position.set(0.04, -0.1, 0);
    rLegMesh.scale.set(1.25, 0.82, 1.0);
    rLegMesh.castShadow = true;
    rightLeg.add(rLegMesh);

    root.add(leftArm, rightArm, leftLeg, rightLeg);

    return {
      root,
      leftArm,
      rightArm,
      leftLeg,
      rightLeg,
      earOrWingA: leafPivot,
      earOrWingB: tailPivot,
      tailOrHalo: tailPivot,
    };
  }

  private buildStarFairyBearRig(): ArticulatedRig {
    const root = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xc77dff, roughness: 0.36 });
    const starMat = new THREE.MeshStandardMaterial({
      color: 0xffbe0b,
      emissive: 0xff9f1c,
      emissiveIntensity: 0.32,
      roughness: 0.25,
    });
    const wingMat = new THREE.MeshStandardMaterial({
      color: 0xffe5ff,
      emissive: 0xe0aaff,
      emissiveIntensity: 0.3,
      roughness: 0.25,
    });
    this.materials.push(bodyMat, starMat, wingMat);

    const torsoGeo = new THREE.ConeGeometry(0.29, 0.5, 22);
    const headGeo = new THREE.SphereGeometry(0.28, 26, 20);
    const earGeo = new THREE.SphereGeometry(0.11, 14, 14);
    const wingGeo = new THREE.SphereGeometry(0.22, 16, 12);
    const starGeo = new THREE.OctahedronGeometry(0.14, 0);
    const armGeo = new THREE.CapsuleGeometry(0.065, 0.16, 6, 10);
    const legGeo = new THREE.CapsuleGeometry(0.08, 0.15, 6, 10);
    this.geometries.push(torsoGeo, headGeo, earGeo, wingGeo, starGeo, armGeo, legGeo);

    const torso = new THREE.Mesh(torsoGeo, bodyMat);
    torso.position.set(0, -0.1, 0);
    torso.castShadow = true;
    root.add(torso);

    const head = new THREE.Mesh(headGeo, bodyMat);
    head.position.set(0.02, 0.29, 0);
    head.castShadow = true;
    root.add(head);
    this.addFaceToHead(head, 0.28, 0xff85a1, 0xffbe0b);

    // Round bear ears
    const lEar = new THREE.Mesh(earGeo, bodyMat);
    lEar.position.set(-0.02, 0.24, 0.2);
    const rEar = new THREE.Mesh(earGeo, bodyMat);
    rEar.position.set(-0.02, 0.24, -0.2);
    head.add(lEar, rEar);

    // Star gem on forehead
    const starGem = new THREE.Mesh(starGeo, starMat);
    starGem.scale.set(0.7, 1.1, 1.1);
    starGem.position.set(0.12, 0.28, 0);
    head.add(starGem);

    // Fluttering fairy wings
    const leftWingPivot = new THREE.Group();
    leftWingPivot.position.set(-0.2, 0.04, 0.14);
    const lWing = new THREE.Mesh(wingGeo, wingMat);
    lWing.scale.set(0.3, 0.9, 1.4);
    lWing.position.set(-0.1, 0.06, 0.16);
    lWing.castShadow = true;
    leftWingPivot.add(lWing);

    const rightWingPivot = new THREE.Group();
    rightWingPivot.position.set(-0.2, 0.04, -0.14);
    const rWing = new THREE.Mesh(wingGeo, wingMat);
    rWing.scale.set(0.3, 0.9, 1.4);
    rWing.position.set(-0.1, 0.06, -0.16);
    rWing.castShadow = true;
    rightWingPivot.add(rWing);
    root.add(leftWingPivot, rightWingPivot);

    const leftArm = new THREE.Group();
    leftArm.position.set(0.02, 0.06, 0.24);
    const lArmMesh = new THREE.Mesh(armGeo, bodyMat);
    lArmMesh.position.set(0, -0.11, 0);
    lArmMesh.castShadow = true;
    leftArm.add(lArmMesh);

    const rightArm = new THREE.Group();
    rightArm.position.set(0.02, 0.06, -0.24);
    const rArmMesh = new THREE.Mesh(armGeo, bodyMat);
    rArmMesh.position.set(0, -0.11, 0);
    rArmMesh.castShadow = true;
    rightArm.add(rArmMesh);

    const leftLeg = new THREE.Group();
    leftLeg.position.set(0.02, -0.33, 0.13);
    const lLegMesh = new THREE.Mesh(legGeo, starMat);
    lLegMesh.position.set(0.04, -0.1, 0);
    lLegMesh.scale.set(1.2, 0.82, 1.0);
    lLegMesh.castShadow = true;
    leftLeg.add(lLegMesh);

    const rightLeg = new THREE.Group();
    rightLeg.position.set(0.02, -0.33, -0.13);
    const rLegMesh = new THREE.Mesh(legGeo, starMat);
    rLegMesh.position.set(0.04, -0.1, 0);
    rLegMesh.scale.set(1.2, 0.82, 1.0);
    rLegMesh.castShadow = true;
    rightLeg.add(rLegMesh);

    root.add(leftArm, rightArm, leftLeg, rightLeg);

    return {
      root,
      leftArm,
      rightArm,
      leftLeg,
      rightLeg,
      earOrWingA: leftWingPivot,
      earOrWingB: rightWingPivot,
      tailOrHalo: starGem,
    };
  }

  public setCharacter(id: CharacterId): CharacterPreset {
    const preset = CHARACTER_PRESETS[id] ?? CHARACTER_PRESETS["coral-hop"];
    this.characterId = preset.id;
    this.maxSpeed = preset.maxSpeed;
    this.jumpVelocity = preset.jumpVelocity;

    this.activeRig.root.visible = false;
    this.activeRig = this.rigs[preset.id];
    this.activeRig.root.visible = true;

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
    this.squashScale.set(scaleX * this.baseScale, scaleY * this.baseScale, scaleX * this.baseScale);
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

    // Smooth facing yaw toward movement direction
    if (this.velocity.x > 0.35) {
      this.facingYaw = 0;
    } else if (this.velocity.x < -0.35) {
      this.facingYaw = Math.PI;
    }
    const yawDiff = this.facingYaw - this.rigContainer.rotation.y;
    this.rigContainer.rotation.y += yawDiff * (1 - Math.exp(-14 * dt));

    // Articulated walk / jump limb animation
    const speedRatio = Math.min(1, Math.abs(this.velocity.x) / this.maxSpeed);
    if (this.onGround && speedRatio > 0.08) {
      this.walkCycle += dt * (9 + speedRatio * 7);
      const swing = Math.sin(this.walkCycle) * 0.72 * speedRatio;
      this.activeRig.leftLeg.rotation.z = swing;
      this.activeRig.rightLeg.rotation.z = -swing;
      this.activeRig.leftArm.rotation.z = -swing * 0.85;
      this.activeRig.rightArm.rotation.z = swing * 0.85;
      this.activeRig.root.rotation.z = -0.08 * speedRatio;
    } else if (!this.onGround) {
      const airPose = THREE.MathUtils.clamp(this.velocity.y * 0.06, -0.5, 0.6);
      this.activeRig.leftArm.rotation.z = 0.65 + airPose;
      this.activeRig.rightArm.rotation.z = 0.65 + airPose;
      this.activeRig.leftLeg.rotation.z = -0.35;
      this.activeRig.rightLeg.rotation.z = 0.25;
      this.activeRig.root.rotation.z = 0;
    } else {
      const damp = Math.exp(-12 * dt);
      this.activeRig.leftLeg.rotation.z *= damp;
      this.activeRig.rightLeg.rotation.z *= damp;
      this.activeRig.leftArm.rotation.z *= damp;
      this.activeRig.rightArm.rotation.z *= damp;
      this.activeRig.root.rotation.z *= damp;
    }

    // Species-specific secondary motion (ears / sun halo / dino tail / fairy wings)
    if (this.characterId === "coral-hop") {
      const flap = Math.sin(elapsedSec * 10) * 0.14 + THREE.MathUtils.clamp(-this.velocity.y * 0.04, -0.35, 0.35);
      this.activeRig.earOrWingA.rotation.z = -0.12 + flap;
      this.activeRig.earOrWingB.rotation.z = -0.12 - flap * 0.7;
    } else if (this.characterId === "sunny-cloud") {
      if (this.activeRig.tailOrHalo) {
        this.activeRig.tailOrHalo.rotation.x = elapsedSec * 1.4;
      }
    } else if (this.characterId === "mint-sprout") {
      if (this.activeRig.tailOrHalo) {
        this.activeRig.tailOrHalo.rotation.y = Math.sin(elapsedSec * 8) * 0.32;
      }
      this.activeRig.earOrWingA.rotation.z = Math.sin(elapsedSec * 5) * 0.15;
    } else if (this.characterId === "star-berry") {
      const flutter = Math.sin(elapsedSec * 20) * 0.45;
      this.activeRig.earOrWingA.rotation.y = 0.2 + flutter;
      this.activeRig.earOrWingB.rotation.y = -0.2 - flutter;
    }

    // Expressive squash & stretch + idle breathing
    if (this.squashTimer > 0) {
      this.squashTimer = Math.max(0, this.squashTimer - dt);
      this.rigContainer.scale.lerp(this.squashScale, 1 - Math.exp(-14 * dt));
    } else if (this.onGround && Math.abs(this.velocity.x) < 0.2) {
      const breath = Math.sin(elapsedSec * 4.2) * 0.045;
      this.idleScale.set(
        (1 - breath * 0.6) * this.baseScale,
        (1 + breath) * this.baseScale,
        (1 - breath * 0.6) * this.baseScale
      );
      this.rigContainer.scale.lerp(this.idleScale, 1 - Math.exp(-10 * dt));
    } else {
      this.rigContainer.scale.lerp(this.neutralScale, 1 - Math.exp(-12 * dt));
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
