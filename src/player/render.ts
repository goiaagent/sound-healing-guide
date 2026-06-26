import type { Bowl, Hand, StrikeEvent } from "../domain/types";
import { chakraFor } from "../domain/notes";

export function activeForHand(events: StrikeEvent[], hand: Hand, t: number): StrikeEvent | null {
  for (const e of events) {
    if (e.hand !== hand) continue;
    if (t >= e.startSec && t < e.startSec + e.holdSec) return e;
  }
  return null;
}

export function nextForHand(events: StrikeEvent[], hand: Hand, t: number): StrikeEvent | null {
  let best: StrikeEvent | null = null;
  for (const e of events) {
    if (e.hand !== hand || e.startSec < t) continue;
    if (!best || e.startSec < best.startSec) best = e;
  }
  return best;
}

// 0 = full ring (just struck), circumference = empty (hold finished).
export function ringDashoffset(e: StrikeEvent, t: number, circumference: number): number {
  const p = Math.min(1, Math.max(0, (t - e.startSec) / e.holdSec));
  return p * circumference;
}

const R = 70;
export const CIRCUMFERENCE = 2 * Math.PI * R;

export function circleSvg(
  e: StrikeEvent | null,
  next: StrikeEvent | null,
  t: number,
  bowlsById: Map<string, Bowl>,
  handLabel: string,
): string {
  if (!e) {
    const upcoming = next ? bowlsById.get(next.bowlId) : null;
    const nextTxt = upcoming ? `next · ${upcoming.note} ${chakraFor(upcoming.note).chakra}` : "";
    return `<div class="slot empty"><div class="hand">${handLabel}</div>
      <div class="next">${nextTxt}</div></div>`;
  }
  const bowl = bowlsById.get(e.bowlId)!;
  const { chakra, color } = chakraFor(bowl.note);
  const dash = ringDashoffset(e, t, CIRCUMFERENCE);
  const remaining = Math.max(0, Math.ceil(e.startSec + e.holdSec - t));
  return `<div class="slot">
    <svg viewBox="0 0 160 160" class="ring">
      <circle cx="80" cy="80" r="${R}" class="ring-track"/>
      <circle cx="80" cy="80" r="${R}" class="ring-fill"
        stroke="${color}" stroke-dasharray="${CIRCUMFERENCE}" stroke-dashoffset="${dash}"/>
    </svg>
    <div class="center" style="color:${color}">
      <div class="note">${bowl.note}</div>
      <div class="chakra">${chakra}</div>
      <div class="secs">hold ${remaining}s</div>
    </div>
    <div class="hand">${handLabel}</div>
  </div>`;
}
