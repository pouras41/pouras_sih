import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import './index.css'
import SosAlerts from './pages/SosAlerts'
import TouristHeatmap from './pages/TouristHeatmap'
import Permits from './pages/Permits'
import PoliceDashboard from './pages/policedashboard'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 text-gray-900">
        <header className="border-b bg-white">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-xl font-semibold">Police Dashboard</h1>
            <nav className="flex gap-4">
              <NavLink to="/" end className={({ isActive }) => `px-3 py-2 rounded-md ${isActive ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`}>SOS Alerts</NavLink>
              <NavLink to="/heatmap" className={({ isActive }) => `px-3 py-2 rounded-md ${isActive ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`}>Tourist Heatmap</NavLink>
              <NavLink to="/permits" className={({ isActive }) => `px-3 py-2 rounded-md ${isActive ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`}>Restricted Area Permits</NavLink>
            </nav>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<PoliceDashboard />} />
            <Route path="/sos" element={<SosAlerts />} />
            <Route path="/heatmap" element={<TouristHeatmap />} />
            <Route path="/permits" element={<Permits />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
