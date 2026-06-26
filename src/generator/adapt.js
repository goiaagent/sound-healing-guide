// preferredNotes: the notes a preset is designed around.
export function adaptInventoryToFeel(inventory, preferredNotes) {
    const ownedNotes = new Set(inventory.map((b) => b.note));
    const missingNotes = preferredNotes.filter((n) => !ownedNotes.has(n));
    return {
        usableBowls: inventory,
        adapted: missingNotes.length > 0 || inventory.length === 0,
        missingNotes,
    };
}
