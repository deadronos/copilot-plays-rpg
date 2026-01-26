import type { MapCellClass, Position, Delta } from '../types/Map'
import type { Direction } from '../types/Actions'

export const resolveCellClass = (cell: string): MapCellClass => {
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

export const findPlayerPosition = (mapViewport: string[]): Position | null => {
    for (let r = 0; r < mapViewport.length; r++) {
        const c = mapViewport[r].indexOf('P')
        if (c !== -1) return { row: r, col: c }
    }
    return null
}

export const dirToDelta = (dir: Direction): Delta => {
    switch (dir) {
        case 'n':
            return { dr: -1, dc: 0 }
        case 's':
            return { dr: 1, dc: 0 }
        case 'e':
            return { dr: 0, dc: 1 }
        case 'w':
            return { dr: 0, dc: -1 }
    }
}

export const charToLocation = (cell: string): string => {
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

export const replaceChar = (s: string, idx: number, ch: string): string =>
    s.substring(0, idx) + ch + s.substring(idx + 1)
