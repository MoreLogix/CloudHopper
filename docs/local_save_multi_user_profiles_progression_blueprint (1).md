# Local Save, Multi-User Profiles & Progression Blueprint

This document provides the **Local Save & Multi-User Profiles** and **Progression, Depth Layers & Gentle Difficulty** skill specifications alongside a ready-to-use TypeScript storage module (`src/storage.ts`) for **Cloud Hopper (`קופצני העננים`)**.

---

## 1. Agent Skill Files (`skills/`)

### `skills/local-save-profiles/SKILL.md`

```markdown
---
name: local-save-profiles
description: Versioned local persistence and visual multi-user profile switching for shared family computers and tablets.
---

# Local Save & Multi-User Profiles Skill

## Versioned Local Persistence
- Persist game state in `localStorage` under a versioned key (e.g., `cloud_hopper_state_v1`) containing active profile ID, per-profile unlocked stages, best stars per stage, unlocked character cosmetics, and audio preferences.
- Wrap all `localStorage` reads and writes in `try/catch` blocks with schema validation and default fallback state so Private Mode or corrupted storage never crashes the game.
- Auto-save immediately on stage completion, star milestone unlock, character change, and audio toggle.

## Child-Friendly Multi-User Switcher
- Provide up to 4 visual local profile slots using large animal/icon badges and Hebrew labels (`אריה`, `פרפר`, `דולפין`, `כוכב`) so a 5-year-old can tap their own icon without typing.
- Display each profile's total stars and last played stage on the profile card, and keep every profile's progress and selected character strictly isolated.
```

### `skills/progression-layers-difficulty/SKILL.md`

```markdown
---
name: progression-layers-difficulty
description: Star economy, positive 3-star stage grading, Z-layer transitions, and gentle adaptive difficulty for 5-year-old players.
---

# Progression, Depth Layers & Gentle Difficulty Skill

## Points & Positive Stage Grading
- Award 1 to 3 stars per stage using positive-only criteria (1 star for reaching the goal, 2 stars for 50%+ collectibles, 3 stars for 100% collectibles) with celebratory Hebrew audio (`he-IL`) and particle bursts.
- Let cumulative stars unlock fun cosmetic hats, trails, or characters automatically without complex store menus.

## Moving Between Depth Layers & Worlds
- When transitioning between foreground (`z = 0`) and background (`z = -4.5`) layers, use dedicated visual portals/bridges that smoothly interpolate both `player.position.z` and camera offset while locking Z-collisions cleanly to the active layer.
- Provide an interactive visual stage map showing completed islands, earned stars, and the next unlocked island.

## Gradual & Adaptive Difficulty
- Increase challenge across stages using predictable pacing (wider static clouds -> single spring pads -> gentle moving clouds -> multi-layer paths) while keeping all mandatory jumps within 70% of max jump reachability.
- Track consecutive falls on the same segment; after 2 falls in one area, activate a friendly visual helper (such as a wider cloud or gentle bounce pad) paired with an encouraging Hebrew voice prompt.
```

---

## 2. TypeScript Save & Multi-User Profile Manager (`src/storage.ts`)

Add this module to `src/storage.ts` to persist progress locally across sessions, switch between up to 4 child profiles on the same device, compute positive 1–3 star stage grades, and track consecutive falls for gentle helper-cloud triggers.

