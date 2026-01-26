import type { BenchmarkScenario } from '../../../types/Actions'

type BenchmarkScenariosProps = {
    scenarios: BenchmarkScenario[]
}

export const BenchmarkScenarios = ({ scenarios }: BenchmarkScenariosProps) => {
    return (
        <div>
            <div className="panel-divider" />
            <div className="panel-header">
                <h2>Benchmark scenarios</h2>
                <span>Planning & evaluation suite</span>
            </div>
            <ul className="scenario-list">
                {scenarios.map((scenario) => (
                    <li key={scenario.name}>
                        <strong>{scenario.name}</strong>
                        <span>{scenario.description}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}
