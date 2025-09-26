import { useEffect, useState } from 'react'
import { fetchPermits, createPermit } from '../services/permitsService'
import { useNavigate } from 'react-router-dom'
import PermitsView from '../components/Permits'

const initialForm = { name: '', contact: '', area: '', validFrom: '', validTo: '', remarks: '' }

export default function Permits() {
  const navigate = useNavigate()
  const [permits, setPermits] = useState([])
  const [form, setForm] = useState(initialForm)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const load = async () => {
    setLoading(true)
    try {
      const data = await fetchPermits()
      setPermits(data)
    } catch (e) {
      setError('Failed to load permits')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      await createPermit(form)
      setForm(initialForm)
      await load()
    } catch (e) {
      setError('Failed to create permit')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen py-6" style={{ fontFamily: 'Trebuchet MS, sans-serif', backgroundColor: '#faf8f5' }}>
      <div className="max-w-lg mx-auto px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: '#5e4629' }}>Area Permits</h1>
            <p className="text-sm" style={{ color: '#8b7355' }}>Manage visitor access</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => navigate('/sos')} className="px-3 py-2 rounded-lg text-xs font-medium border" style={{ borderColor: '#d4a574', color: '#5e4629' }}>SOS</button>
            <button onClick={() => navigate('/heatmap')} className="px-3 py-2 rounded-lg text-xs font-medium border" style={{ borderColor: '#d4a574', color: '#5e4629' }}>Heatmap</button>
            <button onClick={() => navigate('/')} className="px-3 py-2 rounded-lg text-xs font-medium text-white" style={{ backgroundColor: '#5e4629' }}>Home</button>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 text-rose-800 px-4 py-3 mb-4">
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid gap-4">
            <div className="h-40 rounded-2xl border border-slate-200 bg-slate-100 animate-pulse" />
            <div className="h-48 rounded-2xl border border-slate-200 bg-slate-100 animate-pulse" />
          </div>
        ) : (
          <PermitsView
            permits={permits}
            form={form}
            onChange={onChange}
            onSubmit={onSubmit}
            submitting={submitting}
          />
        )}
      </div>
    </div>
  )
}


