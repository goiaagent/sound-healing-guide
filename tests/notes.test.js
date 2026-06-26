import { describe, it, expect } from "vitest";
import { NOTE_ORDER, chakraFor, noteWeight } from "../src/domain/notes";
describe("notes", () => {
    it("orders the seven notes low to high", () => {
        expect(NOTE_ORDER).toEqual(["C", "D", "E", "F", "G", "A", "B"]);
    });
    it("maps each note to its chakra and color", () => {
        expect(chakraFor("C")).toEqual({ chakra: "Root", color: "#e53935" });
        expect(chakraFor("F")).toEqual({ chakra: "Heart", color: "#4caf50" });
        expect(chakraFor("B")).toEqual({ chakra: "Crown", color: "#9c27b0" });
    });
    it("weights lower notes higher for 'low' selection", () => {
        expect(noteWeight("C", "low")).toBeGreaterThan(noteWeight("B", "low"));
    });
    it("weights all notes equally for 'full' and 'even'", () => {
        expect(noteWeight("C", "full")).toBe(noteWeight("B", "full"));
        expect(noteWeight("C", "even")).toBe(noteWeight("B", "even"));
    });
});
