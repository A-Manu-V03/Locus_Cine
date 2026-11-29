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
                className="inline-flex items-center justify-center rounded-[6px] border border-dourado bg-painel px-4 py-2.5 text-sm text-dourado transition-colors duration-200 hover:bg-dourado hover:text-fundo"
              >
                Meus ingressos
              </Link>

              <button
                type="button"
                onClick={logout}
               className="inline-flex items-center justify-center rounded-[6px] border border-dourado bg-painel px-4 py-2.5 text-sm text-dourado transition-colors duration-200 hover:bg-dourado hover:text-fundo"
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
                className="inline-flex items-center justify-center rounded-[6px] border border-dourado bg-painel px-4 py-2.5 text-sm text-dourado transition-colors duration-200 hover:bg-dourado hover:text-fundo"
              >
                Entrar
              </Link>

            </>
          )}

        </nav>
      </div>

      {/* Faixa ornamental inspirada no meandro grego */}
      <div
        aria-hidden="true"
        className="h-7 w-full overflow-hidden border-b border-dourado/20 text-dourado"
      >
        <svg
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="meandro-cabecalho"
              width="40"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 22H34V6H6V16H24V11H12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                opacity="0.8"
              />
              <path
                d="M0 2H40M0 26H40"
                stroke="currentColor"
                strokeWidth="0.5"
                opacity="0.35"
              />
            </pattern>
          </defs>

          <rect
            width="100%"
            height="100%"
            fill="url(#meandro-cabecalho)"
          />
        </svg>
      </div>

    </header>
  )
}

export default Header