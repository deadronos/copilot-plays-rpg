
import { useMemo, useState } from 'react'
import './App.css'

type Entity = {
    id: string
    name: string
    hp: number
    status: string
    location: string
}

type GameState = {
    mapViewport: string[]
    entities: Entity[]
    inventory: string[]
    questFlags: string[]
    availableActions: string[]
    rngSeed: number
}

const initialState: GameState = {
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

const benchmarkScenarios = [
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

// Simple deterministic PRNG step based on seed (linear congruential step)
const seededRoll = (sides: number, seed: number) => {
    const a = 48271
    const m = 0x7fffffff
    const next = (seed * a) % m
    const value = (next % sides) + 1
    return { value, next }
}

const resolveCellClass = (cell: string) => {
    switch (cell) {
        case '#':
            return 'wall'
        case '.':
            return 'floor'
        case 'P':
            return 'player'
        case 'S':
            return 'start'
        case 'T':
            return 'trap'
        case 'H':
            return 'hack'
        case 'E':
            return 'enemy'
        case 'C':
            return 'core'
        default:
            return 'unknown'
    }
}

// Helpers for player movement and simple interactions
const findPlayerPosition = (mapViewport: string[]) => {
    for (let r = 0; r < mapViewport.length; r++) {
        const c = mapViewport[r].indexOf('P')
        if (c !== -1) return { row: r, col: c }
    }
    return null
}

const dirToDelta = (dir: string) => {
    switch (dir) {
        case 'n':
            return { dr: -1, dc: 0 }
        case 's':
            return { dr: 1, dc: 0 }
        case 'e':
            return { dr: 0, dc: 1 }
        case 'w':
            return { dr: 0, dc: -1 }
        default:
            return { dr: 0, dc: 0 }
    }
}

const charToLocation = (cell: string) => {
    switch (cell) {
        case 'S':
            return 'Sector S'
        case 'H':
            return 'Sector H'
        case 'E':
            return 'Sector E'
        case 'C':
            return 'Sector C'
        default:
            return 'Corridor'
    }
}

function App() {
    const [gameState, setGameState] = useState<GameState>(initialState)
    const [actionLog, setActionLog] = useState<string[]>([
        'System booted. Awaiting action token.',
    ])

    const actionPreview = useMemo(
        () => gameState.availableActions.join(' • '),
        [gameState.availableActions],
    )

    const handleRandomAction = () => {
        // Use deterministic seeded rolls
        const { value: actionIndexRoll, next: seedAfterAction } = seededRoll(
            gameState.availableActions.length,
            gameState.rngSeed,
        )
        const actionIndex = actionIndexRoll - 1
        const rolledAction = gameState.availableActions[actionIndex]
        const { value: outcomeRoll, next: nextSeed } = seededRoll(20, seedAfterAction)
        const newSeed = nextSeed
        const nextLog = [
            `Rolled d20: ${outcomeRoll}. Action token: ${rolledAction}.`,
            'Outcome: mock resolution recorded (frontend-only).',
        ]

        setGameState((prev) => ({ ...prev, rngSeed: newSeed }))
        setActionLog((prev) => [...nextLog, ...prev].slice(0, 6))
    }

    const handleAction = (token: string) => {
        // Movement tokens: move_n, move_s, move_e, move_w
        if (token.startsWith('move_')) {
            const dir = token.split('_')[1]
            setGameState((prev) => {
                const pos = findPlayerPosition(prev.mapViewport)
                if (!pos) return prev
                const { dr, dc } = dirToDelta(dir)
                const nr = pos.row + dr
                const nc = pos.col + dc
                // Bounds check
                if (nr < 0 || nr >= prev.mapViewport.length) return prev
                if (nc < 0 || nc >= prev.mapViewport[0].length) return prev
                const targetCell = prev.mapViewport[nr][nc]
                if (targetCell === '#') {
                    setActionLog((al) => [`Blocked by wall at ${nr},${nc}.`, ...al].slice(0, 6))
                    return prev
                }
                // Build new map
                const newMap = [...prev.mapViewport]
                // Replace characters in the strings
                const replaceChar = (s: string, idx: number, ch: string) => s.substring(0, idx) + ch + s.substring(idx + 1)
                const rowOld = replaceChar(newMap[pos.row], pos.col, '.')
                newMap[pos.row] = rowOld
                const rowNew = replaceChar(newMap[nr], nc, 'P')
                newMap[nr] = rowNew

                // Update entities (assume 'copilot' is the player)
                const newEntities = prev.entities.map((e) =>
                    e.id === 'copilot' ? { ...e, location: charToLocation(targetCell) } : e,
                )

                setActionLog((al) => [`Moved ${dir.toUpperCase()} to ${charToLocation(targetCell)}.`, ...al].slice(0, 6))
                return { ...prev, mapViewport: newMap, entities: newEntities }
            })
            return
        }

        if (token === 'wait') {
            setActionLog((al) => ['You wait. Time passes...', ...al].slice(0, 6))
            return
        }

        if (token.startsWith('talk:')) {
            const who = token.split(':')[1]
            setActionLog((al) => [`You talk to ${who}.`, ...al].slice(0, 6))
            return
        }

        setActionLog((al) => [`Action ${token} not implemented yet.`, ...al].slice(0, 6))
    }

    const handleReset = () => {
        setGameState(initialState)
        setActionLog(['System reset. Awaiting action token.'])
    }

    return (
        <div className="app-shell">
            <header className="app-header">
                <div>
                    <p className="eyebrow">Clockwork Cores</p>
                    <h1>Copilot RPG Command Console</h1>
                    <p className="subtitle">
                        Frontend-only prototype of deterministic, grid-based exploration.
                    </p>
                </div>
                <div className="seed-card">
                    <span>RNG Seed</span>
                    <strong>{gameState.rngSeed}</strong>
                </div>
            </header>

            <main className="app-main">
                <section className="panel map-panel">
                    <div className="panel-header">
                        <h2>Map viewport</h2>
                        <span>Fully observable grid</span>
                    </div>
                    <div className="map-grid">
                        {gameState.mapViewport.map((row, rowIndex) => (
                            <div className="map-row" key={`row-${rowIndex}`}>
                                {row.split('').map((cell, cellIndex) => (
                                    <span
                                        className={`map-cell map-${resolveCellClass(cell)}`}
                                        key={`cell-${rowIndex}-${cellIndex}`}
                                    >
                                        {cell}
                                    </span>
                                ))}
                            </div>
                        ))}
                    </div>
                    <div className="legend">
                        <span># Wall</span>
                        <span>. Floor</span>
                        <span>S Start</span>
                        <span>P Player</span>
                        <span>T Trap</span>
                        <span>H Hack</span>
                        <span>E Enemy</span>
                        <span>C Core</span>
                    </div>
                </section>

                <section className="panel state-panel">
                    <div className="panel-header">
                        <h2>Entities</h2>
                        <span>HP • status • location</span>
                    </div>
                    <ul className="entity-list">
                        {gameState.entities.map((entity) => (
                            <li key={entity.id}>
                                <div className="entity-name">{entity.name}</div>
                                <div className="entity-meta">
                                    <span>HP {entity.hp}</span>
                                    <span>{entity.status}</span>
                                    <span>{entity.location}</span>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <div className="panel-divider" />
                    <div className="panel-header">
                        <h2>Inventory</h2>
                        <span>Crafting supplies</span>
                    </div>
                    <ul className="tag-list">
                        {gameState.inventory.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>

                    <div className="panel-divider" />
                    <div className="panel-header">
                        <h2>Quest flags</h2>
                        <span>Active objectives</span>
                    </div>
                    <ul className="quest-list">
                        {gameState.questFlags.map((flag) => (
                            <li key={flag}>{flag}</li>
                        ))}
                    </ul>
                </section>

                <section className="panel action-panel">
                    <div className="panel-header">
                        <h2>Action tokens</h2>
                        <span>Mocked player decisions</span>
                    </div>
                    <p className="actions-preview">{actionPreview}</p>
                    <div className="action-buttons">
                        <button type="button" onClick={handleRandomAction}>
                            Roll random action
                        </button>
                        <button type="button" className="ghost" onClick={handleReset}>
                            Reset seed
                        </button>
                        <div className="token-list">
                            {gameState.availableActions.map((token) => (
                                <button key={token} type="button" onClick={() => handleAction(token)}>
                                    {token}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="action-log">
                        {actionLog.map((entry, index) => (
                            <p key={`${entry}-${index}`}>{entry}</p>
                        ))}
                    </div>
                    <div className="panel-divider" />
                    <div className="panel-header">
                        <h2>Benchmark scenarios</h2>
                        <span>Planning & evaluation suite</span>
                    </div>
                    <ul className="scenario-list">
                        {benchmarkScenarios.map((scenario) => (
                            <li key={scenario.name}>
                                <strong>{scenario.name}</strong>
                                <span>{scenario.description}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            </main>
        </div>
    )
}

export default App
