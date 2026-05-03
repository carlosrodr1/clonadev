import { verifyToken } from '../services/authService.js'

export function requireAuth(req, res, next) {
  const token = req.cookies?.token
  if (!token) return res.status(401).json({ error: 'Não autenticado' })

  try {
    req.user = verifyToken(token)
    next()
  } catch {
    res.clearCookie('token')
    res.status(401).json({ error: 'Sessão expirada' })
  }
}

export function optionalAuth(req, res, next) {
  const token = req.cookies?.token
  if (token) {
    try { req.user = verifyToken(token) } catch { /* ignora token inválido */ }
  }
  next()
}
