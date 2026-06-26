import { describe, it, expect } from "vitest";
import { makeRng } from "../src/lib/rng";
describe("makeRng", () => {
    it("is deterministic for the same seed", () => {
        const a = makeRng(42);
        const b = makeRng(42);
        const seqA = [a.next(), a.next(), a.next()];
        const seqB = [b.next(), b.next(), b.next()];
        expect(seqA).toEqual(seqB);
    });
    it("differs for different seeds", () => {
        expect(makeRng(1).next()).not.toEqual(makeRng(2).next());
    });
    it("next() returns values in [0,1)", () => {
        const r = makeRng(7);
        for (let i = 0; i < 100; i++) {
            const v = r.next();
            expect(v).toBeGreaterThanOrEqual(0);
            expect(v).toBeLessThan(1);
        }
    });
    it("randRange stays within bounds", () => {
        const r = makeRng(3);
        for (let i = 0; i < 100; i++) {
            const v = r.randRange(5, 10);
            expect(v).toBeGreaterThanOrEqual(5);
            expect(v).toBeLessThanOrEqual(10);
        }
    });
});
