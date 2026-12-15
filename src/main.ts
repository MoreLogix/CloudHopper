import * as THREE from "three";
import { GameScene } from "./scene";
import { CharacterId, PlayerCharacter, PlayerInputState } from "./player";
import { StarterLevel, STAGE_DEFINITIONS } from "./levels";
import { MultiSensoryAudio } from "./audio";
import { LivingWorldCompanions } from "./companions";
import { ProfileId, SaveProfileManager } from "./storage";
import { attachWebGlContextGuard, GameLifecycleController } from "./lifecycle";
import { BUILD_META, BuildMetadata, formatBuildBadge } from "./version";

declare global {
  interface Window {
    __CLOUD_HOPPER_BUILD__?: BuildMetadata;
  }
}

window.__CLOUD_HOPPER_BUILD__ = BUILD_META;

const container = document.getElementById("app");
if (!container) {
  throw new Error("Missing #app container");
}

const buildBadge = document.getElementById("build-badge");
if (buildBadge) {
  buildBadge.textContent = formatBuildBadge();
}

const statusBanner = document.getElementById("status-banner");
const starCounter = document.getElementById("star-counter");
const muteBtn = document.getElementById("mute-btn");
const hebrewVoiceBtn = document.getElementById("hebrew-voice-btn");
const fullscreenBtn = document.getElementById("fullscreen-btn");
const helpBtn = document.getElementById("help-btn");
const helpModal = document.getElementById("help-modal");
const helpCloseBtn = document.getElementById("help-close-btn");
const charButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("button.char-btn"));
const stageButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("button.stage-btn"));
const profileButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("button.profile-btn"));
const btnLeft = document.getElementById("btn-left");
const btnRight = document.getElementById("btn-right");
const btnJump = document.getElementById("btn-jump");

const CHARACTER_ORDER: CharacterId[] = ["coral-hop", "sunny-cloud", "mint-sprout", "star-berry"];
const PROFILE_ORDER: ProfileId[] = ["lion", "butterfly", "dolphin", "star"];

const saveManager = new SaveProfileManager();
const initialProfile = saveManager.getActiveProfile();
const savedAudioPrefs = saveManager.getAudioPreferences();

const gameScene = new GameScene(container);
const level = new StarterLevel(initialProfile.lastPlayedStageIndex);
gameScene.scene.add(level.group);

const audio = new MultiSensoryAudio();
audio.setMuted(savedAudioPrefs.muted);
audio.setHebrewSpeech(savedAudioPrefs.hebrewSpeechEnabled);

const player = new PlayerCharacter(level.startSpawn, initialProfile.selectedCharacter);
gameScene.scene.add(player.group);

const companions = new LivingWorldCompanions();
gameScene.scene.add(companions.group);

let currentSafeSpawn = level.startSpawn.clone();
let collectedCount = 0;
let celebrationTimer = 0;
let celebrationBurstTimer = 0;
let wasOnGround = false;
let helpOpen = false;
let idleTimeSec = 0;
let lastNeighborSpeechMs = 0;

const burstOrigin = new THREE.Vector3();
const keysDown = new Set<string>();
const leftPointers = new Set<number>();
const rightPointers = new Set<number>();
let touchJumpPending = false;
let prevJumpHeld = false;

container.addEventListener("contextmenu", (e) => e.preventDefault());

function clearAllInputs(): void {
  keysDown.clear();
  leftPointers.clear();
  rightPointers.clear();
  touchJumpPending = false;
  prevJumpHeld = false;
}

function setStatus(text: string): void {
  if (statusBanner) statusBanner.textContent = text;
}

function updateStarCounter(): void {
  if (starCounter) {
    const profile = saveManager.getActiveProfile();
    starCounter.textContent = `⭐ ${collectedCount} / ${level.stars.length} (${profile.emoji} ${profile.totalCumulativeStars})`;
  }
}

function updateCharacterButtons(activeId: CharacterId): void {
  for (const btn of charButtons) {
    btn.classList.toggle("active", btn.dataset.char === activeId);
  }
}

