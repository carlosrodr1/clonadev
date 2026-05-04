import { build } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath, pathToFileURL } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')
const distDir = resolve(root, 'dist')
const serverOutDir = resolve(distDir, 'server')

// extrai as tags de asset (css + js) do index.html já compilado pelo vite
function extractAssetTags(html) {
  const css = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]*>/g)].map(m => m[0]).join('\n    ')
  const js = [...html.matchAll(/<script[^>]+type="module"[^>]*><\/script>/g)].map(m => m[0]).join('\n    ')
  return { css, js }
}

function buildBlogHead({ css, js, pubDate }) {
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <meta name="application-name" content="LumeUX" />

    <!-- Primary SEO -->
    <title>Como Clonar um Site com IA sem DevTools (relato real) — LumeUX</title>
    <meta name="description" content="Passei 2 dias recriando interface no devtools até descobrir o LumeUX. A IA identifica estrutura, componentes e tokens — e exporta React ou Next.js em minutos. Relato real de dev freelancer." />
    <meta name="keywords" content="como clonar um site, clonar site com ia, recriar interface web, clone frontend ia, copiar layout site, clonar landing page, clone react ia, clonar site sem devtools, lumeux, como copiar um site" />
    <meta name="author" content="Rafael Torres" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="https://lumeux.pro/blog/como-clonar-um-site-com-ia" />

    <!-- Open Graph -->
    <meta property="og:type" content="article" />
    <meta property="og:url" content="https://lumeux.pro/blog/como-clonar-um-site-com-ia" />
    <meta property="og:title" content="Como Clonar um Site com IA sem DevTools (relato real)" />
    <meta property="og:description" content="Passei 2 dias recriando interface no devtools até descobrir o LumeUX. A IA identifica estrutura, componentes e tokens — e exporta React ou Next.js em minutos." />
    <meta property="og:image" content="https://lumeux.pro/og-image.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:site_name" content="LumeUX" />
    <meta property="article:published_time" content="${pubDate}" />
    <meta property="article:author" content="Rafael Torres" />
    <meta property="article:section" content="Dev & Freelance" />
    <meta property="article:tag" content="clonar site, ia, react, frontend, freela" />

    <!-- Twitter / X -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@lumeux" />
    <meta name="twitter:title" content="Como Clonar um Site com IA sem DevTools" />
    <meta name="twitter:description" content="Passei 2 dias recriando interface no devtools até descobrir isso. Relato real." />
    <meta name="twitter:image" content="https://lumeux.pro/og-image.png" />

    <!-- Favicon -->
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
    <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <meta name="theme-color" content="#0b0f16" />

    <!-- JSON-LD: Article (rich result no Google) -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "Como Clonar um Site com IA sem DevTools (relato real)",
      "description": "Passei 2 dias recriando interface no devtools até descobrir o LumeUX. A IA identifica estrutura, componentes e tokens — e exporta React ou Next.js em minutos.",
      "image": "https://lumeux.pro/og-image.png",
      "datePublished": "${pubDate}",
      "dateModified": "${pubDate}",
      "inLanguage": "pt-BR",
      "keywords": "clonar site com ia, clone frontend, recriar interface web, como copiar um site, lumeux",
      "author": {
        "@type": "Person",
        "name": "Rafael Torres",
        "description": "Dev freelancer especializado em frontend e landing pages"
      },
      "publisher": {
        "@type": "Organization",
        "name": "LumeUX",
        "url": "https://lumeux.pro",
        "logo": {
          "@type": "ImageObject",
          "url": "https://lumeux.pro/icon-192.png"
        }
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://lumeux.pro/blog/como-clonar-um-site-com-ia"
      },
      "articleSection": "Dev & Freelance",
      "wordCount": 620,
      "timeRequired": "PT4M"
    }
    </script>

    <!-- JSON-LD: BreadcrumbList -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "LumeUX",
          "item": "https://lumeux.pro"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": "https://lumeux.pro/blog"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Como Clonar um Site com IA sem DevTools",
          "item": "https://lumeux.pro/blog/como-clonar-um-site-com-ia"
        }
      ]
    }
    </script>

    ${css}
  </head>
  <body>
    <div id="root"><!--blog-html--></div>
    ${js}
  </body>
</html>`
}

async function prerender() {
  console.log('🔍 Compilando bundle SSR da landing...')

  await build({
    root,
    configFile: false,
    plugins: [react()],
    logLevel: 'error',
    build: {
      ssr: true,
      outDir: serverOutDir,
      emptyOutDir: true,
      rollupOptions: {
        input: resolve(root, 'src/entry-server.jsx'),
        output: { format: 'esm' },
      },
    },
  })

  console.log('⚛️  Renderizando landing...')
  const entryUrl = pathToFileURL(resolve(serverOutDir, 'entry-server.js')).href
  const { render } = await import(entryUrl)
  const appHtml = render()

  const template = readFileSync(resolve(distDir, 'index.html'), 'utf-8')
  const html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
  writeFileSync(resolve(distDir, 'index.html'), html)
  rmSync(serverOutDir, { recursive: true, force: true })

  console.log('✅ Landing pré-renderizada')

  // ── Blog ──────────────────────────────────────────────────────────────────

  console.log('📝 Compilando bundle SSR do blog...')

  await build({
    root,
    configFile: false,
    plugins: [react()],
    logLevel: 'error',
    build: {
      ssr: true,
      outDir: serverOutDir,
      emptyOutDir: true,
      rollupOptions: {
        input: resolve(root, 'src/entry-server-blog.jsx'),
        output: { format: 'esm' },
      },
    },
  })

  console.log('⚛️  Renderizando blog...')
  const blogEntryUrl = pathToFileURL(resolve(serverOutDir, 'entry-server-blog.js')).href

  // limpa cache de módulo para reimportar
  const { render: renderBlog } = await import(blogEntryUrl)
  const blogHtml = renderBlog()

  const distIndexHtml = readFileSync(resolve(distDir, 'index.html'), 'utf-8')
  const { css, js } = extractAssetTags(distIndexHtml)

  const pubDate = new Date().toISOString().split('T')[0]
  const blogPage = buildBlogHead({ css, js, pubDate }).replace('<!--blog-html-->', blogHtml)

  const blogDir = resolve(distDir, 'blog', 'como-clonar-um-site-com-ia')
  mkdirSync(blogDir, { recursive: true })
  writeFileSync(resolve(blogDir, 'index.html'), blogPage)

  // /blog também redireciona para o mesmo HTML
  const blogIndexDir = resolve(distDir, 'blog')
  writeFileSync(resolve(blogIndexDir, 'index.html'), blogPage)

  rmSync(serverOutDir, { recursive: true, force: true })

  console.log('✅ Blog pré-renderizado em dist/blog/como-clonar-um-site-com-ia/index.html')
  console.log('✅ Prerender completo — Google verá o HTML completo em todas as rotas')
}

prerender().catch((err) => {
  console.warn('⚠️  Prerender falhou, build continua sem SSR:', err.message)
  process.exit(0)
})
