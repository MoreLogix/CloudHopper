import { CharacterId } from "./player";
import type { AppLanguage } from "./i18n";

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
  language: AppLanguage;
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
    language: "he",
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
        language: parsed.language === "en" ? "en" : "he",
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

  public getLanguage(): AppLanguage {
    return this.state.language;
  }

  public setLanguage(language: AppLanguage): void {
    this.state.language = language;
    this.persist();
  }

  public setAudioPreferences(muted: boolean, hebrewSpeechEnabled: boolean): void {
    this.state.muted = muted;
    this.state.hebrewSpeechEnabled = hebrewSpeechEnabled;
    this.persist();
  }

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
