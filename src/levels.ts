import * as THREE from "three";

export interface MovingPlatformMotion {
  baseX: number;
  baseY: number;
  amplitudeX: number;
  amplitudeY: number;
  speed: number;
  phase: number;
  pattern?: "lissajous" | "horizontal" | "elevator" | "figure8";
}

export interface PlatformBox {
  mesh: THREE.Object3D;
  width: number;
  height: number;
  baseY: number;
  sinkOffset: number;
  stoodOnThisFrame: boolean;
  isSinking: boolean;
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

export interface BumperObstacle {
  mesh: THREE.Mesh;
  baseX: number;
  baseY: number;
  patrolX: number;
  speed: number;
  phase: number;
  radius: number;
}

export interface GateDefinition {
  switchPos: THREE.Vector3;
  gatePos: THREE.Vector3;
}

export interface WindZone {
  mesh: THREE.Mesh;
  x: number;
  y: number;
  width: number;
  height: number;
  forceX: number;
  forceY: number;
}

export interface CloudMonster {
  group: THREE.Group;
  baseX: number;
  baseY: number;
  patrolX: number;
  speed: number;
  phase: number;
  radius: number;
  defeated: boolean;
}

export interface SweepPusher {
  mesh: THREE.Mesh;
  baseX: number;
  baseY: number;
  patrolX: number;
  speed: number;
  phase: number;
  radius: number;
}

export interface StageDefinition {
  index: number;
  hebrewTitle: string;
  skyColor: number;
  skyBottomColor: number;
  isDarkSky: boolean;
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
    isSinking?: boolean;
    motion?: MovingPlatformMotion;
  }[];
  stars: THREE.Vector3[];
  bumpers: {
    x: number;
    y: number;
    patrolX: number;
    speed: number;
    phase: number;
  }[];
  windZones?: {
    x: number;
    y: number;
    width: number;
    height: number;
    forceX: number;
    forceY: number;
  }[];
  monsters?: {
    x: number;
    y: number;
    patrolX: number;
    speed: number;
    phase: number;
    species?: number;
    colorIndex?: number;
  }[];
  sweeps?: {
    x: number;
    y: number;
    patrolX: number;
    speed: number;
    phase: number;
  }[];
  gate?: GateDefinition;
}

