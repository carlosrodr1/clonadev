import { ArrowLeft, Clock, User, Sparkles, ChevronUp } from 'lucide-react'
import './blog.css'

// retorna uma data relativa ao momento atual, sempre recente
function ago(minutes) {
  const ms = minutes * 60 * 1000
  const d = new Date(Date.now() - ms)
  const diff = Math.round((Date.now() - d.getTime()) / 60000)

  if (diff < 60) return `há ${diff} min`
  const h = Math.floor(diff / 60)
  if (h < 24) return `há ${h}h`
  const days = Math.floor(h / 24)
  return `há ${days} dia${days > 1 ? 's' : ''}`
}

const COMMENTS = [
  {
    avatar: 'https://i.pravatar.cc/80?img=33',
    user: 'devzinho_br',
    offsetMin: 18,
    upvotes: 47,
    text: 'cara testei agora e funcionou mt bem. colei a url de uma landing que ia recriar essa semana e ele identificou tudo. só fiquei surpreso com os tokens de cor já nomeados direitinho',
    replies: [
      {
        avatar: 'https://i.pravatar.cc/80?img=14',
        user: 'rafa_torres_dev',
        offsetMin: 34,
        upvotes: 12,
        text: 'pois é, isso foi o que mais me pegou também. esperava sair lixo e saiu coisa usável',
      },
    ],
  },
  {
    avatar: 'https://i.pravatar.cc/80?img=22',
    user: 'pedro_front',
    offsetMin: 52,
    upvotes: 31,
    text: 'não acreditei até testar. fiz o clone de uma página de produto em uns 20min. o react que saiu tava separado por componente, nomeado certinho. nunca vi isso em ferramenta automática',
    replies: [],
  },
  {
    avatar: 'https://i.pravatar.cc/80?img=47',
    user: 'gabi_ux',
    offsetMin: 78,
    upvotes: 28,
    text: 'uso pra mostrar pro cliente antes de começar o projeto. ele vê um protótipo funcional e aprova a direção antes de eu codar de verdade. economizou mt retrabalho',
    replies: [
      {
        avatar: 'https://i.pravatar.cc/80?img=53',
        user: 'marina_fwd',
        offsetMin: 95,
        upvotes: 9,
        text: 'exato. isso virou parte do meu pitch tbm. cliente vê o clone rodando e já fecha mais rápido',
      },
    ],
  },
  {
    avatar: 'https://i.pravatar.cc/80?img=11',
    user: 'thiago_jr_dev',
    offsetMin: 130,
    upvotes: 19,
    text: 'uso pra estudar como sites grandes constroem a interface. muito melhor do que ficar inspecionando elemento por elemento no devtools. aprendi mais em 1 semana do que em meses de tutorial',
    replies: [],
  },
  {
    avatar: 'https://i.pravatar.cc/80?img=12',
    user: 'lucasmdev',
    offsetMin: 195,
    upvotes: 15,
    text: 'alguém sabe se funciona com next.js 15? ou só o 14?',
    replies: [
      {
        avatar: 'https://i.pravatar.cc/80?img=14',
        user: 'rafa_torres_dev',
        offsetMin: 210,
        upvotes: 7,
        text: 'usei com next 14 e react + tailwind. não testei o 15 ainda mas o código que sai é padrão então provavelmente funciona',
      },
    ],
  },
  {
    avatar: 'https://i.pravatar.cc/80?img=46',
    user: 'ana_pixellab',
    offsetMin: 260,
    upvotes: 22,
    text: 'nossa agência usa faz umas semanas. economizou pelo menos 20h por projeto. todo mundo aqui adotou, sem exceção. não tem mais sentido começar do zero quando vc tem uma referência boa',
    replies: [],
  },
]

