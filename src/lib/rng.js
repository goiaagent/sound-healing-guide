export function makeRng(seed) {
    let state = seed | 0;
    function next() {
        state = (state + 0x6d2b79f5) | 0;
        let t = Math.imul(state ^ (state >>> 15), state | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    function randRange(min, max) {
        return min + next() * (max - min);
    }
    function randInt(minInclusive, maxExclusive) {
        return minInclusive + Math.floor(next() * (maxExclusive - minInclusive));
    }
    return { next, randRange, randInt };
}
