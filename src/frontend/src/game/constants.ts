import type { GameState } from '../types/GameState'
import type { BenchmarkScenario } from '../types/Actions'

export const initialState: GameState = {
    mapViewport: [
        '#########',
        '#..T..E.#',
        '#..#....#',
        '#..#..H.#',
        '#..#....#',
        '#..#..C.#',
        '#.......#',
        '#..S..P.#',
        '#########',
    ],
    entities: [
        {
            id: 'copilot',
            name: 'Copilot Tinkerer',
            hp: 12,
            status: 'Focused',
            location: 'Sector S',
        },
        {
            id: 'sentinel-03',
            name: 'Clockwork Sentinel',
            hp: 8,
            status: 'Alert',
            location: 'Sector E',
        },
        {
            id: 'core-01',
            name: 'AI Core Fragment',
            hp: 1,
            status: 'Dormant',
            location: 'Sector C',
        },
    ],
    inventory: ['Grapple Spool', 'Shock Patch', 'Micro-Drill'],
    questFlags: ['Recover 3 stolen AI cores', 'Power up lift in Sector H'],
    availableActions: [
        'move_n',
        'move_s',
        'move_e',
        'move_w',
        'interact',
        'hack',
        'wait',
        'craft:shock_patch',
        'use:grapple_spool',
        'talk:sentinel-03',
    ],
    rngSeed: 481516,
}

export const benchmarkScenarios: BenchmarkScenario[] = [
    {
        name: 'Tutorial',
        description: 'Learn movement, interaction, and simple crafting.',
    },
    {
        name: 'Trap puzzle',
        description: 'Plan around hazards with timing and pathing.',
    },
    {
        name: 'Negotiation',
        description: 'Resolve encounters through dialogue choices.',
    },
    {
        name: 'Multi-room planning',
        description: 'Manage resources across linked rooms.',
    },
    {
        name: 'Hacking minigame',
        description: 'Solve deterministic puzzles without combat.',
    },
]
