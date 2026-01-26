import { resolveCellClass } from '../../../utils/mapHelpers'

type MapGridProps = {
    mapViewport: string[]
}

export const MapGrid = ({ mapViewport }: MapGridProps) => {
    return (
        <div className="map-grid">
            {mapViewport.map((row, rowIndex) => (
                <div className="map-row" key={`row-${rowIndex}`}>
                    {row.split('').map((cell, cellIndex) => (
                        <span
                            className={`map-cell map-${resolveCellClass(cell)}`}
                            key={`cell-${rowIndex}-${cellIndex}`}
                        >
                            {cell}
                        </span>
                    ))}
                </div>
            ))}
        </div>
    )
}
