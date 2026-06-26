import type { Bowl, Favorite, Session, Settings } from "../domain/types";

const KEYS = { inventory: "shg.inventory", favorites: "shg.favorites", settings: "shg.settings" } as const;

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): void {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getInventory(): Bowl[] {
  return read<Bowl[]>(KEYS.inventory, []);
}

export function setInventory(bowls: Bowl[]): void {
  write(KEYS.inventory, bowls);
}

export function getFavorites(): Favorite[] {
  return read<Favorite[]>(KEYS.favorites, []);
}

export function addFavorite(name: string, session: Session): Favorite {
  const fav: Favorite = { id: crypto.randomUUID(), name, session };
  write(KEYS.favorites, [...getFavorites(), fav]);
  return fav;
}

export function removeFavorite(id: string): void {
  write(KEYS.favorites, getFavorites().filter((f) => f.id !== id));
}

export function getSettings(): Settings {
  return read<Settings>(KEYS.settings, { wakeLock: true });
}

export function setSettings(s: Settings): void {
  write(KEYS.settings, s);
}
