import { useNavigate } from 'react-router-dom'

export default function PoliceDashboard() {
  const navigate = useNavigate()
  const primary = '#5e4629'
  const borderGold = '#d4a574'
  const bgSoft = '#faf8f5'

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-8 py-8" style={{ fontFamily: 'Trebuchet MS, sans-serif', backgroundColor: bgSoft }}>
      <div className="w-full max-w-2xl">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold mb-2" style={{ color: primary }}>Police Dashboard</h1>
          <p className="text-base" style={{ color: '#8b7355' }}>Select a module to continue</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={() => navigate('/permits')}
            className="group relative overflow-hidden rounded-3xl border-2 p-6 text-center shadow-md transition-all hover:shadow-lg hover:scale-105 h-24 w-64 flex flex-col justify-center"
            style={{ borderColor: borderGold, backgroundColor: '#fff', color: primary }}
          >
            <span className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity" style={{ backgroundColor: primary }} />
            <div className="relative">
              <div className="text-lg font-bold mb-1">Restricted Area Permits</div>
              <div className="text-xs leading-tight" style={{ color: '#8b7355' }}>Issue and manage visitor access</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('/sos')}
            className="group relative overflow-hidden rounded-3xl border-2 p-6 text-center shadow-md transition-all hover:shadow-lg hover:scale-105 h-24 w-64 flex flex-col justify-center"
            style={{ borderColor: borderGold, backgroundColor: '#fff', color: primary }}
          >
            <span className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity" style={{ backgroundColor: primary }} />
            <div className="relative">
              <div className="text-lg font-bold mb-1">SOS Alerts</div>
              <div className="text-xs leading-tight" style={{ color: '#8b7355' }}>View and respond to emergency alerts</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('/heatmap')}
            className="group relative overflow-hidden rounded-3xl border-2 p-6 text-center shadow-md transition-all hover:shadow-lg hover:scale-105 h-24 w-64 flex flex-col justify-center"
            style={{ borderColor: borderGold, backgroundColor: '#fff', color: primary }}
          >
            <span className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity" style={{ backgroundColor: primary }} />
            <div className="relative">
              <div className="text-lg font-bold mb-1">Tourist Heatmap</div>
              <div className="text-xs leading-tight" style={{ color: '#8b7355' }}>Monitor crowd density across regions</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}


