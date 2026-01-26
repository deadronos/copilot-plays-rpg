type ActionLogProps = {
    actionLog: string[]
}

export const ActionLog = ({ actionLog }: ActionLogProps) => {
    return (
        <div className="action-log">
            {actionLog.map((entry, index) => (
                <p key={`${entry}-${index}`}>{entry}</p>
            ))}
        </div>
    )
}
