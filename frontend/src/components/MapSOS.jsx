import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// This part is correct and needs no changes
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

export default function MapSOS({ alerts }) {
  return (
    <div className="h-[70vh] rounded-lg overflow-hidden border">
      <MapContainer center={[18.52, 73.85]} zoom={12} className="h-full w-full">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        
        {/* --- MODIFIED CODE --- */}
        {(alerts || []).map((a) => (
          // Use a.id or the timestamp as a unique key
          <Marker key={a.id || a.timestamp} position={[a.latitude, a.longitude]}>
            <Popup>
              <div className="space-y-1">
                {/* Display different details based on alert type */}
                <div className="font-bold text-base">
                  {a.type === 'MANUAL_SOS' ? 'SOS ALERT' : 'Geofence Alert'}
                </div>
                
                {a.clusterId && <div>Zone ID: {a.clusterId}</div>}
                
                <div className="text-sm">
                  Lat: {a.latitude.toFixed(5)}, Lng: {a.longitude.toFixed(5)}
                </div>

                <div className="text-xs text-gray-500 pt-1">
                  {new Date(a.timestamp).toLocaleString()}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
        {/* --- END OF MODIFIED CODE --- */}

      </MapContainer>
    </div>
  )
}