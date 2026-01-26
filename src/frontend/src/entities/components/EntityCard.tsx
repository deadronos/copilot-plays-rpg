import type { Entity } from '../../../types/GameState'

type EntityCardProps = {
    entity: Entity
}

export const EntityCard = ({ entity }: EntityCardProps) => {
    return (
        <li>
            <div className="entity-name">{entity.name}</div>
            <div className="entity-meta">
                <span>HP {entity.hp}</span>
                <span>{entity.status}</span>
                <span>{entity.location}</span>
            </div>
        </li>
    )
}
