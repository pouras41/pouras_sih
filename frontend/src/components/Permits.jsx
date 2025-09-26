export default function Permits({ permits, form, onChange, onSubmit, submitting }) {
  const handleSingleDate = (e) => {
    const value = e.target.value
    onChange({ target: { name: 'validFrom', value } })
    onChange({ target: { name: 'validTo', value } })
  }

  return (
    <div className="space-y-6" style={{ fontFamily: 'Trebuchet MS, sans-serif' }}>
      <div className="w-full max-w-lg mx-auto px-8">
        <div className="card-container rounded-xl" style={{ backgroundColor: '#fff', boxShadow: '0 8px 16px rgba(0,0,0,0.15)' }}>
          <div className="p-6">
            <h2 className="text-center text-xl font-bold mb-4" style={{ color: '#5e4629' }}>Restricted Area Permit Portal</h2>

            <div className="border-l-4 pl-3 mb-5" style={{ borderColor: '#5e4629' }}>
              <h3 className="text-base font-semibold" style={{ color: '#333' }}>Permit Application</h3>
              <p className="mt-1 text-xs" style={{ color: '#666' }}>Please fill out the details below to request a permit.</p>
            </div>

            <form onSubmit={onSubmit}>
              <div className="form-row grid grid-cols-1 gap-6 mb-6">
                <div className="form-group">
                  <label className="block font-bold mb-3 text-base" style={{ color: '#5e4629' }}>Tourist Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    placeholder="Enter tourist name"
                    required
                    className="w-full px-3 py-2 rounded-md border text-sm"
                    style={{ borderColor: '#ddd' }}
                  />
                </div>
                <div className="form-group">
                  <label className="block font-bold mb-3 text-base" style={{ color: '#5e4629' }}>Contact Number</label>
                  <input
                    type="tel"
                    name="contact"
                    value={form.contact}
                    onChange={onChange}
                    placeholder="Enter contact number"
                    required
                    className="w-full px-3 py-2 rounded-md border text-sm"
                    style={{ borderColor: '#ddd' }}
                  />
                </div>
              </div>

              <div className="form-group mb-6">
                <label className="block font-bold mb-3 text-base" style={{ color: '#5e4629' }}>Restricted Area</label>
                <select
                  name="area"
                  value={form.area}
                  onChange={onChange}
                  required
                  className="w-full px-3 py-2 rounded-md border bg-white text-sm"
                  style={{ borderColor: '#ddd' }}
                >
                  <option value="" className="text-gray-400">Choose an Area</option>
                  <option value="Area A">Area A</option>
                  <option value="Area B">Area B</option>
                  <option value="Area C">Area C</option>
                </select>
              </div>

              <div className="form-group mb-6">
                <label className="block font-bold mb-3 text-base" style={{ color: '#5e4629' }}>Date of Visit</label>
                <input
                  type="date"
                  value={form.validFrom || form.validTo}
                  onChange={handleSingleDate}
                  required
                  className="w-full px-3 py-2 rounded-md border text-sm"
                  style={{ borderColor: '#ddd' }}
                />
              </div>

              <div className="form-group mb-6">
                <label className="block font-bold mb-3 text-base" style={{ color: '#5e4629' }}>Remarks <span className="font-normal text-sm" style={{ color: '#8b7355' }}>(optional)</span></label>
                <textarea
                  name="remarks"
                  rows={3}
                  value={form.remarks}
                  onChange={onChange}
                  placeholder="Enter any additional remarks"
                  className="w-full px-3 py-2 rounded-md border text-sm"
                  style={{ borderColor: '#ddd' }}
                />
              </div>

              <button
                disabled={submitting}
                className="w-full py-3 mt-2 rounded-md font-bold text-white text-sm"
                style={{ backgroundColor: '#5e4629' }}
              >
                {submitting ? 'Issuing…' : 'Issue Permit'}
              </button>
            </form>
          </div>
        </div>
      </div>
      

      <div className="overflow-hidden rounded-xl border-2 bg-white shadow-lg" style={{ borderColor: '#5e4629' }}>
        <div className="px-4 py-3 border-b flex items-center gap-2" style={{ borderColor: '#d4a574', backgroundColor: '#faf8f5' }}>
          <div className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: '#5e4629' }} />
          <div className="font-bold text-sm" style={{ color: '#5e4629' }}>Issued Permits</div>
        </div>
        <div className="divide-y" style={{ borderColor: '#d4a574' }}>
          {permits.map((p) => (
            <div
              key={p.id}
              className="px-4 py-3 grid grid-cols-1 md:grid-cols-5 gap-2 text-xs hover:bg-slate-50/60 transition-colors"
            >
              <div>
                <span className="mr-1 inline-flex items-center rounded px-2 py-0.5 text-xs font-medium" style={{ backgroundColor: '#faf8f5', color: '#5e4629' }}>Name</span>
                <span className="ml-1 font-semibold" style={{ color: '#5e4629' }}>{p.name}</span>
              </div>
              <div>
                <span className="mr-1 inline-flex items-center rounded px-2 py-0.5 text-xs font-medium" style={{ backgroundColor: '#faf8f5', color: '#5e4629' }}>Contact</span>
                <span className="ml-1" style={{ color: '#8b7355' }}>{p.contact}</span>
              </div>
              <div>
                <span className="mr-1 inline-flex items-center rounded px-2 py-0.5 text-xs font-medium" style={{ backgroundColor: '#faf8f5', color: '#5e4629' }}>Area</span>
                <span className="ml-1" style={{ color: '#8b7355' }}>{p.area}</span>
              </div>
              <div>
                <span className="mr-1 inline-flex items-center rounded px-2 py-0.5 text-xs font-medium" style={{ backgroundColor: '#faf8f5', color: '#5e4629' }}>From</span>
                <span className="ml-1" style={{ color: '#8b7355' }}>{p.validFrom}</span>
              </div>
              <div>
                <span className="mr-1 inline-flex items-center rounded px-2 py-0.5 text-xs font-medium" style={{ backgroundColor: '#faf8f5', color: '#5e4629' }}>To</span>
                <span className="ml-1" style={{ color: '#8b7355' }}>{p.validTo}</span>
              </div>
            </div>
          ))}
          {permits.length === 0 && (
            <div className="px-4 py-8 text-center" style={{ color: '#8b7355' }}>
              <div className="mx-auto mb-2 h-8 w-8 rounded-full flex items-center justify-center text-lg" style={{ backgroundColor: '#faf8f5', border: '1px solid #d4a574' }}>🗂️</div>
              <div className="text-sm font-medium">No permits issued yet.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}


