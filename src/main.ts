import * as THREE from "three";
import { GameScene } from "./scene";
import { CharacterId, PlayerCharacter, PlayerInputState } from "./player";
import { StarterLevel, STAGE_DEFINITIONS } from "./levels";
import { MultiSensoryAudio } from "./audio";
import { LivingWorldCompanions } from "./companions";
import { ProfileId, SaveProfileManager } from "./storage";
import { attachWebGlContextGuard, GameLifecycleController } from "./lifecycle";
import { AppLanguage, STRINGS } from "./i18n";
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
const helpDevFooter = document.getElementById("help-dev-footer");
if (helpDevFooter) {
  helpDevFooter.textContent = `${BUILD_META.appName} · Developer: ${BUILD_META.developer} · v${BUILD_META.version} · Build #${BUILD_META.buildNumber} · ${BUILD_META.contactEmail}`;
}

const statusBanner = document.getElementById("status-banner");
const starCounter = document.getElementById("star-counter");
const langBtn = document.getElementById("lang-btn");
const muteBtn = document.getElementById("mute-btn");
const hebrewVoiceBtn = document.getElementById("hebrew-voice-btn");
const fullscreenBtn = document.getElementById("fullscreen-btn");
const helpBtn = document.getElementById("help-btn");
const helpModal = document.getElementById("help-modal");
const helpCloseBtn = document.getElementById("help-close-btn");
const charButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("button.char-btn"));
const stageButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("button.stage-btn"));
const profileOpenBtn = document.getElementById("profile-open-btn");
const profileModal = document.getElementById("profile-modal");
const profileCloseBtn = document.getElementById("profile-close-btn");
const profileCardButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("button.profile-card-btn"));
const btnLeft = document.getElementById("btn-left");
const btnRight = document.getElementById("btn-right");
const btnJump = document.getElementById("btn-jump");

const CHARACTER_ORDER: CharacterId[] = ["coral-hop", "sunny-cloud", "mint-sprout", "star-berry"];
const PROFILE_THEMES: Record<ProfileId, [number, number]> = {
  lion: [0xffe66d, 0xffffff],
  butterfly: [0xff85a1, 0xe0aaff],
  dolphin: [0x4cc9f0, 0xdff2ff],
  star: [0xffbe0b, 0xfff3b0],
};

let profileOpen = false;

const saveManager = new SaveProfileManager();
const initialProfile = saveManager.getActiveProfile();
const savedAudioPrefs = saveManager.getAudioPreferences();
let currentLang: AppLanguage = saveManager.getLanguage();

const gameScene = new GameScene(container);
const level = new StarterLevel(initialProfile.lastPlayedStageIndex);
gameScene.scene.add(level.group);

const audio = new MultiSensoryAudio();
audio.setMuted(savedAudioPrefs.muted);
audio.setHebrewSpeech(savedAudioPrefs.hebrewSpeechEnabled);
audio.setLanguage(currentLang);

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
let bumperCooldown = 0;
let welcomeSpoken = false;
const alertCooldowns = new Map<string, number>();

function speakAlert(key: string, phrase: string, cooldownMs = 5500): void {
  const now = performance.now();
  const prev = alertCooldowns.get(key) ?? 0;
  if (now - prev < cooldownMs) return;
  alertCooldowns.set(key, now);
  audio.speak(phrase, true);
}

function maybeSpeakWelcome(): void {
  if (welcomeSpoken) return;
  welcomeSpoken = true;
  speakAlert("welcome", t().welcomeSpeak, 60000);
}

const burstOrigin = new THREE.Vector3();
const keysDown = new Set<string>();
const leftPointers = new Set<number>();
const rightPointers = new Set<number>();
let touchJumpPending = false;
let prevJumpHeld = false;

container.addEventListener("contextmenu", (e) => e.preventDefault());

function t() {
  return STRINGS[currentLang];
}

