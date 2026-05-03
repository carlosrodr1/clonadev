import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  Figma,
  FileCode2,
  Github,
  Image,
  Layers3,
  Loader2,
  MonitorSmartphone,
  MousePointer2,
  Play,
  Sparkles,
  Upload,
  Wand2,
} from 'lucide-react'
import { createCloneJob, exportCloneJob, listCloneJobs } from './lib/api.js'

const defaultForm = {
  url: 'https://uxpilot.ai/',
  depth: 'Pagina + assets',
  framework: 'React + Tailwind',
  fidelity: 4,
}

const featureCards = [
  {
    icon: MousePointer2,
    title: 'Clone por URL',
    text: 'Cole uma pagina publica e receba uma base visual organizada para editar.',
  },
  {
    icon: Image,
    title: 'Screenshot para UI',
    text: 'Use uma captura quando a pagina estiver bloqueada, antiga ou fora do ar.',
  },
  {
    icon: Layers3,
    title: 'Camadas editaveis',
    text: 'Transforme secoes em componentes, tokens, estados e breakpoints.',
  },
  {
    icon: FileCode2,
    title: 'Codigo exportavel',
    text: 'Prepare saida para React, Next.js ou HTML limpo em vez de um zip confuso.',
  },
]

const workflow = [
  ['01', 'Informe a referencia', 'Cole uma URL, envie screenshot ou descreva o estilo que quer reaproveitar.'],
  ['02', 'A IA mapeia a pagina', 'O sistema identifica hierarquia, grid, assets, cores, fontes e componentes.'],
  ['03', 'Edite e exporte', 'Compare o preview, gere variacoes e entregue codigo pronto para continuar.'],
]

const faqs = [
  ['Isso copia o backend do site?', 'Nao. O foco inicial e recriar a interface, estrutura visual e componentes frontend.'],
  ['Posso usar em sites com login?', 'Nesta primeira fase, vamos tratar paginas publicas e screenshots enviados pelo usuario.'],
  ['Qual sera a saida do clone?', 'A base ja esta preparada para exportar React, Next.js ou HTML/CSS conforme o projeto.'],
  ['Como isso escala depois?', 'O backend ja separa rotas, servicos e jobs. Depois trocamos memoria por banco, storage e fila.'],
]

