type QuestFlagsProps = {
    questFlags: string[]
}

export const QuestFlags = ({ questFlags }: QuestFlagsProps) => {
    return (
        <div>
            <div className="panel-header">
                <h2>Quest flags</h2>
                <span>Active objectives</span>
            </div>
            <ul className="quest-list">
                {questFlags.map((flag) => (
                    <li key={flag}>{flag}</li>
                ))}
            </ul>
        </div>
    )
}
