import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchSos } from '../services/sosService';
import MapSOS from '../components/MapSOS';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { io } from 'socket.io-client'; // --- 1. Import socket.io-client ---

// Fix default icon paths in Leaflet (no changes here)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// The URL of your backend server
const SERVER_URL = "http://localhost:4000";

export default function SosAlerts() {
  const navigate = useNavigate();
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // --- 2. This useEffect now ONLY fetches the initial list of alerts ---
  useEffect(() => {
    const loadInitialAlerts = async () => {
      try {
        const initialData = await fetchSos(); // Fetches from GET /api/sos
        setAlerts(initialData);
      } catch (e) {
        setError('Failed to load initial SOS alerts');
      } finally {
        setLoading(false);
      }
    };
    loadInitialAlerts();
  }, []);

  // --- 3. NEW useEffect to handle REAL-TIME updates via WebSockets ---
  useEffect(() => {
    // Connect to the WebSocket server
    const socket = io(SERVER_URL);

    // Listen for the 'new-alert' event broadcasted by the server
    socket.on('new-alert', (newAlert) => {
      console.log('New real-time alert received:', newAlert);
      // Add the new alert to our existing list of alerts
      setAlerts((prevAlerts) => [...prevAlerts, newAlert]);
    });
    
    // Cleanup function: disconnect the socket when the component unmounts
    // This is crucial to prevent memory leaks and multiple connections.
    return () => {
      socket.disconnect();
    };
  }, []); // The empty array ensures this effect runs only once.

  return (
    <div className="min-h-screen py-6" style={{ fontFamily: 'Trebuchet MS, sans-serif', backgroundColor: '#faf8f5' }}>
      <div className="max-w-lg mx-auto px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: '#5e4629' }}>SOS Alerts</h1>
            <p className="text-sm" style={{ color: '#8b7355' }}>Emergency response</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => navigate('/permits')} className="px-3 py-2 rounded-lg text-xs font-medium border" style={{ borderColor: '#d4a574', color: '#5e4629' }}>Permits</button>
            <button onClick={() => navigate('/heatmap')} className="px-3 py-2 rounded-lg text-xs font-medium border" style={{ borderColor: '#d4a574', color: '#5e4629' }}>Heatmap</button>
            <button onClick={() => navigate('/')} className="px-3 py-2 rounded-lg text-xs font-medium text-white" style={{ backgroundColor: '#5e4629' }}>Home</button>
          </div>
        </div>
        
        <div className="bg-white rounded-xl border-2 shadow-lg p-4" style={{ borderColor: '#5e4629' }}>
          {loading && <div className="text-center py-8" style={{ color: '#8b7355' }}>Loading alerts...</div>}
          {error && <div className="text-center py-4 text-red-600 bg-red-50 rounded-lg mb-4">{error}</div>}
          <MapSOS alerts={alerts} />
        </div>
      </div>
    </div>
  )
}