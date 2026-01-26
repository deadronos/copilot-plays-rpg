import { useState } from 'react'
import type { GameState } from '../../types/GameState'
import { initialState } from '../constants'

export const useGameState = () => {
    const [gameState, setGameState] = useState<GameState>(initialState)

    const resetGameState = () => {
        setGameState(initialState)
    }

    return {
        gameState,
        setGameState,
        resetGameState,
    }
}
