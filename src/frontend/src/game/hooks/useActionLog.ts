import { useState } from 'react'

export const useActionLog = (initialLog: string[] = ['System booted. Awaiting action token.']) => {
    const [actionLog, setActionLog] = useState<string[]>(initialLog)

    const addLogEntry = (entry: string | string[]) => {
        const entries = Array.isArray(entry) ? entry : [entry]
        setActionLog((prev) => [...entries, ...prev].slice(0, 6))
    }

    const resetLog = (message: string = 'System reset. Awaiting action token.') => {
        setActionLog([message])
    }

    return {
        actionLog,
        addLogEntry,
        resetLog,
    }
}
