import { useMemo } from 'react'
import type { BenchmarkScenario } from '../../../types/Actions'
import { ActionButtons } from './ActionButtons'
import { ActionLog } from './ActionLog'
import { BenchmarkScenarios } from './BenchmarkScenarios'

type ActionPanelProps = {
    availableActions: string[]
    actionLog: string[]
    benchmarkScenarios: BenchmarkScenario[]
    onRandomAction: () => void
    onReset: () => void
    onAction: (token: string) => void
}

export const ActionPanel = ({
    availableActions,
    actionLog,
    benchmarkScenarios,
    onRandomAction,
    onReset,
    onAction,
}: ActionPanelProps) => {
    const actionPreview = useMemo(
        () => availableActions.join(' • '),
        [availableActions]
    )

    return (
        <section className="panel action-panel">
            <div className="panel-header">
                <h2>Action tokens</h2>
                <span>Mocked player decisions</span>
            </div>
            <p className="actions-preview">{actionPreview}</p>
            <ActionButtons
                availableActions={availableActions}
                onRandomAction={onRandomAction}
                onReset={onReset}
                onAction={onAction}
            />
            <ActionLog actionLog={actionLog} />
            <BenchmarkScenarios scenarios={benchmarkScenarios} />
        </section>
    )
}
