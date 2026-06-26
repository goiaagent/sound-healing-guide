export type Note = "C" | "D" | "E" | "F" | "G" | "A" | "B";
export type Hand = "left" | "right";
export type NoteSelection = "low" | "full" | "even";

export interface Bowl {
  id: string;
  note: Note;
  hz?: number;
}

export interface FeelParams {
  density: number;        // strikes per minute, left hand baseline
  holdRange: [number, number]; // [minSec, maxSec]
  overlap: number;        // 0..1: right-hand density multiplier
  noteSelection: NoteSelection;
  arc: boolean;           // ease-in / denser-middle / fade-out
}

export interface Feel {
  id: string;
  name: string;
  description: string;
  preferredNotes: Note[]; // notes this feel is designed around (drives the adaptation notice)
  params: FeelParams;
}

export interface StrikeEvent {
  hand: Hand;
  bowlId: string;
  startSec: number;
  holdSec: number;
}

export interface Session {
  id: string;
  feelId: string;
  durationSec: number;
  createdAt: number;
  seed: number;
  events: StrikeEvent[];
}

export interface Favorite {
  id: string;
  name: string;
  session: Session;
}

export interface Settings {
  wakeLock: boolean;
}
