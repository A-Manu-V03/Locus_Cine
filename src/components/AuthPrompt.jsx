import AuthForm from './AuthForm'
import { useAuth } from '../context/AuthContext'

function AuthPrompt() {
  const { loginOpen, closeLogin } = useAuth()

  if (!loginOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-fundo/90 p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-prompt-title"
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto border border-dourado/50 bg-fundo p-6 sm:p-8"
      >
        <button
          type="button"
          onClick={closeLogin}
          aria-label="Fechar janela de autenticação"
          className="absolute right-4 top-4 min-h-11 min-w-11 text-xl text-dourado hover:text-texto"
        >
          ×
        </button>
        <h1 id="auth-prompt-title" className="sr-only">
          Entre para continuar
        </h1>
        <AuthForm />
      </section>
    </div>
  )
}

export default AuthPrompt
