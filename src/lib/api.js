const API_URL = import.meta.env.VITE_API_URL || ''

export async function listCloneJobs() {
  const response = await fetch(`${API_URL}/api/clones`)
  return parseResponse(response)
}

export async function createCloneJob(payload) {
  const response = await fetch(`${API_URL}/api/clones`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  return parseResponse(response)
}

export async function exportCloneJob(id) {
  const response = await fetch(`${API_URL}/api/clones/${id}/export`, {
    method: 'POST',
  })
  return parseResponse(response)
}

async function parseResponse(response) {
  const contentType = response.headers.get('content-type') || ''
  const data = contentType.includes('application/json')
    ? await response.json()
    : null

  if (!response.ok) {
    throw new Error(data?.error || `Erro inesperado na API (${response.status}).`)
  }

  if (!data) {
    throw new Error('A API retornou uma resposta inválida.')
  }

  return data
}
