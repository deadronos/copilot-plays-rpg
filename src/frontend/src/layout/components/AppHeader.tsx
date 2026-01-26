type AppHeaderProps = {
    rngSeed: number
}

export const AppHeader = ({ rngSeed }: AppHeaderProps) => {
    return (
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
                <strong>{rngSeed}</strong>
            </div>
        </header>
    )
}
