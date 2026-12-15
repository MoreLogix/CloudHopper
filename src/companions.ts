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

  public readonly companionGroup = new THREE.Group();
  private companionBody!: THREE.Mesh;
  private companionLeftWing!: THREE.Mesh;
  private companionRightWing!: THREE.Mesh;
  private readonly companionTarget = new THREE.Vector3();
  private companionCheerTimer = 0;

  private readonly neighbors: PlatformNeighbor[] = [];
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
