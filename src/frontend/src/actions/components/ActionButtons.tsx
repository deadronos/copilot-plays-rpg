type ActionButtonsProps = {
    availableActions: string[]
    onRandomAction: () => void
    onReset: () => void
    onAction: (token: string) => void
}

export const ActionButtons = ({
    availableActions,
    onRandomAction,
    onReset,
    onAction,
}: ActionButtonsProps) => {
    return (
        <div className="action-buttons">
            <button type="button" onClick={onRandomAction}>
                Roll random action
            </button>
            <button type="button" className="ghost" onClick={onReset}>
                Reset seed
            </button>
            <div className="token-list">
                {availableActions.map((token) => (
                    <button key={token} type="button" onClick={() => onAction(token)}>
                        {token}
                    </button>
                ))}
            </div>
        </div>
    )
}
