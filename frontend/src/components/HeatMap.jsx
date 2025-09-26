import { MapContainer, TileLayer, useMap } from 'react-leaflet'
import { useEffect } from 'react'
import 'leaflet/dist/leaflet.css'
import 'leaflet.heat'

function HeatLayer({ points }) {
  const map = useMap()
  useEffect(() => {
    const gradient = {
      0.0: 'green',
      0.5: 'yellow',
      1.0: 'red'
    }
    const heat = window.L.heatLayer(points.map(p => [p.lat, p.lng, 0.6]), { radius: 25, blur: 15, maxZoom: 17, gradient }).addTo(map)
    return () => heat.remove()
  }, [map, points])
  return null
}

export default function HeatMap({ points }) {
  return (
    <div className="h-[70vh] rounded-lg overflow-hidden border">
      <MapContainer center={[18.52, 73.85]} zoom={13} className="h-full w-full">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <HeatLayer points={points} />
      </MapContainer>
    </div>
  )
}


