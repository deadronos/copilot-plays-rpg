/**
 * Simple deterministic PRNG step based on seed (linear congruential generator)
 * @param sides - Number of sides on the die (e.g., 20 for d20)
 * @param seed - Current RNG seed
 * @returns Object with rolled value (1 to sides) and next seed
 */
export const seededRoll = (sides: number, seed: number) => {
    const a = 48271
    const m = 0x7fffffff
    const next = (seed * a) % m
    const value = (next % sides) + 1
    return { value, next }
}
