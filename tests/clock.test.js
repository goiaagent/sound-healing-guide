import { describe, it, expect } from "vitest";
import { Clock } from "../src/lib/clock";
describe("Clock", () => {
    it("reports elapsed time from a fake source", () => {
        let now = 1000;
        const c = new Clock(() => now);
        c.start();
        now = 4000;
        expect(c.elapsedSec()).toBeCloseTo(3); // 3000ms
    });
    it("freezes while paused and continues on resume", () => {
        let now = 0;
        const c = new Clock(() => now);
        c.start();
        now = 2000;
        c.pause();
        now = 10000; // time passes while paused
        expect(c.elapsedSec()).toBeCloseTo(2);
        c.resume();
        now = 11000; // 1s after resume
        expect(c.elapsedSec()).toBeCloseTo(3);
    });
    it("reports running state", () => {
        const c = new Clock(() => 0);
        expect(c.running).toBe(false);
        c.start();
        expect(c.running).toBe(true);
        c.pause();
        expect(c.running).toBe(false);
    });
});