```typescript
import { CharacterId } from "./player";

export type ProfileId = "lion" | "butterfly" | "dolphin" | "star";

export interface StageGradeResult {
  stageIndex: number;
  gradeStars: 1 | 2 | 3;
  collectedCount: number;
  totalCollectibles: number;
  isNewBest: boolean;
}

export interface PlayerProfileData {
  id: ProfileId;
  hebrewLabel: string;
  emoji: string;
  selectedCharacter: CharacterId;
  unlockedStageIndex: number;
  lastPlayedStageIndex: number;
  bestGradeByStage: Record<number, 1 | 2 | 3>;
  totalCumulativeStars: number;
}

export interface GameSaveSchemaV1 {
  version: 1;
  activeProfileId: ProfileId;
  muted: boolean;
  hebrewSpeechEnabled: boolean;
  profiles: Record<ProfileId, PlayerProfileData>;
}

const STORAGE_KEY = "cloud_hopper_state_v1";

const PROFILE_TEMPLATES: { id: ProfileId; hebrewLabel: string; emoji: string; defaultChar: CharacterId }[] = [
  { id: "lion", hebrewLabel: "אריה", emoji: "🦁", defaultChar: "coral-hop" },
  { id: "butterfly", hebrewLabel: "פרפר", emoji: "🦋", defaultChar: "star-berry" },
  { id: "dolphin", hebrewLabel: "דולפין", emoji: "🐬", defaultChar: "mint-sprout" },
  { id: "star", hebrewLabel: "כוכב", emoji: "🌟", defaultChar: "sunny-cloud" },
];

function createDefaultProfile(tpl: (typeof PROFILE_TEMPLATES)[number]): PlayerProfileData {
  return {
    id: tpl.id,
    hebrewLabel: tpl.hebrewLabel,
    emoji: tpl.emoji,
    selectedCharacter: tpl.defaultChar,
    unlockedStageIndex: 0,
    lastPlayedStageIndex: 0,
    bestGradeByStage: {},
    totalCumulativeStars: 0,
  };
}

function createDefaultSaveState(): GameSaveSchemaV1 {
  const profiles = {} as Record<ProfileId, PlayerProfileData>;
  for (const tpl of PROFILE_TEMPLATES) {
    profiles[tpl.id] = createDefaultProfile(tpl);
  }
  return {
    version: 1,
    activeProfileId: "lion",
    muted: false,
    hebrewSpeechEnabled: true,
    profiles,
  };
}

export class SaveProfileManager {
  private state: GameSaveSchemaV1;
  private consecutiveFallsInZone = 0;
  private lastFallZoneKey = "";

  constructor() {
    this.state = this.loadFromDisk();
  }

  private loadFromDisk(): GameSaveSchemaV1 {
    const fallback = createDefaultSaveState();
    try {
      if (typeof window === "undefined" || !window.localStorage) {
        return fallback;
      }
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;

      const parsed = JSON.parse(raw) as Partial<GameSaveSchemaV1>;
      if (parsed.version !== 1 || !parsed.profiles) {
        return fallback;
      }

      const mergedProfiles = {} as Record<ProfileId, PlayerProfileData>;
      for (const tpl of PROFILE_TEMPLATES) {
        const saved = parsed.profiles[tpl.id];
        mergedProfiles[tpl.id] = saved
          ? {
              ...createDefaultProfile(tpl),
              ...saved,
              id: tpl.id,
              hebrewLabel: tpl.hebrewLabel,
              emoji: tpl.emoji,
            }
          : createDefaultProfile(tpl);
      }

      const activeId: ProfileId =
        parsed.activeProfileId && mergedProfiles[parsed.activeProfileId] ? parsed.activeProfileId : "lion";

      return {
        version: 1,
        activeProfileId: activeId,
        muted: Boolean(parsed.muted),
        hebrewSpeechEnabled: parsed.hebrewSpeechEnabled !== false,
        profiles: mergedProfiles,
      };
    } catch {
      return fallback;
    }
  }

  private persist(): void {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      }
    } catch {
      // Ignore quota or private-browsing storage errors gracefully
    }
  }

  public getAllProfiles(): PlayerProfileData[] {
    return PROFILE_TEMPLATES.map((tpl) => this.state.profiles[tpl.id]);
  }

  public getActiveProfile(): PlayerProfileData {
    return this.state.profiles[this.state.activeProfileId];
  }

  public switchProfile(id: ProfileId): PlayerProfileData {
    if (this.state.profiles[id]) {
      this.state.activeProfileId = id;
      this.resetFallAssist();
      this.persist();
    }
    return this.getActiveProfile();
  }

  public setSelectedCharacter(characterId: CharacterId): void {
    const profile = this.getActiveProfile();
    profile.selectedCharacter = characterId;
    this.persist();
  }

  public setLastPlayedStage(stageIndex: number): void {
    const profile = this.getActiveProfile();
    profile.lastPlayedStageIndex = stageIndex;
    this.resetFallAssist();
    this.persist();
  }

  public getAudioPreferences(): { muted: boolean; hebrewSpeechEnabled: boolean } {
    return {
      muted: this.state.muted,
      hebrewSpeechEnabled: this.state.hebrewSpeechEnabled,
    };
  }

  public setAudioPreferences(muted: boolean, hebrewSpeechEnabled: boolean): void {
    this.state.muted = muted;
    this.state.hebrewSpeechEnabled = hebrewSpeechEnabled;
    this.persist();
  }

  /**
   * Positive-only 1-3 star grading:
   * - 1 star: reached goal
   * - 2 stars: collected >= 50% of stage stars
   * - 3 stars: collected 100% of stage stars
   */
  public recordStageCompletion(
    stageIndex: number,
    collectedCount: number,
    totalCollectibles: number,
    totalStagesCount: number
  ): StageGradeResult {
    const profile = this.getActiveProfile();
    let gradeStars: 1 | 2 | 3 = 1;
    if (totalCollectibles > 0 && collectedCount >= totalCollectibles) {
      gradeStars = 3;
    } else if (totalCollectibles > 0 && collectedCount >= Math.ceil(totalCollectibles * 0.5)) {
      gradeStars = 2;
    }

    const previousBest = profile.bestGradeByStage[stageIndex] ?? 0;
    const isNewBest = gradeStars > previousBest;
    if (isNewBest) {
      profile.bestGradeByStage[stageIndex] = gradeStars;
    }

    profile.totalCumulativeStars = Object.values(profile.bestGradeByStage).reduce((sum, s) => sum + s, 0);

    const nextStage = Math.min(stageIndex + 1, Math.max(0, totalStagesCount - 1));
    if (nextStage > profile.unlockedStageIndex) {
      profile.unlockedStageIndex = nextStage;
    }
    profile.lastPlayedStageIndex = stageIndex;

    this.resetFallAssist();
    this.persist();

    return {
      stageIndex,
      gradeStars,
      collectedCount,
      totalCollectibles,
      isNewBest,
    };
  }

  /**
   * Tracks consecutive falls near the same X coordinate.
   * Returns true on the 2nd consecutive fall so the level can spawn a gentle helper cloud.
   */
  public registerFallAndCheckHelper(fallX: number): boolean {
    const zoneKey = `${this.getActiveProfile().lastPlayedStageIndex}:${Math.round(fallX / 3)}`;
    if (zoneKey === this.lastFallZoneKey) {
      this.consecutiveFallsInZone += 1;
    } else {
      this.lastFallZoneKey = zoneKey;
      this.consecutiveFallsInZone = 1;
    }
    return this.consecutiveFallsInZone >= 2;
  }

  public resetFallAssist(): void {
    this.consecutiveFallsInZone = 0;
    this.lastFallZoneKey = "";
  }
}
```

---

## 3. Quick Antigravity Integration Prompt

```text
Add `skills/local-save-profiles/SKILL.md`, `skills/progression-layers-difficulty/SKILL.md`, and `src/storage.ts` from `local_save_profiles_and_progression.md` into our Cloud Hopper project.

Wire `SaveProfileManager` into `index.html` and `src/main.ts` so:
1. A visual Hebrew profile switcher (`אריה 🦁`, `פרפר 🦋`, `דולפין 🐬`, `כוכב 🌟`) lets different kids on the same device switch profiles and restore their saved stage, character, cumulative stars, and audio settings automatically.
2. Completing a stage awards a positive 1–3 star grade (`recordStageCompletion`), unlocks the next stage, and announces the star grade in Hebrew (`he-IL`).
3. Falling twice in the same area (`registerFallAndCheckHelper`) activates a wide helper cloud bridge with an encouraging Hebrew voice cue (`"בוא ננסה יחד, הנה ענן עוזר!"`).
```