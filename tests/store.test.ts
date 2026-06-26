import { describe, it, expect, beforeEach } from "vitest";
import * as store from "../src/storage/store";
import type { Bowl, Session } from "../src/domain/types";

beforeEach(() => localStorage.clear());

const bowls: Bowl[] = [{ id: "b0", note: "C" }, { id: "b1", note: "F" }];
const session: Session = {
  id: "s1", feelId: "deep-calm", durationSec: 600, createdAt: 1, seed: 42, events: [],
};

describe("store", () => {
  it("returns empty inventory by default", () => {
    expect(store.getInventory()).toEqual([]);
  });

  it("round-trips the inventory", () => {
    store.setInventory(bowls);
    expect(store.getInventory()).toEqual(bowls);
  });

  it("adds and removes favorites", () => {
    const fav = store.addFavorite("Evening", session);
    expect(store.getFavorites()).toHaveLength(1);
    store.removeFavorite(fav.id);
    expect(store.getFavorites()).toEqual([]);
  });

  it("defaults settings with wakeLock on", () => {
    expect(store.getSettings()).toEqual({ wakeLock: true });
  });
});
