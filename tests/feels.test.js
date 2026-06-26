import { describe, it, expect } from "vitest";
import { FEELS, feelById } from "../src/domain/feels";
describe("feels", () => {
    it("ships exactly three feels", () => {
        expect(FEELS.map((f) => f.id)).toEqual(["deep-calm", "energizing", "balancing"]);
    });
    it("looks up a feel by id", () => {
        expect(feelById("energizing")?.name).toBe("Energizing");
        expect(feelById("nope")).toBeUndefined();
    });
    it("deep-calm is sparser than energizing", () => {
        expect(feelById("deep-calm").params.density)
            .toBeLessThan(feelById("energizing").params.density);
    });
});
