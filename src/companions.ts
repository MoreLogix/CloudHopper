import * as THREE from "three";

export type NeighborSpecies = "bunny" | "owl" | "frog" | "bear";

export interface PlatformNeighbor {
  group: THREE.Group;
  bodyRoot: THREE.Group;
  leftFeature: THREE.Object3D;
  rightFeature: THREE.Object3D;
  waveArm: THREE.Object3D;
  basePosition: THREE.Vector3;
  greeted: boolean;
  hopTimer: number;
  hebrewGreeting: string;
}

export class LivingWorldCompanions {
  public readonly group = new THREE.Group();

  public readonly companionGroup = new THREE.Group();
  private companionBody!: THREE.Group;
  private companionBodyMat!: THREE.MeshStandardMaterial;
  private companionWingMat!: THREE.MeshStandardMaterial;
  private companionLeftWing!: THREE.Mesh;
  private companionRightWing!: THREE.Mesh;
  private readonly companionTarget = new THREE.Vector3();
  private companionCheerTimer = 0;

  private readonly neighbors: PlatformNeighbor[] = [];
  private readonly geometries: THREE.BufferGeometry[] = [];
  private readonly materials: THREE.Material[] = [];

  constructor() {
    this.buildFollowingCompanion();
    this.companionGroup.scale.setScalar(1.5);
    this.group.add(this.companionGroup);
  }

