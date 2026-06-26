import { describe, it, expect } from "vitest";
import { activeForHand, nextForHand, ringDashoffset } from "../src/player/render";
import type { StrikeEvent } from "../src/domain/types";

const events: StrikeEvent[] = [
  { hand: "left", bowlId: "a", startSec: 0, holdSec: 10 },
  { hand: "left", bowlId: "b", startSec: 20, holdSec: 5 },
  { hand: "right", bowlId: "c", startSec: 2, holdSec: 4 },
];

describe("render helpers", () => {
  it("finds the active left event during its hold", () => {
    expect(activeForHand(events, "left", 5)?.bowlId).toBe("a");
  });

  it("returns null when nothing is sounding for the hand", () => {
    expect(activeForHand(events, "left", 12)).toBeNull(); // a ended at 10, b not until 20
  });

  it("finds the next upcoming event for a hand", () => {
    expect(nextForHand(events, "left", 12)?.bowlId).toBe("b");
    expect(nextForHand(events, "left", 25)).toBeNull();
  });

  it("ring drains from full to empty over the hold", () => {
    const circ = 440;
    const e = events[0]; // start 0, hold 10
    expect(ringDashoffset(e, 0, circ)).toBeCloseTo(0);    // full ring
    expect(ringDashoffset(e, 10, circ)).toBeCloseTo(circ); // empty
    expect(ringDashoffset(e, 5, circ)).toBeCloseTo(circ / 2);
  });
});
