exports.listPermits = (store) => (req, res) => {
  res.json(store)
}

exports.createPermit = (store) => (req, res) => {
  const { name, contact, area, validFrom, validTo, remarks } = req.body || {}
  if (!name || !contact || !area || !validFrom || !validTo) {
    return res.status(400).json({ error: 'Missing required fields' })
  }
  const permit = { id: `p_${Date.now()}`, name, contact, area, validFrom, validTo, remarks: remarks || '' }
  store.push(permit)
  res.status(201).json(permit)
}


