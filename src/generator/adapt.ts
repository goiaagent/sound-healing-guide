import type { Bowl, Note } from "../domain/types";

export interface AdaptResult {
  usableBowls: Bowl[];
  adapted: boolean;
  missingNotes: Note[];
}

// preferredNotes: the notes a preset is designed around.
export function adaptInventoryToFeel(inventory: Bowl[], preferredNotes: Note[]): AdaptResult {
  const ownedNotes = new Set(inventory.map((b) => b.note));
  const missingNotes = preferredNotes.filter((n) => !ownedNotes.has(n));
  return {
    usableBowls: inventory,
    adapted: missingNotes.length > 0 || inventory.length === 0,
    missingNotes,
  };
}
