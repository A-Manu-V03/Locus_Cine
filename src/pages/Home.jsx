import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import Header from '../components/Header'
import MovieCard from '../components/MovieCard'
import { useAuth } from '../context/AuthContext'
import { movies } from '../data/movies'

function Home() {
  const navigate = useNavigate()
  const { requireLogin } = useAuth()
  const [busca, setBusca] = useState('')
  const [generoSelecionado, setGeneroSelecionado] = useState('Todos')

  const generos = useMemo(
    () => ['Todos', ...new Set(movies.map((movie) => movie.genre))],
    [],
  )

  const filmesFiltrados = movies.filter((movie) => {
    const correspondeBusca = movie.title
      .toLocaleLowerCase('pt-BR')
      .includes(busca.trim().toLocaleLowerCase('pt-BR'))
    const correspondeGenero =
      generoSelecionado === 'Todos' || movie.genre === generoSelecionado

    return correspondeBusca && correspondeGenero
  })

  function escolherSessao(movie, time) {
    requireLogin(() => navigate(`/comprar/${movie.id}/${time}`))
  }

  return (
    <div className="min-h-screen bg-fundo">
      <Header />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <section className="relative border-b border-dourado/30 py-10 sm:py-16 lg:py-24">
          <div className="mb-4 flex items-center gap-3 md:mb-6 md:gap-4">
            <span className="h-px w-6 shrink-0 bg-dourado md:w-12" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-dourado md:text-xs md:tracking-[0.3em]">
              A experiência cinematográfica
            </span>
          </div>

          <h1 className="max-w-3xl font-titulo text-2xl leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Grandes histórias.
            <span className="mt-2 block text-turquesa">
              Grandes experiências.
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-suave md:mt-6 md:text-base">
            Descubra os filmes em cartaz, escolha sua sessão e reserve seu
            lugar para viver o cinema.
          </p>
        </section>

        <section className="py-8 md:py-12" aria-labelledby="catalog-title">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between md:mb-10">
            <div>
              <p className="mb-2 text-[10px] uppercase tracking-widest text-dourado md:text-xs">
                Programação
              </p>
              <h2
                id="catalog-title"
                className="font-titulo text-2xl md:text-3xl lg:text-4xl"
              >
                Em cartaz
              </h2>
            </div>

            <div className="grid gap-3 sm:grid-cols-[minmax(12rem,1fr)_auto]">
              <label className="sr-only" htmlFor="busca-filmes">
                Pesquisar por título
              </label>
              <input
                id="busca-filmes"
                type="search"
                value={busca}
                onChange={(event) => setBusca(event.target.value)}
                placeholder="Buscar filme..."
                className="min-h-11 border border-borda bg-painel px-3 text-sm text-texto placeholder:text-suave focus:border-turquesa focus:outline-none"
              />

              <label className="sr-only" htmlFor="filtro-genero">
                Filtrar por gênero
              </label>
              <select
                id="filtro-genero"
                value={generoSelecionado}
                onChange={(event) => setGeneroSelecionado(event.target.value)}
                className="min-h-11 border border-borda bg-painel px-3 text-sm text-texto focus:border-turquesa focus:outline-none"
              >
                {generos.map((genero) => (
                  <option key={genero} value={genero}>
                    {genero}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="mb-5 text-xs text-suave" aria-live="polite">
            {filmesFiltrados.length} de {movies.length} filmes
          </p>

          {filmesFiltrados.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-8 lg:grid-cols-3 lg:gap-10">
              {filmesFiltrados.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onChooseSession={escolherSessao}
                />
              ))}
            </div>
          ) : (
            <p className="border-y border-dourado/30 py-8 text-sm text-suave">
              Nenhum filme encontrado.
            </p>
          )}
        </section>
      </main>

      <footer className="mt-6 border-t border-dourado/30 px-4 py-6 text-center md:mt-12 md:px-6 md:py-8">
        <p className="font-titulo text-sm tracking-widest text-dourado md:text-base">
          ✦ LOCUS CINE
        </p>
        <p className="mt-3 text-xs text-suave">
          Projeto acadêmico de bilheteria digital.
        </p>
      </footer>
    </div>
  )
}

export default Home
