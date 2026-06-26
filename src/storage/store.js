const KEYS = { inventory: "shg.inventory", favorites: "shg.favorites", settings: "shg.settings" };
function read(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (raw === null)
            return fallback;
        return JSON.parse(raw);
    }
    catch {
        return fallback;
    }
}
function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}
export function getInventory() {
    return read(KEYS.inventory, []);
}
export function setInventory(bowls) {
    write(KEYS.inventory, bowls);
}
export function getFavorites() {
    return read(KEYS.favorites, []);
}
export function addFavorite(name, session) {
    const fav = { id: crypto.randomUUID(), name, session };
    write(KEYS.favorites, [...getFavorites(), fav]);
    return fav;
}
export function removeFavorite(id) {
    write(KEYS.favorites, getFavorites().filter((f) => f.id !== id));
}
export function getSettings() {
    return read(KEYS.settings, { wakeLock: true });
}
export function setSettings(s) {
    write(KEYS.settings, s);
}
