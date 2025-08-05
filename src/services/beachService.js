// src/services/beachService.js
import axios from 'axios'

const API_URL = 'http://localhost:8000'

export async function getBeaches() {
  const response = await axios.get(`${API_URL}/beaches`)
  return response.data
}
