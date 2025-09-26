import axios from 'axios'

const BASE = 'http://localhost:4000'

export async function fetchSos() {
  const { data } = await axios.get(`${BASE}/api/sos`)
  return data
}

export async function createSos(payload) {
  const { data } = await axios.post(`${BASE}/api/sos`, payload)
  return data
}


