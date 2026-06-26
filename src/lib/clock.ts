type NowFn = () => number; // milliseconds

export class Clock {
  private now: NowFn;
  private startedAt = 0;
  private accumulatedMs = 0;
  public running = false;

  constructor(now: NowFn = () => performance.now()) {
    this.now = now;
  }

  start(): void {
    this.accumulatedMs = 0;
    this.startedAt = this.now();
    this.running = true;
  }

  pause(): void {
    if (!this.running) return;
    this.accumulatedMs += this.now() - this.startedAt;
    this.running = false;
  }

  resume(): void {
    if (this.running) return;
    this.startedAt = this.now();
    this.running = true;
  }

  elapsedSec(): number {
    const live = this.running ? this.now() - this.startedAt : 0;
    return (this.accumulatedMs + live) / 1000;
  }
}
