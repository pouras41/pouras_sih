import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchHeatmapPoints } from '../services/heatmapService'
import HeatMap from '../components/HeatMap'


export default function TouristHeatmap() {
  const navigate = useNavigate()
  const [points, setPoints] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let mounted = true
    let timer
    const load = async () => {
      try {
        const data = await fetchHeatmapPoints()
        if (mounted) setPoints(data)
      } catch (e) {
        if (mounted) setError('Failed to load heatmap data')
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    timer = setInterval(load, 3000)
    return () => {
      mounted = false
      clearInterval(timer)
    }
  }, [])

  return (
    <div className="min-h-screen py-6" style={{ fontFamily: 'Trebuchet MS, sans-serif', backgroundColor: '#faf8f5' }}>
      <div className="max-w-lg mx-auto px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: '#5e4629' }}>Tourist Heatmap</h1>
            <p className="text-sm" style={{ color: '#8b7355' }}>Crowd density monitoring</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => navigate('/permits')} className="px-3 py-2 rounded-lg text-xs font-medium border" style={{ borderColor: '#d4a574', color: '#5e4629' }}>Permits</button>
            <button onClick={() => navigate('/sos')} className="px-3 py-2 rounded-lg text-xs font-medium border" style={{ borderColor: '#d4a574', color: '#5e4629' }}>SOS</button>
            <button onClick={() => navigate('/')} className="px-3 py-2 rounded-lg text-xs font-medium text-white" style={{ backgroundColor: '#5e4629' }}>Home</button>
          </div>
        </div>
        
        <div className="bg-white rounded-xl border-2 shadow-lg p-4" style={{ borderColor: '#5e4629' }}>
          {loading && <div className="text-center py-8" style={{ color: '#8b7355' }}>Loading heatmap...</div>}
          {error && <div className="text-center py-4 text-red-600 bg-red-50 rounded-lg mb-4">{error}</div>}
          <HeatMap points={points} />
        </div>
      </div>
    </div>
  )
}


