import type { Note, NoteSelection } from "./types";

export const NOTE_ORDER: Note[] = ["C", "D", "E", "F", "G", "A", "B"];

const CHAKRA_MAP: Record<Note, { chakra: string; color: string }> = {
  C: { chakra: "Root", color: "#e53935" },
  D: { chakra: "Sacral", color: "#fb8c00" },
  E: { chakra: "Solar Plexus", color: "#fdd835" },
  F: { chakra: "Heart", color: "#4caf50" },
  G: { chakra: "Throat", color: "#2196f3" },
  A: { chakra: "Third Eye", color: "#3f51b5" },
  B: { chakra: "Crown", color: "#9c27b0" },
};

export function chakraFor(note: Note): { chakra: string; color: string } {
  return { ...CHAKRA_MAP[note] };
}

export function noteWeight(note: Note, selection: NoteSelection): number {
  if (selection === "low") {
    return Math.max(1, 5 - NOTE_ORDER.indexOf(note));
  }
  return 1;
}
