
import './App.css'
import { useGameState } from './game/hooks/useGameState'
import { useActionLog } from './game/hooks/useActionLog'
import { benchmarkScenarios } from './game/constants'
import { handleRandomAction, handleAction } from './actions/logic/actionHandlers'
import { AppShell } from './layout/components/AppShell'
import { MapViewport } from './map/components/MapViewport'
import { EntityList } from './entities/components/EntityList'
import { InventoryList } from './inventory/components/InventoryList'
import { QuestFlags } from './inventory/components/QuestFlags'
import { ActionPanel } from './actions/components/ActionPanel'

function App() {
    const { gameState, setGameState, resetGameState } = useGameState()
    const { actionLog, addLogEntry, resetLog } = useActionLog()

    const onRandomAction = () => {
        handleRandomAction(gameState, setGameState, addLogEntry)
    }

    const onAction = (token: string) => {
        handleAction(token, setGameState, addLogEntry)
    }

    const onReset = () => {
        resetGameState()
        resetLog()
    }

    return (
        <AppShell rngSeed={gameState.rngSeed}>
            <MapViewport mapViewport={gameState.mapViewport} />
            
            <section className="panel state-panel">
                <EntityList entities={gameState.entities} />
                <div className="panel-divider" />
                <InventoryList inventory={gameState.inventory} />
                <div className="panel-divider" />
                <QuestFlags questFlags={gameState.questFlags} />
            </section>

            <ActionPanel
                availableActions={gameState.availableActions}
                actionLog={actionLog}
                benchmarkScenarios={benchmarkScenarios}
                onRandomAction={onRandomAction}
                onReset={onReset}
                onAction={onAction}
            />
        </AppShell>
    )
}

export default App
