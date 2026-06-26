import { describe, it, expect } from "vitest";
import { adaptInventoryToFeel } from "../src/generator/adapt";
import type { Bowl } from "../src/domain/types";

const owned = (notes: string[]): Bowl[] =>
  notes.map((n, i) => ({ id: `b${i}`, note: n as Bowl["note"] }));

describe("adaptInventoryToFeel", () => {
  it("reports not adapted when all preferred notes are owned", () => {
    const r = adaptInventoryToFeel(owned(["C", "F", "G"]), ["C", "F"]);
    expect(r.adapted).toBe(false);
    expect(r.usableBowls.map((b) => b.note)).toEqual(["C", "F", "G"]);
  });

  it("reports adapted and lists missing notes", () => {
    const r = adaptInventoryToFeel(owned(["C", "G"]), ["C", "F", "A"]);
    expect(r.adapted).toBe(true);
    expect(r.missingNotes).toEqual(["F", "A"]);
    expect(r.usableBowls.length).toBe(2);
  });

  it("returns empty usable bowls for an empty inventory", () => {
    const r = adaptInventoryToFeel([], ["C"]);
    expect(r.usableBowls).toEqual([]);
    expect(r.adapted).toBe(true);
  });
});
