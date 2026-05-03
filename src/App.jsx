import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  Figma,
  FileCode2,
  Github,
  Layers3,
  Lightbulb,
  Loader2,
  LogOut,
  MonitorSmartphone,
  Play,
  ScanLine,
  Sparkles,
  Star,
  Upload,
  Wand2,
} from 'lucide-react'
import { useGoogleLogin } from '@react-oauth/google'
import { useAuth } from './context/AuthContext.jsx'
import { loginWithGoogle, logout } from './lib/auth.js'
import { createCloneJob, exportCloneJob, listCloneJobs } from './lib/api.js'

const defaultForm = {
  url: 'https://uxpilot.ai/',
  depth: 'Página + assets',
  framework: 'React + Tailwind',
  fidelity: 4,
}

const features = [
  {
    icon: Lightbulb,
    title: 'Leitura por luz',
    text: 'Cole uma URL pública e a IA identifica hierarquia, ritmo visual e estrutura da interface com clareza.',
  },
  {
    icon: ScanLine,
    title: 'Referência para experiência',
    text: 'Envie uma captura quando a URL não bastar. O LumeUX revela padrões e recria a tela em componentes editáveis.',
  },
  {
    icon: Layers3,
    title: 'Sistema interpretado',
    text: 'Cada seção vira uma peça compreensível, com tokens, estados e breakpoints organizados para evoluir.',
  },
  {
    icon: FileCode2,
    title: 'Entrega iluminada',
    text: 'Código limpo em React, Next.js ou HTML/CSS, com a estrutura visual preservada e pronta para refinamento.',
  },
]

const workflow = [
  {
    number: '01',
    title: 'Traga a referência',
    text: 'URL pública, screenshot ou descrição visual. O LumeUX recebe a referência e começa a leitura da interface.',
  },
  {
    number: '02',
    title: 'A IA ilumina a estrutura',
    text: 'Hierarquia, grid, cores, tipografia, assets e componentes são revelados como um sistema claro.',
  },
  {
    number: '03',
    title: 'Transforme em experiência',
    text: 'Compare o preview, ajuste os tokens e exporte a base pronta para evoluir no seu stack.',
  },
]

const testimonials = [
  {
    quote: 'O LumeUX transformou uma referência complexa em uma base React clara. Componentes separados, tokens organizados e zero gambiarra.',
    name: 'Lucas Mendes',
    role: 'Dev Freelancer',
    initials: 'LM',
  },
  {
    quote: 'Nossa agência usa o LumeUX para transformar referências em protótipos funcionais no mesmo dia da reunião.',
    name: 'Ana Carvalho',
    role: 'Sócia · Pixel Lab Studio',
    initials: 'AC',
  },
  {
    quote: 'Precisava estudar uma landing de referência. Em minutos tinha a estrutura visual recriada em Next.js, pronta para adaptar.',
    name: 'Rafael Torres',
    role: 'Founder · Startly',
    initials: 'RT',
  },
]

const pricingPlans = [
  {
    name: 'Gratuito',
    price: { monthly: 0, annual: 0 },
    description: 'Para experimentar e validar o fluxo.',
    cta: 'Começar grátis',
    highlight: false,
    features: [
      '3 leituras por mês',
      'Landing pages públicas',
      'Export HTML/CSS',
      'Preview editável',
      'Documentação completa',
    ],
  },
  {
    name: 'Pro',
    price: { monthly: 97, annual: 67 },
    description: 'Para devs e freelancers que precisam de escala.',
    cta: 'Assinar Pro',
    highlight: true,
    badge: 'Mais popular',
    features: [
      '30 leituras por mês',
      'Páginas completas + assets',
      'React, Next.js e HTML/CSS',
      'Componentes separados',
      'Tokens de design gerados',
      'Suporte por email em 24h',
    ],
  },
  {
    name: 'Agência',
    price: { monthly: 247, annual: 173 },
    description: 'Para times que entregam projetos em escala.',
    cta: 'Falar com vendas',
    highlight: false,
    features: [
      'Leituras ilimitadas',
      'Fluxo completo (multi-page)',
      'Todos os frameworks',
      'Repositório Git automático',
      'Suporte prioritário em 4h',
      'API de integração (em breve)',
    ],
  },
]

