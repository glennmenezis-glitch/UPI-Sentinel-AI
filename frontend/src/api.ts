
const API_BASE_URL = 'http://127.0.0.1:5000'

export async function getDashboard() {
  const response = await fetch(`${API_BASE_URL}/api/dashboard`)

  if (!response.ok) {
    throw new Error('Failed to fetch dashboard data')
  }

  return response.json()
}

export async function getTransactions() {
  const response = await fetch(`${API_BASE_URL}/api/transactions`)

  if (!response.ok) {
    throw new Error('Failed to fetch transactions')
  }

  return response.json()
}

export async function getAlerts() {
  const response = await fetch(`${API_BASE_URL}/api/alerts`)

  if (!response.ok) {
    throw new Error('Failed to fetch alerts')
  }

  return response.json()
}

export async function getNetwork() {
  const response = await fetch(`${API_BASE_URL}/api/network`)

  if (!response.ok) {
    throw new Error('Failed to fetch network data')
  }

  return response.json()
}