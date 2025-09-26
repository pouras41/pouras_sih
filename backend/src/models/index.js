// In-memory data stores (can be replaced by DB models later)

const sosAlerts = [
  {
    id: 'sos_1',
    name: 'Alice Johnson',
    contact: '+1-555-0100',
    message: 'Need help near the beach',
    location: { lat: 18.5204, lng: 73.8567 },
    timestamp: Date.now() - 1000 * 60 * 5
  },
  {
    id: 'sos_2',
    name: 'Rahul Mehta',
    contact: '+91-98765-43210',
    message: 'Lost near fort entrance',
    location: { lat: 18.5167, lng: 73.8563 },
    timestamp: Date.now() - 1000 * 60 * 12
  }
]

const touristLocations = Array.from({ length: 200 }).map((_, i) => ({
  id: `t_${i}`,
  lat: 18.5 + Math.random() * 0.1,
  lng: 73.82 + Math.random() * 0.1,
  timestamp: Date.now() - Math.floor(Math.random() * 60_000)
}))

const permits = [
  {
    id: 'p_1',
    name: 'John Doe',
    contact: '+1-555-1001',
    area: 'Restricted Fort Zone',
    validFrom: '2025-09-24',
    validTo: '2025-09-26',
    remarks: 'Photography restricted'
  }
]

module.exports = { sosAlerts, touristLocations, permits }


