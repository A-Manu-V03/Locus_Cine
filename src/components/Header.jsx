import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Header() {
  const { user, isGuest, logout } = useAuth()

  return (
    <header className="border-b border-dourado/30 bg-fundo">

      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 md:gap-6 md:py-6 lg:px-10">

        {/* Identidade visual responsiva */}
        <Link
          to="/"
          className="shrink-0 font-titulo text-base tracking-widest sm:text-xl lg:text-2xl"
        >
          <span className="mr-1 text-dourado md:mr-2">
            ✦
          </span>

          LOCUS CINE
        </Link>

        {/* Navegação principal */}
        <nav
          aria-label="Navegação principal"
          className="flex items-center gap-3 text-xs sm:text-sm md:gap-6"
        >

          {/* Oculto em celulares para economizar espaço.
              A logo continua permitindo retornar ao catálogo. */}
          <Link
            to="/"
            className="hidden text-turquesa transition-colors hover:text-texto sm:inline"
          >
            Em cartaz
          </Link>

          <div className="hidden h-5 w-px bg-dourado/40 sm:block" />

          {/* Opções para usuário autenticado */}
          {user ? (
            <>

              <span
                title={user.email}
                className="hidden max-w-48 truncate text-suave md:inline"
              >
                {user.email}
              </span>

              <Link
                to="/meus-ingressos"
                className="flex min-h-11 items-center px-2 text-turquesa transition-colors hover:text-texto"
              >
                Meus ingressos
              </Link>

              <button
                type="button"
                onClick={logout}
                className="min-h-11 cursor-pointer px-2 text-dourado transition-colors hover:text-texto"
              >
                Sair
              </button>

            </>
          ) : (
            <>

              {/* Identificação do visitante */}
              {isGuest && (
                <span className="hidden text-suave sm:inline">
                  Visitante
                </span>
              )}

              <Link
                to="/login"
                className="flex min-h-11 items-center border border-dourado px-3 py-2 text-dourado transition-colors hover:bg-dourado hover:text-fundo md:px-5"
              >
                Entrar
              </Link>

            </>
          )}

        </nav>
      </div>
    </header>
  )
}

export default Header