export const FEELS = [
    {
        id: "deep-calm",
        name: "Deep Calm",
        description: "Sparse, long holds, low overlap. Favors lower and heart bowls.",
        preferredNotes: ["C", "D", "F"],
        params: { density: 3, holdRange: [8, 14], overlap: 0.3, noteSelection: "low", arc: true },
    },
    {
        id: "energizing",
        name: "Energizing",
        description: "Denser, shorter holds, more overlap. Full range up the chakras.",
        preferredNotes: ["C", "D", "E", "F", "G", "A", "B"],
        params: { density: 8, holdRange: [4, 8], overlap: 0.8, noteSelection: "full", arc: true },
    },
    {
        id: "balancing",
        name: "Balancing",
        description: "Medium everything. Moves evenly across all your bowls.",
        preferredNotes: ["C", "D", "E", "F", "G", "A", "B"],
        params: { density: 5, holdRange: [6, 10], overlap: 0.5, noteSelection: "even", arc: true },
    },
];
export function feelById(id) {
    return FEELS.find((f) => f.id === id);
}
