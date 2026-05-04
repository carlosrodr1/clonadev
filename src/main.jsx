import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { GoogleOAuthProvider, useGoogleLogin } from '@react-oauth/google'
import { Analytics } from '@vercel/analytics/react'
import { AuthProvider, useAuth } from './context/AuthContext.jsx'
import { loginWithGoogle } from './lib/auth.js'
import App from './App.jsx'
import BlogPost from './BlogPost.jsx'
import './index.css'

const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || ''

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('Erro fatal no app:', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <main className="app-fallback">
          <img src="/logo-lumex29.png" alt="" />
          <h1>Não foi possível carregar o LumeUX</h1>
          <p>{this.state.error.message || 'Erro inesperado no frontend.'}</p>
        </main>
      )
    }

    return this.props.children
  }
}

function GoogleEnabledApp() {
  const { setUser } = useAuth()
  const login = useGoogleLogin({
    onSuccess: async ({ access_token }) => {
      try {
        const { user } = await loginWithGoogle(access_token)
        setUser(user)
      } catch (error) {
        console.error('Erro no login:', error.message)
      }
    },
    onError: () => console.error('Login cancelado ou falhou'),
    scope: 'openid email profile',
  })

  return <App onGoogleLogin={login} googleAuthReady />
}

const isBlogPath = typeof window !== 'undefined' && window.location.pathname.startsWith('/blog')

function Root() {
  if (isBlogPath) {
    return (
      <ErrorBoundary>
        <BlogPost />
      </ErrorBoundary>
    )
  }

  return (
    <ErrorBoundary>
      <AuthProvider>
        {clientId ? (
          <GoogleOAuthProvider clientId={clientId}>
            <GoogleEnabledApp />
          </GoogleOAuthProvider>
        ) : (
          <App googleAuthReady={false} />
        )}
      </AuthProvider>
    </ErrorBoundary>
  )
}

const rootElement = document.getElementById('root')
const app = (
  <React.StrictMode>
    <>
      <Root />
      <Analytics />
    </>
  </React.StrictMode>
)

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app)
} else {
  createRoot(rootElement).render(app)
}
