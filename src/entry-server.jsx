import { renderToString } from 'react-dom/server'
import { AuthProvider } from './context/AuthContext.jsx'
import App from './App.jsx'

export function render() {
  return renderToString(
    <AuthProvider>
      <App googleAuthReady={false} />
    </AuthProvider>
  )
}