function updateStageButtons(activeIndex: number): void {
  for (const btn of stageButtons) {
    btn.classList.toggle("active", Number(btn.dataset.stage) === activeIndex);
  }
}

function updateProfileButtons(activeId: ProfileId): void {
  for (const btn of profileButtons) {
    btn.classList.toggle("active", btn.dataset.profile === activeId);
  }
}

function syncAudioButtons(): void {
  if (muteBtn) {
    muteBtn.innerHTML = audio.isMuted()
      ? '🔊 הפעל צליל <span class="keycap">M</span>'
      : '🔇 השתקה <span class="keycap">M</span>';
  }
  if (hebrewVoiceBtn) {
    hebrewVoiceBtn.innerHTML = audio.isHebrewSpeechEnabled()
      ? '🔊 עברית <span class="keycap">V</span>'
      : '🗣️ דיבור כבוי <span class="keycap">V</span>';
  }
}

function populateNeighborsForStage(stageIndex: number): void {
  companions.clearNeighbors();
  if (stageIndex === 0) {
    companions.addNeighbor(new THREE.Vector3(6.2, 2.15, -0.7), 0xff9ebb, "שלום חבר!", "bunny");
    companions.addNeighbor(new THREE.Vector3(23.5, 5.75, -0.7), 0x80ed99, "קפיצה נהדרת!", "frog");
  } else {
    companions.addNeighbor(new THREE.Vector3(18.2, 6.85, -0.7), 0xffe66d, "איזה יופי!", "owl");
    companions.addNeighbor(new THREE.Vector3(28.5, 8.85, -0.7), 0xa8dadc, "כמעט הגעת!", "bear");
  }
  companions.resetCompanionAt(level.startSpawn);
}

function spawnFeetBurst(count: number, speed: number, upwardBias: number): void {
  burstOrigin.set(player.position.x, player.position.y - player.radius * 0.85, player.position.z);
  level.particles.spawnBurst(burstOrigin, count, speed, upwardBias, 0.45);
}

function setHelpOpen(open: boolean): void {
  helpOpen = open;
  if (helpModal) {
    helpModal.classList.toggle("open", open);
  }
  if (open) {
    clearAllInputs();
    audio.speakHebrew("מדריך המקשים פתוח", true);
  }
}

function toggleFullscreen(): void {
  audio.unlock();
  try {
    if (!document.fullscreenElement) {
      void document.documentElement.requestFullscreen();
    } else {
      void document.exitFullscreen();
    }
  } catch {
    // Fullscreen may be blocked by browser sandbox
  }
}

function updateFullscreenButton(): void {
  if (!fullscreenBtn) return;
  fullscreenBtn.innerHTML = document.fullscreenElement
    ? '🗗 יציאה ממסך מלא <span class="keycap">F</span>'
    : '⛶ מסך מלא <span class="keycap">F</span>';
}

function toggleMute(): void {
  const isMuted = audio.toggleMute();
  saveManager.setAudioPreferences(isMuted, audio.isHebrewSpeechEnabled());
  syncAudioButtons();
}

function toggleHebrewVoice(): void {
  audio.unlock();
  const next = !audio.isHebrewSpeechEnabled();
  audio.setHebrewSpeech(next);
  saveManager.setAudioPreferences(audio.isMuted(), next);
  syncAudioButtons();
  if (next) {
    audio.speakHebrew("קול בעברית פעיל");
  }
}

function selectCharacter(id: CharacterId): void {
  audio.unlock();
  const preset = player.setCharacter(id);
  saveManager.setSelectedCharacter(id);
  updateCharacterButtons(id);
  spawnFeetBurst(12, 4.2, 2.6);
  audio.playTone(440, 660, 0.16, "sine", 0.14);
  setStatus(`נבחרה דמות: ${preset.hebrewName}`);
  audio.speakHebrew(`נבחרה הדמות ${preset.hebrewName}`);
}

