import type { GameState } from '../../types/GameState'
import type { Direction } from '../../types/Actions'
import { seededRoll } from '../../utils/rng'
import { findPlayerPosition, dirToDelta, charToLocation, replaceChar } from '../../utils/mapHelpers'

const ensureQuestFlag = (flags: string[], flag: string) =>
    flags.includes(flag) ? flags : [...flags, flag]

const useDefinitions: Record<
    string,
    { inventoryName: string; flag: string; successMessage: string }
> = {
    grapple_spool: {
        inventoryName: 'Grapple Spool',
        flag: 'Grapple spool deployed',
        successMessage: 'You fire the Grapple Spool and secure a tether across the shaft.',
    },
}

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

    if (token === 'interact') {
        let locationDesc = 'this area'
        setGameState((prev) => {
            const pos = findPlayerPosition(prev.mapViewport)
            if (!pos) return prev
            locationDesc = charToLocation(prev.mapViewport[pos.row][pos.col])
            const newFlags = ensureQuestFlag(
                prev.questFlags,
                `Documented glyphs in ${locationDesc}`
            )
            if (newFlags.length === prev.questFlags.length) return prev
            return { ...prev, questFlags: newFlags }
        })
        addLogEntry(`You interact with the surroundings in ${locationDesc}.`)
        return
    }

    if (token === 'hack') {
        const coreFlag = 'Core systems rerouted'
        let changedEntities = false
        setGameState((prev) => {
            const newEntities = prev.entities.map((entity) => {
                if (entity.id === 'core-01') {
                    changedEntities = true
                    return {
                        ...entity,
                        status: 'Awakened',
                        hp: Math.min(entity.hp + 3, 10),
                    }
                }
                return entity
            })
            const newFlags = ensureQuestFlag(prev.questFlags, coreFlag)
            if (newFlags.length === prev.questFlags.length && !changedEntities) return prev
            return { ...prev, entities: newEntities, questFlags: newFlags }
        })
        addLogEntry('You reroute the AI core and gain a momentary advantage.')
        return
    }

    if (token.startsWith('craft:')) {
        const recipe = token.split(':')[1]
        if (recipe === 'shock_patch') {
            let crafted = false
            setGameState((prev) => {
                if (!prev.inventory.includes('Shock Patch')) return prev
                crafted = true
                const inventoryWithoutPatch = prev.inventory.filter(
                    (item) => item !== 'Shock Patch'
                )
                const craftedItem = 'Reinforced Shock Coil'
                return {
                    ...prev,
                    inventory: [...inventoryWithoutPatch, craftedItem],
                }
            })
            addLogEntry(
                crafted
                    ? 'You splice the Shock Patch into a Reinforced Shock Coil.'
                    : 'You need a Shock Patch to craft this.'
            )
            return
        }
        addLogEntry(`Crafting recipe ${recipe} is not ready yet.`)
        return
    }

    if (token.startsWith('use:')) {
        const target = token.split(':')[1]
        const definition = target ? useDefinitions[target] : undefined
        if (!definition) {
            addLogEntry(`Using ${target ?? 'that'} has no effect for now.`)
            return
        }

        let used = false
        setGameState((prev) => {
            if (!prev.inventory.includes(definition.inventoryName)) return prev
            used = true
            const newFlags = ensureQuestFlag(prev.questFlags, definition.flag)
            if (newFlags.length === prev.questFlags.length) return prev
            return { ...prev, questFlags: newFlags }
        })
        addLogEntry(
            used
                ? definition.successMessage
                : `You need ${definition.inventoryName} to do that.`
        )
        return
    }

    addLogEntry(`Action ${token} not implemented yet.`)
}
