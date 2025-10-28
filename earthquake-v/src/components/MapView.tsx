import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'
import type { EarthquakeFeature } from '../types/earthquake'

type Props = {
  quakes: EarthquakeFeature[]
}

function getColor(mag: number | null): string {
  if (mag == null) return '#9ca3af'
  if (mag < 2.5) return '#22c55e'
  if (mag < 5) return '#f59e0b'
  return '#ef4444'
}

function getRadius(mag: number | null): number {
  if (mag == null) return 4
  return Math.max(3, 4 + mag * 2.5)
}

export default function MapView({ quakes }: Props) {
  return (
    <MapContainer center={[20, 0]} zoom={2} className="mapContainer" worldCopyJump>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {quakes.map((q) => (
        <CircleMarker
          key={q.id}
          center={q.coordinates}
          radius={getRadius(q.magnitude)}
          pathOptions={{ color: getColor(q.magnitude), fillColor: getColor(q.magnitude), fillOpacity: 0.7 }}
          stroke={false}
        >
          <Popup>
            <div style={{ minWidth: 180 }}>
              <div><strong>Mag:</strong> {q.magnitude ?? 'N/A'}</div>
              <div><strong>Place:</strong> {q.place}</div>
              <div><strong>Depth:</strong> {q.depthKm != null ? `${q.depthKm} km` : 'N/A'}</div>
              <div><strong>Time:</strong> {new Date(q.time).toLocaleString()}</div>
              {q.url && (
                <div style={{ marginTop: 6 }}>
                  <a href={q.url} target="_blank" rel="noreferrer">Details</a>
                </div>
              )}
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  )
}


