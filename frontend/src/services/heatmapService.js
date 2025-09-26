import axios from 'axios'

const BASE = 'http://localhost:4000'

export async function fetchHeatmapPoints() {
  const { data } = await axios.get(`${BASE}/api/heatmap`)
  return data
}


