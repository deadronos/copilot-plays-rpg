export type Entity = {
    id: string
    name: string
    hp: number
    status: string
    location: string
}

export type GameState = {
    mapViewport: string[]
    entities: Entity[]
    inventory: string[]
    questFlags: string[]
    availableActions: string[]
    rngSeed: number
}