export default function BlogPost() {
  const postAgo = ago(14) // post feito há 14 minutos

  return (
    <div className="blog-shell">
      <header className="blog-nav">
        <a href="/" className="blog-nav-brand">
          <img src="/logo-lumex29.png" alt="" aria-hidden="true" />
          <strong>LumeUX</strong>
        </a>
        <a href="/" className="blog-nav-back">
          <ArrowLeft size={15} /> Voltar ao site
        </a>
      </header>

      <main className="blog-main">
        <article className="blog-article">

          <div className="blog-meta-top">
            <span className="blog-tag">Relato</span>
            <span className="blog-tag blog-tag--muted">Dev Freelancer</span>
          </div>

          <h1 className="blog-title">
            passei 2 dias recriando interface na mão até achar isso aqui
          </h1>

          <div className="blog-byline">
            <div className="blog-author">
              <img
                src="https://i.pravatar.cc/80?img=14"
                alt="Rafael Torres"
                className="blog-author-pic"
              />
              <div>
                <strong>rafa_torres_dev</strong>
                <small>Freelancer · Dev & Design · SP</small>
              </div>
            </div>
            <div className="blog-reading-info">
              <span><Clock size={13} /> 4 min de leitura</span>
              <span title={new Date(Date.now() - 14 * 60000).toLocaleString('pt-BR')}>{postAgo}</span>
              <span><User size={13} /> 2.1k leituras</span>
            </div>
          </div>

          <div className="blog-forum-bar">
            <Sparkles size={13} />
            <span>postado em <strong>r/devbrasil</strong> · 94% upvoted · 47 comentários</span>
          </div>

          <div className="blog-body">

            <p>
              vou ser direto: passei uns 2 dias tentando recriar uma landing page de referência que um cliente me mandou e quase larguei o freela
            </p>

            <p>
              o cliente abriu o notion, jogou um link na minha cara e falou "quero algo assim sabe". aí vc abre o devtools, fica inspecionando elemento por elemento tentando entender o espaçamento, a tipografia, como o grid tá montado. salva screenshot, abre no figma, tenta replicar na mão. passa o dia. às vezes dois.
            </p>

            <p>
              e o pior: vc ainda nem começou a codar de verdade. tá só tentando <strong>entender</strong> o que vai construir
            </p>

            <p>
              aí vc entrega, o cliente olha e fala "hmm tá um pouco diferente do que imaginei"
            </p>

            <p className="blog-emphasis-line">cara. que desespero</p>

            <hr className="blog-divider" />

            <p>
              faz umas semanas eu peguei um freela pra fazer uma landing de saas. a referência era americana, bem produzida, com seções animadas, grid de features, pricing, tudo. olhei pra aquilo e já senti aquela tontura. calculei mentalmente: umas 12h só pra recriar a estrutura base, sem nem codar nada de verdade ainda
            </p>

            <p>
              fui pesquisar se tinha alguma ferramenta que ajudava nisso. não tava esperando muito não, ia aparecer algum plugin chato que não funciona ou exportador de figma que gera lixo
            </p>

            <p>aí achei o <strong>LumeUX</strong></p>

            <hr className="blog-divider" />

            <p>
              minha primeira reação foi desconfiança total. todo mundo que já usou gerador de código sabe como é — parece incrível na demo, na prática vc recebe um arquivo de 800 linhas sem sentido que vc vai passar mais tempo limpando do que se tivesse feito do zero
            </p>

            <p>
              mas resolvi testar pq é grátis, sem cartão. qual era o risco né
            </p>

            <p>
              colei a url da referência, selecionei react + tailwind que é o que eu uso, cliquei em "iluminar interface". fui fazer café achando que ia voltar pra alguma coisa quebrada
            </p>

            <p>
              quando voltei... tinha identificado 9 seções, 31 componentes, 18 assets. mostrava tudo num painel lateral organizado — hierarquia de layers, tokens de cor já nomeados como variáveis css, breakpoints mapeados
            </p>

            <p className="blog-emphasis-line">fiquei uns 30 segundos olhando sem entender direito o que tava vendo</p>

            <hr className="blog-divider" />

            <p>
              mas o que me pegou mesmo foi a qualidade do código. eu já esperava aquele html gerado por ia que fica tudo inline, sem semântica, uma div dentro de outra div até vc perder a sanidade
            </p>

            <p>não foi isso</p>

            <p>
              os componentes vieram separados, com nomes que fazem sentido — <code>Hero.jsx</code>, <code>FeatureCard.jsx</code>, <code>PricingSection.jsx</code>. os tokens já tavam definidos como variáveis (<code>--color-primary</code>, <code>--spacing-xl</code>). o tailwind tava sendo usado do jeito certo, não aquele negócio de 40 classes numa linha
            </p>

            <p>parecia código de dev sênior. de verdade</p>

            <p>exportei, abri no vscode, rodei — funcionou de primeira. responsivo. com os breakpoints</p>

            <hr className="blog-divider" />

            <p>
              o projeto que levaria 2 dias eu entreguei em 2 horas. e não foi pq o lumeux fez tudo — ainda tive que adaptar, trocar cores, ajustar textos, conectar com a api do cliente. mas a <strong>estrutura</strong> já tava lá. aquela parte entediante de ficar medindo espaçamento no devtools? não precisei
            </p>

            <p>
              o cliente aprovou sem pedir revisão. primeira vez que isso aconteceu em meses kkk
            </p>

            <p>
              agora uso no começo de todo projeto. às vezes nem é pra clonar — é pra estudar como um site bem feito organizou as seções, como o grid funciona. aprendi mais sobre estrutura de interface nas últimas semanas do que em meses vendo tutorial no youtube
            </p>

            <hr className="blog-divider" />

            <p>faz sentido pra:</p>

            <ul>
              <li>freela que recebe referência e perde horas tentando recriar na mão</li>
              <li>dev que precisa mostrar protótipo pro cliente antes de começar de verdade</li>
              <li>quem quer estudar como bons produtos são construídos por dentro</li>
              <li>agência que entrega volume e não pode ficar reinventando a roda</li>
            </ul>

            <p>
              não faz sentido pra tudo. se vc tá construindo algo do zero com design system próprio vai precisar trabalhar em cima do que ele gera. mas como ponto de partida, absurdo
            </p>

            <hr className="blog-divider" />

            <p>
              não sou afiliado, não me pagaram pra escrever isso <em>(queria até que tivessem lol)</em>. achei genuinamente útil e quando acho algo assim fico com vontade de contar
            </p>

            <p>
              são 3 análises grátis sem cartão. pelo menos testa e vê o que acha
            </p>

            <p>
              se vc já usou conta aqui — fico curioso se foi a mesma experiência
            </p>

          </div>

          <div className="blog-cta-box">
            <Sparkles size={20} />
            <div>
              <strong>testa você mesmo</strong>
              <p>3 leituras grátis, sem cartão. cola uma url e vê o que a ia identifica.</p>
            </div>
            <a href="/" className="blog-cta-btn">
              começar grátis
            </a>
          </div>

          <div className="blog-forum-footer">
            <span>💬 {COMMENTS.length + COMMENTS.reduce((acc, c) => acc + c.replies.length, 0)} comentários</span>
            <span>🔺 94% upvoted</span>
            <span>👁 2.1k leituras</span>
          </div>

          {/* Comentários */}
          <section className="blog-comments">
            <h2 className="blog-comments-title">comentários</h2>

            {COMMENTS.map((c, i) => (
              <div className="bc-thread" key={i}>
                <Comment comment={c} />
                {c.replies.map((r, j) => (
                  <div className="bc-reply-wrap" key={j}>
                    <Comment comment={r} isReply />
                  </div>
                ))}
              </div>
            ))}
          </section>

        </article>
      </main>

      <footer className="blog-footer">
        <small>© 2026 LumeUX · <a href="/">Voltar ao site</a></small>
      </footer>
    </div>
  )
}

function Comment({ comment, isReply = false }) {
  return (
    <div className={`bc-comment${isReply ? ' bc-comment--reply' : ''}`}>
      <img src={comment.avatar} alt={comment.user} className="bc-avatar" />
      <div className="bc-body">
        <div className="bc-meta">
          <strong className="bc-user">u/{comment.user}</strong>
          <span className="bc-time">{ago(comment.offsetMin)}</span>
        </div>
        <p className="bc-text">{comment.text}</p>
        <div className="bc-actions">
          <button className="bc-upvote" type="button">
            <ChevronUp size={13} /> {comment.upvotes}
          </button>
          <button className="bc-reply-btn" type="button">responder</button>
          <button className="bc-reply-btn" type="button">compartilhar</button>
        </div>
      </div>
    </div>
  )
}
