import type { Entity } from '../../../types/GameState'
import { EntityCard } from './EntityCard'

type EntityListProps = {
    entities: Entity[]
}

export const EntityList = ({ entities }: EntityListProps) => {
    return (
        <div>
            <div className="panel-header">
                <h2>Entities</h2>
                <span>HP • status • location</span>
            </div>
            <ul className="entity-list">
                {entities.map((entity) => (
                    <EntityCard key={entity.id} entity={entity} />
                ))}
            </ul>
        </div>
    )
}