for (const btn of charButtons) {
  btn.addEventListener("click", () => {
    const id = btn.dataset.char as CharacterId | undefined;
    if (id) selectCharacter(id);
  });
}

function switchStage(stageIndex: number, announceInHebrew = true): void {
  audio.unlock();
  const stageDef = level.loadStage(stageIndex);
  saveManager.setLastPlayedStage(stageDef.index);
  updateStageButtons(stageDef.index);
  collectedCount = 0;
  celebrationTimer = 0;
  celebrationBurstTimer = 0;
  wasOnGround = false;
  idleTimeSec = 0;
  lifecycle.setPhase("PLAYING");
  player.group.rotation.y = 0;
  currentSafeSpawn.copy(level.startSpawn);
  player.respawnAt(level.startSpawn);
  populateNeighborsForStage(stageDef.index);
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
    if (!Number.isNaN(idx)) switchStage(idx, true);
  });
}

function switchProfile(id: ProfileId): void {
  audio.unlock();
  const profile = saveManager.switchProfile(id);
  updateProfileButtons(profile.id);
  player.setCharacter(profile.selectedCharacter);
  updateCharacterButtons(profile.selectedCharacter);
  switchStage(profile.lastPlayedStageIndex, false);
  setStatus(`שלום ${profile.emoji} ${profile.hebrewLabel}!`);
  audio.speakHebrew(`שלום ${profile.hebrewLabel}`);
}

for (const btn of profileButtons) {
  btn.addEventListener("click", () => {
    const id = btn.dataset.profile as ProfileId | undefined;
    if (id) switchProfile(id);
  });
}

function resetStage(): void {
  level.resetStars();
  collectedCount = 0;
  celebrationTimer = 0;
  celebrationBurstTimer = 0;
  wasOnGround = false;
  idleTimeSec = 0;
  lifecycle.setPhase("PLAYING");
  player.group.rotation.y = 0;
  currentSafeSpawn.copy(level.startSpawn);
  player.respawnAt(level.startSpawn);
  companions.resetCompanionAt(level.startSpawn);
  spawnFeetBurst(10, 4.0, 2.4);
  updateStarCounter();
  setStatus(level.getCurrentStageDefinition().hebrewTitle);
  audio.speakHebrew("מתחילים מההתחלה! קופצים אל הכוכבים");
}

const PREVENT_SCROLL_CODES = new Set(["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "F1"]);

window.addEventListener("keydown", (e) => {
  if (PREVENT_SCROLL_CODES.has(e.code)) {
    e.preventDefault();
  }
  keysDown.add(e.code);
  audio.unlock();

  if (e.repeat) return;

  if (e.code === "Escape" && helpOpen) {
    setHelpOpen(false);
    return;
  }
  if (e.code === "KeyH" || e.code === "Slash" || e.code === "F1") {
    setHelpOpen(!helpOpen);
    return;
  }
  if (e.code === "KeyF" || e.code === "F11") {
    e.preventDefault();
    toggleFullscreen();
    return;
  }
  if (e.code === "KeyM") {
    toggleMute();
    return;
  }
  if (e.code === "KeyV") {
    toggleHebrewVoice();
    return;
  }
  if (e.code === "KeyR") {
    resetStage();
    return;
  }
  if (e.code === "Digit1" || e.code === "Numpad1") {
    selectCharacter(CHARACTER_ORDER[0]);
    return;
  }
  if (e.code === "Digit2" || e.code === "Numpad2") {
    selectCharacter(CHARACTER_ORDER[1]);
    return;
  }
  if (e.code === "Digit3" || e.code === "Numpad3") {
    selectCharacter(CHARACTER_ORDER[2]);
    return;
  }
  if (e.code === "Digit4" || e.code === "Numpad4") {
    selectCharacter(CHARACTER_ORDER[3]);
    return;
  }
  if (e.code === "KeyC") {
    const idx = (CHARACTER_ORDER.indexOf(player.characterId) + 1) % CHARACTER_ORDER.length;
    selectCharacter(CHARACTER_ORDER[idx]);
    return;
  }
  if (e.code === "Digit5" || e.code === "Numpad5") {
    switchStage(0, true);
    return;
  }
  if (e.code === "Digit6" || e.code === "Numpad6") {
    switchStage(1, true);
    return;
  }
  if (e.code === "KeyL") {
    switchStage(level.currentStageIndex === 0 ? 1 : 0, true);
    return;
  }
  if (e.code === "KeyP") {
    const curId = saveManager.getActiveProfile().id;
    const nextIdx = (PROFILE_ORDER.indexOf(curId) + 1) % PROFILE_ORDER.length;
    switchProfile(PROFILE_ORDER[nextIdx]);
  }
});

window.addEventListener("keyup", (e) => {
  keysDown.delete(e.code);
});

document.addEventListener("fullscreenchange", updateFullscreenButton);

btnLeft?.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  audio.unlock();
  leftPointers.add(e.pointerId);
});
btnLeft?.addEventListener("pointerup", (e) => leftPointers.delete(e.pointerId));
btnLeft?.addEventListener("pointercancel", (e) => leftPointers.delete(e.pointerId));
btnLeft?.addEventListener("pointerleave", (e) => leftPointers.delete(e.pointerId));

