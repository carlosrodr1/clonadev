import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  Check,
  ChevronDown,
  Code2,
  Copy,
  X,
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
import { useAuth } from './context/AuthContext.jsx'
import { logout } from './lib/auth.js'
import { createCloneJob, exportCloneJob, listCloneJobs } from './lib/api.js'

const defaultForm = {
  url: '',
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
    quote: 'cara, eu fiz o clone de uma landing que levaria um dia inteiro em uns 15 minutos. entregou react com tailwind certinho, até os breakpoints. não acreditei.',
    name: 'Lucas Mendes',
    role: 'Dev Freelancer · SP',
    avatar: 'https://i.pravatar.cc/80?img=12',
  },
  {
    quote: 'precisava recriar uma referência americana pro meu cliente. o lumeux fez em minutos e o código ficou melhor do que eu esperava. os componentes já vieram separadinhos.',
    name: 'Gabriela Souza',
    role: 'Designer UX · Belo Horizonte',
    avatar: 'https://i.pravatar.cc/80?img=47',
  },
  {
    quote: 'mostrei pro cliente o clone funcionando antes de começar o projeto. ele ficou tão animado que fechou na hora. virou parte do meu pitch de vendas.',
    name: 'Rafael Torres',
    role: 'Founder · Startly',
    avatar: 'https://i.pravatar.cc/80?img=14',
  },
  {
    quote: 'nossa agência economizou umas 20h por projeto. não tem mais sentido começar do zero quando você tem uma referência boa. o lumeux entrou no fluxo e não sai mais.',
    name: 'Ana Carvalho',
    role: 'Sócia · Pixel Lab Studio',
    avatar: 'https://i.pravatar.cc/80?img=46',
  },
  {
    quote: 'a qualidade do código me surpreendeu muito. tudo separado, nomeado direito, tokens organizados. parece código de dev sênior, não de ferramenta automática.',
    name: 'Pedro Alves',
    role: 'Dev Full Stack · Remoto',
    avatar: 'https://i.pravatar.cc/80?img=22',
  },
  {
    quote: 'usei pra clonar uma landing de saas gringo e adaptei pro cliente em 2 horas. ele achou que eu tinha uma equipe. é absurdo o quanto tempo economiza.',
    name: 'Marina Costa',
    role: 'Freelancer · Design & Dev',
    avatar: 'https://i.pravatar.cc/80?img=53',
  },
  {
    quote: 'não sou dev mas consegui adaptar o clone sem sofrimento. a estrutura é tão limpa que dá pra entender o que é cada parte. isso nunca tinha acontecido antes.',
    name: 'Carlos Eduardo',
    role: 'Empreendedor Digital · RJ',
    avatar: 'https://i.pravatar.cc/80?img=33',
  },
  {
    quote: 'integrei no meu fluxo com o figma e o tempo de entrega caiu pela metade. os tokens já vêm nomeados, as cores organizadas. economiza uns 3 dias de trabalho.',
    name: 'Juliana Lima',
    role: 'Product Designer · Floripa',
    avatar: 'https://i.pravatar.cc/80?img=43',
  },
  {
    quote: 'uso pra estudar como sites grandes constroem a interface. é muito melhor do que ficar inspecionando elemento por elemento no devtools. aprendi demais.',
    name: 'Thiago Nascimento',
    role: 'Dev Frontend Jr. · Recife',
    avatar: 'https://i.pravatar.cc/80?img=11',
  },
  {
    quote: 'a gente atende 3x mais clientes por mês desde que começou a usar. o tempo na fase de prototipação despencou. todo mundo aqui usa agora, sem exceção.',
    name: 'Beatriz Santos',
    role: 'Diretora · BM Agência Digital',
    avatar: 'https://i.pravatar.cc/80?img=49',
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

const studioSamples = [
  {
    id: 'sample-saas',
    name: 'Landing SaaS B2B',
    url: 'https://site-de-referencia.com/',
    hostname: 'site-de-referencia.com',
    framework: 'React + Tailwind',
    depth: 'Página + assets',
    fidelity: 4,
    status: 'completed',
    progress: 100,
    analysis: {
      sections: 9,
      components: 31,
      assets: 18,
      estimatedSeconds: 38,
      sourceType: 'url',
    },
  },
  {
    id: 'sample-dashboard',
    name: 'Dashboard Operacional',
    url: 'screenshot://dashboard-operacional.png',
    hostname: 'screenshot-enviado',
    framework: 'Next.js',
    depth: 'Fluxo completo',
    fidelity: 5,
    status: 'completed',
    progress: 100,
    analysis: {
      sections: 11,
      components: 44,
      assets: 26,
      estimatedSeconds: 54,
      sourceType: 'screenshot',
      screenshot: { name: 'dashboard-operacional.png', type: 'image/png', size: 884000 },
    },
  },
  {
    id: 'sample-commerce',
    name: 'Página de Produto',
    url: 'https://referencia-produto.com/',
    hostname: 'referencia-produto.com',
    framework: 'HTML/CSS',
    depth: 'Landing page',
    fidelity: 4,
    status: 'completed',
    progress: 100,
    analysis: {
      sections: 7,
      components: 24,
      assets: 12,
      estimatedSeconds: 31,
      sourceType: 'url',
    },
  },
]

const faqs = [
  {
    q: 'O LumeUX copia o backend do site?',
    a: 'Não. O LumeUX foca exclusivamente no frontend: layout, estrutura visual, componentes e tokens. Nenhuma lógica de servidor, banco de dados ou autenticação é copiada ou processada.',
  },
  {
    q: 'Isso não viola direitos autorais?',
    a: 'O LumeUX é uma ferramenta de referência e aprendizado. Assim como designers se inspiram em interfaces existentes, o código gerado é uma recriação a partir da leitura visual, não uma cópia do código-fonte original. O uso responsável da saída é de responsabilidade do usuário.',
  },
  {
    q: 'Qual é a qualidade do código exportado?',
    a: 'O código é gerado com componentes separados, design tokens nomeados e estrutura pronta para evoluir. Não é um zip genérico. é uma base de projeto real, com a hierarquia visual da referência preservada.',
  },
  {
    q: 'Quanto tempo leva para processar uma página?',
    a: 'A maioria das landing pages é processada em menos de 60 segundos. Páginas mais densas, com muitos componentes ou assets, podem levar até 2 minutos. O progresso aparece em tempo real no Studio.',
  },
  {
    q: 'Funciona com qualquer framework?',
    a: 'Exportamos para React + Tailwind, Next.js 14 e HTML/CSS puro. Suporte para Vue e Svelte está no roadmap público e deve chegar nos próximos meses.',
  },
  {
    q: 'Posso usar em sites que exigem login?',
    a: 'Nesta fase, trabalhamos com páginas públicas e screenshots enviados pelo usuário. Em breve adicionamos suporte a captura autenticada via extensão de navegador.',
  },
  {
    q: 'As recriações ficam salvas na plataforma?',
    a: 'Sim. Todos os projetos ficam disponíveis no Studio para revisitar, ajustar e reexportar a qualquer momento dentro do seu plano. O histórico completo fica acessível enquanto a conta estiver ativa.',
  },
  {
    q: 'Posso cancelar minha assinatura a qualquer momento?',
    a: 'Sim. Não há fidelidade nem multa por cancelamento. Você cancela diretamente no painel e continua com acesso pleno até o fim do período já pago.',
  },
  {
    q: 'O suporte é em português?',
    a: 'Sim, todo o suporte é feito em português. O plano Pro tem atendimento por email em até 24h úteis; o plano Agência tem suporte prioritário com resposta em até 4h.',
  },
]

export default function App({ onGoogleLogin, googleAuthReady = false }) {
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
  const [screenshotFile, setScreenshotFile] = useState(null)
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

  useEffect(() => {
    document.body.classList.add('js-ready')

    const glow = document.getElementById('cursor-glow')
    function onMouseMove(e) {
      if (glow) {
        glow.style.left = e.clientX + 'px'
        glow.style.top = e.clientY + 'px'
      }
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true })

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      }),
      { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
    )
    document.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el))

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      observer.disconnect()
    }
  }, [])

  function requestGoogleLogin() {
    if (!googleAuthReady || typeof onGoogleLogin !== 'function') {
      setStatus('Login Google não configurado neste ambiente')
      return
    }

    onGoogleLogin()
  }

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

  const visibleProjects = useMemo(() => {
    const safeJobs = Array.isArray(jobs) ? jobs : []
    return safeJobs.length ? safeJobs.slice(0, 3) : studioSamples
  }, [jobs])

  async function handleSubmit(event) {
    event.preventDefault()
    if (inputMode === 'screenshot' && !screenshotFile) {
      setStatus('Envie um screenshot para continuar')
      return
    }
    setLoading(true)
    setExportStatus('')
    setStatus('Lendo referência e revelando estrutura')

    try {
      const payload = inputMode === 'screenshot'
        ? { ...form, sourceType: 'screenshot', screenshot: screenshotFile }
        : { ...form, sourceType: 'url' }
      const { job } = await createCloneJob(payload)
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

  function handleScreenshotUpload(event) {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setScreenshotFile(null)
      setStatus('Envie uma imagem em PNG, JPG ou WebP')
      return
    }

    if (file.size > 4 * 1024 * 1024) {
      setScreenshotFile(null)
      setStatus('Imagem muito grande. Use ate 4 MB')
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      setScreenshotFile({
        name: file.name,
        type: file.type,
        size: file.size,
        dataUrl: reader.result,
      })
      setStatus('Screenshot pronto para leitura')
    }
    reader.onerror = () => {
      setScreenshotFile(null)
      setStatus('Nao foi possivel ler o screenshot')
    }
    reader.readAsDataURL(file)
  }

  function clearScreenshot(event) {
    event.preventDefault()
    event.stopPropagation()
    setScreenshotFile(null)
    setStatus('Envie um screenshot para continuar')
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
        <div className="ambient-beam ambient-beam-a" />
        <div className="ambient-beam ambient-beam-b" />
        <div className="ambient-lens ambient-lens-a">
          <span /><span /><span />
        </div>
        <div className="ambient-lens ambient-lens-b">
          <span /><span /><span />
        </div>
        <div className="ambient-node-map">
          <span /><span /><span /><span /><span /><span />
          <i /><i /><i />
        </div>
        <div className="ambient-scan-card">
          <span /><span /><span /><i />
        </div>
        <div className="ambient-cube">
          <div className="cube-face front" />
          <div className="cube-face back" />
          <div className="cube-face left" />
          <div className="cube-face right" />
          <div className="cube-face top" />
          <div className="cube-face bottom" />
        </div>
        <div className="ambient-sphere" />
      </div>
      <div className="cursor-glow" id="cursor-glow" />

      <header className="marketing-nav">
        <a className="brand" href="/">
          <span className="brand-mark">
            <img src="/logo-lumex29.png" alt="" aria-hidden="true" />
          </span>
          <span>
            <strong>LumeUX</strong>
            <small>Clareza para interfaces</small>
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
              <button className="nav-link" onClick={requestGoogleLogin}><GoogleIcon /> Entrar</button>
              <button className="nav-cta" onClick={requestGoogleLogin}>
                <GoogleIcon /> Começar grátis
              </button>
            </div>
          )
        )}
      </header>

      <section className="hero-section">
        <div className="hero-copy">
          <div className="hero-trust">
            <img className="hero-product-badge" src="/product3.svg" alt="Product Hunt: #3 Product of the Week" />
            <div className="hero-trust-social">
            <div className="trust-avatars">
              <img src="https://i.pravatar.cc/80?img=12" alt="Usuário LumeUX" />
              <img src="https://i.pravatar.cc/80?img=47" alt="Usuário LumeUX" />
              <img src="https://i.pravatar.cc/80?img=14" alt="Usuário LumeUX" />
              <img src="https://i.pravatar.cc/80?img=46" alt="Usuário LumeUX" />
              <img src="https://i.pravatar.cc/80?img=22" alt="Usuário LumeUX" />
            </div>
            <p><strong>+2.400 pessoas</strong> já confiam no LumeUX <span className="trust-sep">·</span> <span className="trust-stars">★★★★★</span> <span className="trust-rating">4.9</span></p>
            </div>
          </div>
          <h1>Clone qualquer site com IA.<br />Exporte React, Next.js ou HTML.</h1>
          <p className="hero-text">
            A forma mais rápida de clonar qualquer site e exportar o código editável.
            Cole a URL, o LumeUX analisa a estrutura visual e gera o frontend em React, Next.js ou HTML/CSS.
          </p>
          <div className="hero-symbol-row" aria-label="Princípios do LumeUX">
            <span><Sparkles size={14} /> Luz</span>
            <span><ScanLine size={14} /> Leitura</span>
            <span><Layers3 size={14} /> Estrutura</span>
          </div>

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
            {inputMode === 'url' ? (
              <div className="hero-input-row">
                <input
                  type="url"
                  value={form.url}
                  placeholder="https://interface-de-referencia.com"
                  onChange={(e) => setForm({ ...form, url: e.target.value })}
                  required
                />
                <button className="primary-action" type="submit" disabled={loading}>
                  {loading ? <Loader2 className="spin" size={17} /> : <Wand2 size={17} />}
                  Iluminar interface
                </button>
              </div>
            ) : (
              <div className="hero-upload-row">
                <label className={`screenshot-dropzone${screenshotFile ? ' has-file' : ''}`}>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleScreenshotUpload}
                  />
                  <Upload size={18} />
                  <span>
                    <strong>{screenshotFile?.name || 'Enviar screenshot'}</strong>
                    <small>{screenshotFile ? `${Math.round(screenshotFile.size / 1024)} KB prontos` : 'PNG, JPG ou WebP ate 4 MB'}</small>
                  </span>
                  {screenshotFile && (
                    <button className="screenshot-clear" type="button" onClick={clearScreenshot} aria-label="Remover screenshot">
                      <X size={14} />
                    </button>
                  )}
                </label>
                <button className="primary-action" type="submit" disabled={loading || !screenshotFile}>
                  {loading ? <Loader2 className="spin" size={17} /> : <Wand2 size={17} />}
                  Iluminar screenshot
                </button>
              </div>
            )}
            <div className="hero-notes">
              <span><Check size={13} /> 3 leituras grátis</span>
              <span><Check size={13} /> Sem cartão de crédito</span>
              <span><Check size={13} /> Estrutura visual revelada</span>
            </div>
          </form>

            {!user && (
            <button className="google-login-btn" onClick={requestGoogleLogin}>
              <GoogleIcon />
              Entrar com Google, grátis
            </button>
          )}

        </div>

        <ProductVisual activeJob={activeJob} status={status} loading={loading} />
      </section>

      <section className="logo-strip" aria-label="Recria interfaces para">
        <p className="logo-strip-label animate-on-scroll">Recria interfaces para</p>
        <div className="logo-strip-items">
          {['React', 'Next.js 14', 'Tailwind CSS', 'HTML / CSS', 'Figma', 'GitHub'].map((name, i) => (
            <span key={name} className="animate-on-scroll" style={{ '--anim-delay': `${i * 0.07}s` }}>{name}</span>
          ))}
        </div>
      </section>

      <section className="section-block" id="workflow">
        <div className="section-heading centered animate-on-scroll">
          <p className="eyebrow">Como funciona</p>
          <h2>Da referência à interface editável em 3 passos.</h2>
          <p className="section-sub">Clareza visual sem configuração, plugins ou ruído.</p>
        </div>
        <div className="workflow-grid">
          {workflow.map(({ number, title, text }, i) => (
            <article className="workflow-card animate-on-scroll" key={number} style={{ '--anim-delay': `${i * 0.13}s` }}>
              <span className="workflow-number">{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block" id="features">
        <div className="section-heading animate-on-scroll">
          <p className="eyebrow">Recursos</p>
          <h2>Mais que copiar pixels:<br />entender a experiência por trás da interface.</h2>
        </div>
        <div className="feature-grid">
          {features.map(({ icon: Icon, title, text }, i) => (
            <article className="feature-card animate-on-scroll" key={title} style={{ '--anim-delay': `${i * 0.1}s` }}>
              <div className="feature-icon"><Icon size={20} /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="output-section">
        <div className="output-copy animate-on-scroll anim-left">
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
          <OutputItem icon={Figma} accent="violet" title="Figma" text="Design editável para revisar a leitura visual antes de codar." delay={0} />
          <OutputItem icon={Code2} accent="gold" title="React / Next.js" text="Componentes separados prontos para o seu projeto." delay={0.1} />
          <OutputItem icon={Github} accent="cyan" title="Repositório" text="Base versionada pronta para baixar, versionar e continuar." delay={0.2} />
          <OutputItem icon={MonitorSmartphone} accent="rose" title="Responsivo" text="Desktop e mobile mapeados no mesmo fluxo." delay={0.3} />
        </div>
      </section>

      <section className="testimonials-section">
        <div className="section-heading centered animate-on-scroll">
          <p className="eyebrow">Depoimentos</p>
          <h2>Quem já usa, não volta atrás.</h2>
        </div>
        <div className="testimonials-marquee">
          {[testimonials.slice(0, 5), testimonials.slice(5)].map((row, rowIdx) => (
            <div key={rowIdx} className={`marquee-row ${rowIdx === 0 ? 'marquee-left' : 'marquee-right'}`}>
              {[...row, ...row].map(({ quote, name, role, avatar }, i) => (
                <article className="testimonial-card" key={`${rowIdx}-${i}`}>
                  <div className="testimonial-stars">
                    {[...Array(5)].map((_, j) => <Star key={j} size={13} fill="currentColor" />)}
                  </div>
                  <blockquote>"{quote}"</blockquote>
                  <footer className="testimonial-footer">
                    <img className="testimonial-avatar" src={avatar} alt={name} />
                    <div>
                      <strong>{name}</strong>
                      <small>{role}</small>
                    </div>
                  </footer>
                </article>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="pricing-section" id="pricing">
        <div className="section-heading centered animate-on-scroll">
          <p className="eyebrow">Preços</p>
          <h2>Simples. Transparente. Sem surpresas.</h2>
          <p className="section-sub">Comece grátis e escale conforme seu volume cresce.</p>
        </div>
        <div className="billing-toggle animate-on-scroll" style={{ '--anim-delay': '0.1s' }} role="group" aria-label="Ciclo de cobrança">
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
          {pricingPlans.map((plan, i) => (
            <PricingCard
              key={plan.name}
              plan={plan}
              billingCycle={billingCycle}
              isLoggedIn={!!user}
              delay={i * 0.13}
              onSignup={() => user ? document.querySelector('#studio')?.scrollIntoView({ behavior: 'smooth' }) : requestGoogleLogin()}
            />
          ))}
        </div>
      </section>

      <section className="studio-section" id="studio">
        <div className="studio-header animate-on-scroll">
          <div>
            <p className="eyebrow">Studio</p>
          <h2>Ilumine uma referência agora.</h2>
          <p className="studio-subtitle">Escolha a fonte, calibre a leitura visual e acompanhe o que a IA identificou antes de exportar a base.</p>
          </div>
          <a className="secondary-action" href="#top"><Play size={16} /> Nova análise</a>
        </div>

        <div className="studio-grid">
          <form className="clone-form animate-on-scroll" style={{ '--anim-delay': '0.1s' }} onSubmit={handleSubmit}>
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

          <aside className="inspector animate-on-scroll anim-right" style={{ '--anim-delay': '0.2s' }}>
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

        <div className="studio-projects-head animate-on-scroll" style={{ '--anim-delay': '0.12s' }}>
          <div>
            <span className="eyebrow">Leituras recentes</span>
            <strong>{Array.isArray(jobs) && jobs.length ? 'Projetos processados' : 'Exemplos do fluxo'}</strong>
          </div>
          <small>{visibleProjects.length} referências prontas para inspecionar</small>
        </div>

        <div className="studio-history-note animate-on-scroll" style={{ '--anim-delay': '0.13s' }}>
          <Layers3 size={15} />
          <span>As referências que você iluminar ficam organizadas neste histórico para revisar métricas, retomar ajustes e exportar a base quando precisar.</span>
        </div>

        <div className="project-row animate-on-scroll" style={{ '--anim-delay': '0.15s' }}>
          {visibleProjects.map((job, i) => (
            <button
              className={`project-card ${activeJob?.id === job.id ? 'selected' : ''}`}
              key={job.id}
              type="button"
              onClick={() => setActiveJob(job)}
            >
              <div className={`project-thumb project-thumb-${i + 1}`} aria-hidden="true">
                <span className="project-browser-bar" />
                <span className="project-hero-line" />
                <span className="project-hero-line short" />
                <span className="project-side-panel" />
                <span className="project-card-strip" />
              </div>
              <div className="project-card-topline">
                <span>{job.analysis?.sourceType === 'screenshot' ? 'Screenshot' : 'URL pública'}</span>
                <i>{job.progress || 100}%</i>
              </div>
              <strong>{job.name}</strong>
              <small>{job.hostname}</small>
              <div className="project-meta">
                <span>{job.framework}</span>
                <span>{job.depth}</span>
              </div>
              <div className="project-stats">
                <span><b>{job.analysis?.sections || 0}</b> seções</span>
                <span><b>{job.analysis?.components || 0}</b> comps</span>
                <span><b>{job.analysis?.assets || 0}</b> assets</span>
              </div>
              <small>{job.framework} · {job.analysis.components} componentes</small>
            </button>
          ))}
        </div>
      </section>

      <section className="section-block faq-section" id="faq">
        <div className="section-heading centered animate-on-scroll">
          <p className="eyebrow">FAQ</p>
          <h2>Perguntas frequentes.</h2>
          <p className="section-sub">Tudo que você precisa saber antes de começar.</p>
        </div>
        <div className="faq-grid">
          {faqs.map(({ q, a }, i) => (
            <FaqItem key={q} q={q} a={a} index={i} />
          ))}
        </div>
        <div className="faq-footer animate-on-scroll" style={{ '--anim-delay': '0.2s' }}>
          <p>Ainda tem dúvidas?</p>
          <a href="mailto:suporte@lumeux.ai" className="outline-action">Falar com o suporte</a>
        </div>
      </section>

      <section className="final-cta">
        <div className="final-cta-inner animate-on-scroll anim-scale">
          <div className="final-cta-icon"><Sparkles size={28} /></div>
          <h2>Pronto para ver a estrutura por trás da referência?</h2>
          <p>Comece com 3 leituras grátis. Sem cartão de crédito. Cancele quando quiser.</p>
          <div className="final-cta-actions">
            <button
              className="primary-action large"
              type="button"
              onClick={() => user
                ? document.querySelector('#studio')?.scrollIntoView({ behavior: 'smooth' })
                : requestGoogleLogin()
              }
            >
              {user ? null : <GoogleIcon />}
              {user ? 'Abrir meu Studio' : 'Iluminar minha primeira referência'}
              <ArrowRight size={16} />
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
              <a href="#">Contato</a>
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
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    function onMove(e) {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      el.style.transform = `perspective(1100px) rotateY(${x * 11}deg) rotateX(${-y * 8}deg) scale(1.025)`
    }
    function onLeave() {
      el.style.transform = 'perspective(1100px) rotateY(0deg) rotateX(0deg) scale(1)'
    }
    el.addEventListener('mousemove', onMove, { passive: true })
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div ref={ref} className="product-visual" aria-label="Preview do produto">

      {/* Tab bar */}
      <div className="visual-tabbar">
        <div className="vtab vtab--active">
          <span className="vtab-pip" />
          <span>{activeJob?.hostname || 'site-de-referencia.com'}</span>
          <span className="vtab-x" aria-hidden="true">×</span>
        </div>
        <div className="vtab vtab--ghost">+ Análise</div>
      </div>

      {/* Browser toolbar */}
      <div className="visual-toolbar">
        <div className="vt-traffic"><span /><span /><span /></div>
        <button className="vt-arrow" aria-hidden="true">‹</button>
        <button className="vt-arrow" aria-hidden="true">›</button>
        <div className="vt-urlbar">
          <span className="vt-lock" aria-hidden="true">
            <svg width="9" height="11" viewBox="0 0 9 11" fill="none">
              <rect x="1" y="4.5" width="7" height="6" rx="1.2" fill="currentColor" opacity=".5" />
              <path d="M2.5 4.5V3a2 2 0 0 1 4 0v1.5" stroke="currentColor" strokeWidth="1.3" opacity=".5" />
            </svg>
          </span>
          <small>{activeJob?.url || 'https://site-de-referencia.com/'}</small>
        </div>
        <div className={`vt-ai-badge${loading ? ' busy' : ''}`}>
          <Sparkles size={10} />
          <span>{loading ? 'Scanning…' : 'AI Ready'}</span>
        </div>
      </div>

      {/* Body */}
      <div className="visual-body">

        {/* Sidebar */}
        <div className="visual-sidebar">
          <div className="vsb-block">
            <div className="vsb-label"><Layers3 size={11} /> Layers</div>
            <div className="layer-tree">
              <div className="lr lr--page">
                <span className="lr-icon ic-page" />
                <span className="lr-name">Page root</span>
              </div>
              <div className="lr lr--section lr--active">
                <span className="lr-icon ic-section" />
                <span className="lr-name">Hero</span>
                <span className="lr-badge">3</span>
              </div>
              <div className="lr lr--comp lr--i2">
                <span className="lr-icon ic-comp" />
                <span className="lr-name">Heading</span>
              </div>
              <div className="lr lr--comp lr--i2">
                <span className="lr-icon ic-comp" />
                <span className="lr-name">CTA group</span>
              </div>
              <div className="lr lr--section">
                <span className="lr-icon ic-section" />
                <span className="lr-name">Features</span>
                <span className="lr-badge">4</span>
              </div>
              <div className="lr lr--comp lr--i2">
                <span className="lr-icon ic-comp" />
                <span className="lr-name">Card ×4</span>
              </div>
              <div className="lr lr--section">
                <span className="lr-icon ic-section" />
                <span className="lr-name">Pricing</span>
                <span className="lr-badge">3</span>
              </div>
              <div className="lr lr--section">
                <span className="lr-icon ic-section" />
                <span className="lr-name">CTA Final</span>
              </div>
            </div>
          </div>

          <div className="vsb-sep" />

          <div className="vsb-block">
            <div className="vsb-label">Tokens <span className="vsb-count">16</span></div>
            <div className="swatch-row">
              <span className="sw sw-gold" title="--color-gold" />
              <span className="sw sw-cyan" title="--color-cyan" />
              <span className="sw sw-purple" title="--color-purple" />
              <span className="sw sw-rose" title="--color-rose" />
              <span className="sw sw-ink" title="--bg" />
              <span className="sw-more">+11</span>
            </div>
          </div>
        </div>

        {/* Main */}
        <div className="visual-main">

          {/* Preview canvas */}
          <div className="preview-canvas">
            <div className="sim-page">
              <div className="sim-navbar">
                <span className="sim-logo-dot" />
                <div className="sim-nav-links"><span /><span /><span /><span /></div>
                <span className="sim-btn-sm" />
              </div>
              <div className="sim-hero-row">
                <div className="sim-hero-copy">
                  <span className="sim-eyebrow" />
                  <span className="sim-h1" />
                  <span className="sim-h1 w65" />
                  <span className="sim-p" />
                  <span className="sim-p w50" />
                  <div className="sim-ctas">
                    <span className="sim-btn-primary" />
                    <span className="sim-btn-ghost" />
                  </div>
                </div>
                <div className="sim-hero-art">
                  <span className="sim-art-card" />
                  <span className="sim-art-badge" />
                </div>
                <div className="ann-overlay">
                  <span className="ann-c tl" /><span className="ann-c tr" />
                  <span className="ann-c bl" /><span className="ann-c br" />
                  <span className="ann-tag">Hero</span>
                </div>
              </div>
              <div className="sim-feats">
                <span className="sim-feat" />
                <span className="sim-feat sim-feat--hi" />
                <span className="sim-feat" />
              </div>
            </div>
            <div className="scan-sweep" />
            <div className="det-marker" style={{ top: '8%', left: '5%' }}>Navbar</div>
            <div className="det-marker" style={{ top: '56%', right: '4%' }}>Visual</div>
          </div>

          {/* Bottom panels */}
          <div className="bottom-panels">
            <div className="code-panel">
              <div className="cp-header">
                <div className="cp-dots"><span /><span /><span /></div>
                <span className="cp-file">Hero.jsx</span>
                <span className="cp-lang">TSX</span>
              </div>
              <div className="cp-body">
                <code><span className="t-ln">1</span><span className="t-kw">export function </span><span className="t-fn">Hero</span>() {'{'}</code>
                <code><span className="t-ln">2</span>  <span className="t-kw">return </span>&lt;<span className="t-tag">section</span> <span className="t-attr">className</span>=<span className="t-str">"hero"</span>&gt;</code>
                <code><span className="t-ln">3</span>    &lt;<span className="t-tag">Heading</span> <span className="t-attr">tokens</span>={'{'}<span className="t-fn">lume</span>{'}'} /&gt;</code>
                <code><span className="t-ln">4</span>    &lt;<span className="t-tag">HeroCTA</span> <span className="t-attr">source</span>=<span className="t-str">"ref"</span> /&gt;</code>
                <code><span className="t-ln">5</span>  &lt;/<span className="t-tag">section</span>&gt;</code>
                <code><span className="t-ln">6</span>{'}'}</code>
              </div>
            </div>
            <div className="tp-panel">
              <div className="tp-hdr">Design Tokens</div>
              <div className="tp-row">
                <span className="tp-sw" style={{ background: '#D8B56D' }} />
                <span className="tp-name">--color-gold</span>
                <span className="tp-val">#D8B56D</span>
              </div>
              <div className="tp-row">
                <span className="tp-sw" style={{ background: '#77D7D2' }} />
                <span className="tp-name">--color-cyan</span>
                <span className="tp-val">#77D7D2</span>
              </div>
              <div className="tp-row">
                <span className="tp-sw" style={{ background: '#8F7CFF' }} />
                <span className="tp-name">--color-purple</span>
                <span className="tp-val">#8F7CFF</span>
              </div>
              <div className="tp-row tp-row--dim">
                <span className="tp-sw tp-sw--space">↔</span>
                <span className="tp-name">--spacing-xl</span>
                <span className="tp-val">48px</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Floating metric */}
      <div className="vfloat-badge">
        <Code2 size={11} />
        <span>26 componentes · 14 assets</span>
      </div>

      <div className="floating-status">
        <Sparkles size={15} />
        {status}
      </div>
    </div>
  )
}

function OutputItem({ icon: Icon, accent, title, text, delay = 0 }) {
  return (
    <article className={`output-item output-item--${accent} animate-on-scroll anim-right`} style={{ '--anim-delay': `${delay}s` }}>
      <Icon size={20} />
      <strong>{title}</strong>
      <span>{text}</span>
    </article>
  )
}

function PricingCard({ plan, billingCycle, onSignup, isLoggedIn, delay = 0 }) {
  const price = plan.price[billingCycle]
  return (
    <article className={`pricing-card animate-on-scroll${plan.highlight ? ' pricing-card--highlight' : ''}`} style={{ '--anim-delay': `${delay}s` }}>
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
        {!isLoggedIn && <GoogleIcon />}{plan.cta}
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

function FaqItem({ q, a, index }) {
  const [open, setOpen] = useState(false)
  return (
    <article
      className={`faq-item${open ? ' faq-item--open' : ''}`}
    >
      <button
        className="faq-question"
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="faq-num">{String(index + 1).padStart(2, '0')}</span>
        <span className="faq-question-text">{q}</span>
        <ChevronDown className="faq-chevron" size={18} />
      </button>
      <div className="faq-answer" aria-hidden={!open}>
        <div className="faq-answer-inner">
          <p>{a}</p>
        </div>
      </div>
    </article>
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
