export type MapCell = '#' | '.' | 'P' | 'S' | 'T' | 'H' | 'E' | 'C'

export type MapCellClass = 'wall' | 'floor' | 'player' | 'start' | 'trap' | 'hack' | 'enemy' | 'core' | 'unknown'

export type Position = {
    row: number
    col: number
}

export type Delta = {
    dr: number
    dc: number
}