btnRight?.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  audio.unlock();
  rightPointers.add(e.pointerId);
});
btnRight?.addEventListener("pointerup", (e) => rightPointers.delete(e.pointerId));
btnRight?.addEventListener("pointercancel", (e) => rightPointers.delete(e.pointerId));
btnRight?.addEventListener("pointerleave", (e) => rightPointers.delete(e.pointerId));

btnJump?.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  audio.unlock();
  touchJumpPending = true;
});

muteBtn?.addEventListener("click", toggleMute);
hebrewVoiceBtn?.addEventListener("click", toggleHebrewVoice);
fullscreenBtn?.addEventListener("click", toggleFullscreen);
helpBtn?.addEventListener("click", () => setHelpOpen(!helpOpen));
helpCloseBtn?.addEventListener("click", () => setHelpOpen(false));
helpModal?.addEventListener("click", (e) => {
  if (e.target === helpModal) setHelpOpen(false);
});

function readInput(): PlayerInputState {
  if (!lifecycle.isPlaying() || helpOpen) {
    prevJumpHeld = false;
    touchJumpPending = false;
    return { moveX: 0, jumpPressed: false };
  }

  const rightKey = keysDown.has("ArrowRight") || keysDown.has("KeyD");
  const leftKey = keysDown.has("ArrowLeft") || keysDown.has("KeyA");
  const jumpHeld = keysDown.has("Space") || keysDown.has("ArrowUp") || keysDown.has("KeyW") || touchJumpPending;

  let moveX = 0;
  if (rightPointers.size > 0 && leftPointers.size === 0) moveX = 1;
  else if (leftPointers.size > 0 && rightPointers.size === 0) moveX = -1;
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

function findNearestUncollectedStarPos(): THREE.Vector3 | null {
  let bestDistSq = Infinity;
  let bestPos: THREE.Vector3 | null = null;
  for (const star of level.stars) {
    if (star.collected) continue;
    const dSq = player.position.distanceToSquared(star.mesh.position);
    if (dSq < bestDistSq) {
      bestDistSq = dSq;
      bestPos = star.mesh.position;
    }
  }
  return bestPos;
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
      companions.triggerCompanionCheer();
      level.particles.spawnBurst(star.mesh.position, 16, 5.4, 3.4, 0.65);
      audio.onStarCollect(collectedCount, level.stars.length);
      setStatus(`כל הכבוד! כוכב ${collectedCount}`);
    }
  }

  if (lifecycle.isPlaying() && player.position.distanceTo(level.goalMesh.position) < player.radius + 1.1) {
    lifecycle.setPhase("CELEBRATING");
    celebrationTimer = 2.4;
    celebrationBurstTimer = 0;
    level.setGoalCelebrating(true);
    companions.triggerCompanionCheer();
    player.triggerSquash(1.38, 1.38);
    level.particles.spawnBurst(level.goalMesh.position, 24, 6.4, 4.4, 0.8);
    const grade = saveManager.recordStageCompletion(
      level.currentStageIndex,
      collectedCount,
      level.stars.length,
      STAGE_DEFINITIONS.length
    );
    updateStarCounter();
    audio.onGoalReached();
    setStatus(`יש! ${"⭐".repeat(grade.gradeStars)} הגענו ליעד!`);
  }
}

