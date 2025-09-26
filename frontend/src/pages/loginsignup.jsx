import { useState } from 'react'

export default function LoginSignup() {
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      if (mode === 'signup' && form.password !== form.confirm) {
        throw new Error('Passwords do not match')
      }
      // TODO: Wire up API integration
      // For now, simulate a short delay
      await new Promise((r) => setTimeout(r, 600))
      console.log(mode === 'login' ? 'Logging in' : 'Signing up', form)
    } catch (e) {
      setError(e.message || 'Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  const primary = '#5e4629'
  const primarySoft = '#8b7355'
  const borderGold = '#d4a574'
  const bgSoft = '#faf8f5'

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ fontFamily: 'Trebuchet MS, sans-serif', backgroundColor: bgSoft }}>
      <div className="w-full max-w-lg">
        <div className="rounded-2xl border-2 shadow-xl overflow-hidden" style={{ borderColor: primary }}>
          <div className="p-8" style={{ backgroundColor: '#fff' }}>
            <div className="text-center mb-6">
              <h1 className="text-3xl font-extrabold tracking-tight" style={{ color: primary }}>
                {mode === 'login' ? 'Welcome Back' : 'Create Account'}
              </h1>
              <p className="mt-2 text-sm" style={{ color: primarySoft }}>
                {mode === 'login' ? 'Log in to continue to the dashboard.' : 'Sign up to get started.'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-8">
              <button
                type="button"
                onClick={() => setMode('login')}
                className="rounded-xl px-4 py-3 font-bold transition-all"
                style={{
                  backgroundColor: mode === 'login' ? primary : '#fff',
                  color: mode === 'login' ? '#fff' : primary,
                  border: `2px solid ${primary}`
                }}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => setMode('signup')}
                className="rounded-xl px-4 py-3 font-bold transition-all"
                style={{
                  backgroundColor: mode === 'signup' ? primary : '#fff',
                  color: mode === 'signup' ? '#fff' : primary,
                  border: `2px solid ${primary}`
                }}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={onSubmit} className="space-y-5">
              {mode === 'signup' && (
                <div className="space-y-2">
                  <label className="text-sm font-semibold" style={{ color: primary }}>Full Name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border-2 px-4 py-3 shadow-inner focus:outline-none focus:ring-2 transition-all"
                    style={{ borderColor: borderGold, backgroundColor: bgSoft }}
                    required
                  />
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-semibold" style={{ color: primary }}>Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border-2 px-4 py-3 shadow-inner focus:outline-none focus:ring-2 transition-all"
                  style={{ borderColor: borderGold, backgroundColor: bgSoft }}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold" style={{ color: primary }}>Password</label>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={onChange}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border-2 px-4 py-3 shadow-inner focus:outline-none focus:ring-2 transition-all"
                  style={{ borderColor: borderGold, backgroundColor: bgSoft }}
                  required
                />
              </div>

              {mode === 'signup' && (
                <div className="space-y-2">
                  <label className="text-sm font-semibold" style={{ color: primary }}>Confirm Password</label>
                  <input
                    type="password"
                    name="confirm"
                    value={form.confirm}
                    onChange={onChange}
                    placeholder="Re-enter your password"
                    className="w-full rounded-xl border-2 px-4 py-3 shadow-inner focus:outline-none focus:ring-2 transition-all"
                    style={{ borderColor: borderGold, backgroundColor: bgSoft }}
                    required
                  />
                </div>
              )}

              {error && (
                <div className="rounded-xl border px-4 py-3 text-sm" style={{ borderColor: '#f4c7c3', backgroundColor: '#fdeceb', color: '#a62820' }}>
                  {error}
                </div>
              )}

              <button
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-bold text-white shadow-lg transition-all hover:shadow-xl hover:scale-[1.01] active:scale-95 disabled:opacity-60"
                style={{ backgroundColor: primary }}
              >
                {submitting ? (mode === 'login' ? 'Logging in…' : 'Creating account…') : (mode === 'login' ? 'Login' : 'Create Account')}
              </button>
            </form>

            <div className="mt-6 text-center text-sm" style={{ color: primarySoft }}>
              {mode === 'login' ? (
                <span>
                  Don't have an account?{' '}
                  <button type="button" onClick={() => setMode('signup')} className="underline font-bold" style={{ color: primary }}>
                    Sign Up
                  </button>
                </span>
              ) : (
                <span>
                  Already have an account?{' '}
                  <button type="button" onClick={() => setMode('login')} className="underline font-bold" style={{ color: primary }}>
                    Login
                  </button>
                </span>
              )}
            </div>
          </div>

          <div className="px-8 py-4" style={{ backgroundColor: bgSoft, borderTop: `2px solid ${borderGold}` }}>
            <div className="text-center text-xs" style={{ color: primarySoft }}>© {new Date().getFullYear()} Police Admin Dashboard</div>
          </div>
        </div>
      </div>
    </div>
  )
}


