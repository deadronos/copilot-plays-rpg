import { MapGrid } from './MapGrid'
import { MapLegend } from './MapLegend'

type MapViewportProps = {
    mapViewport: string[]
}

export const MapViewport = ({ mapViewport }: MapViewportProps) => {
    return (
        <section className="panel map-panel">
            <div className="panel-header">
                <h2>Map viewport</h2>
                <span>Fully observable grid</span>
            </div>
            <MapGrid mapViewport={mapViewport} />
            <MapLegend />
        </section>
    )
}
