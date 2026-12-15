import * as THREE from "three";
import { GameScene } from "./scene";
import { CharacterId, PlayerCharacter, PlayerInputState } from "./player";
import { StarterLevel } from "./levels";
import { MultiSensoryAudio } from "./audio";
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
const btnLeft = document.getElementById("btn-left");
const btnRight = document.getElementById("btn-right");
const btnJump = document.getElementById("btn-jump");

const CHARACTER_ORDER: CharacterId[] = ["coral-hop", "sunny-cloud", "mint-sprout", "star-berry"];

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
let helpOpen = false;

const burstOrigin = new THREE.Vector3();
const keysDown = new Set<string>();
const leftPointers = new Set<number>();
const rightPointers = new Set<number>();
let touchJumpPending = false;
let prevJumpHeld = false;

container.addEventListener("contextmenu", (e) => e.preventDefault());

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

function setHelpOpen(open: boolean): void {
  helpOpen = open;
  if (helpModal) {
    helpModal.classList.toggle("open", open);
  }
  if (open) {
    keysDown.clear();
    leftPointers.clear();
    rightPointers.clear();
    touchJumpPending = false;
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
  if (muteBtn) {
    muteBtn.innerHTML = isMuted
      ? '🔊 הפעל צליל <span class="keycap">M</span>'
      : '🔇 השתקה <span class="keycap">M</span>';
  }
}

function toggleHebrewVoice(): void {
  audio.unlock();
  const next = !audio.isHebrewSpeechEnabled();
  audio.setHebrewSpeech(next);
  if (hebrewVoiceBtn) {
    hebrewVoiceBtn.innerHTML = next
      ? '🔊 עברית <span class="keycap">V</span>'
      : '🗣️ דיבור כבוי <span class="keycap">V</span>';
  }
  if (next) {
    audio.speakHebrew("קול בעברית פעיל");
  }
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
  if (stageCompleted || helpOpen) {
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
  gameScene.monitorFrameBudget(rawDt);
  const dt = Math.min(Math.max(rawDt, 0), 0.05);
  elapsed += dt;

  level.update(elapsed, dt);

  const input = readInput();
  player.update(dt, input, elapsed, () => {
    audio.onJump();
    spawnFeetBurst(7, 3.2, 1.6);
  });

  resolvePlatformCollisions(dt);
  level.updatePlayerShadow(player.position.x, player.position.y, player.radius);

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
