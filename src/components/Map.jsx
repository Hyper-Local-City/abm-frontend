import { MapContainer, TileLayer, CircleMarker } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

const COLORS = {
  waiting_dickson: '#3B82F6',
  trekking_dp:     '#EAB308',
  waiting_perros:  '#F97316',
  trekking_pg:     '#EF4444',
  arrived_grey:    '#22C55E',
}

export default function Map({ agents }) {
  return (
    <MapContainer
      center={[-50.93, -73.15]}
      zoom={10}
      style={{ flex: 1, height: '100vh' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="© OpenStreetMap"
      />
      {agents.map(agent => (
        <CircleMarker
          key={agent.id}
          center={[agent.lat, agent.lon]}
          radius={5}
          pathOptions={{
            color: COLORS[agent.state] || '#gray',
            fillColor: COLORS[agent.state] || '#gray',
            fillOpacity: 0.8,
          }}
        />
      ))}
    </MapContainer>
  )
}