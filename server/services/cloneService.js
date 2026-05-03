const jobs = new Map()

const defaultJobs = [
  seedJob('https://uxpilot.ai/', 'React + Tailwind', 'completed'),
  seedJob('https://dashboard.example.com/', 'Next.js', 'completed'),
  seedJob('https://pricing.example.com/', 'HTML/CSS', 'completed'),
]

defaultJobs.forEach((job) => jobs.set(job.id, job))

export function listCloneJobs() {
  return [...jobs.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export function getCloneJob(id) {
  return jobs.get(id)
}

export function createCloneJob(payload = {}) {
  const url = normalizeUrl(payload.url)
  const framework = payload.framework || 'React + Tailwind'
  const depth = payload.depth || 'Pagina + assets'
  const fidelity = Number(payload.fidelity || 4)
  const job = buildJob({ url, framework, depth, fidelity, status: 'completed' })

  jobs.set(job.id, job)
  return job
}

export function exportCloneJob(id) {
  const job = jobs.get(id)
  if (!job) return null

  return {
    id: `export_${job.id}`,
    jobId: job.id,
    framework: job.framework,
    files: [
      'package.json',
      'src/App.jsx',
      'src/components/Hero.jsx',
      'src/components/Navbar.jsx',
      'src/styles/tokens.css',
    ],
    status: 'ready',
    createdAt: new Date().toISOString(),
  }
}

function seedJob(url, framework, status) {
  return buildJob({
    url,
    framework,
    depth: 'Pagina + assets',
    fidelity: 4,
    status,
  })
}

function buildJob({ url, framework, depth, fidelity, status }) {
  const hostname = new URL(url).hostname.replace(/^www\./, '')
  const score = Math.min(98, 78 + fidelity * 4)

  return {
    id: crypto.randomUUID(),
    url,
    hostname,
    name: hostname,
    framework,
    depth,
    fidelity,
    status,
    progress: 100,
    createdAt: new Date().toISOString(),
    analysis: {
      sections: bounded(hostname.length, 6, 12),
      components: bounded(hostname.length * 3, 22, 48),
      assets: bounded(hostname.length * 2, 10, 34),
      estimatedSeconds: bounded(hostname.length * 4, 28, 58),
      visualScore: score,
    },
    pipeline: [
      { key: 'capture', label: 'Captura', status: 'done' },
      { key: 'layout', label: 'Layout', status: 'done' },
      { key: 'components', label: 'Componentes', status: 'done' },
      { key: 'code', label: 'Codigo', status: 'done' },
    ],
  }
}

function normalizeUrl(value) {
  if (!value || typeof value !== 'string') return 'https://uxpilot.ai/'
  const withProtocol = value.startsWith('http') ? value : `https://${value}`
  return new URL(withProtocol).toString()
}

function bounded(seed, min, max) {
  return min + (seed % (max - min + 1))
}
