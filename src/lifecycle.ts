export type GamePhase = "PROFILE_SELECT" | "PLAYING" | "CELEBRATING" | "PAUSED";

export interface FixedStepRunnerOptions {
  fixedStepSec?: number;
  maxFrameDeltaSec?: number;
  onFixedStep: (stepSec: number) => void;
  onFrameUpdate: (frameDtSec: number, elapsedSec: number) => void;
  onPauseChanged?: (paused: boolean) => void;
}

export class GameLifecycleController {
  private phase: GamePhase = "PLAYING";
  private phaseBeforePause: GamePhase = "PLAYING";
  private readonly fixedStepSec: number;
  private readonly maxFrameDeltaSec: number;
  private accumulator = 0;
  private elapsedSec = 0;

  private readonly onFixedStep: (stepSec: number) => void;
  private readonly onFrameUpdate: (frameDtSec: number, elapsedSec: number) => void;
  private readonly onPauseChanged?: (paused: boolean) => void;
  private readonly onClearInputs?: () => void;

  constructor(options: FixedStepRunnerOptions & { onClearInputs?: () => void }) {
    this.fixedStepSec = options.fixedStepSec ?? 1 / 120;
    this.maxFrameDeltaSec = options.maxFrameDeltaSec ?? 0.05;
    this.onFixedStep = options.onFixedStep;
    this.onFrameUpdate = options.onFrameUpdate;
    this.onPauseChanged = options.onPauseChanged;
    this.onClearInputs = options.onClearInputs;

    document.addEventListener("visibilitychange", this.handleVisibilityChange);
    window.addEventListener("blur", this.handleWindowBlur);
  }

  public getPhase(): GamePhase {
    return this.phase;
  }

  public setPhase(nextPhase: GamePhase): void {
    this.phase = nextPhase;
    if (nextPhase !== "PAUSED") {
      this.phaseBeforePause = nextPhase;
    }
  }

  public isPlaying(): boolean {
    return this.phase === "PLAYING";
  }

  private pauseGame(): void {
    if (this.phase === "PAUSED") return;
    this.phaseBeforePause = this.phase;
    this.phase = "PAUSED";
    this.accumulator = 0;
    this.onClearInputs?.();
    this.onPauseChanged?.(true);
  }

  private resumeGame(): void {
    if (this.phase !== "PAUSED") return;
    this.phase = this.phaseBeforePause;
    this.accumulator = 0;
    this.onPauseChanged?.(false);
  }

  private handleVisibilityChange = (): void => {
    if (document.hidden) {
      this.pauseGame();
    } else {
      this.resumeGame();
    }
  };

  private handleWindowBlur = (): void => {
    this.onClearInputs?.();
  };

  public stepFrame(rawDeltaSec: number): void {
    const clampedDt = Math.min(Math.max(rawDeltaSec, 0), this.maxFrameDeltaSec);
    if (this.phase === "PAUSED") {
      return;
    }

    this.elapsedSec += clampedDt;
    this.accumulator += clampedDt;

    let subSteps = 0;
    const maxSubStepsPerFrame = 8;
    while (this.accumulator >= this.fixedStepSec && subSteps < maxSubStepsPerFrame) {
      this.onFixedStep(this.fixedStepSec);
      this.accumulator -= this.fixedStepSec;
      subSteps += 1;
    }

    this.onFrameUpdate(clampedDt, this.elapsedSec);
  }

  public dispose(): void {
    document.removeEventListener("visibilitychange", this.handleVisibilityChange);
    window.removeEventListener("blur", this.handleWindowBlur);
  }
}

export function attachWebGlContextGuard(
  canvas: HTMLCanvasElement,
  onContextLost: () => void,
  onContextRestored: () => void
): () => void {
  const handleLost = (event: Event): void => {
    event.preventDefault();
    onContextLost();
  };
  const handleRestored = (): void => {
    onContextRestored();
  };

  canvas.addEventListener("webglcontextlost", handleLost, false);
  canvas.addEventListener("webglcontextrestored", handleRestored, false);

  return () => {
    canvas.removeEventListener("webglcontextlost", handleLost, false);
    canvas.removeEventListener("webglcontextrestored", handleRestored, false);
  };
}
