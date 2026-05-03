import { Router } from 'express'
import { verifyGoogleAccessToken, findOrCreateUser, signToken } from '../services/authService.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: '/',
}

router.post('/google', async (req, res) => {
  try {
    const { access_token } = req.body
    if (!access_token) return res.status(400).json({ error: 'access_token obrigatório' })

    const googleUser = await verifyGoogleAccessToken(access_token)
    const user = await findOrCreateUser(googleUser)
    const token = signToken(user)

    res.cookie('token', token, COOKIE_OPTIONS)
    res.json({ user: { id: user.id, name: user.name, email: user.email, picture: user.picture } })
  } catch (error) {
    res.status(401).json({ error: error.message || 'Falha na autenticação' })
  }
})

router.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user })
})

router.post('/logout', (req, res) => {
  res.clearCookie('token', { path: '/' })
  res.json({ ok: true })
})

export default router