export default function App() {
  const [form, setForm] = useState(defaultForm)
  const [jobs, setJobs] = useState([])
  const [activeJob, setActiveJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState('Carregando projetos')
  const [exportStatus, setExportStatus] = useState('')
  const [inputMode, setInputMode] = useState('url')

  useEffect(() => {
    listCloneJobs()
      .then(({ jobs: initialJobs }) => {
        setJobs(initialJobs)
        setActiveJob(initialJobs[0] || null)
        setStatus('Pronto para analisar')
      })
      .catch((error) => setStatus(error.message))
      .finally(() => setLoading(false))
  }, [])

  const metrics = useMemo(() => activeJob?.analysis || {
    sections: 8,
    components: 26,
    assets: 14,
    estimatedSeconds: 42,
    visualScore: 92,
  }, [activeJob])

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setExportStatus('')
    setStatus('Analisando URL e preparando clone')

    try {
      const { job } = await createCloneJob(form)
      setJobs((current) => [job, ...current.filter((item) => item.id !== job.id)].slice(0, 6))
      setActiveJob(job)
      setStatus('Clone pronto para edicao')
      document.querySelector('#studio')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } catch (error) {
      setStatus(error.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleExport() {
    if (!activeJob) return
    setExportStatus('Preparando pacote exportavel')

    try {
      const result = await exportCloneJob(activeJob.id)
      setExportStatus(`${result.export.files.length} arquivos prontos`)
    } catch (error) {
      setExportStatus(error.message)
    }
  }

  return (
    <main className="site-shell">
      <div className="ambient-ui" aria-hidden="true">
        <div className="ambient-window ambient-window-a">
          <span />
          <span />
          <span />
          <i />
          <i />
          <i />
        </div>
        <div className="ambient-window ambient-window-b">
          <span />
          <span />
          <i />
          <i />
        </div>
        <div className="ambient-panel">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
      <header className="marketing-nav">
        <a className="brand" href="/">
          <span className="brand-mark">CP</span>
          <span>
            <strong>ClonePilot</strong>
            <small>Website Cloner AI</small>
          </span>
        </a>
        <nav aria-label="Navegacao">
          <a href="#workflow">Como funciona</a>
          <a href="#features">Recursos</a>
          <a href="#studio">Studio</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="nav-cta" href="#studio">Comecar gratis</a>
      </header>

      <section className="hero-section">
        <div className="hero-copy">
          <div className="active-users" aria-label="Usuarios ativos agora">
            <div className="avatar-stack" aria-hidden="true">
              <span>DR</span>
              <span>MA</span>
              <span>UX</span>
              <span><Sparkles size={14} /></span>
            </div>
            <div>
              <strong>2.847 usuarios ativos</strong>
            </div>
          </div>
          <p className="social-proof">Para founders, agencias e devs que querem uma base visual refinada em minutos.</p>
          <h1>Clone sites por URL ou screenshot com acabamento premium.</h1>
          <p className="hero-text">
            Recrie layout, estrutura visual, secoes, tokens e componentes em uma experiencia elegante,
            pronta para evoluir em React, Next.js ou HTML.
          </p>

          <form className="hero-cloner" onSubmit={handleSubmit}>
            <div className="mode-tabs" role="tablist" aria-label="Tipo de entrada">
              <button
                type="button"
                className={inputMode === 'url' ? 'active' : ''}
                onClick={() => setInputMode('url')}
              >
                <Copy size={16} /> URL
              </button>
              <button
                type="button"
                className={inputMode === 'screenshot' ? 'active' : ''}
                onClick={() => setInputMode('screenshot')}
              >
                <Upload size={16} /> Screenshot
              </button>
            </div>
            <div className="hero-input-row">
              <input
                type="url"
                value={form.url}
                placeholder="https://site.com"
                onChange={(event) => setForm({ ...form, url: event.target.value })}
                disabled={inputMode === 'screenshot'}
                required={inputMode === 'url'}
              />
              <button className="primary-action" type="submit" disabled={loading}>
                {loading ? <Loader2 className="spin" size={18} /> : <Wand2 size={18} />}
              Criar preview
              </button>
            </div>
            <div className="hero-notes">
              <span><Check size={15} /> Sem cartao agora</span>
              <span><Check size={15} /> Preview antes de exportar</span>
              <span><Check size={15} /> Codigo limpo</span>
            </div>
          </form>
        </div>

        <ProductVisual activeJob={activeJob} status={status} loading={loading} />
      </section>

      <section className="logo-strip" aria-label="Saidas suportadas">
        <span>React</span>
        <span>Next.js</span>
        <span>HTML/CSS</span>
        <span>Figma</span>
        <span>GitHub</span>
      </section>

      <section className="section-block" id="workflow">
        <div className="section-heading">
          <p className="eyebrow">Workflow</p>
          <h2>Do site de referencia para uma base pronta para vender.</h2>
        </div>
        <div className="workflow-grid">
          {workflow.map(([number, title, text]) => (
            <article className="workflow-card" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block" id="features">
        <div className="section-heading">
          <p className="eyebrow">Recursos</p>
          <h2>Mais que copiar arquivos: recriar uma experiencia editavel.</h2>
        </div>
        <div className="feature-grid">
          {featureCards.map(({ icon: Icon, title, text }) => (
            <article className="feature-card" key={title}>
              <Icon size={22} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="output-section">
        <div>
          <p className="eyebrow">Output</p>
          <h2>Exportacao com cara de produto serio.</h2>
          <p>
            A experiencia original destaca design editavel e Figma. Nosso diferencial sera
            entregar tambem estrutura tecnica clara para devs: componentes, tokens, assets,
            rotas futuras e pacote de codigo.
          </p>
        </div>
        <div className="output-grid">
          <OutputItem icon={Figma} title="Figma" text="Design editavel para revisao visual." />
          <OutputItem icon={Code2} title="Codigo" text="React, Next.js ou HTML/CSS." />
          <OutputItem icon={Github} title="Repositorio" text="Base preparada para versionamento." />
          <OutputItem icon={MonitorSmartphone} title="Responsivo" text="Desktop e mobile no mesmo fluxo." />
        </div>
      </section>

      <section className="studio-section" id="studio">
        <div className="studio-header">
          <div>
            <p className="eyebrow">Studio</p>
          <h2>Studio conectado ao backend Node.</h2>
          </div>
          <a className="secondary-action" href="#top"><Play size={16} /> Nova analise</a>
        </div>

        <div className="studio-grid">
          <form className="clone-form" onSubmit={handleSubmit}>
            <label htmlFor="siteUrl">URL do site</label>
            <div className="url-row">
              <input
                id="siteUrl"
                type="url"
                value={form.url}
                placeholder="https://exemplo.com"
                onChange={(event) => setForm({ ...form, url: event.target.value })}
                required
              />
              <button className="primary-action" type="submit" disabled={loading}>
                {loading ? <Loader2 className="spin" size={17} /> : <Wand2 size={17} />}
                Analisar
              </button>
            </div>
            <div className="controls-grid">
              <label>
                Profundidade
                <select value={form.depth} onChange={(event) => setForm({ ...form, depth: event.target.value })}>
                  <option>Landing page</option>
                  <option>Pagina + assets</option>
                  <option>Fluxo completo</option>
                </select>
              </label>
              <label>
                Framework
                <select value={form.framework} onChange={(event) => setForm({ ...form, framework: event.target.value })}>
                  <option>React + Tailwind</option>
                  <option>Next.js</option>
                  <option>HTML/CSS</option>
                </select>
              </label>
              <label>
                Fidelidade visual
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={form.fidelity}
                  onChange={(event) => setForm({ ...form, fidelity: Number(event.target.value) })}
                />
              </label>
            </div>
          </form>

          <aside className="inspector">
            <div className="status-line">
              <span className={`status-dot ${loading ? 'busy' : ''}`} />
              <strong>{status}</strong>
            </div>
            <div className="metric-grid">
              <Metric label="Secoes" value={metrics.sections} />
              <Metric label="Componentes" value={metrics.components} />
              <Metric label="Assets" value={metrics.assets} />
              <Metric label="Tempo" value={`${metrics.estimatedSeconds}s`} />
            </div>
            <button className="primary-action full" type="button" onClick={handleExport} disabled={!activeJob}>
              <Code2 size={16} /> {exportStatus || 'Exportar codigo'}
            </button>
          </aside>
        </div>

        <div className="project-row">
          {jobs.map((job) => (
            <button
              className={`project-card ${activeJob?.id === job.id ? 'selected' : ''}`}
              key={job.id}
              type="button"
              onClick={() => setActiveJob(job)}
            >
              <div className="project-thumb" aria-hidden="true" />
              <strong>{job.name}</strong>
              <small>{job.framework} - {job.analysis.components} componentes</small>
            </button>
          ))}
        </div>
      </section>

      <section className="section-block faq-section" id="faq">
        <div className="section-heading">
          <p className="eyebrow">FAQ</p>
          <h2>Perguntas para a primeira versao.</h2>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  )
}

function ProductVisual({ activeJob, status, loading }) {
  return (
    <div className="product-visual" aria-label="Preview do produto">
      <div className="visual-toolbar">
        <span />
        <span />
        <span />
        <small>{activeJob?.url || 'https://uxpilot.ai/'}</small>
      </div>
      <div className="visual-body">
        <div className="visual-sidebar">
          <b>Clone map</b>
          <span />
          <span />
          <span />
        </div>
        <div className="visual-main">
          <div className="scan-card">
            <div>
              <small>{loading ? 'Scanning' : 'Ready'}</small>
              <strong>{activeJob?.hostname || 'uxpilot.ai'}</strong>
            </div>
            <span className={`status-dot ${loading ? 'busy' : ''}`} />
          </div>
          <div className="layout-preview">
            <div className="layout-hero" />
            <div className="layout-grid">
              <span />
              <span />
              <span />
            </div>
          </div>
          <div className="code-panel">
            <code>&lt;Hero variant="cloned" /&gt;</code>
            <code>&lt;Section tokens=&#123;theme&#125; /&gt;</code>
            <code>&lt;Export target="react" /&gt;</code>
          </div>
        </div>
      </div>
      <div className="floating-status">
        <Sparkles size={16} />
        {status}
      </div>
    </div>
  )
}

function OutputItem({ icon: Icon, title, text }) {
  return (
    <article>
      <Icon size={20} />
      <strong>{title}</strong>
      <span>{text}</span>
    </article>
  )
}

function Metric({ label, value }) {
  return (
    <div>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}