function setText(id: string, value: string): void {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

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
  const s = t();
  for (const btn of charButtons) {
    const id = btn.dataset.char as CharacterId | undefined;
    if (id) {
      const idx = CHARACTER_ORDER.indexOf(id) + 1;
      btn.innerHTML = `${s.charNames[id]} <span class="keycap">${idx}</span>`;
      btn.classList.toggle("active", id === activeId);
    }
  }
}

function updateStageButtons(activeIndex: number): void {
  const s = t();
  for (const btn of stageButtons) {
    const idx = Number(btn.dataset.stage);
    if (!Number.isNaN(idx)) {
      const keyNum = (idx + 5) % 10;
      btn.innerHTML = `${s.stageShort[idx] ?? `Stage ${idx + 1}`} <span class="keycap">${keyNum}</span>`;
      btn.classList.toggle("active", idx === activeIndex);
    }
  }
}

function updateProfileButtons(activeId: ProfileId): void {
  const s = t();
  const activeProfile = saveManager.getActiveProfile();
  if (profileOpenBtn) {
    profileOpenBtn.innerHTML = `${activeProfile.emoji} ${s.profileNames[activeId]} · ⭐ ${activeProfile.totalCumulativeStars} <span class="keycap">P</span>`;
  }
  const profiles = saveManager.getAllProfiles();
  for (let idx = 0; idx < profileCardButtons.length; idx++) {
    const btn = profileCardButtons[idx];
    const id = btn.dataset.profile as ProfileId | undefined;
    const pData = profiles.find((p) => p.id === id);
    if (!id || !pData) continue;
    const charName = s.charNames[pData.selectedCharacter];
    const s1 = "⭐".repeat(pData.bestGradeByStage[0] ?? 0) || "—";
    const s2 = "⭐".repeat(pData.bestGradeByStage[1] ?? 0) || "—";
    const s3 = "⭐".repeat(pData.bestGradeByStage[2] ?? 0) || "—";
    btn.innerHTML = `
      <span style="font-size:28px">${pData.emoji}</span>
      <span style="font-size:17px">${s.profileNames[id]} <span class="keycap">${idx + 1}</span></span>
      <span style="font-size:13px;color:#0077b6">⭐ ${pData.totalCumulativeStars} · ${charName}</span>
      <span style="font-size:11px;opacity:0.8">${s1} | ${s2} | ${s3}</span>
    `;
    btn.classList.toggle("active", id === activeId);
  }
}

function updateFullscreenButton(): void {
  if (!fullscreenBtn) return;
  const s = t();
  fullscreenBtn.innerHTML = `${document.fullscreenElement ? s.fsExit : s.fsEnter} <span class="keycap">F</span>`;
}

function syncAudioButtons(): void {
  const s = t();
  if (muteBtn) {
    muteBtn.innerHTML = `${audio.isMuted() ? s.muteOn : s.muteOff} <span class="keycap">M</span>`;
  }
  if (hebrewVoiceBtn) {
    hebrewVoiceBtn.innerHTML = `${audio.isHebrewSpeechEnabled() ? s.voiceOn : s.voiceOff} <span class="keycap">V</span>`;
  }
}

function populateNeighborsForStage(stageIndex: number): void {
  const g = t().neighborGreetings;
  companions.clearNeighbors();
  const plats = level.platforms;
  if (plats.length >= 4) {
    const p1 = plats[1];
    const p2 = plats[Math.max(2, Math.floor(plats.length * 0.6))];
    const x1 = p1.mesh.position.x;
    const x2 = p2.mesh.position.x;
    if (stageIndex % 2 === 0) {
      companions.addNeighbor(new THREE.Vector3(x1, p1.topY + 0.68, -0.7), 0xff9ebb, g.bunny, "bunny");
      companions.addNeighbor(new THREE.Vector3(x2, p2.topY + 0.68, -0.7), 0x80ed99, g.frog, "frog");
    } else {
      companions.addNeighbor(new THREE.Vector3(x1, p1.topY + 0.68, -0.7), 0xffe66d, g.owl, "owl");
      companions.addNeighbor(new THREE.Vector3(x2, p2.topY + 0.68, -0.7), 0xa8dadc, g.bear, "bear");
    }
  }
  companions.resetCompanionAt(level.startSpawn);
}