function updateGoalCelebration(dt: number): void {
  if (lifecycle.getPhase() !== "CELEBRATING") return;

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

let elapsedSecCache = 0;

const lifecycle = new GameLifecycleController({
  fixedStepSec: 1 / 120,
  maxFrameDeltaSec: 0.05,
  onClearInputs: clearAllInputs,
  onFixedStep: (stepSec) => {
    const input = readInput();
    if (Math.abs(input.moveX) < 0.05 && !input.jumpPressed && player.onGround) {
      idleTimeSec += stepSec;
    } else {
      idleTimeSec = 0;
    }
    player.update(stepSec, input, elapsedSecCache, () => {
      audio.onJump();
      spawnFeetBurst(7, 3.2, 1.6);
    });
    resolvePlatformCollisions(stepSec);
  },
  onFrameUpdate: (frameDt, elapsedSec) => {
    elapsedSecCache = elapsedSec;
    level.update(elapsedSec, frameDt);
    level.updatePlayerShadow(player.position.x, player.position.y, player.radius);

    const hintTarget = idleTimeSec > 4 ? findNearestUncollectedStarPos() : null;
    companions.update(frameDt, elapsedSec, player.position, hintTarget, (pos, greeting) => {
      level.particles.spawnBurst(pos, 10, 3.8, 2.5, 0.5);
      setStatus(greeting);
      const nowMs = performance.now();
      if (nowMs - lastNeighborSpeechMs >= 3500) {
        lastNeighborSpeechMs = nowMs;
        audio.speakHebrew(greeting, true);
      }
    });

    if (lifecycle.isPlaying() && player.position.y < level.fallThresholdY) {
      const needsHelper = saveManager.registerFallAndCheckHelper(player.position.x);
      player.respawnAt(currentSafeSpawn);
      wasOnGround = false;
      spawnFeetBurst(10, 3.8, 2.4);
      if (needsHelper) {
        setStatus("בוא ננסה יחד! חוזרים לענן הבטוח");
        audio.speakHebrew("בוא ננסה יחד! חוזרים לענן הבטוח", true);
      } else {
        audio.onSafeRespawn();
        setStatus("הופ! חוזרים לענן הבטוח");
      }
    }

    checkPickupsAndGoal();
    updateGoalCelebration(frameDt);
    gameScene.updateCamera(player.position, frameDt);
    gameScene.render();
  },
});

const detachWebGlGuard = attachWebGlContextGuard(
  gameScene.renderer.domElement,
  () => lifecycle.setPhase("PAUSED"),
  () => lifecycle.setPhase("PLAYING")
);

updateProfileButtons(initialProfile.id);
updateCharacterButtons(initialProfile.selectedCharacter);
updateStageButtons(initialProfile.lastPlayedStageIndex);
syncAudioButtons();
populateNeighborsForStage(initialProfile.lastPlayedStageIndex);
updateStarCounter();
gameScene.renderer.compile(gameScene.scene, gameScene.camera);

let lastTime = performance.now();

function loop(now: number): void {
  const rawDt = (now - lastTime) / 1000;
  lastTime = now;
  gameScene.monitorFrameBudget(rawDt);
  lifecycle.stepFrame(rawDt);
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);

window.addEventListener("beforeunload", () => {
  detachWebGlGuard();
  lifecycle.dispose();
  companions.dispose();
  level.dispose();
  player.dispose();
  gameScene.dispose();
});
