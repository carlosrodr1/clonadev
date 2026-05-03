import jwt from 'jsonwebtoken'
import supabase from '../lib/supabase.js'

const JWT_SECRET = process.env.JWT_SECRET || (
  process.env.NODE_ENV === 'production'
    ? (() => { throw new Error('JWT_SECRET não definido em produção') })()
    : 'dev-secret-troque-em-producao'
)

export async function verifyGoogleAccessToken(accessToken) {
  const [tokenInfoRes, userInfoRes] = await Promise.all([
    fetch(`https://oauth2.googleapis.com/tokeninfo?access_token=${accessToken}`),
    fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${accessToken}` },
    }),
  ])

  const [tokenInfo, userInfo] = await Promise.all([
    tokenInfoRes.json(),
    userInfoRes.json(),
  ])

  if (tokenInfo.error) throw new Error('Token Google inválido')

  const clientId = process.env.GOOGLE_CLIENT_ID
  if (clientId && tokenInfo.azp !== clientId && tokenInfo.aud !== clientId) {
    throw new Error('Token não autorizado para esta aplicação')
  }

  return {
    googleId: userInfo.sub,
    email: userInfo.email,
    name: userInfo.name,
    picture: userInfo.picture,
  }
}

export async function findOrCreateUser(googleUser) {
  const { data, error } = await supabase
    .from('users')
    .upsert(
      {
        google_id: googleUser.googleId,
        email: googleUser.email,
        name: googleUser.name,
        picture: googleUser.picture,
      },
      { onConflict: 'google_id' },
    )
    .select()
    .single()

  if (error) throw new Error(`Erro ao salvar usuário: ${error.message}`)
  return data
}

export function signToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, name: user.name, picture: user.picture },
    JWT_SECRET,
    { expiresIn: '7d' },
  )
}

export function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET)
}