function applyLanguage(lang: AppLanguage, announce = false): void {
  currentLang = lang;
  saveManager.setLanguage(lang);
  audio.setLanguage(lang);

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "he" ? "rtl" : "ltr";

  const s = t();
  document.title = s.pageTitle;

  if (langBtn) langBtn.innerHTML = `${s.langBtn} <span class="keycap">G</span>`;
  if (helpBtn) helpBtn.innerHTML = `${s.helpBtn} <span class="keycap">H</span>`;
  setText("char-bar-label", s.charBarLabel);
  setText("stage-bar-label", s.stageBarLabel);
  setText("profile-modal-title", currentLang === "he" ? "👨‍👩‍👧‍👦 בחירת פרופיל שחקן" : "👨‍👩‍👧‍👦 Choose Player Profile");
  if (profileCloseBtn) profileCloseBtn.innerHTML = `${s.helpClose} <span class="keycap">Esc</span>`;

  // Help modal strings
  setText("help-modal-title", s.helpTitle);
  if (helpCloseBtn) helpCloseBtn.innerHTML = `${s.helpClose} <span class="keycap">Esc</span>`;
  setText("help-move-title", s.helpMoveTitle);
  setText("help-move-left", s.helpMoveLeft);
  setText("help-move-right", s.helpMoveRight);
  setText("help-jump", s.helpJump);
  setText("help-jump-key", s.helpJumpKey);
  setText("help-restart", s.helpRestart);
  setText("help-chars-title", s.helpCharsTitle);
  setText("help-char-0", s.charNames["coral-hop"]);
  setText("help-char-1", s.charNames["sunny-cloud"]);
  setText("help-char-2", s.charNames["mint-sprout"]);
  setText("help-char-3", s.charNames["star-berry"]);
  setText("help-stages-row", s.helpStagesRow);
  setText("help-profile-row", s.helpProfileRow);
  setText("help-controls-title", s.helpControlsTitle);
  setText("help-fs-row", s.helpFsRow);
  setText("help-help-row", s.helpHelpRow);
  setText("help-mute-row", s.helpMuteRow);
  setText("help-voice-row", s.helpVoiceRow);
  setText("help-lang-row", s.helpLangRow);
  setText("help-tip", s.helpTip);

  updateCharacterButtons(player.characterId);
  updateStageButtons(level.currentStageIndex);
  updateProfileButtons(saveManager.getActiveProfile().id);
  updateFullscreenButton();
  syncAudioButtons();
  populateNeighborsForStage(level.currentStageIndex);
  setStatus(s.stageNames[level.currentStageIndex] ?? s.initialBanner);

  if (announce) {
    audio.speak(s.langSwitchedSpeak, true);
  }
}

function spawnFeetBurst(count: number, speed: number, upwardBias: number): void {
  burstOrigin.set(player.position.x, player.position.y - player.radius * 0.85, player.position.z);
  level.particles.spawnBurst(burstOrigin, count, speed, upwardBias, 0.45);
}

function setHelpOpen(open: boolean): void {
  helpOpen = open;
  if (open) setProfileOpen(false);
  if (helpModal) {
    helpModal.classList.toggle("open", open);
  }
  if (open) {
    clearAllInputs();
    audio.speak(currentLang === "he" ? "מדריך המקשים פתוח" : "Help guide open", true);
  }
}

