import supabase from '../lib/supabase.js'

// ── Listagem ──────────────────────────────────────────────
export async function listCloneJobs(userId = null) {
  let query = supabase
    .from('clone_jobs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(20)

  query = userId ? query.eq('user_id', userId) : query.is('user_id', null)

  const { data, error } = await query
  if (error) throw new Error(error.message)
  return data.map(mapJob)
}

// ── Busca por ID ──────────────────────────────────────────
export async function getCloneJob(id) {
  const { data, error } = await supabase
    .from('clone_jobs')
    .select('*')
    .eq('id', id)
    .single()

  if (error) return null
  return mapJob(data)
}

// ── Criação ───────────────────────────────────────────────
export async function createCloneJob(payload = {}, userId = null) {
  const sourceType = payload.sourceType === 'screenshot' ? 'screenshot' : 'url'
  const screenshot = sourceType === 'screenshot' ? normalizeScreenshot(payload.screenshot) : null
  const url = sourceType === 'screenshot'
    ? `screenshot://${encodeURIComponent(screenshot.name)}`
    : normalizeUrl(payload.url)
  const framework = payload.framework || 'React + Tailwind'
  const depth = payload.depth || 'Página + assets'
  const fidelity = Number(payload.fidelity || 4)
  const hostname = sourceType === 'screenshot'
    ? 'screenshot-enviado'
    : new URL(url).hostname.replace(/^www\./, '')
  const name = sourceType === 'screenshot'
    ? screenshot.name.replace(/\.[^.]+$/, '') || 'Screenshot enviado'
    : hostname
  const score = Math.min(98, 78 + fidelity * 4)

  const row = {
    user_id: userId,
    url,
    hostname,
    name,
    framework,
    depth,
    fidelity,
    status: 'completed',
    progress: 100,
    analysis: {
      sections: bounded(hostname.length, 6, 12),
      components: bounded(hostname.length * 3, 22, 48),
      assets: bounded(hostname.length * 2, 10, 34),
      estimatedSeconds: bounded(hostname.length * 4, 28, 58),
      visualScore: score,
      sourceType,
      screenshot: screenshot ? {
        name: screenshot.name,
        type: screenshot.type,
        size: screenshot.size,
      } : null,
    },
    pipeline: [
      { key: 'capture', label: 'Captura', status: 'done' },
      { key: 'layout', label: 'Layout', status: 'done' },
      { key: 'components', label: 'Componentes', status: 'done' },
      { key: 'code', label: 'Código', status: 'done' },
    ],
  }

  const { data, error } = await supabase
    .from('clone_jobs')
    .insert(row)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return mapJob(data)
}

// ── Export ────────────────────────────────────────────────
export async function exportCloneJob(id) {
  const { data: job, error: jobError } = await supabase
    .from('clone_jobs')
    .select('framework')
    .eq('id', id)
    .single()

  if (jobError || !job) return null

  const files = [
    'package.json',
    'src/App.jsx',
    'src/components/Hero.jsx',
    'src/components/Navbar.jsx',
    'src/styles/tokens.css',
  ]

  const { data, error } = await supabase
    .from('exports')
    .insert({ job_id: id, framework: job.framework, files, status: 'ready' })
    .select()
    .single()

  if (error) throw new Error(error.message)

  return {
    id: data.id,
    jobId: data.job_id,
    framework: data.framework,
    files: data.files,
    status: data.status,
    createdAt: data.created_at,
  }
}

// ── Helpers ───────────────────────────────────────────────
function mapJob(row) {
  return {
    id: row.id,
    url: row.url,
    hostname: row.hostname,
    name: row.name,
    framework: row.framework,
    depth: row.depth,
    fidelity: row.fidelity,
    status: row.status,
    progress: row.progress,
    analysis: row.analysis,
    pipeline: row.pipeline,
    createdAt: row.created_at,
  }
}

function normalizeUrl(value) {
  if (!value || typeof value !== 'string') throw new Error('Informe a URL do site de referencia.')
  const withProtocol = value.startsWith('http') ? value : `https://${value}`
  return new URL(withProtocol).toString()
}

function normalizeScreenshot(value) {
  if (!value || typeof value !== 'object') {
    throw new Error('Envie um screenshot vÃ¡lido.')
  }

  const name = typeof value.name === 'string' && value.name.trim()
    ? value.name.trim().slice(0, 120)
    : 'screenshot.png'
  const type = typeof value.type === 'string' ? value.type : ''
  const size = Number(value.size || 0)
  const dataUrl = typeof value.dataUrl === 'string' ? value.dataUrl : ''

  if (!type.startsWith('image/')) throw new Error('O screenshot precisa ser uma imagem.')
  if (size <= 0 || size > 4 * 1024 * 1024) throw new Error('Use uma imagem de ate 4 MB.')
  if (!dataUrl.startsWith('data:image/')) throw new Error('Screenshot invÃ¡lido.')

  return { name, type, size }
}

function bounded(seed, min, max) {
  return min + (seed % (max - min + 1))
}
