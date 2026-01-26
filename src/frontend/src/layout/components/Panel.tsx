import type { ReactNode } from 'react'

type PanelProps = {
    children: ReactNode
    className?: string
}

export const Panel = ({ children, className = '' }: PanelProps) => {
    return <section className={`panel ${className}`.trim()}>{children}</section>
}