function setProfileOpen(open: boolean): void {
  profileOpen = open;
  if (open && helpOpen) {
    helpOpen = false;
    helpModal?.classList.remove("open");
  }
  if (profileModal) {
    profileModal.classList.toggle("open", open);
  }
  if (open) {
    updateProfileButtons(saveManager.getActiveProfile().id);
    clearAllInputs();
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

function toggleMute(): void {
  const isMuted = audio.toggleMute();
  saveManager.setAudioPreferences(isMuted, audio.isHebrewSpeechEnabled());
  syncAudioButtons();
}

function toggleVoice(): void {
  audio.unlock();
  const next = !audio.isHebrewSpeechEnabled();
  audio.setHebrewSpeech(next);
  saveManager.setAudioPreferences(audio.isMuted(), next);
  syncAudioButtons();
  if (next) {
    audio.speak(t().voiceActiveSpeak, true);
  }
}

function toggleLanguage(): void {
  audio.unlock();
  applyLanguage(currentLang === "he" ? "en" : "he", true);
}

function selectCharacter(id: CharacterId): void {
  audio.unlock();
  player.setCharacter(id);
  saveManager.setSelectedCharacter(id);
  updateCharacterButtons(id);
  spawnFeetBurst(12, 4.2, 2.6);
  audio.playTone(440, 660, 0.16, "sine", 0.14);
  const name = t().charNames[id];
  setStatus(t().charSelected(name));
  audio.speak(t().charSelectedSpeak(name));
}

for (const btn of charButtons) {
  btn.addEventListener("click", () => {
    const id = btn.dataset.char as CharacterId | undefined;
    if (id) selectCharacter(id);
  });
}

function switchStage(stageIndex: number, announce = true): void {
  audio.unlock();
  const stageDef = level.loadStage(stageIndex);
  gameScene.setSkyTheme(stageDef.skyColor, stageDef.skyBottomColor, stageDef.isDarkSky);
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
  const title = t().stageNames[stageDef.index] ?? stageDef.hebrewTitle;
  setStatus(title);
  if (announce) {
    audio.speak(t().stageSwitchSpeak(title));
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
  const [bodyHex, wingHex] = PROFILE_THEMES[profile.id];
  companions.setCompanionTheme(bodyHex, wingHex);
  updateProfileButtons(profile.id);
  player.setCharacter(profile.selectedCharacter);
  updateCharacterButtons(profile.selectedCharacter);
  switchStage(profile.lastPlayedStageIndex, false);
  setProfileOpen(false);
  const pName = t().profileNames[profile.id];
  setStatus(t().profileGreeting(profile.emoji, pName));
  audio.speak(t().profileGreetingSpeak(pName), true);
}

for (const btn of profileCardButtons) {
  btn.addEventListener("click", () => {
    const id = btn.dataset.profile as ProfileId | undefined;
    if (id) switchProfile(id);
  });
}

function resetStage(): void {
  const stageDef = level.loadStage(level.currentStageIndex);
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
  spawnFeetBurst(10, 4.0, 2.4);
  updateStarCounter();
  setStatus(t().stageNames[level.currentStageIndex] ?? stageDef.hebrewTitle);
  audio.speak(t().restartSpeak);
}

const PREVENT_SCROLL_CODES = new Set(["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "F1"]);

window.addEventListener("keydown", (e) => {
  if (PREVENT_SCROLL_CODES.has(e.code)) {
    e.preventDefault();
  }
  keysDown.add(e.code);
  audio.unlock();
  maybeSpeakWelcome();

  if (e.repeat) return;

  if (e.code === "Escape") {
    if (helpOpen) setHelpOpen(false);
    if (profileOpen) setProfileOpen(false);
    return;
  }
  if (e.code === "KeyH" || e.code === "Slash" || e.code === "F1") {
    setHelpOpen(!helpOpen);
    return;
  }
  if (e.code === "KeyG") {
    toggleLanguage();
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
    toggleVoice();
    return;
  }
  if (e.code === "KeyP") {
    setProfileOpen(!profileOpen);
    return;
  }

  // Full keyboard control inside Profile Picker modal (1-4, Arrows, Enter/Space)
  if (profileOpen) {
    const profileIds = profileCardButtons
      .map((btn) => btn.dataset.profile as ProfileId | undefined)
      .filter((id): id is ProfileId => Boolean(id));
    if (profileIds.length > 0) {
      const currentIdx = Math.max(0, profileIds.indexOf(saveManager.getActiveProfile().id));
      if (e.code === "Digit1" || e.code === "Numpad1") {
        if (profileIds[0]) switchProfile(profileIds[0]);
        return;
      }
      if (e.code === "Digit2" || e.code === "Numpad2") {
        if (profileIds[1]) switchProfile(profileIds[1]);
        return;
      }
      if (e.code === "Digit3" || e.code === "Numpad3") {
        if (profileIds[2]) switchProfile(profileIds[2]);
        return;
      }
      if (e.code === "Digit4" || e.code === "Numpad4") {
        if (profileIds[3]) switchProfile(profileIds[3]);
        return;
      }
      if (e.code === "ArrowRight" || e.code === "KeyD" || e.code === "ArrowDown" || e.code === "KeyS") {
        const nextId = profileIds[(currentIdx + 1) % profileIds.length];
        switchProfile(nextId);
        setProfileOpen(true);
        return;
      }
      if (e.code === "ArrowLeft" || e.code === "KeyA" || e.code === "ArrowUp" || e.code === "KeyW") {
        const prevId = profileIds[(currentIdx - 1 + profileIds.length) % profileIds.length];
        switchProfile(prevId);
        setProfileOpen(true);
        return;
      }
      if (e.code === "Enter" || e.code === "Space") {
        setProfileOpen(false);
        return;
      }
    }
    return;
  }

  // Full keyboard control inside Help modal (Enter/Space closes)
  if (helpOpen) {
    if (e.code === "Enter" || e.code === "Space") {
      setHelpOpen(false);
    }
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
  if (e.code === "Digit7" || e.code === "Numpad7") {
    switchStage(2, true);
    return;
  }
  if (e.code === "Digit8" || e.code === "Numpad8") {
    switchStage(3, true);
    return;
  }
  if (e.code === "Digit9" || e.code === "Numpad9") {
    switchStage(4, true);
    return;
  }
  if (e.code === "Digit0" || e.code === "Numpad0") {
    switchStage(5, true);
    return;
  }
  if (e.code === "KeyL" || e.code === "BracketRight") {
    switchStage((level.currentStageIndex + 1) % STAGE_DEFINITIONS.length, true);
    return;
  }
  if (e.code === "BracketLeft") {
    switchStage((level.currentStageIndex - 1 + STAGE_DEFINITIONS.length) % STAGE_DEFINITIONS.length, true);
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

langBtn?.addEventListener("click", toggleLanguage);
muteBtn?.addEventListener("click", toggleMute);
hebrewVoiceBtn?.addEventListener("click", toggleVoice);
fullscreenBtn?.addEventListener("click", toggleFullscreen);
helpBtn?.addEventListener("click", () => setHelpOpen(!helpOpen));
helpCloseBtn?.addEventListener("click", () => setHelpOpen(false));
helpModal?.addEventListener("click", (e) => {
  if (e.target === helpModal) setHelpOpen(false);
});
profileOpenBtn?.addEventListener("click", () => setProfileOpen(!profileOpen));
profileCloseBtn?.addEventListener("click", () => setProfileOpen(false));
profileModal?.addEventListener("click", (e) => {
  if (e.target === profileModal) setProfileOpen(false);
});

function readInput(): PlayerInputState {
  if (!lifecycle.isPlaying() || helpOpen || profileOpen) {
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
  player.onGround = false;

  for (const plat of level.platforms) {
    const prevBottom = player.position.y - player.velocity.y * dt - player.radius;
    const stickyMargin = wasOnGround && player.velocity.y <= 0.1 ? 0.14 : 0;
    const withinX =
      player.position.x + player.radius * 0.65 >= plat.minX &&
      player.position.x - player.radius * 0.65 <= plat.maxX;
    const currentBottom = player.position.y - player.radius;

    if (
      withinX &&
      player.velocity.y <= 0.1 &&
      currentBottom <= plat.topY + stickyMargin &&
      prevBottom >= plat.topY - 0.8
    ) {
      currentSafeSpawn.copy(plat.safeSpawn);

      if (plat.isSpring) {
        player.position.y = plat.topY + player.radius;
        player.applySpringBounce();
        audio.onBounce();
        spawnFeetBurst(14, 5.5, 3.8);
        setStatus(t().springBounce);
        speakAlert("spring", t().springSpeak, 5000);
      } else {
        plat.stoodOnThisFrame = true;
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

  // Rainbow gate barrier collision (Stage 3, 5, 6)
  if (level.gateActive && !level.gateOpen) {
    const gateMinX = level.gatePosition.x - 0.35 - player.radius * 0.8;
    const gateMaxX = level.gatePosition.x + 1.2;
    if (player.position.x > gateMinX && player.position.x < gateMaxX) {
      player.position.x = gateMinX;
      player.velocity.x = Math.min(0, player.velocity.x);
      setStatus(t().gateLocked);
      speakAlert("gate", t().gateLocked, 5500);
    }
  }
}

function resolveWindZones(dt: number): void {
  for (const w of level.windZones) {
    const inX = Math.abs(player.position.x - w.x) <= w.width * 0.5;
    const inY = Math.abs(player.position.y - w.y) <= w.height * 0.5;
    if (inX && inY) {
      player.velocity.x += w.forceX * dt;
      player.velocity.y += w.forceY * dt;
      setStatus(t().windAlert);
      speakAlert("wind", t().windAlert, 6500);
    }
  }
}

function resolveMonsters(dt: number): void {
  if (bumperCooldown > 0) return;
  for (const m of level.monsters) {
    if (m.defeated) continue;
    const dist = player.position.distanceTo(m.group.position);
    if (dist < 4.4 && dist >= player.radius + m.radius && m.group.position.x > player.position.x) {
      speakAlert("monsterNear", t().monsterNearAlert, 8000);
    }
    if (dist < player.radius + m.radius) {
      const isStomp = player.velocity.y <= 0.8 && player.position.y >= m.group.position.y + 0.15;
      if (isStomp) {
        m.defeated = true;
        m.group.visible = false;
        player.velocity.y = 10.6;
        player.onGround = false;
        player.triggerSquash(1.35, 0.72);
        companions.triggerCompanionCheer();
        level.particles.spawnBurst(m.group.position, 24, 6.4, 4.2, 0.75);
        audio.playTone(300, 75, 0.22, "sawtooth", 0.15);
        setTimeout(() => audio.playTone(523.25, 880, 0.16, "sine", 0.14), 80);
        setStatus(t().monsterPopped);
        audio.speak(t().monsterPopped, true);
      } else {
        bumperCooldown = 0.42;
        const pushDir = player.position.x >= m.group.position.x ? 1 : -1;
        const st = level.currentStageIndex;
        const knockVx = st === 0 ? 6.6 : st === 1 ? 8.0 : 9.6 + st * 0.85;
        const knockVy = st === 0 ? 6.2 : st === 1 ? 6.8 : 7.4 + st * 0.3;
        const knockStun = st === 0 ? 0.16 : st === 1 ? 0.22 : 0.28 + st * 0.025;
        player.position.x = m.group.position.x + pushDir * (player.radius + m.radius + 0.14);
        player.applyKnockback(pushDir * knockVx, knockVy, knockStun);
        level.particles.spawnBurst(m.group.position, 14, 5.2, 3.0, 0.55);
        audio.playTone(260, 150, 0.18, "triangle", 0.14);
        setStatus(t().monsterSideBump);
        speakAlert("monsterSide", t().monsterSideBump, 4500);
      }
      break;
    }
  }
  void dt;
}

function resolveBumperObstacles(dt: number): void {
  if (bumperCooldown > 0) {
    bumperCooldown = Math.max(0, bumperCooldown - dt);
    return;
  }
  for (const b of level.bumpers) {
    if (player.position.distanceTo(b.mesh.position) < player.radius + b.radius * 0.85) {
      bumperCooldown = 0.35;
      const pushDir = player.position.x >= b.mesh.position.x ? 1 : -1;
      player.applyKnockback(pushDir * 10.2, 8.2, 0.28);
      audio.onBounce();
      level.particles.spawnBurst(b.mesh.position, 14, 5.0, 3.0, 0.55);
      setStatus(t().bumperBounce);
      speakAlert("bumper", t().bumperSpeak, 5000);
      return;
    }
  }
  for (const sw of level.sweeps) {
    if (player.position.distanceTo(sw.mesh.position) < player.radius + sw.radius) {
      bumperCooldown = 0.35;
      const pushDir = player.position.x >= sw.mesh.position.x ? 1 : -1;
      player.applyKnockback(pushDir * 10.8, 7.8, 0.3);
      audio.onBounce();
      level.particles.spawnBurst(sw.mesh.position, 14, 5.2, 3.0, 0.55);
      setStatus(t().bumperBounce);
      speakAlert("bumper", t().bumperSpeak, 5000);
      return;
    }
  }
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
  if (level.checkSwitchTrigger(player.position, player.radius)) {
    audio.playTone(523.25, 1046.5, 0.28, "triangle", 0.16);
    setStatus(t().gateOpened);
    audio.speak(t().gateOpened, true);
  }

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
      audio.onStarCollect(collectedCount, level.stars.length, t().starCollectedSpeak(collectedCount, level.stars.length));
      setStatus(t().starCollected(collectedCount));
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
    audio.onGoalReached(t().goalReachedSpeak);
    setStatus(t().goalReachedBanner("⭐".repeat(grade.gradeStars)));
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
    resolveWindZones(stepSec);
    resolveMonsters(stepSec);
    resolveBumperObstacles(stepSec);
  },
  onFrameUpdate: (frameDt, elapsedSec) => {
    elapsedSecCache = elapsedSec;
    level.update(elapsedSec, frameDt, player.position.x);
    level.updatePlayerShadow(player.position.x, player.position.y, player.radius);

    const hintTarget = idleTimeSec > 4 ? findNearestUncollectedStarPos() : null;
    if (idleTimeSec > 5.5 && lifecycle.isPlaying()) {
      speakAlert("idle", t().idleAdviceSpeak, 14000);
    }
    companions.update(frameDt, elapsedSec, player.position, hintTarget, (pos, greeting) => {
      level.particles.spawnBurst(pos, 10, 3.8, 2.5, 0.5);
      setStatus(greeting);
      const nowMs = performance.now();
      if (nowMs - lastNeighborSpeechMs >= 3500) {
        lastNeighborSpeechMs = nowMs;
        audio.speak(greeting, true);
      }
    });

    if (lifecycle.isPlaying() && player.position.y < level.fallThresholdY) {
      const needsHelper = saveManager.registerFallAndCheckHelper(player.position.x);
      player.respawnAt(currentSafeSpawn);
      wasOnGround = false;
      spawnFeetBurst(10, 3.8, 2.4);
      if (needsHelper) {
        setStatus(t().helperRespawn);
        audio.speak(t().helperRespawn, true);
      } else {
        audio.onSafeRespawn(t().safeRespawn);
        setStatus(t().safeRespawn);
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

const [initBodyHex, initWingHex] = PROFILE_THEMES[initialProfile.id];
companions.setCompanionTheme(initBodyHex, initWingHex);
const initStageDef = level.getCurrentStageDefinition();
gameScene.setSkyTheme(initStageDef.skyColor, initStageDef.skyBottomColor, initStageDef.isDarkSky);
applyLanguage(currentLang, false);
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