  private buildFollowingCompanion(): void {
    this.companionBody = new THREE.Group();
    this.companionGroup.add(this.companionBody);

    const bodyGeo = new THREE.SphereGeometry(0.21, 20, 16);
    const headGeo = new THREE.SphereGeometry(0.16, 18, 14);
    const beakGeo = new THREE.ConeGeometry(0.045, 0.11, 10);
    const tailGeo = new THREE.ConeGeometry(0.08, 0.18, 10);
    const wingGeo = new THREE.SphereGeometry(0.14, 12, 10);
    const eyeGeo = new THREE.SphereGeometry(0.036, 10, 10);

    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xffe66d,
      emissive: 0xffb703,
      emissiveIntensity: 0.4,
      roughness: 0.28,
    });
    const wingMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xdbeeff,
      emissiveIntensity: 0.3,
      roughness: 0.3,
    });
    this.companionBodyMat = bodyMat;
    this.companionWingMat = wingMat;
    const beakMat = new THREE.MeshStandardMaterial({ color: 0xff7b00, roughness: 0.35 });
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1b2a4a });

    this.geometries.push(bodyGeo, headGeo, beakGeo, tailGeo, wingGeo, eyeGeo);
    this.materials.push(bodyMat, wingMat, beakMat, eyeMat);

    const torso = new THREE.Mesh(bodyGeo, bodyMat);
    torso.scale.set(1.15, 0.9, 0.9);
    torso.castShadow = true;

    const head = new THREE.Mesh(headGeo, bodyMat);
    head.position.set(0.16, 0.12, 0);
    head.castShadow = true;

    const beak = new THREE.Mesh(beakGeo, beakMat);
    beak.rotation.z = -Math.PI / 2;
    beak.position.set(0.32, 0.11, 0);

    const tail = new THREE.Mesh(tailGeo, bodyMat);
    tail.rotation.z = 1.15;
    tail.position.set(-0.24, 0.04, 0);

    this.companionLeftWing = new THREE.Mesh(wingGeo, wingMat);
    this.companionLeftWing.scale.set(0.65, 0.24, 1.4);
    this.companionLeftWing.position.set(-0.02, 0.08, 0.22);

    this.companionRightWing = new THREE.Mesh(wingGeo, wingMat);
    this.companionRightWing.scale.set(0.65, 0.24, 1.4);
    this.companionRightWing.position.set(-0.02, 0.08, -0.22);

    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(0.24, 0.17, 0.1);
    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.24, 0.17, -0.1);

    this.companionBody.add(
      torso,
      head,
      beak,
      tail,
      this.companionLeftWing,
      this.companionRightWing,
      leftEye,
      rightEye
    );
  }

  public addNeighbor(
    position: THREE.Vector3,
    colorHex: number,
    hebrewGreeting: string,
    species: NeighborSpecies = "bunny"
  ): void {
    const neighborGroup = new THREE.Group();
    neighborGroup.position.copy(position);

    const bodyRoot = new THREE.Group();
    bodyRoot.scale.setScalar(1.65);
    neighborGroup.add(bodyRoot);

    const mainMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.4 });
    const bellyMat = new THREE.MeshStandardMaterial({ color: 0xfff8f0, roughness: 0.5 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1b2a4a, roughness: 0.2 });
    const accentMat = new THREE.MeshStandardMaterial({ color: 0xffb703, roughness: 0.35 });
    this.materials.push(mainMat, bellyMat, darkMat, accentMat);

    const torsoGeo = new THREE.CapsuleGeometry(0.24, 0.2, 8, 14);
    const headGeo = new THREE.SphereGeometry(0.25, 20, 16);
    const eyeGeo = new THREE.SphereGeometry(0.052, 10, 10);
    const armGeo = new THREE.CapsuleGeometry(0.06, 0.16, 6, 10);
    const footGeo = new THREE.SphereGeometry(0.095, 12, 10);
    this.geometries.push(torsoGeo, headGeo, eyeGeo, armGeo, footGeo);

    const torso = new THREE.Mesh(torsoGeo, mainMat);
    torso.position.set(0, -0.08, 0);
    torso.castShadow = true;
    bodyRoot.add(torso);

    const belly = new THREE.Mesh(headGeo, bellyMat);
    belly.scale.set(0.6, 0.72, 0.72);
    belly.position.set(-0.1, -0.08, 0);
    bodyRoot.add(belly);

    const head = new THREE.Mesh(headGeo, mainMat);
    head.position.set(0, 0.26, 0);
    head.castShadow = true;
    bodyRoot.add(head);

    const leftFoot = new THREE.Mesh(footGeo, mainMat);
    leftFoot.scale.set(1.25, 0.7, 1);
    leftFoot.position.set(-0.04, -0.34, 0.13);
    const rightFoot = new THREE.Mesh(footGeo, mainMat);
    rightFoot.scale.set(1.25, 0.7, 1);
    rightFoot.position.set(-0.04, -0.34, -0.13);
    bodyRoot.add(leftFoot, rightFoot);

    const waveArm = new THREE.Group();
    waveArm.position.set(0, 0.04, 0.25);
    const waveArmMesh = new THREE.Mesh(armGeo, mainMat);
    waveArmMesh.position.set(0, 0.1, 0);
    waveArm.add(waveArmMesh);
    bodyRoot.add(waveArm);

    const otherArm = new THREE.Mesh(armGeo, mainMat);
    otherArm.position.set(0, -0.06, -0.25);
    otherArm.rotation.x = 0.2;
    bodyRoot.add(otherArm);

    let leftFeature: THREE.Object3D = waveArm;
    let rightFeature: THREE.Object3D = otherArm;

    if (species === "bunny") {
      const earGeo = new THREE.CapsuleGeometry(0.065, 0.28, 6, 10);
      this.geometries.push(earGeo);
      const lEar = new THREE.Mesh(earGeo, mainMat);
      lEar.position.set(0, 0.3, 0.12);
      lEar.rotation.x = 0.18;
      const rEar = new THREE.Mesh(earGeo, mainMat);
      rEar.position.set(0, 0.3, -0.12);
      rEar.rotation.x = -0.18;
      head.add(lEar, rEar);
      leftFeature = lEar;
      rightFeature = rEar;
    } else if (species === "owl") {
      const wingGeo = new THREE.SphereGeometry(0.18, 12, 10);
      const beakGeo = new THREE.ConeGeometry(0.055, 0.12, 10);
      this.geometries.push(wingGeo, beakGeo);
      const lWing = new THREE.Mesh(wingGeo, mainMat);
      lWing.scale.set(0.6, 1.1, 0.45);
      lWing.position.set(0, -0.04, 0.26);
      const rWing = new THREE.Mesh(wingGeo, mainMat);
      rWing.scale.set(0.6, 1.1, 0.45);
      rWing.position.set(0, -0.04, -0.26);
      const beak = new THREE.Mesh(beakGeo, accentMat);
      beak.rotation.z = Math.PI / 2;
      beak.position.set(-0.27, 0, 0);
      bodyRoot.add(lWing, rWing);
      head.add(beak);
      leftFeature = lWing;
      rightFeature = rWing;
    } else if (species === "frog") {
      const eyeBumpGeo = new THREE.SphereGeometry(0.095, 12, 12);
      this.geometries.push(eyeBumpGeo);
      const lBump = new THREE.Mesh(eyeBumpGeo, mainMat);
      lBump.position.set(-0.08, 0.23, 0.13);
      const rBump = new THREE.Mesh(eyeBumpGeo, mainMat);
      rBump.position.set(-0.08, 0.23, -0.13);
      head.add(lBump, rBump);
      leftFeature = lBump;
      rightFeature = rBump;
    } else {
      const earGeo = new THREE.SphereGeometry(0.095, 12, 12);
      this.geometries.push(earGeo);
      const lEar = new THREE.Mesh(earGeo, mainMat);
      lEar.position.set(0, 0.21, 0.18);
      const rEar = new THREE.Mesh(earGeo, mainMat);
      rEar.position.set(0, 0.21, -0.18);
      head.add(lEar, rEar);
      leftFeature = lEar;
      rightFeature = rEar;
    }

    const leftEye = new THREE.Mesh(eyeGeo, darkMat);
    leftEye.position.set(-0.21, 0.06, 0.11);
    const rightEye = new THREE.Mesh(eyeGeo, darkMat);
    rightEye.position.set(-0.21, 0.06, -0.11);
    head.add(leftEye, rightEye);

    this.group.add(neighborGroup);

    this.neighbors.push({
      group: neighborGroup,
      bodyRoot,
      leftFeature,
      rightFeature,
      waveArm,
      basePosition: position.clone(),
      greeted: false,
      hopTimer: 0,
      hebrewGreeting,
    });
  }

  public setCompanionTheme(bodyHex: number, wingHex: number): void {
    this.companionBodyMat.color.setHex(bodyHex);
    this.companionBodyMat.emissive.setHex(bodyHex);
    this.companionWingMat.color.setHex(wingHex);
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

    for (const neighbor of this.neighbors) {
      const dist = playerPos.distanceTo(neighbor.group.position);

      neighbor.leftFeature.rotation.z = Math.sin(elapsedSec * 3.5 + neighbor.basePosition.x) * 0.14;
      neighbor.rightFeature.rotation.z = -Math.sin(elapsedSec * 3.5 + neighbor.basePosition.x) * 0.14;

      if (dist < 4.5) {
        neighbor.bodyRoot.rotation.y = playerPos.x >= neighbor.group.position.x ? Math.PI : 0;
        neighbor.waveArm.rotation.x = Math.sin(elapsedSec * 10) * 0.45;
      } else {
        neighbor.waveArm.rotation.x *= Math.exp(-8 * dt);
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