export const STAGE_DEFINITIONS: StageDefinition[] = [
  {
    index: 0,
    hebrewTitle: "שלב 1: עננים קופצניים",
    skyColor: 0x4ea8de,
    skyBottomColor: 0xcaf0f8,
    isDarkSky: false,
    startSpawn: new THREE.Vector3(0, 2.4, 0),
    goalPosition: new THREE.Vector3(44.5, 8.6, 0),
    platforms: [
      { x: 0, y: 0, width: 5.8, height: 0.75, depth: 3.4, color: 0x4ecdc4, isSpring: false },
      { x: 6.0, y: 1.0, width: 4.4, height: 0.75, depth: 3.2, color: 0xffe66d, isSpring: false },
      { x: 11.4, y: 2.0, width: 2.8, height: 0.75, depth: 2.8, color: 0xff9f1c, isSpring: true },
      // High bonus cloud above spring
      { x: 14.5, y: 5.2, width: 3.6, height: 0.65, depth: 2.8, color: 0xffb5a7, isSpring: false, isSinking: true },
      // Lower moving ferry cloud
      {
        x: 17.5,
        y: 3.4,
        width: 4.4,
        height: 0.75,
        depth: 3.2,
        color: 0xffffff,
        isSpring: false,
        motion: { baseX: 17.5, baseY: 3.4, amplitudeX: 1.8, amplitudeY: 0.25, speed: 1.25, phase: 0 },
      },
      { x: 23.6, y: 4.3, width: 5.4, height: 0.75, depth: 3.2, color: 0x4ecdc4, isSpring: false },
      { x: 29.4, y: 5.2, width: 3.8, height: 0.75, depth: 3.0, color: 0xf4a261, isSpring: false, isSinking: true },
      {
        x: 34.6,
        y: 6.2,
        width: 4.0,
        height: 0.75,
        depth: 3.2,
        color: 0xffffff,
        isSpring: false,
        motion: { baseX: 34.6, baseY: 6.2, amplitudeX: 0.4, amplitudeY: 1.15, speed: 1.35, phase: 0.8 },
      },
      { x: 39.6, y: 6.8, width: 2.8, height: 0.75, depth: 2.8, color: 0xff9f1c, isSpring: true },
      { x: 43.8, y: 7.0, width: 5.6, height: 0.75, depth: 3.4, color: 0x06d6a0, isSpring: false },
    ],
    stars: [
      new THREE.Vector3(3.0, 1.9, 0),
      new THREE.Vector3(6.0, 2.7, 0),
      new THREE.Vector3(14.5, 6.8, 0),
      new THREE.Vector3(17.5, 5.2, 0),
      new THREE.Vector3(23.6, 6.1, 0),
      new THREE.Vector3(29.4, 6.9, 0),
      new THREE.Vector3(34.6, 8.6, 0),
      new THREE.Vector3(41.8, 8.8, 0),
    ],
    bumpers: [
      { x: 6.0, y: 1.95, patrolX: 1.5, speed: 1.8, phase: 0.4 },
      { x: 17.5, y: 4.35, patrolX: 1.4, speed: 1.6, phase: 1.1 },
      { x: 23.6, y: 5.25, patrolX: 1.8, speed: 1.9, phase: 0 },
      { x: 42.2, y: 7.95, patrolX: 1.4, speed: 1.8, phase: 1.2 },
    ],
    monsters: [
      { x: 6.0, y: 1.95, patrolX: 1.5, speed: 1.6, phase: 2.1 },
      { x: 23.6, y: 5.25, patrolX: 1.7, speed: 1.7, phase: 1.4 },
      { x: 29.4, y: 6.15, patrolX: 1.1, speed: 1.6, phase: 0.5 },
      { x: 44.2, y: 7.95, patrolX: 1.3, speed: 1.8, phase: 1.0 },
    ],
    sweeps: [
      { x: 23.6, y: 5.55, patrolX: 1.6, speed: 2.1, phase: 0.7 },
    ],
  },
  {
    index: 1,
    hebrewTitle: "שלב 2: פסגת הכוכבים",
    skyColor: 0x050816,
    skyBottomColor: 0x162044,
    isDarkSky: true,
    startSpawn: new THREE.Vector3(0, 2.4, 0),
    goalPosition: new THREE.Vector3(52.2, 8.8, 0),
    platforms: [
      { x: 0, y: 0.2, width: 5.2, height: 0.75, depth: 3.2, color: 0x06d6a0, isSpring: false },
      {
        x: 6.0,
        y: 2.2,
        width: 4.0,
        height: 0.75,
        depth: 3.2,
        color: 0xffffff,
        isSpring: false,
        motion: { baseX: 6.0, baseY: 2.2, amplitudeX: 1.5, amplitudeY: 0.3, speed: 1.35, phase: 0.4 },
      },
      { x: 11.8, y: 3.6, width: 4.8, height: 0.75, depth: 3.2, color: 0xffe66d, isSpring: false },
      { x: 17.4, y: 4.2, width: 2.8, height: 0.75, depth: 2.8, color: 0xff9f1c, isSpring: true },
      // Peak then dip down into a valley!
      { x: 22.8, y: 6.8, width: 4.2, height: 0.75, depth: 3.0, color: 0xffb5a7, isSpring: false, isSinking: true },
      { x: 28.4, y: 3.2, width: 4.8, height: 0.75, depth: 3.2, color: 0x4ecdc4, isSpring: false },
      {
        x: 34.4,
        y: 1.8,
        width: 3.8,
        height: 0.75,
        depth: 3.2,
        color: 0xffffff,
        isSpring: false,
        motion: { baseX: 34.4, baseY: 1.8, amplitudeX: 1.6, amplitudeY: 0.7, speed: 1.5, phase: 1.4 },
      },
      { x: 40.2, y: 3.4, width: 2.8, height: 0.75, depth: 2.8, color: 0xff9f1c, isSpring: true },
      { x: 45.4, y: 6.8, width: 3.8, height: 0.75, depth: 3.0, color: 0xf4a261, isSpring: false, isSinking: true },
      { x: 51.2, y: 7.2, width: 5.6, height: 0.75, depth: 3.4, color: 0x4ecdc4, isSpring: false },
    ],
    stars: [
      new THREE.Vector3(3.0, 2.0, 0),
      new THREE.Vector3(6.0, 4.0, 0),
      new THREE.Vector3(11.8, 5.5, 0),
      new THREE.Vector3(17.4, 7.4, 0),
      new THREE.Vector3(22.8, 8.6, 0),
      new THREE.Vector3(28.4, 5.0, 0),
      new THREE.Vector3(34.4, 3.8, 0),
      new THREE.Vector3(40.2, 6.6, 0),
      new THREE.Vector3(45.4, 8.6, 0),
      new THREE.Vector3(49.2, 9.0, 0),
    ],
    bumpers: [
      { x: 6.0, y: 3.15, patrolX: 1.4, speed: 1.8, phase: 0.9 },
      { x: 11.8, y: 4.55, patrolX: 1.6, speed: 1.9, phase: 0.2 },
      { x: 22.8, y: 7.75, patrolX: 1.3, speed: 1.7, phase: 1.1 },
      { x: 28.4, y: 4.15, patrolX: 1.7, speed: 2.0, phase: 1.5 },
      { x: 49.5, y: 8.15, patrolX: 1.3, speed: 1.9, phase: 2.2 },
    ],
    monsters: [
      { x: 11.8, y: 4.55, patrolX: 1.6, speed: 1.7, phase: 1.8 },
      { x: 28.4, y: 4.15, patrolX: 1.6, speed: 1.8, phase: 0.3 },
      { x: 45.4, y: 7.75, patrolX: 1.2, speed: 1.7, phase: 1.2 },
      { x: 51.2, y: 8.15, patrolX: 1.5, speed: 1.9, phase: 0.4 },
    ],
    sweeps: [
      { x: 11.8, y: 4.85, patrolX: 1.5, speed: 2.2, phase: 0 },
      { x: 51.2, y: 8.45, patrolX: 1.5, speed: 2.1, phase: 1.4 },
    ],
  },
  {
    index: 2,
    hebrewTitle: "שלב 3: ממלכת הקשת",
    skyColor: 0x48bfe3,
    skyBottomColor: 0xe0fbfc,
    isDarkSky: false,
    startSpawn: new THREE.Vector3(0, 2.4, 0),
    goalPosition: new THREE.Vector3(59.6, 7.1, 0),
    platforms: [
      { x: 0, y: 0.2, width: 5.4, height: 0.75, depth: 3.4, color: 0xc77dff, isSpring: false },
      { x: 6.2, y: 2.0, width: 3.8, height: 0.75, depth: 3.0, color: 0xffb5a7, isSpring: false, isSinking: true },
      { x: 11.8, y: 2.6, width: 2.8, height: 0.75, depth: 2.8, color: 0xff9f1c, isSpring: true },
      // Wave 1 peak -> dip down to y=2.0 -> Wave 2 peak
      {
        x: 17.6,
        y: 5.4,
        width: 4.2,
        height: 0.75,
        depth: 3.2,
        color: 0xffffff,
        isSpring: false,
        motion: { baseX: 17.6, baseY: 5.4, amplitudeX: 1.8, amplitudeY: 0.4, speed: 1.55, phase: 0 },
      },
      { x: 24.0, y: 2.0, width: 5.2, height: 0.75, depth: 3.2, color: 0xffe66d, isSpring: false },
      { x: 30.0, y: 3.8, width: 3.6, height: 0.75, depth: 3.0, color: 0xf4a261, isSpring: false, isSinking: true },
      { x: 35.6, y: 5.4, width: 2.8, height: 0.75, depth: 2.8, color: 0xff9f1c, isSpring: true },
      // Switch island (high peak)
      { x: 40.4, y: 9.6, width: 4.0, height: 0.75, depth: 3.0, color: 0x80ed99, isSpring: false },
      // Lower meadow path
      { x: 42.0, y: 6.4, width: 4.6, height: 0.75, depth: 3.2, color: 0x4ecdc4, isSpring: false },
      {
        x: 48.2,
        y: 4.6,
        width: 4.0,
        height: 0.75,
        depth: 3.2,
        color: 0xffffff,
        isSpring: false,
        motion: { baseX: 48.2, baseY: 4.6, amplitudeX: 1.5, amplitudeY: 0.9, speed: 1.6, phase: 1.1 },
      },
      { x: 54.0, y: 5.2, width: 3.8, height: 0.75, depth: 3.0, color: 0xffb5a7, isSpring: false, isSinking: true },
      { x: 58.8, y: 5.5, width: 5.8, height: 0.75, depth: 3.4, color: 0x06d6a0, isSpring: false },
    ],
    stars: [
      new THREE.Vector3(3.1, 2.0, 0),
      new THREE.Vector3(6.2, 3.8, 0),
      new THREE.Vector3(11.8, 5.8, 0),
      new THREE.Vector3(17.6, 7.4, 0),
      new THREE.Vector3(24.0, 3.9, 0),
      new THREE.Vector3(30.0, 5.6, 0),
      new THREE.Vector3(35.6, 8.6, 0),
      new THREE.Vector3(40.4, 11.4, 0),
      new THREE.Vector3(42.0, 8.2, 0),
      new THREE.Vector3(48.2, 6.8, 0),
      new THREE.Vector3(54.0, 7.0, 0),
      new THREE.Vector3(57.2, 7.3, 0),
    ],
    bumpers: [
      { x: 6.2, y: 2.95, patrolX: 1.3, speed: 1.8, phase: 0.1 },
      { x: 24.0, y: 2.95, patrolX: 1.8, speed: 2.0, phase: 0.5 },
      { x: 30.0, y: 4.75, patrolX: 1.2, speed: 1.8, phase: 1.3 },
      { x: 42.0, y: 7.35, patrolX: 1.6, speed: 2.0, phase: 1.7 },
      { x: 57.0, y: 6.45, patrolX: 1.2, speed: 1.9, phase: 2.4 },
    ],
    monsters: [
      { x: 24.0, y: 2.95, patrolX: 1.7, speed: 1.9, phase: 2.0 },
      { x: 40.4, y: 10.55, patrolX: 1.2, speed: 1.7, phase: 0.9 },
      { x: 42.0, y: 7.35, patrolX: 1.5, speed: 2.0, phase: 0.3 },
      { x: 54.0, y: 6.15, patrolX: 1.2, speed: 1.8, phase: 1.6 },
      { x: 59.0, y: 6.45, patrolX: 1.3, speed: 1.9, phase: 1.1 },
    ],
    sweeps: [
      { x: 24.0, y: 3.25, patrolX: 1.6, speed: 2.3, phase: 0.4 },
      { x: 42.0, y: 7.65, patrolX: 1.5, speed: 2.2, phase: 1.8 },
    ],
    gate: {
      switchPos: new THREE.Vector3(40.4, 10.15, 0),
      gatePos: new THREE.Vector3(56.5, 7.1, 0),
    },
  },
  {
    index: 3,
    hebrewTitle: "שלב 4: עמק הרוחות",
    skyColor: 0x080c24,
    skyBottomColor: 0x221647,
    isDarkSky: true,
    startSpawn: new THREE.Vector3(0, 8.2, 0),
    goalPosition: new THREE.Vector3(64.5, 8.1, 0),
    platforms: [
      // Start high -> descend into deep canyon (y=-2.0) -> climb back up!
      { x: 0, y: 6.0, width: 5.4, height: 0.75, depth: 3.4, color: 0x4ecdc4, isSpring: false },
      { x: 6.2, y: 3.5, width: 4.4, height: 0.75, depth: 3.2, color: 0xffe66d, isSpring: false },
      { x: 12.0, y: 0.5, width: 3.6, height: 0.75, depth: 3.0, color: 0xffb5a7, isSpring: false, isSinking: true },
      { x: 17.4, y: -2.0, width: 3.2, height: 0.75, depth: 2.8, color: 0xff9f1c, isSpring: true },
      {
        x: 23.0,
        y: 1.2,
        width: 4.2,
        height: 0.75,
        depth: 3.2,
        color: 0xffffff,
        isSpring: false,
        motion: { baseX: 23.0, baseY: 1.2, amplitudeX: 1.8, amplitudeY: 0.5, speed: 1.6, phase: 0 },
      },
      { x: 29.4, y: 2.8, width: 5.2, height: 0.75, depth: 3.2, color: 0x06d6a0, isSpring: false },
      { x: 35.6, y: 0.6, width: 3.8, height: 0.75, depth: 3.0, color: 0xf4a261, isSpring: false, isSinking: true },
      { x: 41.2, y: 2.4, width: 4.8, height: 0.75, depth: 3.2, color: 0xffe66d, isSpring: false },
      { x: 46.8, y: 3.4, width: 2.8, height: 0.75, depth: 2.8, color: 0xff9f1c, isSpring: true },
      {
        x: 52.6,
        y: 6.0,
        width: 4.0,
        height: 0.75,
        depth: 3.2,
        color: 0xffffff,
        isSpring: false,
        motion: { baseX: 52.6, baseY: 6.0, amplitudeX: 1.5, amplitudeY: 1.1, speed: 1.7, phase: 1.2 },
      },
      { x: 58.6, y: 6.2, width: 3.8, height: 0.75, depth: 3.0, color: 0xffb5a7, isSpring: false, isSinking: true },
      { x: 63.8, y: 6.5, width: 5.6, height: 0.75, depth: 3.4, color: 0x4ecdc4, isSpring: false },
    ],
    stars: [
      new THREE.Vector3(3.1, 7.2, 0),
      new THREE.Vector3(6.2, 5.3, 0),
      new THREE.Vector3(12.0, 2.3, 0),
      new THREE.Vector3(17.4, 1.2, 0),
      new THREE.Vector3(23.0, 3.3, 0),
      new THREE.Vector3(29.4, 4.6, 0),
      new THREE.Vector3(35.6, 2.4, 0),
      new THREE.Vector3(41.2, 4.2, 0),
      new THREE.Vector3(46.8, 6.6, 0),
      new THREE.Vector3(52.6, 8.4, 0),
      new THREE.Vector3(58.6, 8.0, 0),
      new THREE.Vector3(62.0, 8.3, 0),
    ],
    bumpers: [
      { x: 6.2, y: 4.45, patrolX: 1.5, speed: 1.9, phase: 0 },
      { x: 12.0, y: 1.45, patrolX: 1.2, speed: 1.8, phase: 0.6 },
      { x: 29.4, y: 3.75, patrolX: 1.8, speed: 2.0, phase: 0.8 },
      { x: 41.2, y: 3.35, patrolX: 1.7, speed: 2.1, phase: 1.5 },
      { x: 62.0, y: 7.45, patrolX: 1.3, speed: 2.0, phase: 2.2 },
    ],
    windZones: [
      { x: 14.5, y: 0.2, width: 2.8, height: 3.6, forceX: -2.4, forceY: 3.0 },
      { x: 38.4, y: 2.8, width: 2.8, height: 3.8, forceX: -2.8, forceY: 3.2 },
    ],
    monsters: [
      { x: 6.2, y: 4.45, patrolX: 1.5, speed: 1.7, phase: 1.5 },
      { x: 29.4, y: 3.75, patrolX: 1.7, speed: 2.0, phase: 0.2 },
      { x: 35.6, y: 1.55, patrolX: 1.2, speed: 1.8, phase: 0.9 },
      { x: 41.2, y: 3.35, patrolX: 1.6, speed: 1.9, phase: 2.1 },
      { x: 63.8, y: 7.45, patrolX: 1.4, speed: 2.0, phase: 1.1 },
    ],
    sweeps: [
      { x: 29.4, y: 4.05, patrolX: 1.6, speed: 2.3, phase: 0.2 },
      { x: 41.2, y: 3.65, patrolX: 1.5, speed: 2.4, phase: 1.6 },
    ],
  },
  {
    index: 4,
    hebrewTitle: "שלב 5: גשר השקיעה",
    skyColor: 0x5a189a,
    skyBottomColor: 0xff85a1,
    isDarkSky: false,
    startSpawn: new THREE.Vector3(0, 2.4, 0),
    goalPosition: new THREE.Vector3(70.5, 6.1, 0),
    platforms: [
      // Peak 1 (y=7.5) -> low sunset bridge (y=0.0) -> Peak 2 (y=9.0) -> descent to y=4.5
      { x: 0, y: 0.2, width: 5.4, height: 0.75, depth: 3.4, color: 0xff9f1c, isSpring: false },
      { x: 6.2, y: 2.2, width: 3.6, height: 0.75, depth: 3.0, color: 0xf4a261, isSpring: false, isSinking: true },
      {
        x: 12.0,
        y: 4.4,
        width: 4.0,
        height: 0.75,
        depth: 3.2,
        color: 0xffffff,
        isSpring: false,
        motion: { baseX: 12.0, baseY: 4.4, amplitudeX: 1.6, amplitudeY: 0.4, speed: 1.6, phase: 0.3 },
      },
      { x: 18.0, y: 6.5, width: 4.8, height: 0.75, depth: 3.2, color: 0xffe66d, isSpring: false },
      { x: 23.6, y: 3.0, width: 3.8, height: 0.75, depth: 3.0, color: 0xffb5a7, isSpring: false, isSinking: true },
      { x: 29.0, y: 0.0, width: 4.4, height: 0.75, depth: 3.0, color: 0xff9f1c, isSpring: true },
      { x: 34.8, y: 3.6, width: 5.0, height: 0.75, depth: 3.2, color: 0x4ecdc4, isSpring: false },
      {
        x: 41.0,
        y: 5.6,
        width: 3.8,
        height: 0.75,
        depth: 3.2,
        color: 0xffffff,
        isSpring: false,
        motion: { baseX: 41.0, baseY: 5.6, amplitudeX: 1.7, amplitudeY: 0.8, speed: 1.65, phase: 1.0 },
      },
      { x: 46.8, y: 6.4, width: 2.8, height: 0.75, depth: 2.8, color: 0xff9f1c, isSpring: true },
      // Switch high peak
      { x: 51.6, y: 9.8, width: 3.8, height: 0.75, depth: 3.0, color: 0x80ed99, isSpring: false },
      // Descent to sunset island
      { x: 52.8, y: 7.2, width: 4.6, height: 0.75, depth: 3.2, color: 0x06d6a0, isSpring: false },
      { x: 58.6, y: 5.4, width: 3.6, height: 0.75, depth: 3.0, color: 0xf4a261, isSpring: false, isSinking: true },
      {
        x: 64.2,
        y: 4.4,
        width: 3.8,
        height: 0.75,
        depth: 3.2,
        color: 0xffffff,
        isSpring: false,
        motion: { baseX: 64.2, baseY: 4.4, amplitudeX: 1.2, amplitudeY: 0.6, speed: 1.75, phase: 2.1 },
      },
      { x: 69.8, y: 4.5, width: 5.6, height: 0.75, depth: 3.4, color: 0xc77dff, isSpring: false },
    ],
    stars: [
      new THREE.Vector3(3.1, 2.0, 0),
      new THREE.Vector3(6.2, 4.0, 0),
      new THREE.Vector3(12.0, 6.4, 0),
      new THREE.Vector3(18.0, 8.3, 0),
      new THREE.Vector3(23.6, 4.8, 0),
      new THREE.Vector3(29.0, 3.2, 0),
      new THREE.Vector3(34.8, 5.4, 0),
      new THREE.Vector3(41.0, 7.8, 0),
      new THREE.Vector3(46.8, 9.6, 0),
      new THREE.Vector3(51.6, 11.6, 0),
      new THREE.Vector3(52.8, 9.0, 0),
      new THREE.Vector3(58.6, 7.2, 0),
      new THREE.Vector3(64.2, 6.4, 0),
      new THREE.Vector3(68.0, 6.3, 0),
    ],
    bumpers: [
      { x: 6.2, y: 3.15, patrolX: 1.2, speed: 1.9, phase: 0.4 },
      { x: 18.0, y: 7.45, patrolX: 1.7, speed: 2.0, phase: 0.1 },
      { x: 29.0, y: 0.95, patrolX: 1.4, speed: 1.8, phase: 0.9 },
      { x: 34.8, y: 4.55, patrolX: 1.8, speed: 2.1, phase: 1.2 },
      { x: 52.8, y: 8.15, patrolX: 1.6, speed: 2.0, phase: 0.6 },
      { x: 67.8, y: 5.45, patrolX: 1.2, speed: 2.0, phase: 2.0 },
    ],
    windZones: [
      { x: 26.2, y: 2.4, width: 2.6, height: 3.6, forceX: -2.6, forceY: 3.4 },
    ],
    monsters: [
      { x: 18.0, y: 7.45, patrolX: 1.6, speed: 1.9, phase: 2.2 },
      { x: 34.8, y: 4.55, patrolX: 1.7, speed: 2.0, phase: 0.4 },
      { x: 51.6, y: 10.75, patrolX: 1.1, speed: 1.8, phase: 1.0 },
      { x: 52.8, y: 8.15, patrolX: 1.5, speed: 2.0, phase: 1.7 },
      { x: 69.8, y: 5.45, patrolX: 1.4, speed: 2.0, phase: 1.5 },
    ],
    sweeps: [
      { x: 18.0, y: 7.75, patrolX: 1.6, speed: 2.3, phase: 0.3 },
      { x: 34.8, y: 4.85, patrolX: 1.6, speed: 2.4, phase: 1.5 },
      { x: 52.8, y: 8.45, patrolX: 1.5, speed: 2.3, phase: 0.8 },
    ],
    gate: {
      switchPos: new THREE.Vector3(51.6, 10.35, 0),
      gatePos: new THREE.Vector3(67.5, 6.1, 0),
    },
  },
  {
    index: 5,
    hebrewTitle: "שלב 6: ארמון העננים",
    skyColor: 0x03050f,
    skyBottomColor: 0x120b29,
    isDarkSky: true,
    startSpawn: new THREE.Vector3(0, 6.2, 0),
    goalPosition: new THREE.Vector3(77.5, 9.1, 0),
    platforms: [
      // Grand rollercoaster: start y=4 -> climb to 9.0 -> plunge to -1.5 -> elevator to 6.5 -> peak 11.2 -> palace descent 7.5
      { x: 0, y: 4.0, width: 5.2, height: 0.75, depth: 3.4, color: 0x06d6a0, isSpring: false },
      { x: 6.0, y: 5.8, width: 3.6, height: 0.75, depth: 3.0, color: 0xffb5a7, isSpring: false, isSinking: true },
      {
        x: 11.8,
        y: 7.6,
        width: 3.8,
        height: 0.75,
        depth: 3.2,
        color: 0xffffff,
        isSpring: false,
        motion: { baseX: 11.8, baseY: 7.6, amplitudeX: 1.7, amplitudeY: 0.5, speed: 1.75, phase: 0 },
      },
      { x: 17.6, y: 9.0, width: 4.6, height: 0.75, depth: 3.2, color: 0xffe66d, isSpring: false },
      // Plunge down!
      { x: 23.2, y: 4.8, width: 3.8, height: 0.75, depth: 3.0, color: 0xf4a261, isSpring: false, isSinking: true },
      { x: 28.8, y: 1.2, width: 3.8, height: 0.75, depth: 3.0, color: 0xffb5a7, isSpring: false, isSinking: true },
      { x: 34.6, y: -1.5, width: 5.0, height: 0.75, depth: 3.2, color: 0x4ecdc4, isSpring: false },
      {
        x: 40.8,
        y: 2.0,
        width: 3.8,
        height: 0.75,
        depth: 3.2,
        color: 0xffffff,
        isSpring: false,
        motion: { baseX: 40.8, baseY: 2.0, amplitudeX: 1.2, amplitudeY: 1.6, speed: 1.8, phase: 0.9 },
      },
      { x: 46.8, y: 5.2, width: 4.8, height: 0.75, depth: 3.2, color: 0xc77dff, isSpring: false },
      { x: 52.6, y: 6.4, width: 2.8, height: 0.75, depth: 2.8, color: 0xff9f1c, isSpring: true },
      // Switch high peak
      { x: 57.6, y: 10.6, width: 3.8, height: 0.75, depth: 3.0, color: 0x80ed99, isSpring: false },
      // Descent to Palace
      { x: 58.6, y: 7.8, width: 4.6, height: 0.75, depth: 3.2, color: 0xffe66d, isSpring: false },
      { x: 64.6, y: 6.8, width: 3.6, height: 0.75, depth: 3.0, color: 0xffb5a7, isSpring: false, isSinking: true },
      {
        x: 70.6,
        y: 7.2,
        width: 3.8,
        height: 0.75,
        depth: 3.2,
        color: 0xffffff,
        isSpring: false,
        motion: { baseX: 70.6, baseY: 7.2, amplitudeX: 1.5, amplitudeY: 0.8, speed: 1.85, phase: 1.6 },
      },
      { x: 76.8, y: 7.5, width: 5.8, height: 0.75, depth: 3.4, color: 0x06d6a0, isSpring: false },
    ],
    stars: [
      new THREE.Vector3(3.0, 5.8, 0),
      new THREE.Vector3(6.0, 7.6, 0),
      new THREE.Vector3(11.8, 9.7, 0),
      new THREE.Vector3(17.6, 10.8, 0),
      new THREE.Vector3(23.2, 6.6, 0),
      new THREE.Vector3(28.8, 3.0, 0),
      new THREE.Vector3(34.6, 0.3, 0),
      new THREE.Vector3(40.8, 4.4, 0),
      new THREE.Vector3(46.8, 7.0, 0),
      new THREE.Vector3(52.6, 9.6, 0),
      new THREE.Vector3(57.6, 12.4, 0),
      new THREE.Vector3(58.6, 9.6, 0),
      new THREE.Vector3(64.6, 8.6, 0),
      new THREE.Vector3(70.6, 9.2, 0),
      new THREE.Vector3(75.0, 9.3, 0),
    ],
    bumpers: [
      { x: 6.0, y: 6.75, patrolX: 1.2, speed: 2.0, phase: 0.3 },
      { x: 17.6, y: 9.95, patrolX: 1.7, speed: 2.1, phase: 0 },
      { x: 28.8, y: 2.15, patrolX: 1.3, speed: 1.9, phase: 0.7 },
      { x: 34.6, y: -0.55, patrolX: 1.8, speed: 2.1, phase: 1.0 },
      { x: 46.8, y: 6.15, patrolX: 1.7, speed: 2.2, phase: 1.8 },
      { x: 58.6, y: 8.75, patrolX: 1.6, speed: 2.1, phase: 0.5 },
      { x: 75.2, y: 8.45, patrolX: 1.3, speed: 2.1, phase: 2.3 },
    ],
    windZones: [
      { x: 26.0, y: 3.6, width: 2.6, height: 3.8, forceX: -2.8, forceY: 3.4 },
      { x: 55.2, y: 8.8, width: 2.6, height: 3.8, forceX: -2.8, forceY: 3.4 },
    ],
    monsters: [
      { x: 17.6, y: 9.95, patrolX: 1.6, speed: 2.0, phase: 1.7 },
      { x: 34.6, y: -0.55, patrolX: 1.7, speed: 2.1, phase: 0.3 },
      { x: 46.8, y: 6.15, patrolX: 1.6, speed: 2.1, phase: 1.1 },
      { x: 57.6, y: 11.55, patrolX: 1.1, speed: 1.9, phase: 0.2 },
      { x: 58.6, y: 8.75, patrolX: 1.5, speed: 2.1, phase: 1.4 },
      { x: 76.8, y: 8.45, patrolX: 1.4, speed: 2.1, phase: 0.8 },
    ],
    sweeps: [
      { x: 17.6, y: 10.25, patrolX: 1.6, speed: 2.4, phase: 0.1 },
      { x: 34.6, y: -0.25, patrolX: 1.7, speed: 2.4, phase: 1.2 },
      { x: 46.8, y: 6.45, patrolX: 1.6, speed: 2.5, phase: 0.7 },
      { x: 76.8, y: 8.75, patrolX: 1.4, speed: 2.4, phase: 1.9 },
    ],
    gate: {
      switchPos: new THREE.Vector3(57.6, 11.15, 0),
      gatePos: new THREE.Vector3(74.4, 9.1, 0),
    },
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
  public readonly bumpers: BumperObstacle[] = [];
  public readonly windZones: WindZone[] = [];
  public readonly monsters: CloudMonster[] = [];
  public readonly sweeps: SweepPusher[] = [];
  public readonly goalMesh: THREE.Mesh;
  public readonly particles = new ParticleBurstPool(72);

  public gateActive = false;
  public gateOpen = false;
  public readonly gatePosition = new THREE.Vector3();
  private gateSwitchMesh: THREE.Mesh;
  private gateBarrierMesh: THREE.Mesh;
  private gateSwitchPos = new THREE.Vector3();
  private gateBaseY = 0;

  public currentStageIndex = 0;
  public readonly startSpawn = new THREE.Vector3(0, 2.2, 0);
  public fallThresholdY = -8;

  private goalBaseY = 6.3;
  private celebrating = false;

  private readonly deckGeo: THREE.BoxGeometry;
  private readonly puffGeo: THREE.SphereGeometry;
  private readonly springCoilGeo: THREE.TorusGeometry;
  private readonly springCoilMat: THREE.MeshStandardMaterial;
  private readonly starGeo: THREE.OctahedronGeometry;
  private readonly starMat: THREE.MeshStandardMaterial;
  private readonly goalGeo: THREE.TorusGeometry;
  private readonly goalMat: THREE.MeshStandardMaterial;
  private readonly cloudMat: THREE.MeshStandardMaterial;
  private readonly bumperGeo: THREE.SphereGeometry;
  private readonly bumperMat: THREE.MeshStandardMaterial;
  private readonly switchGeo: THREE.CylinderGeometry;
  private readonly switchMat: THREE.MeshStandardMaterial;
  private readonly gateGeo: THREE.BoxGeometry;
  private readonly gateMat: THREE.MeshStandardMaterial;
  private readonly windGeo: THREE.TorusGeometry;
  private readonly windMat: THREE.MeshStandardMaterial;
  private readonly monsterBodyGeo: THREE.SphereGeometry;
  private readonly monsterFluffGeo: THREE.SphereGeometry;
  private readonly monsterHornGeo: THREE.ConeGeometry;
  private readonly monsterEyeGeo: THREE.SphereGeometry;
  private readonly monsterPupilGeo: THREE.SphereGeometry;
  private readonly monsterBodyMats: THREE.MeshStandardMaterial[];
  private readonly monsterBellyMat: THREE.MeshStandardMaterial;
  private readonly monsterHornMat: THREE.MeshStandardMaterial;
  private readonly monsterEyeMat: THREE.MeshStandardMaterial;
  private readonly monsterPupilMat: THREE.MeshStandardMaterial;
  private readonly sweepGeo: THREE.CylinderGeometry;
  private readonly sweepMat: THREE.MeshStandardMaterial;
  private readonly deckTexture: THREE.CanvasTexture;
  private readonly shadowTexture: THREE.CanvasTexture;
  private readonly shadowGeo: THREE.CircleGeometry;
  private readonly shadowMat: THREE.MeshBasicMaterial;
  private readonly shadowMesh: THREE.Mesh;
  private readonly bgCloudGeo: THREE.SphereGeometry;
  private readonly bgCloudMat: THREE.MeshStandardMaterial;
  private readonly bgClouds: THREE.InstancedMesh;
  private readonly bgCloudDummy = new THREE.Object3D();
  private readonly bgCloudCount = 14;
  private readonly bgCloudSeeds: { x: number; y: number; z: number; scaleX: number; scaleY: number; speed: number }[] = [];
  private readonly bgIslandTopGeo: THREE.CylinderGeometry;
  private readonly bgIslandBottomGeo: THREE.ConeGeometry;
  private readonly bgIslandTopMat: THREE.MeshStandardMaterial;
  private readonly bgIslandBottomMat: THREE.MeshStandardMaterial;
  private readonly bgIslandsTop: THREE.InstancedMesh;
  private readonly bgIslandsBottom: THREE.InstancedMesh;
  private readonly bgTreeGeo: THREE.SphereGeometry;
  private readonly bgTreeMat: THREE.MeshStandardMaterial;
  private readonly bgTrees: THREE.InstancedMesh;
  private readonly bgButterflyGeo: THREE.OctahedronGeometry;
  private readonly bgButterflyMat: THREE.MeshStandardMaterial;
  private readonly bgButterflies: THREE.InstancedMesh;
  private readonly bgButterflyCount = 14;
  private readonly bgButterflySeeds: { x: number; y: number; z: number; speed: number; phase: number }[] = [];
  private readonly bgMountainGeo: THREE.ConeGeometry;
  private readonly bgMountainBackMat: THREE.MeshStandardMaterial;
  private readonly bgMountainFrontMat: THREE.MeshStandardMaterial;
  private readonly bgSnowCapMat: THREE.MeshStandardMaterial;
  private readonly bgMountainsBack: THREE.InstancedMesh;
  private readonly bgMountainsFront: THREE.InstancedMesh;
  private readonly bgSnowCaps: THREE.InstancedMesh;
  private readonly bgCityGeo: THREE.BoxGeometry;
  private readonly bgCityMat: THREE.MeshStandardMaterial;
  private readonly bgCityWindowMat: THREE.MeshStandardMaterial;
  private readonly bgCityBuildings: THREE.InstancedMesh;
  private readonly bgCityWindows: THREE.InstancedMesh;
  private readonly rainbowGeos: THREE.TorusGeometry[] = [];
  private readonly rainbowMats: THREE.MeshBasicMaterial[] = [];
  private readonly platformMaterials = new Map<number, THREE.MeshStandardMaterial>();

  constructor(initialStageIndex = 0) {
    this.group.add(this.particles.group);
    this.group.add(this.stageContentGroup);

    this.deckTexture = this.createDeckTexture();
    this.shadowTexture = this.createShadowTexture();

    this.shadowGeo = new THREE.CircleGeometry(0.68, 24);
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
        x: -12 + i * 8.5,
        y: 0.5 + ((i * 7) % 16),
        z: -10 - (i % 5) * 4.2,
        scaleX: 1.9 + (i % 4) * 0.65,
        scaleY: 0.72 + (i % 3) * 0.22,
        speed: 0.22 + (i % 4) * 0.12,
      });
    }
    this.group.add(this.bgClouds);

    // Distant Floating Islands + Lollipop Trees (InstancedMesh, airy spacing)
    const islandCount = 6;
    this.bgIslandTopGeo = new THREE.CylinderGeometry(2.6, 2.2, 0.75, 16);
    this.bgIslandBottomGeo = new THREE.ConeGeometry(2.2, 2.6, 12);
    this.bgIslandTopMat = new THREE.MeshStandardMaterial({ color: 0x52b788, roughness: 0.75 });
    this.bgIslandBottomMat = new THREE.MeshStandardMaterial({ color: 0xb08968, roughness: 0.85 });
    this.bgIslandsTop = new THREE.InstancedMesh(this.bgIslandTopGeo, this.bgIslandTopMat, islandCount);
    this.bgIslandsBottom = new THREE.InstancedMesh(this.bgIslandBottomGeo, this.bgIslandBottomMat, islandCount);

    this.bgTreeGeo = new THREE.SphereGeometry(0.65, 10, 10);
    this.bgTreeMat = new THREE.MeshStandardMaterial({ color: 0x2d6a4f, roughness: 0.65 });
    this.bgTrees = new THREE.InstancedMesh(this.bgTreeGeo, this.bgTreeMat, islandCount * 2);

    for (let i = 0; i < islandCount; i++) {
      const ix = -4 + i * 19;
      const iy = -1.5 + ((i * 5) % 10);
      const iz = -18 - (i % 3) * 4.5;
      const s = 0.8 + (i % 3) * 0.35;

      this.bgCloudDummy.position.set(ix, iy, iz);
      this.bgCloudDummy.rotation.set(0, 0, 0);
      this.bgCloudDummy.scale.set(s, s, s);
      this.bgCloudDummy.updateMatrix();
      this.bgIslandsTop.setMatrixAt(i, this.bgCloudDummy.matrix);

      this.bgCloudDummy.position.set(ix, iy - 1.65 * s, iz);
      this.bgCloudDummy.rotation.set(Math.PI, 0, 0);
      this.bgCloudDummy.updateMatrix();
      this.bgIslandsBottom.setMatrixAt(i, this.bgCloudDummy.matrix);

      for (let t = 0; t < 2; t++) {
        this.bgCloudDummy.position.set(ix + (t === 0 ? -0.9 : 0.9) * s, iy + 0.95 * s, iz);
        this.bgCloudDummy.rotation.set(0, 0, 0);
        this.bgCloudDummy.scale.set(s * 0.85, s * 1.15, s * 0.85);
        this.bgCloudDummy.updateMatrix();
        this.bgTrees.setMatrixAt(i * 2 + t, this.bgCloudDummy.matrix);
      }
    }
    this.bgIslandsTop.instanceMatrix.needsUpdate = true;
    this.bgIslandsBottom.instanceMatrix.needsUpdate = true;
    this.bgTrees.instanceMatrix.needsUpdate = true;
    this.group.add(this.bgIslandsTop, this.bgIslandsBottom, this.bgTrees);

    // Vivid 7-Band Multicolor Rainbow Arch in the distant sky (fog: false so colors stay vibrant)
    const rainbowColors = [0xff3b30, 0xff9500, 0xffcc00, 0x34c759, 0x00c7be, 0x007aff, 0xaf52de];
    for (let r = 0; r < rainbowColors.length; r++) {
      const geo = new THREE.TorusGeometry(25 - r * 0.82, 0.72, 12, 56, Math.PI);
      const mat = new THREE.MeshBasicMaterial({
        color: rainbowColors[r],
        transparent: true,
        opacity: 0.86,
        depthWrite: false,
        fog: false,
      });
      this.rainbowGeos.push(geo);
      this.rainbowMats.push(mat);
      const arc = new THREE.Mesh(geo, mat);
      arc.position.set(34, -4, -34);
      this.group.add(arc);
    }

    // Fluttering Background Butterflies / Sky-Sprites (InstancedMesh)
    this.bgButterflyGeo = new THREE.OctahedronGeometry(0.18, 0);
    this.bgButterflyMat = new THREE.MeshStandardMaterial({
      color: 0xffd166,
      emissive: 0xff85a1,
      emissiveIntensity: 0.45,
      roughness: 0.3,
    });
    this.bgButterflies = new THREE.InstancedMesh(this.bgButterflyGeo, this.bgButterflyMat, this.bgButterflyCount);
    for (let i = 0; i < this.bgButterflyCount; i++) {
      this.bgButterflySeeds.push({
        x: -4 + i * 7.5,
        y: 1 + ((i * 3) % 12),
        z: -6.5 - (i % 4) * 2.0,
        speed: 0.8 + (i % 5) * 0.25,
        phase: i * 0.7,
      });
    }
    this.group.add(this.bgButterflies);

    // Distant Snow-Capped 3D Mountain Ranges (widely spaced, InstancedMesh)
    const mtnCount = 4;
    this.bgMountainGeo = new THREE.ConeGeometry(8.5, 22, 6);
    this.bgMountainBackMat = new THREE.MeshStandardMaterial({ color: 0x2b2d42, roughness: 0.9 });
    this.bgMountainFrontMat = new THREE.MeshStandardMaterial({ color: 0x3a506b, roughness: 0.85 });
    this.bgSnowCapMat = new THREE.MeshStandardMaterial({ color: 0xf8f9fa, roughness: 0.7 });
    this.bgMountainsBack = new THREE.InstancedMesh(this.bgMountainGeo, this.bgMountainBackMat, mtnCount);
    this.bgMountainsFront = new THREE.InstancedMesh(this.bgMountainGeo, this.bgMountainFrontMat, mtnCount);
    this.bgSnowCaps = new THREE.InstancedMesh(this.bgMountainGeo, this.bgSnowCapMat, mtnCount);

    for (let i = 0; i < mtnCount; i++) {
      const mx = -20 + i * 36;
      const ms = 0.88 + (i % 3) * 0.28;
      this.bgCloudDummy.position.set(mx, -9 + ms * 4, -44);
      this.bgCloudDummy.rotation.set(0, i * 0.65, 0);
      this.bgCloudDummy.scale.set(ms * 1.25, ms * 1.32, ms);
      this.bgCloudDummy.updateMatrix();
      this.bgMountainsBack.setMatrixAt(i, this.bgCloudDummy.matrix);

      const fx = -4 + i * 36;
      const fs = 0.78 + ((i + 1) % 3) * 0.26;
      const fy = -9 + fs * 3;
      this.bgCloudDummy.position.set(fx, fy, -33);
      this.bgCloudDummy.rotation.set(0, i * 0.5, 0);
      this.bgCloudDummy.scale.set(fs * 1.1, fs * 1.05, fs);
      this.bgCloudDummy.updateMatrix();
      this.bgMountainsFront.setMatrixAt(i, this.bgCloudDummy.matrix);

      this.bgCloudDummy.position.set(fx, fy + fs * 7.8, -33);
      this.bgCloudDummy.scale.set(fs * 0.38, fs * 0.36, fs * 0.36);
      this.bgCloudDummy.updateMatrix();
      this.bgSnowCaps.setMatrixAt(i, this.bgCloudDummy.matrix);
    }
    this.bgMountainsBack.instanceMatrix.needsUpdate = true;
    this.bgMountainsFront.instanceMatrix.needsUpdate = true;
    this.bgSnowCaps.instanceMatrix.needsUpdate = true;
    this.group.add(this.bgMountainsBack, this.bgMountainsFront, this.bgSnowCaps);

    // Distant 3D Cities & Glowing Skyscraper Skylines in open valleys
    const cityCount = 12;
    this.bgCityGeo = new THREE.BoxGeometry(1, 1, 1);
    this.bgCityMat = new THREE.MeshStandardMaterial({ color: 0x3b4d6b, roughness: 0.75 });
    this.bgCityWindowMat = new THREE.MeshStandardMaterial({
      color: 0xffd166,
      emissive: 0xffb703,
      emissiveIntensity: 0.85,
      roughness: 0.35,
    });
    this.bgCityBuildings = new THREE.InstancedMesh(this.bgCityGeo, this.bgCityMat, cityCount);
    this.bgCityWindows = new THREE.InstancedMesh(this.bgCityGeo, this.bgCityWindowMat, cityCount);
    const clusterCenters = [14, 52, 90];
    for (let i = 0; i < cityCount; i++) {
      const cluster = clusterCenters[Math.floor(i / 4) % clusterCenters.length];
      const offsetInCluster = ((i % 4) - 1.5) * 3.1;
      const bx = cluster + offsetInCluster;
      const bh = 6.5 + ((i * 7) % 10) * 1.15;
      const bw = 2.1 + (i % 3) * 0.65;
      const bz = -30 - (i % 2) * 3.5;
      const by = -11 + bh * 0.5;
      this.bgCloudDummy.position.set(bx, by, bz);
      this.bgCloudDummy.rotation.set(0, 0, 0);
      this.bgCloudDummy.scale.set(bw, bh, bw * 0.9);
      this.bgCloudDummy.updateMatrix();
      this.bgCityBuildings.setMatrixAt(i, this.bgCloudDummy.matrix);

      // Glowing lit window band near top of each skyscraper
      this.bgCloudDummy.position.set(bx, by + bh * 0.22, bz + bw * 0.46);
      this.bgCloudDummy.scale.set(bw * 0.72, bh * 0.34, 0.25);
      this.bgCloudDummy.updateMatrix();
      this.bgCityWindows.setMatrixAt(i, this.bgCloudDummy.matrix);
    }
    this.bgCityBuildings.instanceMatrix.needsUpdate = true;
    this.bgCityWindows.instanceMatrix.needsUpdate = true;
    this.group.add(this.bgCityBuildings, this.bgCityWindows);

    this.deckGeo = new THREE.BoxGeometry(1, 1, 1);
    this.puffGeo = new THREE.SphereGeometry(0.62, 20, 16);
    this.cloudMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xdff2ff,
      emissiveIntensity: 0.18,
      roughness: 0.42,
    });

    this.springCoilGeo = new THREE.TorusGeometry(0.62, 0.12, 10, 22);
    this.springCoilMat = new THREE.MeshStandardMaterial({
      color: 0xffd166,
      emissive: 0xff9f1c,
      emissiveIntensity: 0.35,
      roughness: 0.25,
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

    this.bumperGeo = new THREE.SphereGeometry(0.55, 20, 16);
    this.bumperMat = new THREE.MeshStandardMaterial({
      color: 0xff4d6d,
      emissive: 0xc9184a,
      emissiveIntensity: 0.22,
      roughness: 0.3,
    });

    this.switchGeo = new THREE.CylinderGeometry(0.65, 0.75, 0.28, 20);
    this.switchMat = new THREE.MeshStandardMaterial({
      color: 0xffbe0b,
      emissive: 0xfb8500,
      emissiveIntensity: 0.35,
      roughness: 0.25,
    });
    this.gateGeo = new THREE.BoxGeometry(0.65, 3.6, 3.2);
    this.gateMat = new THREE.MeshStandardMaterial({
      color: 0xff006e,
      emissive: 0x8338ec,
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0.85,
      roughness: 0.25,
    });

    this.windGeo = new THREE.TorusGeometry(0.9, 0.1, 10, 24);
    this.windMat = new THREE.MeshStandardMaterial({
      color: 0xe0fbfc,
      emissive: 0x98f5e1,
      emissiveIntensity: 0.4,
      transparent: true,
      opacity: 0.65,
      roughness: 0.2,
    });

    this.monsterBodyGeo = new THREE.SphereGeometry(0.62, 20, 16);
    this.monsterFluffGeo = new THREE.SphereGeometry(0.38, 14, 12);
    this.monsterHornGeo = new THREE.ConeGeometry(0.16, 0.38, 10);
    this.monsterEyeGeo = new THREE.SphereGeometry(0.15, 12, 10);
    this.monsterPupilGeo = new THREE.SphereGeometry(0.075, 10, 10);
    this.monsterBodyMats = [
      new THREE.MeshStandardMaterial({ color: 0x7209b7, emissive: 0x480ca8, emissiveIntensity: 0.2, roughness: 0.65 }),
      new THREE.MeshStandardMaterial({ color: 0xe63946, emissive: 0x9d0208, emissiveIntensity: 0.18, roughness: 0.65 }),
      new THREE.MeshStandardMaterial({ color: 0x0096c7, emissive: 0x023e8a, emissiveIntensity: 0.18, roughness: 0.65 }),
      new THREE.MeshStandardMaterial({ color: 0xd90429, emissive: 0x800f2f, emissiveIntensity: 0.2, roughness: 0.65 }),
    ];
    this.monsterBellyMat = new THREE.MeshStandardMaterial({ color: 0xffe5ec, roughness: 0.7 });
    this.monsterHornMat = new THREE.MeshStandardMaterial({ color: 0xffbe0b, roughness: 0.32 });
    this.monsterEyeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff8dc, emissiveIntensity: 0.25 });
    this.monsterPupilMat = new THREE.MeshStandardMaterial({ color: 0x1b2a4a, roughness: 0.2 });
    this.sweepGeo = new THREE.CylinderGeometry(0.24, 0.24, 1.5, 14);
    this.sweepMat = new THREE.MeshStandardMaterial({
      color: 0xff6b6b,
      emissive: 0xd90429,
      emissiveIntensity: 0.25,
      roughness: 0.3,
    });

    this.gateSwitchMesh = new THREE.Mesh(this.switchGeo, this.switchMat);
    this.gateSwitchMesh.visible = false;
    this.stageContentGroup.add(this.gateSwitchMesh);

    this.gateBarrierMesh = new THREE.Mesh(this.gateGeo, this.gateMat);
    this.gateBarrierMesh.visible = false;
    this.stageContentGroup.add(this.gateBarrierMesh);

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

    for (const b of this.bumpers) {
      this.stageContentGroup.remove(b.mesh);
    }
    this.bumpers.length = 0;

    for (const w of this.windZones) {
      this.stageContentGroup.remove(w.mesh);
    }
    this.windZones.length = 0;

    for (const m of this.monsters) {
      this.stageContentGroup.remove(m.group);
    }
    this.monsters.length = 0;

    for (const sw of this.sweeps) {
      this.stageContentGroup.remove(sw.mesh);
    }
    this.sweeps.length = 0;
  }

  private createMonsterGroup(speciesIndex = 0, colorIndex = speciesIndex): THREE.Group {
    const group = new THREE.Group();
    group.scale.setScalar(1.38);
    const species = ((speciesIndex % 4) + 4) % 4;
    const matCount = this.monsterBodyMats.length;
    const furMat = this.monsterBodyMats[((colorIndex % matCount) + matCount) % matCount];

    if (species === 0) {
      // Species 0: Fluffy Yeti (tall furry torso, big round ears, golden horns, fangs)
      const body = new THREE.Mesh(this.monsterBodyGeo, furMat);
      body.scale.set(1.05, 0.96, 1.0);
      body.castShadow = true;
      group.add(body);

      const fluffOffsets: [number, number, number, number][] = [
        [0, 0.36, 0, 1.0],
        [-0.4, 0.14, 0.28, 0.92],
        [-0.4, 0.14, -0.28, 0.92],
        [0.4, 0.14, 0.28, 0.92],
        [0.4, 0.14, -0.28, 0.92],
        [0, -0.18, 0.44, 0.88],
        [0, -0.18, -0.44, 0.88],
        [-0.45, -0.18, 0, 0.9],
        [0.45, -0.18, 0, 0.9],
      ];
      for (const [fx, fy, fz, fs] of fluffOffsets) {
        const puff = new THREE.Mesh(this.monsterFluffGeo, furMat);
        puff.position.set(fx, fy, fz);
        puff.scale.setScalar(fs);
        puff.castShadow = true;
        group.add(puff);
      }

      const belly = new THREE.Mesh(this.monsterFluffGeo, this.monsterBellyMat);
      belly.scale.set(0.95, 1.0, 0.85);
      belly.position.set(0, -0.14, 0.42);
      group.add(belly);

      const earL = new THREE.Mesh(this.monsterFluffGeo, furMat);
      earL.scale.set(0.7, 1.05, 0.55);
      earL.position.set(-0.42, 0.62, 0.2);
      earL.rotation.z = 0.35;
      const earR = new THREE.Mesh(this.monsterFluffGeo, furMat);
      earR.scale.set(0.7, 1.05, 0.55);
      earR.position.set(0.42, 0.62, 0.2);
      earR.rotation.z = -0.35;
      group.add(earL, earR);

      const hornL = new THREE.Mesh(this.monsterHornGeo, this.monsterHornMat);
      hornL.position.set(-0.2, 0.72, 0.12);
      hornL.rotation.z = 0.22;
      const hornR = new THREE.Mesh(this.monsterHornGeo, this.monsterHornMat);
      hornR.position.set(0.2, 0.72, 0.12);
      hornR.rotation.z = -0.22;
      group.add(hornL, hornR);

      for (const [ex, ey, ez] of [
        [-0.22, 0.26, 0.56],
        [0.22, 0.26, 0.56],
      ] as [number, number, number][]) {
        const eye = new THREE.Mesh(this.monsterEyeGeo, this.monsterEyeMat);
        eye.position.set(ex, ey, ez);
        const pupil = new THREE.Mesh(this.monsterPupilGeo, this.monsterPupilMat);
        pupil.position.set(ex * 0.12, 0, 0.11);
        eye.add(pupil);
        group.add(eye);
      }

      const fangL = new THREE.Mesh(this.monsterHornGeo, this.monsterEyeMat);
      fangL.scale.set(0.45, 0.5, 0.45);
      fangL.rotation.z = Math.PI;
      fangL.position.set(-0.16, 0.02, 0.62);
      const fangR = new THREE.Mesh(this.monsterHornGeo, this.monsterEyeMat);
      fangR.scale.set(0.45, 0.5, 0.45);
      fangR.rotation.z = Math.PI;
      fangR.position.set(0.16, 0.02, 0.62);
      group.add(fangL, fangR);

      const pawL = new THREE.Mesh(this.monsterFluffGeo, this.monsterHornMat);
      pawL.scale.set(0.65, 0.45, 0.85);
      pawL.position.set(-0.32, -0.58, 0.18);
      const pawR = new THREE.Mesh(this.monsterFluffGeo, this.monsterHornMat);
      pawR.scale.set(0.65, 0.45, 0.85);
      pawR.position.set(0.32, -0.58, 0.18);
      group.add(pawL, pawR);
    } else if (species === 1) {
      // Species 1: Winged Dragon-Dino (snout, back spikes, sweeping tail, wings)
      const body = new THREE.Mesh(this.monsterBodyGeo, furMat);
      body.scale.set(0.95, 0.88, 1.25);
      body.castShadow = true;
      group.add(body);

      const head = new THREE.Mesh(this.monsterFluffGeo, furMat);
      head.scale.set(1.05, 0.95, 1.15);
      head.position.set(0, 0.34, 0.36);
      head.castShadow = true;
      group.add(head);

      const snout = new THREE.Mesh(this.monsterFluffGeo, this.monsterBellyMat);
      snout.scale.set(0.85, 0.62, 1.05);
      snout.position.set(0, 0.22, 0.72);
      group.add(snout);

      // Tail extending backward
      const tail1 = new THREE.Mesh(this.monsterFluffGeo, furMat);
      tail1.scale.set(0.75, 0.65, 1.1);
      tail1.position.set(0, -0.18, -0.62);
      const tail2 = new THREE.Mesh(this.monsterHornGeo, this.monsterHornMat);
      tail2.scale.set(0.9, 1.2, 0.9);
      tail2.rotation.x = -Math.PI * 0.42;
      tail2.position.set(0, -0.1, -1.0);
      group.add(tail1, tail2);

      // Dorsal spikes
      for (let si = 0; si < 4; si++) {
        const spike = new THREE.Mesh(this.monsterHornGeo, this.monsterHornMat);
        spike.scale.set(0.65, 0.85, 0.65);
        spike.position.set(0, 0.68 - si * 0.12, 0.15 - si * 0.26);
        spike.rotation.x = -0.35;
        group.add(spike);
      }

      // Flapping wings
      const wingL = new THREE.Mesh(this.monsterFluffGeo, this.monsterHornMat);
      wingL.scale.set(1.35, 0.24, 0.75);
      wingL.position.set(-0.68, 0.24, -0.05);
      wingL.rotation.z = 0.42;
      const wingR = new THREE.Mesh(this.monsterFluffGeo, this.monsterHornMat);
      wingR.scale.set(1.35, 0.24, 0.75);
      wingR.position.set(0.68, 0.24, -0.05);
      wingR.rotation.z = -0.42;
      group.add(wingL, wingR);

      for (const [ex, ey, ez] of [
        [-0.22, 0.48, 0.62],
        [0.22, 0.48, 0.62],
      ] as [number, number, number][]) {
        const eye = new THREE.Mesh(this.monsterEyeGeo, this.monsterEyeMat);
        eye.position.set(ex, ey, ez);
        const pupil = new THREE.Mesh(this.monsterPupilGeo, this.monsterPupilMat);
        pupil.position.set(0, 0, 0.11);
        eye.add(pupil);
        group.add(eye);
      }

      const pawL = new THREE.Mesh(this.monsterFluffGeo, this.monsterHornMat);
      pawL.scale.set(0.62, 0.45, 0.85);
      pawL.position.set(-0.34, -0.58, 0.22);
      const pawR = new THREE.Mesh(this.monsterFluffGeo, this.monsterHornMat);
      pawR.scale.set(0.62, 0.45, 0.85);
      pawR.position.set(0.34, -0.58, 0.22);
      group.add(pawL, pawR);
    } else if (species === 2) {
      // Species 2: 6-Legged Fuzzy Octo-Crab (wide dome, 3 eyes, 2 antennae, 6 side legs)
      const dome = new THREE.Mesh(this.monsterBodyGeo, furMat);
      dome.scale.set(1.22, 0.76, 1.12);
      dome.position.set(0, 0.02, 0);
      dome.castShadow = true;
      group.add(dome);

      const cap = new THREE.Mesh(this.monsterFluffGeo, this.monsterBellyMat);
      cap.scale.set(1.18, 0.65, 1.05);
      cap.position.set(0, -0.18, 0.22);
      group.add(cap);

      // 3 big googly eyes across the front
      for (const [ex, ey, ez] of [
        [-0.32, 0.26, 0.52],
        [0, 0.34, 0.56],
        [0.32, 0.26, 0.52],
      ] as [number, number, number][]) {
        const eye = new THREE.Mesh(this.monsterEyeGeo, this.monsterEyeMat);
        eye.position.set(ex, ey, ez);
        const pupil = new THREE.Mesh(this.monsterPupilGeo, this.monsterPupilMat);
        pupil.position.set(0, 0, 0.11);
        eye.add(pupil);
        group.add(eye);
      }

      // 2 tall antennae
      const antL = new THREE.Mesh(this.monsterHornGeo, this.monsterHornMat);
      antL.scale.set(0.55, 1.15, 0.55);
      antL.position.set(-0.24, 0.62, 0.2);
      antL.rotation.z = 0.28;
      const antR = new THREE.Mesh(this.monsterHornGeo, this.monsterHornMat);
      antR.scale.set(0.55, 1.15, 0.55);
      antR.position.set(0.24, 0.62, 0.2);
      antR.rotation.z = -0.28;
      group.add(antL, antR);

      // 6 crab legs grounded at y = -0.58
      for (const side of [-1, 1]) {
        for (const zOff of [-0.32, 0, 0.32]) {
          const leg = new THREE.Mesh(this.monsterFluffGeo, this.monsterHornMat);
          leg.scale.set(0.58, 0.38, 0.48);
          leg.position.set(side * 0.58, -0.52, zOff);
          leg.rotation.z = side * 0.35;
          group.add(leg);
        }
      }
    } else {
      // Species 3: Horned Bull-Bear (broad shoulders, wide bull horns, round snout, hooves)
      const body = new THREE.Mesh(this.monsterBodyGeo, furMat);
      body.scale.set(1.18, 0.98, 1.02);
      body.castShadow = true;
      group.add(body);

      const shoulderL = new THREE.Mesh(this.monsterFluffGeo, furMat);
      shoulderL.scale.set(0.95, 0.95, 0.95);
      shoulderL.position.set(-0.42, 0.18, 0.05);
      const shoulderR = new THREE.Mesh(this.monsterFluffGeo, furMat);
      shoulderR.scale.set(0.95, 0.95, 0.95);
      shoulderR.position.set(0.42, 0.18, 0.05);
      group.add(shoulderL, shoulderR);

      const snout = new THREE.Mesh(this.monsterFluffGeo, this.monsterBellyMat);
      snout.scale.set(0.95, 0.68, 0.85);
      snout.position.set(0, -0.02, 0.56);
      group.add(snout);

      // Wide curved bull horns sticking out sideways
      const hornL = new THREE.Mesh(this.monsterHornGeo, this.monsterHornMat);
      hornL.scale.set(1.05, 1.35, 1.05);
      hornL.position.set(-0.46, 0.56, 0.16);
      hornL.rotation.z = 0.85;
      const hornR = new THREE.Mesh(this.monsterHornGeo, this.monsterHornMat);
      hornR.scale.set(1.05, 1.35, 1.05);
      hornR.position.set(0.46, 0.56, 0.16);
      hornR.rotation.z = -0.85;
      group.add(hornL, hornR);

      // Round bear ears
      const earL = new THREE.Mesh(this.monsterFluffGeo, furMat);
      earL.scale.set(0.55, 0.55, 0.45);
      earL.position.set(-0.36, 0.64, -0.05);
      const earR = new THREE.Mesh(this.monsterFluffGeo, furMat);
      earR.scale.set(0.55, 0.55, 0.45);
      earR.position.set(0.36, 0.64, -0.05);
      group.add(earL, earR);

      for (const [ex, ey, ez] of [
        [-0.24, 0.28, 0.56],
        [0.24, 0.28, 0.56],
      ] as [number, number, number][]) {
        const eye = new THREE.Mesh(this.monsterEyeGeo, this.monsterEyeMat);
        eye.position.set(ex, ey, ez);
        const pupil = new THREE.Mesh(this.monsterPupilGeo, this.monsterPupilMat);
        pupil.position.set(0, 0, 0.11);
        eye.add(pupil);
        group.add(eye);
      }

      const pawL = new THREE.Mesh(this.monsterFluffGeo, this.monsterHornMat);
      pawL.scale.set(0.68, 0.45, 0.82);
      pawL.position.set(-0.36, -0.58, 0.16);
      const pawR = new THREE.Mesh(this.monsterFluffGeo, this.monsterHornMat);
      pawR.scale.set(0.68, 0.45, 0.82);
      pawR.position.set(0.36, -0.58, 0.16);
      group.add(pawL, pawR);
    }

    return group;
  }

  public loadStage(stageIndex: number): StageDefinition {
    const safeIndex = ((stageIndex % STAGE_DEFINITIONS.length) + STAGE_DEFINITIONS.length) % STAGE_DEFINITIONS.length;
    const baseDef = STAGE_DEFINITIONS[safeIndex];
    const def = this.generateRandomizedStage(baseDef);
    this.currentStageIndex = safeIndex;
    this.celebrating = false;

    this.clearStageItems();
    this.startSpawn.copy(def.startSpawn);
    let minPlatformY = Infinity;
    for (const p of def.platforms) {
      if (p.y < minPlatformY) minPlatformY = p.y;
    }
    this.fallThresholdY = minPlatformY - 7.5;
    this.goalBaseY = def.goalPosition.y;
    this.goalMesh.position.copy(def.goalPosition);
    this.goalMesh.scale.setScalar(1);

    for (const p of def.platforms) {
      if (p.motion) {
        this.createMovingCloudPlatform(p.x, p.y, p.width, p.height, p.depth, p.motion);
      } else {
        this.createPlatform(p.x, p.y, p.width, p.height, p.depth, p.color, p.isSpring, Boolean(p.isSinking));
      }
    }

    for (const pos of def.stars) {
      const mesh = new THREE.Mesh(this.starGeo, this.starMat);
      mesh.position.copy(pos);
      mesh.castShadow = true;
      this.stageContentGroup.add(mesh);
      this.stars.push({ mesh, collected: false, baseY: pos.y });
    }

    for (const b of def.bumpers) {
      const mesh = new THREE.Mesh(this.bumperGeo, this.bumperMat);
      mesh.position.set(b.x, b.y, 0);
      mesh.castShadow = true;
      this.stageContentGroup.add(mesh);
      this.bumpers.push({
        mesh,
        baseX: b.x,
        baseY: b.y,
        patrolX: b.patrolX,
        speed: b.speed,
        phase: b.phase,
        radius: 0.55,
      });
    }

    if (def.windZones) {
      for (const w of def.windZones) {
        const mesh = new THREE.Mesh(this.windGeo, this.windMat);
        mesh.position.set(w.x, w.y, 0);
        this.stageContentGroup.add(mesh);
        this.windZones.push({ mesh, ...w });
      }
    }

    if (def.monsters) {
      for (let mi = 0; mi < def.monsters.length; mi++) {
        const m = def.monsters[mi];
        const species = m.species ?? Math.floor(Math.random() * 4);
        const colorIndex = m.colorIndex ?? Math.floor(Math.random() * this.monsterBodyMats.length);
        const group = this.createMonsterGroup(species, colorIndex);
        group.position.set(m.x, m.y + 0.16, 0);
        this.stageContentGroup.add(group);
        this.monsters.push({
          group,
          baseX: m.x,
          baseY: m.y + 0.16,
          patrolX: m.patrolX,
          speed: m.speed,
          phase: m.phase,
          radius: 0.95,
          defeated: false,
        });
      }
    }

    if (def.sweeps) {
      for (const sw of def.sweeps) {
        const mesh = new THREE.Mesh(this.sweepGeo, this.sweepMat);
        mesh.rotation.x = Math.PI / 2;
        mesh.position.set(sw.x, sw.y, 0);
        mesh.castShadow = true;
        this.stageContentGroup.add(mesh);
        this.sweeps.push({
          mesh,
          baseX: sw.x,
          baseY: sw.y,
          patrolX: sw.patrolX,
          speed: sw.speed,
          phase: sw.phase,
          radius: 0.45,
        });
      }
    }

    if (def.gate) {
      this.gateActive = true;
      this.gateOpen = false;
      this.gateSwitchPos.copy(def.gate.switchPos);
      this.gatePosition.copy(def.gate.gatePos);
      this.gateBaseY = def.gate.gatePos.y;
      this.gateSwitchMesh.position.copy(def.gate.switchPos);
      this.gateSwitchMesh.scale.set(1, 1, 1);
      this.gateSwitchMesh.visible = true;
      this.gateBarrierMesh.position.copy(def.gate.gatePos);
      this.gateBarrierMesh.visible = true;
    } else {
      this.gateActive = false;
      this.gateOpen = true;
      this.gateSwitchMesh.visible = false;
      this.gateBarrierMesh.visible = false;
    }

    return def;
  }

  private generateRandomizedStage(base: StageDefinition): StageDefinition {
    const palette = [0x4ecdc4, 0xffe66d, 0x06d6a0, 0xc77dff, 0xffb5a7, 0xf4a261, 0x9bf6ff];
    const platCount = base.platforms.length;
    const platforms: StageDefinition["platforms"] = [];
    const mainPlatforms: StageDefinition["platforms"] = [];
    const stars: THREE.Vector3[] = [];
    const bumpers: StageDefinition["bumpers"] = [];
    const monsters: NonNullable<StageDefinition["monsters"]> = [];
    const sweeps: NonNullable<StageDefinition["sweeps"]> = [];
    const windZones: NonNullable<StageDefinition["windZones"]> = [];

    const first = base.platforms[0];
    platforms.push({ ...first });
    mainPlatforms.push(platforms[0]);
    let prevX = first.x;
    let prevY = first.y;
    let prevWidth = first.width;
    let prevWasSpring: boolean = false;
    let prevHadHazard: boolean = false;

    for (let i = 1; i < platCount; i++) {
      const isLast = i === platCount - 1;
      const isLongPlat: boolean = !isLast && Math.random() < 0.32;
      const width = isLast ? 6.2 : isLongPlat ? 6.4 + Math.random() * 2.6 : 3.2 + Math.random() * 1.6;

      let stepY = (Math.random() - 0.44) * 3.9; // goes up AND down with elevated bias
      if (prevWasSpring) {
        stepY = 1.8 + Math.random() * 2.2;
      } else {
        stepY = Math.max(-2.4, Math.min(2.05, stepY));
      }
      const rawGap = Math.min(3.85, 2.2 + Math.random() * 1.45 + base.index * 0.14);
      const gap = stepY > 1.0 && !prevWasSpring ? Math.min(rawGap, 2.85) : rawGap;
      const x = prevX + prevWidth * 0.5 + gap + width * 0.5;
      const y = Math.max(-2.2, Math.min(14.5, prevY + stepY));

      const roll = Math.random();
      const isSpring: boolean = !isLast && !prevWasSpring && roll < 0.28;
      const isMoving: boolean = !isLast && !isSpring && roll >= 0.28 && roll < 0.6;
      const isSinking: boolean = !isLast && !isSpring && !isMoving && roll >= 0.6 && roll < 0.78;
      const color = isSpring
        ? 0xff9f1c
        : isMoving
          ? 0xffffff
          : palette[Math.floor(Math.random() * palette.length)];

      const patterns: NonNullable<MovingPlatformMotion["pattern"]>[] = [
        "horizontal",
        "elevator",
        "figure8",
        "lissajous",
      ];
      const chosenPattern = patterns[Math.floor(Math.random() * patterns.length)];
      const motionAmpX =
        chosenPattern === "horizontal"
          ? 1.9 + Math.random() * 1.35
          : chosenPattern === "elevator"
            ? 0.2 + Math.random() * 0.3
            : 1.35 + Math.random() * 1.1;
      const motionAmpY =
        chosenPattern === "elevator"
          ? 1.35 + Math.random() * 0.95
          : chosenPattern === "horizontal"
            ? 0.1 + Math.random() * 0.25
            : 0.55 + Math.random() * 0.95;

      const mainPlat: StageDefinition["platforms"][number] = {
        x,
        y,
        width,
        height: 0.75,
        depth: isSpring ? 2.8 : 3.2,
        color,
        isSpring,
        isSinking,
        motion: isMoving
          ? {
            baseX: x,
            baseY: y,
            amplitudeX: motionAmpX,
            amplitudeY: motionAmpY,
            speed: 1.05 + Math.random() * 1.05 + base.index * 0.08,
            phase: Math.random() * Math.PI * 2,
            pattern: chosenPattern,
          }
          : undefined,
      };
      platforms.push(mainPlat);
      mainPlatforms.push(mainPlat);

      // Mid-gap floating Spring Pad object (always present on very wide gaps so every jump is 100% reachable)
      if (!isLast && (gap > 2.85 || (gap > 2.55 && Math.random() < 0.65))) {
        const springGapX = prevX + prevWidth * 0.5 + gap * 0.5;
        const springGapY = Math.min(prevY, y) - 0.35;
        platforms.push({
          x: springGapX,
          y: springGapY,
          width: 2.1,
          height: 0.55,
          depth: 2.6,
          color: 0xff9f1c,
          isSpring: true,
          isSinking: false,
        });
      }

      // Star above most platforms
      if (i % 1 === 0 && stars.length < base.stars.length + 2) {
        stars.push(new THREE.Vector3(x, y + (isSpring ? 3.0 : 1.85), 0));
      }

      // Multi-platform lower routes in higher grades of levels, with generous vertical clearance
      let addedLowerHere = false;
      if (!isLast && base.index >= 1 && y > 1.2 && Math.random() < 0.32 + base.index * 0.04) {
        const lowerY = Math.max(-4.5, y - (3.9 + Math.random() * 1.2));
        const lowerW = 4.2 + Math.random() * 1.8;
        const lowerSpring: boolean = Math.random() < 0.65;
        platforms.push({
          x,
          y: lowerY,
          width: lowerW,
          height: 0.75,
          depth: 3.0,
          color: lowerSpring ? 0xff9f1c : palette[Math.floor(Math.random() * palette.length)],
          isSpring: lowerSpring,
          isSinking: false,
        });
        if (stars.length < base.stars.length + 3) {
          stars.push(new THREE.Vector3(x, lowerY + 1.8, 0));
        }
        addedLowerHere = true;
      }

      // At most ONE hazard per platform (only on solid non-spring, non-moving, non-sinking platforms)
      let hasHazardHere: boolean = false;
      if (!isSpring && !isMoving && !isSinking && width >= 3.8 && !prevHadHazard) {
        const hazardChance = Math.min(0.72, 0.42 + base.index * 0.06);
        if (Math.random() < hazardChance) {
          hasHazardHere = true;
          const typeRoll = Math.random();
          if (typeRoll < 0.46) {
            monsters.push({
              x,
              y: y + 0.95,
              patrolX: Math.min(1.8, width * 0.32),
              speed: 1.3 + base.index * 0.16 + Math.random() * 0.65,
              phase: Math.random() * Math.PI * 2,
              species: Math.floor(Math.random() * 4),
              colorIndex: Math.floor(Math.random() * this.monsterBodyMats.length),
            });
          } else if (typeRoll < 0.78 || isLast) {
            bumpers.push({
              x,
              y: y + 0.95,
              patrolX: Math.min(1.8, width * 0.32),
              speed: 1.4 + base.index * 0.12 + Math.random() * 0.65,
              phase: Math.random() * Math.PI * 2,
            });
          } else {
            sweeps.push({
              x,
              y: y + 1.25,
              patrolX: Math.min(1.6, width * 0.28),
              speed: 1.8 + base.index * 0.15 + Math.random() * 0.6,
              phase: Math.random() * Math.PI * 2,
            });
          }
        }
      }

      // Safety catch platform below hazards, big gaps, or high platforms to save the figure from falling
      if (!isLast && !addedLowerHere && (hasHazardHere || gap > 2.4 || y > 2.8) && Math.random() < 0.45) {
        const catchY = Math.max(-5.2, y - (4.0 + Math.random() * 1.1));
        const catchSpring: boolean = y - catchY > 3.6;
        platforms.push({
          x: x - gap * 0.35,
          y: catchY,
          width: 4.6 + Math.random() * 1.5,
          height: 0.75,
          depth: 3.1,
          color: catchSpring ? 0xff9f1c : 0x9bf6ff,
          isSpring: catchSpring,
          isSinking: false,
        });
      }

      if (!hasHazardHere && !isLast && base.index >= 2 && Math.random() < 0.22) {
        windZones.push({
          x: x - width * 0.4,
          y: y + 2.0,
          width: 2.6,
          height: 3.6,
          forceX: -2.4,
          forceY: 3.1,
        });
      }

      prevX = x;
      prevY = y;
      prevWidth = width;
      prevWasSpring = isSpring;
      prevHadHazard = hasHazardHere;
    }

    const lastPlat = mainPlatforms[mainPlatforms.length - 1];
    const prevMainPlat = mainPlatforms.length >= 2 ? mainPlatforms[mainPlatforms.length - 2] : lastPlat;
    const goalPosition = new THREE.Vector3(lastPlat.x + 0.8, lastPlat.y + 1.6, 0);

    // Always provide a guaranteed return spring bridge before the last platform so the player can never get stuck there
    if (mainPlatforms.length >= 2) {
      const bridgeX = (prevMainPlat.x + prevMainPlat.width * 0.5 + lastPlat.x - lastPlat.width * 0.5) * 0.5;
      const bridgeY = Math.min(prevMainPlat.y, lastPlat.y) - 0.55;
      platforms.push({
        x: bridgeX,
        y: bridgeY,
        width: 2.6,
        height: 0.6,
        depth: 2.8,
        color: 0xff9f1c,
        isSpring: true,
        isSinking: false,
      });
    }

    let gate: GateDefinition | undefined;
    if (base.gate && mainPlatforms.length >= 5) {
      const targetIdx = Math.max(1, Math.floor(mainPlatforms.length * 0.65));
      let switchPlat = mainPlatforms[targetIdx];
      // Prefer a solid non-moving, non-sinking main platform for the Gold Switch
      if (switchPlat.motion || switchPlat.isSpring || switchPlat.isSinking) {
        const solid = mainPlatforms.slice(1, -1).find((p) => !p.motion && !p.isSpring && !p.isSinking);
        if (solid) switchPlat = solid;
      }
      gate = {
        switchPos: new THREE.Vector3(switchPlat.x, switchPlat.y + 0.55, 0),
        gatePos: new THREE.Vector3(lastPlat.x - 1.9, lastPlat.y + 1.6, 0),
      };
    }

    return {
      index: base.index,
      hebrewTitle: base.hebrewTitle,
      skyColor: base.skyColor,
      skyBottomColor: base.skyBottomColor,
      isDarkSky: base.isDarkSky,
      startSpawn: new THREE.Vector3(first.x, first.y + 2.2, 0),
      goalPosition,
      platforms,
      stars,
      bumpers,
      monsters,
      sweeps,
      windZones,
      gate,
    };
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
    isSpring: boolean,
    isSinking: boolean
  ): void {
    let rootObj: THREE.Object3D;
    if (isSpring) {
      const springGroup = new THREE.Group();
      springGroup.position.set(x, y, 0);
      const deck = new THREE.Mesh(this.deckGeo, this.getPlatformMaterial(color));
      deck.scale.set(width, height, depth);
      deck.receiveShadow = true;
      deck.castShadow = true;
      springGroup.add(deck);

      const coil = new THREE.Mesh(this.springCoilGeo, this.springCoilMat);
      coil.rotation.x = Math.PI * 0.5;
      coil.position.set(0, height * 0.5 + 0.08, 0);
      coil.scale.set(Math.min(1.25, width * 0.28), Math.min(1.25, depth * 0.28), 1);
      springGroup.add(coil);
      rootObj = springGroup;
    } else {
      const mesh = new THREE.Mesh(this.deckGeo, this.getPlatformMaterial(color));
      mesh.scale.set(width, height, depth);
      mesh.position.set(x, y, 0);
      mesh.receiveShadow = true;
      mesh.castShadow = true;
      rootObj = mesh;
    }
    this.stageContentGroup.add(rootObj);

    const topY = y + height * 0.5;
    this.platforms.push({
      mesh: rootObj,
      width,
      height,
      baseY: y,
      sinkOffset: 0,
      stoodOnThisFrame: false,
      isSinking,
      minX: x - width * 0.5,
      maxX: x + width * 0.5,
      topY,
      bottomY: y - height * 0.5,
      deltaX: 0,
      deltaY: 0,
      isSpring,
      safeSpawn: new THREE.Vector3(x, topY + 1.1, 0),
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
      baseY: y,
      sinkOffset: 0,
      stoodOnThisFrame: false,
      isSinking: false,
      minX: x - width * 0.5,
      maxX: x + width * 0.5,
      topY,
      bottomY: y - height * 0.5,
      deltaX: 0,
      deltaY: 0,
      isSpring: false,
      safeSpawn: new THREE.Vector3(x, topY + 1.1, 0),
      motion,
    });
  }

  public checkSwitchTrigger(playerPos: THREE.Vector3, playerRadius: number): boolean {
    if (!this.gateActive || this.gateOpen) return false;
    if (playerPos.distanceTo(this.gateSwitchPos) < playerRadius + 0.85) {
      this.gateOpen = true;
      this.gateSwitchMesh.scale.set(1, 0.35, 1);
      this.particles.spawnBurst(this.gateSwitchPos, 18, 5.2, 3.6, 0.7);
      return true;
    }
    return false;
  }

  public setGoalCelebrating(celebrating: boolean): void {
    this.celebrating = celebrating;
    if (!celebrating) {
      this.goalMesh.position.y = this.goalBaseY;
      this.goalMesh.scale.setScalar(1);
    }
  }

  public update(elapsedSec: number, dt: number, playerX?: number): void {
    for (const plat of this.platforms) {
      if (plat.motion) {
        const prevX = plat.mesh.position.x;
        const prevY = plat.mesh.position.y;

        const tMotion = elapsedSec * plat.motion.speed + plat.motion.phase;
        const pat = plat.motion.pattern ?? "lissajous";
        const nextX = plat.motion.baseX + Math.sin(tMotion) * plat.motion.amplitudeX;
        let nextY = plat.motion.baseY;
        if (pat === "figure8") {
          nextY += Math.sin(tMotion * 2) * plat.motion.amplitudeY;
        } else if (pat === "elevator") {
          nextY += Math.sin(tMotion) * plat.motion.amplitudeY;
        } else if (pat === "horizontal") {
          nextY += Math.cos(tMotion * 0.8) * plat.motion.amplitudeY;
        } else {
          nextY += Math.cos(tMotion * 1.4) * plat.motion.amplitudeY;
        }

        plat.mesh.position.set(nextX, nextY, 0);
        plat.deltaX = nextX - prevX;
        plat.deltaY = nextY - prevY;
        plat.minX = nextX - plat.width * 0.5;
        plat.maxX = nextX + plat.width * 0.5;
        plat.topY = nextY + plat.height * 0.5;
        plat.bottomY = nextY - plat.height * 0.5;
        plat.safeSpawn.set(nextX, plat.topY + 1.1, 0);
      } else if (plat.isSinking) {
        const prevY = plat.mesh.position.y;
        const targetSink = plat.stoodOnThisFrame ? -0.65 : 0;
        const rate = plat.stoodOnThisFrame ? 1.8 : 3.2;
        plat.sinkOffset += (targetSink - plat.sinkOffset) * (1 - Math.exp(-rate * dt));
        plat.stoodOnThisFrame = false;

        const nextY = plat.baseY + plat.sinkOffset;
        plat.mesh.position.y = nextY;
        plat.deltaY = nextY - prevY;
        plat.topY = nextY + plat.height * 0.5;
        plat.bottomY = nextY - plat.height * 0.5;
      }
    }

    for (const b of this.bumpers) {
      const nextX = b.baseX + Math.sin(elapsedSec * b.speed + b.phase) * b.patrolX;
      b.mesh.position.set(nextX, b.baseY + Math.abs(Math.sin(elapsedSec * 4 + b.phase)) * 0.14, 0);
      b.mesh.rotation.z = -Math.cos(elapsedSec * b.speed + b.phase) * 0.5;
    }

    for (const w of this.windZones) {
      w.mesh.rotation.z = elapsedSec * 4.2;
      w.mesh.rotation.y = Math.sin(elapsedSec * 2.5) * 0.45;
    }

    for (const m of this.monsters) {
      if (m.defeated) continue;
      const nextX = m.baseX + Math.sin(elapsedSec * m.speed + m.phase) * m.patrolX;
      const hop = Math.abs(Math.sin(elapsedSec * 6 + m.phase)) * 0.2;
      m.group.position.set(nextX, m.baseY + hop, 0);
      m.group.rotation.z = Math.sin(elapsedSec * 8 + m.phase) * 0.1;
      if (playerX !== undefined) {
        const targetYaw = playerX >= nextX ? Math.PI * 0.36 : -Math.PI * 0.36;
        m.group.rotation.y += (targetYaw - m.group.rotation.y) * (1 - Math.exp(-8 * dt));
      }
    }

    for (const sw of this.sweeps) {
      const nextX = sw.baseX + Math.sin(elapsedSec * sw.speed + sw.phase) * sw.patrolX;
      sw.mesh.position.set(nextX, sw.baseY + Math.sin(elapsedSec * 4 + sw.phase) * 0.18, 0);
      sw.mesh.rotation.z = elapsedSec * 4.5;
    }

    if (this.gateActive && this.gateOpen && this.gateBarrierMesh.visible) {
      this.gateBarrierMesh.position.y -= 5.5 * dt;
      if (this.gateBarrierMesh.position.y < this.gateBaseY - 4.5) {
        this.gateBarrierMesh.visible = false;
      }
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
      const wrappedX = ((seed.x + elapsedSec * seed.speed + 14) % 98) - 14;
      this.bgCloudDummy.position.set(wrappedX, seed.y + Math.sin(elapsedSec * 0.7 + i) * 0.22, seed.z);
      this.bgCloudDummy.rotation.set(0, 0, 0);
      this.bgCloudDummy.scale.set(seed.scaleX, seed.scaleY, seed.scaleY * 1.15);
      this.bgCloudDummy.updateMatrix();
      this.bgClouds.setMatrixAt(i, this.bgCloudDummy.matrix);
    }
    this.bgClouds.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < this.bgButterflyCount; i++) {
      const b = this.bgButterflySeeds[i];
      const bx = b.x + Math.sin(elapsedSec * 0.5 + b.phase) * 1.4;
      const by = b.y + Math.sin(elapsedSec * b.speed * 2.2 + b.phase) * 0.55;
      this.bgCloudDummy.position.set(bx, by, b.z);
      this.bgCloudDummy.rotation.set(elapsedSec * 2, elapsedSec * 3 + b.phase, 0);
      this.bgCloudDummy.scale.set(1.2, 0.45 + Math.abs(Math.sin(elapsedSec * 10 + b.phase)) * 0.6, 1.2);
      this.bgCloudDummy.updateMatrix();
      this.bgButterflies.setMatrixAt(i, this.bgCloudDummy.matrix);
    }
    this.bgButterflies.instanceMatrix.needsUpdate = true;

    this.particles.update(dt);
  }

  public updatePlayerShadow(playerX: number, playerY: number, playerRadius: number): void {
    let bestTopY = -Infinity;
    for (const plat of this.platforms) {
      if (playerX >= plat.minX - 0.35 && playerX <= plat.maxX + 0.35 && plat.topY <= playerY - playerRadius + 0.25) {
        if (plat.topY > bestTopY) {
          bestTopY = plat.topY;
        }
      }
    }
    if (bestTopY > -Infinity) {
      const heightAbove = Math.max(0, playerY - playerRadius - bestTopY);
      const scale = Math.max(0.35, 1.15 - heightAbove * 0.12);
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
    for (const m of this.monsters) {
      m.defeated = false;
      m.group.visible = true;
    }
    if (this.gateActive) {
      this.gateOpen = false;
      this.gateSwitchMesh.scale.set(1, 1, 1);
      this.gateBarrierMesh.position.copy(this.gatePosition);
      this.gateBarrierMesh.visible = true;
    }
    this.setGoalCelebrating(false);
  }

  public dispose(): void {
    this.particles.dispose();
    this.deckGeo.dispose();
    this.puffGeo.dispose();
    this.springCoilGeo.dispose();
    this.springCoilMat.dispose();
    this.starGeo.dispose();
    this.starMat.dispose();
    this.goalGeo.dispose();
    this.goalMat.dispose();
    this.cloudMat.dispose();
    this.bumperGeo.dispose();
    this.bumperMat.dispose();
    this.switchGeo.dispose();
    this.switchMat.dispose();
    this.gateGeo.dispose();
    this.gateMat.dispose();
    this.windGeo.dispose();
    this.windMat.dispose();
    this.monsterBodyGeo.dispose();
    this.monsterFluffGeo.dispose();
    this.monsterHornGeo.dispose();
    this.monsterEyeGeo.dispose();
    this.monsterPupilGeo.dispose();
    for (const mat of this.monsterBodyMats) mat.dispose();
    this.monsterBellyMat.dispose();
    this.monsterHornMat.dispose();
    this.monsterEyeMat.dispose();
    this.monsterPupilMat.dispose();
    this.sweepGeo.dispose();
    this.sweepMat.dispose();
    this.deckTexture.dispose();
    this.shadowTexture.dispose();
    this.shadowGeo.dispose();
    this.shadowMat.dispose();
    this.bgCloudGeo.dispose();
    this.bgCloudMat.dispose();
    this.bgIslandTopGeo.dispose();
    this.bgIslandBottomGeo.dispose();
    this.bgIslandTopMat.dispose();
    this.bgIslandBottomMat.dispose();
    this.bgTreeGeo.dispose();
    this.bgTreeMat.dispose();
    this.bgButterflyGeo.dispose();
    this.bgButterflyMat.dispose();
    this.bgMountainGeo.dispose();
    this.bgMountainBackMat.dispose();
    this.bgMountainFrontMat.dispose();
    this.bgSnowCapMat.dispose();
    this.bgCityGeo.dispose();
    this.bgCityMat.dispose();
    this.bgCityWindowMat.dispose();
    for (const geo of this.rainbowGeos) geo.dispose();
    for (const mat of this.rainbowMats) mat.dispose();
    for (const mat of this.platformMaterials.values()) {
      mat.dispose();
    }
    this.platformMaterials.clear();
  }
}