const faqs = [
  {
    q: 'O LumeUX copia o backend do site?',
    a: 'Não. O LumeUX foca exclusivamente no frontend: layout, estrutura visual, componentes e tokens. Nenhuma lógica de servidor, banco de dados ou autenticação é copiada.',
  },
  {
    q: 'Posso usar em sites que exigem login?',
    a: 'Nesta fase, trabalhamos com páginas públicas e screenshots enviados pelo usuário. Em breve adicionamos suporte a captura autenticada via extensão de navegador.',
  },
  {
    q: 'Qual é a qualidade do código exportado?',
    a: 'O código é gerado com componentes separados, design tokens nomeados e estrutura pronta para evoluir. Não é um zip genérico — é uma base de projeto real.',
  },
  {
    q: 'Funciona com qualquer framework?',
    a: 'Exportamos para React + Tailwind, Next.js 14 e HTML/CSS puro. Suporte para Vue e Svelte está no roadmap público.',
  },
  {
    q: 'As recriações ficam salvas na plataforma?',
    a: 'Sim. Todos os projetos ficam disponíveis no Studio para revisitar, ajustar e reexportar a qualquer momento dentro do seu plano.',
  },
]

export default function App() {
  const { user, setUser, authLoading } = useAuth()
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const userMenuRef = useRef(null)

  const [form, setForm] = useState(defaultForm)
  const [jobs, setJobs] = useState([])
  const [activeJob, setActiveJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState('Carregando projetos')
  const [exportStatus, setExportStatus] = useState('')
  const [inputMode, setInputMode] = useState('url')
  const [billingCycle, setBillingCycle] = useState('monthly')

  useEffect(() => {
    function handleClickOutside(e) {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const googleLogin = useGoogleLogin({
    onSuccess: async ({ access_token }) => {
      try {
        const { user: loggedUser } = await loginWithGoogle(access_token)
        setUser(loggedUser)
      } catch (err) {
        console.error('Erro no login:', err.message)
      }
    },
    onError: () => console.error('Login cancelado ou falhou'),
    scope: 'openid email profile',
  })

  async function handleLogout() {
    await logout()
    setUser(null)
    setUserMenuOpen(false)
  }

  useEffect(() => {
    listCloneJobs()
      .then(({ jobs: initialJobs }) => {
        const safeJobs = Array.isArray(initialJobs) ? initialJobs : []
        setJobs(safeJobs)
        setActiveJob(safeJobs[0] || null)
        setStatus('Pronto para iluminar')
      })
      .catch((error) => setStatus(error.message))
      .finally(() => setLoading(false))
  }, [])

  const metrics = useMemo(() => activeJob?.analysis || {
    sections: 8,
    components: 26,
    assets: 14,
    estimatedSeconds: 42,
  }, [activeJob])

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setExportStatus('')
    setStatus('Lendo referência e revelando estrutura')

    try {
      const { job } = await createCloneJob(form)
      if (!job) throw new Error('A API não retornou um projeto válido.')
      setJobs((current) => [job, ...(Array.isArray(current) ? current : []).filter((item) => item.id !== job.id)].slice(0, 6))
      setActiveJob(job)
      setStatus('Interface pronta para edição')
      document.querySelector('#studio')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } catch (error) {
      setStatus(error.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleExport() {
    if (!activeJob) return
    setExportStatus('Preparando base exportável')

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
          <span /><span /><span /><i /><i /><i />
        </div>
        <div className="ambient-window ambient-window-b">
          <span /><span /><i /><i />
        </div>
        <div className="ambient-panel">
          <span /><span /><span /><span />
        </div>
      </div>

      <header className="marketing-nav">
        <a className="brand" href="/">
          <span className="brand-mark">
            <img src="/logo-lumex29.png" alt="" aria-hidden="true" />
          </span>
          <span>
            <strong>LumeUX</strong>
            <small>Interface Intelligence</small>
          </span>
        </a>
        <nav aria-label="Navegação">
          <a href="#workflow">Como funciona</a>
          <a href="#features">Recursos</a>
          <a href="#pricing">Preços</a>
          <a href="#faq">FAQ</a>
        </nav>

        {!authLoading && (
          user ? (
            <div className="nav-user" ref={userMenuRef}>
              <button
                className="user-trigger"
                onClick={() => setUserMenuOpen((v) => !v)}
                aria-expanded={userMenuOpen}
                aria-label="Menu do usuário"
              >
                <img
                  className="user-pic"
                  src={user.picture || '/logo-lumex29.png'}
                  alt={user.name || 'Usuário'}
                  referrerPolicy="no-referrer"
                />
                <span className="user-first-name">{(user.name || 'Usuário').split(' ')[0]}</span>
                <span className="user-chevron" aria-hidden="true">▾</span>
              </button>
              {userMenuOpen && (
                <div className="user-dropdown" role="menu">
                  <div className="user-dropdown-info">
                    <strong>{user.name || 'Usuário'}</strong>
                    <small>{user.email || ''}</small>
                  </div>
                  <a className="user-dropdown-item" href="#studio" role="menuitem" onClick={() => setUserMenuOpen(false)}>
                    Meu Studio
                  </a>
                  <button className="user-dropdown-item danger" role="menuitem" onClick={handleLogout}>
                    <LogOut size={14} /> Sair
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="nav-actions">
              <button className="nav-link" onClick={() => googleLogin()}>Entrar</button>
              <button className="nav-cta" onClick={() => googleLogin()}>
                Começar grátis
              </button>
            </div>
          )
        )}
      </header>

      <section className="hero-section">
        <div className="hero-copy">
          <div className="hero-badge">
            <Sparkles size={12} />
            <span>Novo · leitura visual por IA para interfaces</span>
          </div>
          <h1>Ilumine referências.<br />Recrie interfaces.</h1>
          <p className="hero-text">
            A forma mais inteligente de recriar interfaces a partir de referências.
            O LumeUX entende a estrutura visual e transforma inspiração em experiência editável.
          </p>

          <form className="hero-cloner" onSubmit={handleSubmit}>
            <div className="mode-tabs" role="tablist">
              <button
                type="button"
                className={inputMode === 'url' ? 'active' : ''}
                onClick={() => setInputMode('url')}
              >
                <Copy size={14} /> URL
              </button>
              <button
                type="button"
                className={inputMode === 'screenshot' ? 'active' : ''}
                onClick={() => setInputMode('screenshot')}
              >
                <Upload size={14} /> Screenshot
              </button>
            </div>
            <div className="hero-input-row">
              <input
                type="url"
                value={form.url}
                placeholder="https://interface-de-referencia.com"
                onChange={(e) => setForm({ ...form, url: e.target.value })}
                disabled={inputMode === 'screenshot'}
                required={inputMode === 'url'}
              />
              <button className="primary-action" type="submit" disabled={loading}>
                {loading ? <Loader2 className="spin" size={17} /> : <Wand2 size={17} />}
                Iluminar interface
              </button>
            </div>
            <div className="hero-notes">
              <span><Check size={13} /> 3 leituras grátis</span>
              <span><Check size={13} /> Sem cartão de crédito</span>
              <span><Check size={13} /> Estrutura visual revelada</span>
            </div>
          </form>

            {!user && (
            <button className="google-login-btn" onClick={() => googleLogin()}>
              <GoogleIcon />
              Entrar com Google — é grátis
            </button>
          )}

          <div className="social-proof-row">
            <div className="avatar-stack">
              <span>LM</span>
              <span>AC</span>
              <span>RT</span>
              <span><Sparkles size={11} /></span>
            </div>
            <p><strong>+2.400 devs e agências</strong> já transformam referências em interfaces com o LumeUX</p>
          </div>
        </div>

        <ProductVisual activeJob={activeJob} status={status} loading={loading} />
      </section>

      <section className="logo-strip" aria-label="Recria interfaces para">
        <p className="logo-strip-label">Recria interfaces para</p>
        <div className="logo-strip-items">
          <span>React</span>
          <span>Next.js 14</span>
          <span>Tailwind CSS</span>
          <span>HTML / CSS</span>
          <span>Figma</span>
          <span>GitHub</span>
        </div>
      </section>

      <section className="section-block" id="workflow">
        <div className="section-heading centered">
          <p className="eyebrow">Como funciona</p>
          <h2>Da referência à interface editável em 3 passos.</h2>
          <p className="section-sub">Clareza visual sem configuração, plugins ou ruído.</p>
        </div>
        <div className="workflow-grid">
          {workflow.map(({ number, title, text }) => (
            <article className="workflow-card" key={number}>
              <span className="workflow-number">{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block" id="features">
        <div className="section-heading">
          <p className="eyebrow">Recursos</p>
          <h2>Mais que copiar pixels:<br />entender a experiência por trás da interface.</h2>
        </div>
        <div className="feature-grid">
          {features.map(({ icon: Icon, title, text }) => (
            <article className="feature-card" key={title}>
              <div className="feature-icon"><Icon size={20} /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="output-section">
        <div className="output-copy">
          <p className="eyebrow">Output</p>
          <h2>Uma recriação com cara de produto sério.</h2>
          <p>
            Não é um zip genérico. É uma base de projeto real, com componentes separados,
            tokens nomeados, assets organizados e a lógica visual da referência preservada.
          </p>
          <a className="primary-action" href="#studio">
            Experimentar agora <ArrowRight size={16} />
          </a>
        </div>
        <div className="output-grid">
          <OutputItem icon={Figma} accent="violet" title="Figma" text="Design editável para revisar a leitura visual antes de codar." />
          <OutputItem icon={Code2} accent="gold" title="React / Next.js" text="Componentes separados prontos para o seu projeto." />
          <OutputItem icon={Github} accent="cyan" title="Repositório" text="Base versionada pronta para baixar, versionar e continuar." />
          <OutputItem icon={MonitorSmartphone} accent="rose" title="Responsivo" text="Desktop e mobile mapeados no mesmo fluxo." />
        </div>
      </section>

      <section className="testimonials-section">
        <div className="section-heading centered">
          <p className="eyebrow">Depoimentos</p>
          <h2>Devs e agências que já enxergam interfaces com mais clareza.</h2>
        </div>
        <div className="testimonials-grid">
          {testimonials.map(({ quote, name, role, initials }) => (
            <article className="testimonial-card" key={name}>
              <div className="testimonial-stars">
                {[...Array(5)].map((_, i) => <Star key={i} size={13} fill="currentColor" />)}
              </div>
              <blockquote>"{quote}"</blockquote>
              <footer className="testimonial-footer">
                <div className="testimonial-avatar">{initials}</div>
                <div>
                  <strong>{name}</strong>
                  <small>{role}</small>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </section>

      <section className="pricing-section" id="pricing">
        <div className="section-heading centered">
          <p className="eyebrow">Preços</p>
          <h2>Simples. Transparente. Sem surpresas.</h2>
          <p className="section-sub">Comece grátis e escale conforme seu volume cresce.</p>
        </div>
        <div className="billing-toggle" role="group" aria-label="Ciclo de cobrança">
          <button
            className={billingCycle === 'monthly' ? 'active' : ''}
            onClick={() => setBillingCycle('monthly')}
          >
            Mensal
          </button>
          <button
            className={billingCycle === 'annual' ? 'active' : ''}
            onClick={() => setBillingCycle('annual')}
          >
            Anual <span className="discount-badge">−30%</span>
          </button>
        </div>
        <div className="pricing-grid">
          {pricingPlans.map((plan) => (
            <PricingCard
              key={plan.name}
              plan={plan}
              billingCycle={billingCycle}
              onSignup={() => user ? document.querySelector('#studio')?.scrollIntoView({ behavior: 'smooth' }) : googleLogin()}
            />
          ))}
        </div>
      </section>

      <section className="studio-section" id="studio">
        <div className="studio-header">
          <div>
            <p className="eyebrow">Studio</p>
          <h2>Ilumine uma referência agora.</h2>
          </div>
          <a className="secondary-action" href="#top"><Play size={16} /> Nova análise</a>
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
                onChange={(e) => setForm({ ...form, url: e.target.value })}
                required
              />
              <button className="primary-action" type="submit" disabled={loading}>
                {loading ? <Loader2 className="spin" size={17} /> : <Wand2 size={17} />}
                Iluminar
              </button>
            </div>
            <div className="controls-grid">
              <label>
                Profundidade
                <select value={form.depth} onChange={(e) => setForm({ ...form, depth: e.target.value })}>
                  <option>Landing page</option>
                  <option>Página + assets</option>
                  <option>Fluxo completo</option>
                </select>
              </label>
              <label>
                Framework
                <select value={form.framework} onChange={(e) => setForm({ ...form, framework: e.target.value })}>
                  <option>React + Tailwind</option>
                  <option>Next.js</option>
                  <option>HTML/CSS</option>
                </select>
              </label>
              <label>
                Clareza visual
                <input
                  type="range" min="1" max="5"
                  value={form.fidelity}
                  onChange={(e) => setForm({ ...form, fidelity: Number(e.target.value) })}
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
              <Metric label="Seções" value={metrics.sections} />
              <Metric label="Componentes" value={metrics.components} />
              <Metric label="Assets" value={metrics.assets} />
              <Metric label="Tempo" value={`${metrics.estimatedSeconds}s`} />
            </div>
            <button className="primary-action full" type="button" onClick={handleExport} disabled={!activeJob}>
              <Code2 size={16} /> {exportStatus || 'Exportar base'}
            </button>
          </aside>
        </div>

        <div className="project-row">
          {(Array.isArray(jobs) ? jobs : []).map((job) => (
            <button
              className={`project-card ${activeJob?.id === job.id ? 'selected' : ''}`}
              key={job.id}
              type="button"
              onClick={() => setActiveJob(job)}
            >
              <div className="project-thumb" aria-hidden="true" />
              <strong>{job.name}</strong>
              <small>{job.framework} · {job.analysis.components} componentes</small>
            </button>
          ))}
        </div>
      </section>

      <section className="section-block faq-section" id="faq">
        <div className="section-heading centered">
          <p className="eyebrow">FAQ</p>
          <h2>Perguntas frequentes.</h2>
        </div>
        <div className="faq-list">
          {faqs.map(({ q, a }) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="final-cta">
        <div className="final-cta-inner">
          <div className="final-cta-icon"><Sparkles size={28} /></div>
          <h2>Pronto para ver a estrutura por trás da referência?</h2>
          <p>Comece com 3 leituras grátis. Sem cartão de crédito. Cancele quando quiser.</p>
          <div className="final-cta-actions">
            <button
              className="primary-action large"
              type="button"
              onClick={() => user
                ? document.querySelector('#studio')?.scrollIntoView({ behavior: 'smooth' })
                : googleLogin()
              }
            >
              {user ? 'Abrir meu Studio' : 'Iluminar minha primeira referência'} <ArrowRight size={16} />
            </button>
            <a className="ghost-action" href="#workflow">Ver como funciona</a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <a className="brand" href="/">
              <span className="brand-mark">
                <img src="/logo-lumex29.png" alt="" aria-hidden="true" />
              </span>
              <span>
                <strong>LumeUX</strong>
                <small>Interface Intelligence</small>
              </span>
            </a>
            <p>A IA que ilumina o design e revela a estrutura da interface.</p>
          </div>
          <nav className="footer-links" aria-label="Links do rodapé">
            <div className="footer-col">
              <strong>Produto</strong>
              <a href="#workflow">Como funciona</a>
              <a href="#features">Recursos</a>
              <a href="#pricing">Preços</a>
              <a href="#studio">Studio</a>
            </div>
            <div className="footer-col">
              <strong>Suporte</strong>
              <a href="#faq">FAQ</a>
              <a href="mailto:oi@lumeux.com">Contato</a>
              <a href="#">Documentação</a>
              <a href="#">Roadmap</a>
            </div>
            <div className="footer-col">
              <strong>Legal</strong>
              <a href="#">Termos de uso</a>
              <a href="#">Privacidade</a>
              <a href="#">Cookies</a>
            </div>
          </nav>
        </div>
        <div className="footer-bottom">
          <small>© 2026 LumeUX. Todos os direitos reservados.</small>
          <small>Feito para devs e agências que transformam referência em experiência.</small>
        </div>
      </footer>
    </main>
  )
}

function ProductVisual({ activeJob, status, loading }) {
  return (
    <div className="product-visual" aria-label="Preview do produto">
      <div className="visual-toolbar">
        <span /><span /><span />
        <small>{activeJob?.url || 'https://uxpilot.ai/'}</small>
      </div>
      <div className="visual-body">
        <div className="visual-sidebar">
          <b>Lume map</b>
          <span /><span /><span />
        </div>
        <div className="visual-main">
          <div className="scan-card">
            <div>
              <small>{loading ? 'Illuminating' : 'Revealed'}</small>
              <strong>{activeJob?.hostname || 'uxpilot.ai'}</strong>
            </div>
            <span className={`status-dot ${loading ? 'busy' : ''}`} />
          </div>
          <div className="layout-preview">
            <div className="layout-hero" />
            <div className="layout-grid">
              <span /><span /><span />
            </div>
          </div>
          <div className="code-panel">
            <code>&lt;Hero source="reference" /&gt;</code>
            <code>&lt;Section tokens=&#123;lume&#125; /&gt;</code>
            <code>&lt;Export target="react" /&gt;</code>
          </div>
        </div>
      </div>
      <div className="floating-status">
        <Sparkles size={15} />
        {status}
      </div>
    </div>
  )
}

function OutputItem({ icon: Icon, accent, title, text }) {
  return (
    <article className={`output-item output-item--${accent}`}>
      <Icon size={20} />
      <strong>{title}</strong>
      <span>{text}</span>
    </article>
  )
}

function PricingCard({ plan, billingCycle, onSignup }) {
  const price = plan.price[billingCycle]
  return (
    <article className={`pricing-card${plan.highlight ? ' pricing-card--highlight' : ''}`}>
      {plan.badge && <div className="pricing-badge">{plan.badge}</div>}
      <header className="pricing-header">
        <h3>{plan.name}</h3>
        <p>{plan.description}</p>
      </header>
      <div className="pricing-price">
        {price === 0 ? (
          <span className="price-free">Grátis</span>
        ) : (
          <>
            <span className="price-currency">R$</span>
            <span className="price-value">{price}</span>
            <span className="price-period">/mês</span>
          </>
        )}
        {billingCycle === 'annual' && price > 0 && (
          <small className="price-note">cobrado anualmente</small>
        )}
      </div>
      <button
        className={plan.highlight ? 'primary-action full' : 'outline-action full'}
        onClick={onSignup}
        type="button"
      >
        {plan.cta}
      </button>
      <ul className="pricing-features">
        {plan.features.map((feature) => (
          <li key={feature}><Check size={14} />{feature}</li>
        ))}
      </ul>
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

function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  )
}
