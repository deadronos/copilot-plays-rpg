import type { ReactNode } from 'react'
import { AppHeader } from './AppHeader'

type AppShellProps = {
    rngSeed: number
    children: ReactNode
}

export const AppShell = ({ rngSeed, children }: AppShellProps) => {
    return (
        <div className="app-shell">
            <AppHeader rngSeed={rngSeed} />
            <main className="app-main">{children}</main>
        </div>
    )
}
