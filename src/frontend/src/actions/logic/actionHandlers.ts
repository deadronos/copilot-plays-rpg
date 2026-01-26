import type { GameState } from '../../types/GameState'
import type { Direction } from '../../types/Actions'
import { seededRoll } from '../../utils/rng'
import { findPlayerPosition, dirToDelta, charToLocation, replaceChar } from '../../utils/mapHelpers'

export const handleRandomAction = (
    gameState: GameState,
    setGameState: (updater: (prev: GameState) => GameState) => void,
    addLogEntry: (entry: string | string[]) => void
) => {
    const { value: actionIndexRoll, next: seedAfterAction } = seededRoll(
        gameState.availableActions.length,
        gameState.rngSeed
    )
    const actionIndex = actionIndexRoll - 1
    const rolledAction = gameState.availableActions[actionIndex]
    const { value: outcomeRoll, next: nextSeed } = seededRoll(20, seedAfterAction)

    const nextLog = [
        `Rolled d20: ${outcomeRoll}. Action token: ${rolledAction}.`,
        'Outcome: mock resolution recorded (frontend-only).',
    ]

    setGameState((prev) => ({ ...prev, rngSeed: nextSeed }))
    addLogEntry(nextLog)
}

export const handleAction = (
    token: string,
    setGameState: (updater: (prev: GameState) => GameState) => void,
    addLogEntry: (entry: string) => void
) => {
    if (token.startsWith('move_')) {
        const dir = token.split('_')[1] as Direction
        setGameState((prev) => {
            const pos = findPlayerPosition(prev.mapViewport)
            if (!pos) return prev
            
            const { dr, dc } = dirToDelta(dir)
            const nr = pos.row + dr
            const nc = pos.col + dc
            
            if (nr < 0 || nr >= prev.mapViewport.length) return prev
            if (nc < 0 || nc >= prev.mapViewport[0].length) return prev
            
            const targetCell = prev.mapViewport[nr][nc]
            if (targetCell === '#') {
                addLogEntry(`Blocked by wall at ${nr},${nc}.`)
                return prev
            }
            
            const newMap = [...prev.mapViewport]
            const rowOld = replaceChar(newMap[pos.row], pos.col, '.')
            newMap[pos.row] = rowOld
            const rowNew = replaceChar(newMap[nr], nc, 'P')
            newMap[nr] = rowNew

            const newEntities = prev.entities.map((e) =>
                e.id === 'copilot' ? { ...e, location: charToLocation(targetCell) } : e
            )

            addLogEntry(`Moved ${dir.toUpperCase()} to ${charToLocation(targetCell)}.`)
            return { ...prev, mapViewport: newMap, entities: newEntities }
        })
        return
    }

    if (token === 'wait') {
        addLogEntry('You wait. Time passes...')
        return
    }

    if (token.startsWith('talk:')) {
        const who = token.split(':')[1]
        addLogEntry(`You talk to ${who}.`)
        return
    }

    addLogEntry(`Action ${token} not implemented yet.`)
}
