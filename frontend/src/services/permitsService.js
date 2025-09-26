import axios from 'axios'

const BASE = 'http://localhost:4000'

export async function fetchPermits() {
  const { data } = await axios.get(`${BASE}/api/permits`)
  return data
}

export async function createPermit(payload) {
  const { data } = await axios.post(`${BASE}/api/permits`, payload)
  return data
}


