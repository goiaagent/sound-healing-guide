export class Clock {
    constructor(now = () => performance.now()) {
        this.startedAt = 0;
        this.accumulatedMs = 0;
        this.running = false;
        this.now = now;
    }
    start() {
        this.accumulatedMs = 0;
        this.startedAt = this.now();
        this.running = true;
    }
    pause() {
        if (!this.running)
            return;
        this.accumulatedMs += this.now() - this.startedAt;
        this.running = false;
    }
    resume() {
        if (this.running)
            return;
        this.startedAt = this.now();
        this.running = true;
    }
    elapsedSec() {
        const live = this.running ? this.now() - this.startedAt : 0;
        return (this.accumulatedMs + live) / 1000;
    }
}
