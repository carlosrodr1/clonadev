import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import cookieParser from 'cookie-parser'
import { rateLimit } from 'express-rate-limit'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { existsSync } from 'node:fs'
import clonesRouter from './routes/clones.js'
import authRouter from './routes/auth.js'
import { env } from './config/env.js'
import { requestLogger } from './middleware/requestLogger.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const app = express()

app.set('trust proxy', 1)
app.use(helmet({ contentSecurityPolicy: false }))
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || env.allowedOrigins.includes(origin)) return callback(null, true)
    return callback(new Error('CORS bloqueado'))
  },
  credentials: true,
}))
app.use(express.json({ limit: '10mb' }))
app.use(cookieParser())
app.use(requestLogger)

const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Muitas requisicoes. Aguarde um momento.' },
})

app.get('/api/health', (_, res) => res.json({ ok: true, app: 'clonepilot' }))
app.use('/api/auth', authRouter)
app.use('/api/clones', apiLimiter, clonesRouter)

const distPath = path.resolve(__dirname, '..', 'dist')
app.use(express.static(distPath))
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next()

  // rotas de blog servem o HTML pré-renderizado específico do blog
  if (req.path.startsWith('/blog')) {
    const blogSlug = resolve(distPath, 'blog', 'como-clonar-um-site-com-ia', 'index.html')
    const blogIndex = resolve(distPath, 'blog', 'index.html')
    const target = req.path === '/blog' || req.path === '/blog/'
      ? (existsSync(blogIndex) ? blogIndex : blogSlug)
      : (existsSync(blogSlug) ? blogSlug : blogIndex)

    if (existsSync(target)) return res.sendFile(target)
  }

  return res.sendFile(path.join(distPath, 'index.html'))
})

export default app
