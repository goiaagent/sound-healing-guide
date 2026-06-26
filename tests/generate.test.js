import { describe, it, expect } from "vitest";
import { generate } from "../src/generator/generate";
import { feelById } from "../src/domain/feels";
const calm = feelById("deep-calm");
const energ = feelById("energizing");
const sevenBowls = ["C", "D", "E", "F", "G", "A", "B"].map((n, i) => ({
    id: `b${i}`,
    note: n,
}));
describe("generate", () => {
    it("is deterministic for the same seed", () => {
        const a = generate(sevenBowls, calm, 600, 42);
        const b = generate(sevenBowls, calm, 600, 42);
        expect(a).toEqual(b);
    });
    it("varies with a different seed", () => {
        const a = generate(sevenBowls, calm, 600, 1);
        const b = generate(sevenBowls, calm, 600, 2);
        expect(a).not.toEqual(b);
    });
    it("keeps every hold within the feel's range", () => {
        const [min, max] = calm.params.holdRange;
        for (const e of generate(sevenBowls, calm, 1200, 9)) {
            expect(e.holdSec).toBeGreaterThanOrEqual(min);
            expect(e.holdSec).toBeLessThanOrEqual(max);
        }
    });
    it("only references bowls that exist", () => {
        const ids = new Set(sevenBowls.map((b) => b.id));
        for (const e of generate(sevenBowls, energ, 600, 5)) {
            expect(ids.has(e.bowlId)).toBe(true);
        }
    });
    it("stays within the session duration", () => {
        const dur = 600;
        for (const e of generate(sevenBowls, energ, dur, 5)) {
            expect(e.startSec).toBeGreaterThanOrEqual(0);
            expect(e.startSec).toBeLessThan(dur);
        }
    });
    it("is denser in the middle than at the start (arc)", () => {
        const dur = 1200;
        const events = generate(sevenBowls, energ, dur, 3).filter((e) => e.hand === "left");
        const firstQ = events.filter((e) => e.startSec < dur * 0.25).length;
        const midQ = events.filter((e) => e.startSec >= dur * 0.375 && e.startSec < dur * 0.625).length;
        // mid quarter window is the same width as first quarter, yet should be busier
        expect(midQ / 0.25).toBeGreaterThan(firstQ / 0.25);
    });
    it("works with a single bowl and never crashes", () => {
        const one = [{ id: "solo", note: "F" }];
        const events = generate(one, calm, 300, 11);
        expect(events.length).toBeGreaterThan(0);
        expect(events.every((e) => e.bowlId === "solo")).toBe(true);
    });
    it("produces little or no right hand when overlap is low", () => {
        const lowOverlap = { ...calm, params: { ...calm.params, overlap: 0 } };
        const events = generate(sevenBowls, lowOverlap, 600, 4);
        expect(events.some((e) => e.hand === "right")).toBe(false);
    });
    it("returns empty for an empty inventory", () => {
        expect(generate([], calm, 600, 1)).toEqual([]);
    });
});
