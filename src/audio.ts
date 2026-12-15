export class MultiSensoryAudio {
  private ctx: AudioContext | null = null;
  private muted = false;
  private hebrewSpeechEnabled = true;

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
    this.hebrewSpeechEnabled = enabled;
    if (!enabled && typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  public isHebrewSpeechEnabled(): boolean {
    return this.hebrewSpeechEnabled;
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
    if (this.ctx && this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
  }

  public speakHebrew(phrase: string): void {
    if (this.muted || !this.hebrewSpeechEnabled) return;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(phrase);
      utterance.lang = "he-IL";
      utterance.rate = 0.95;
      utterance.pitch = 1.15;

      const voices = window.speechSynthesis.getVoices();
      const hebrewVoice = voices.find((v) => v.lang.toLowerCase().startsWith("he"));
      if (hebrewVoice) {
        utterance.voice = hebrewVoice;
      }
      window.speechSynthesis.speak(utterance);
    } catch {
      // Fallback gracefully if speech synthesis is unavailable
    }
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

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + durationSec);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.02);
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
    this.playTone(220, 780, 0.24, "triangle", 0.18);
  }

  public onStarCollect(count: number, total: number): void {
    this.playTone(523.25, 1046.5, 0.2, "sine", 0.15);
    this.speakHebrew(`כל הכבוד! אספת ${count} מתוך ${total} כוכבים`);
  }

  public onSafeRespawn(): void {
    this.playTone(360, 240, 0.2, "sine", 0.12);
    this.speakHebrew("הופ! חוזרים לענן הבטוח");
  }

  public onGoalReached(): void {
    this.playTone(523.25, 659.25, 0.16, "triangle", 0.16);
    setTimeout(() => this.playTone(659.25, 1046.5, 0.3, "triangle", 0.18), 140);
    this.speakHebrew("יש! הגענו ליעד! כל הכבוד!");
  }
}
