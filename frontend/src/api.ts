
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

export async function getInvestigations() {
  const response = await fetch(`${API_BASE_URL}/api/investigations`)

  if (!response.ok) {
    throw new Error('Failed to fetch investigations')
  }

  return response.json()
}


export async function updateInvestigation(
  transactionId: string,
  investigationStatus: string
) {
  const response = await fetch(
    `${API_BASE_URL}/api/investigations/${transactionId}`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        investigation_status: investigationStatus,
      }),
    }
  )

  if (!response.ok) {
    throw new Error('Failed to update investigation')
  }

  return response.json()
}


export async function createTransaction(transaction: {
  transaction_id: string;
  sender_id: string;
  receiver_id: string;
  amount: number;
}) {
  const response = await fetch(`${API_BASE_URL}/api/transactions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(transaction),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to create transaction");
  }

  return data;
}


export async function getMLEvaluation() {
  const response = await fetch(`${API_BASE_URL}/api/ml-evaluation`)

  if (!response.ok) {
    throw new Error('Failed to fetch ML evaluation data')
  }

  return response.json()
}

