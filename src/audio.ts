import type { AppLanguage } from "./i18n";

const PENTATONIC_FREQS = [523.25, 587.33, 659.25, 783.99, 880.0];

const LANG_BCP47: Record<AppLanguage, string> = {
  he: "he-IL",
  en: "en-US",
};

export class MultiSensoryAudio {
  private ctx: AudioContext | null = null;
  private muted = false;
  private speechEnabled = true;
  private language: AppLanguage = "he";
  private lastSpeechTime = 0;
  private cachedVoices: SpeechSynthesisVoice[] = [];
  private voicesListenerAttached = false;

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
    if (mute && typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  public setHebrewSpeech(enabled: boolean): void {
    this.speechEnabled = enabled;
    if (!enabled && typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  public isHebrewSpeechEnabled(): boolean {
    return this.speechEnabled;
  }

  public setLanguage(language: AppLanguage): void {
    this.language = language;
  }

  public getLanguage(): AppLanguage {
    return this.language;
  }

  public unlock(): void {
    if (this.muted) return;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && (this.ctx.state === "suspended" || (this.ctx.state as string) === "interrupted")) {
      void this.ctx.resume();
    }
  }

  private refreshVoices(): SpeechSynthesisVoice[] {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
    if (!this.voicesListenerAttached) {
      this.voicesListenerAttached = true;
      window.speechSynthesis.addEventListener("voiceschanged", () => {
        this.cachedVoices = window.speechSynthesis.getVoices();
      });
    }
    const current = window.speechSynthesis.getVoices();
    if (current.length > 0) {
      this.cachedVoices = current;
    }
    return this.cachedVoices;
  }

  private pickVoiceForLanguage(bcp47: string): SpeechSynthesisVoice | undefined {
    const voices = this.refreshVoices();
    const targetLower = bcp47.toLowerCase();
    const prefix = targetLower.split("-")[0];
    return (
      voices.find((v) => v.lang.toLowerCase() === targetLower && v.localService) ||
      voices.find((v) => v.lang.toLowerCase() === targetLower) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(prefix) && v.localService) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(prefix))
    );
  }

  public getAvailableVoiceLanguages(): string[] {
    return Array.from(new Set(this.refreshVoices().map((v) => v.lang)));
  }

  public speak(phrase: string, urgent = false): void {
    if (this.muted || !this.speechEnabled) return;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    const now = performance.now();
    if (!urgent && now - this.lastSpeechTime < 600) {
      return;
    }
    this.lastSpeechTime = now;

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(phrase);
      const bcp47 = LANG_BCP47[this.language] ?? "he-IL";
      utterance.lang = bcp47;
      utterance.rate = 0.95;
      utterance.pitch = 1.15;

      const matchingVoice = this.pickVoiceForLanguage(bcp47);
      if (matchingVoice) {
        utterance.voice = matchingVoice;
      }
      window.speechSynthesis.speak(utterance);
    } catch {
      // Fallback gracefully if speech synthesis is unavailable
    }
  }

  public speakHebrew(phrase: string, urgent = false): void {
    this.speak(phrase, urgent);
  }

  public playTone(
    startFreq: number,
    endFreq: number,
    durationSec: number,
    type: OscillatorType = "sine",
    gainPeak = 0.14
  ): void {
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;

    const safeGain = Math.min(0.18, Math.max(0.01, gainPeak));
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + durationSec);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(safeGain, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  public onJump(): void {
    this.playTone(280, 560, 0.16, "sine", 0.14);
  }

  public onBounce(): void {
    this.playTone(220, 780, 0.24, "triangle", 0.17);
  }

  public onStarCollect(count: number, _total: number, spokenPhrase?: string): void {
    const idx = Math.max(0, Math.min(PENTATONIC_FREQS.length - 1, count - 1));
    const baseFreq = PENTATONIC_FREQS[idx];
    this.playTone(baseFreq, baseFreq * 1.5, 0.22, "sine", 0.15);
    if (spokenPhrase) {
      this.speak(spokenPhrase);
    }
  }

  public onSafeRespawn(spokenPhrase?: string): void {
    this.playTone(360, 240, 0.2, "sine", 0.12);
    if (spokenPhrase) {
      this.speak(spokenPhrase, true);
    }
  }

  public onGoalReached(spokenPhrase?: string): void {
    this.playTone(523.25, 659.25, 0.16, "triangle", 0.16);
    setTimeout(() => this.playTone(659.25, 1046.5, 0.3, "triangle", 0.18), 140);
    if (spokenPhrase) {
      this.speak(spokenPhrase, true);
    }
  }
}
