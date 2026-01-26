type InventoryListProps = {
    inventory: string[]
}

export const InventoryList = ({ inventory }: InventoryListProps) => {
    return (
        <div>
            <div className="panel-header">
                <h2>Inventory</h2>
                <span>Crafting supplies</span>
            </div>
            <ul className="tag-list">
                {inventory.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>
        </div>
    )
}
