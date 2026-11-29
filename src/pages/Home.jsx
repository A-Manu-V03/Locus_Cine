import { useEffect, useMemo, useState } from 'react'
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

  // Controla a alternância dos filmes em destaque.
  const [indiceDestaque, setIndiceDestaque] = useState(0)

  // Filmes selecionados para o carrossel.
  const filmesDestaque = movies.slice(0, 3)

  // Alterna a imagem a cada 7 segundos.
  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndiceDestaque(
        (indice) => (indice + 1) % filmesDestaque.length
      )
    }, 7000)

    return () => clearInterval(intervalo)
  }, [filmesDestaque.length])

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

        <section className="relative isolate overflow-hidden border-b border-dourado/30 py-10 sm:py-16 lg:py-24">

          {/* Carrossel cinematográfico de fundo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-[90%] sm:w-[80%]"
          >
            {filmesDestaque.map((filme, indice) => (
              <img
                key={filme.id}
                src={filme.poster}
                alt=""
                className={`absolute inset-0 h-full w-full
                  object-cover object-[center_85%]
                  transition-opacity duration-[1500ms]
                  motion-reduce:transition-none
                  ${indice === indiceDestaque
                    ? 'opacity-70'
                    : 'opacity-0'
                  }`}
              />
            ))}

            {/* Esmaecimento horizontal suave */}
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(
                  to right,
                  #0a1828 0%,
                  rgba(10,24,40,0.98) 10%,
                  rgba(10,24,40,0.85) 25%,
                  rgba(10,24,40,0.45) 50%,
                  rgba(10,24,40,0.10) 80%,
                  transparent 100%
                )`,
              }}
            />

            {/* Névoa diagonal do canto superior esquerdo */}
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(
                  135deg,
                  #0a1828 0%,
                  rgba(10,24,40,0.75) 25%,
                  rgba(10,24,40,0.25) 55%,
                  transparent 85%
                )`,
              }}
            />

            {/* Suavização das extremidades superior e inferior */}
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(
                  to bottom,
                  #0a1828 0%,
                  rgba(10,24,40,0.20) 20%,
                  transparent 45%,
                  rgba(10,24,40,0.15) 75%,
                  #0a1828 100%
                )`,
              }}
            />
          </div>

          {/* Conteúdo principal */}
          <div className="relative z-10">
            <div className="mb-4 flex items-center gap-3 md:mb-6 md:gap-4">
              <span className="h-px w-6 shrink-0 bg-dourado md:w-12" />

              <span className="text-[10px] uppercase tracking-[0.2em] text-dourado md:text-xs md:tracking-[0.3em]">
                A experiência cinematográfica
              </span>
            </div>

            <h1 className="font-titulo text-2xl leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
              Grandes histórias
              <span className="mt-2 block text-turquesa">
                Grandes experiências
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-suave md:mt-6 md:text-base">
              Descubra os filmes em cartaz, escolha sua sessão e reserve
              seu lugar para viver o cinema.
            </p>
          </div>

          {/* Identificação do destaque */}
          <div className="absolute bottom-4 right-4 z-20 rounded-[6px] border border-dourado/60 bg-fundo/70 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-dourado backdrop-blur-sm">
            Em destaque
          </div>

        </section>

        <section className="py-8 md:py-12" aria-labelledby="catalog-title">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between md:mb-10">
            <div>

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
                className="min-h-11 cursor-pointer rounded-[6px] border border-turquesa/50 bg-transparent px-3 text-sm text-turquesa transition-colors duration-200 hover:border-turquesa focus:border-turquesa focus:outline-none"
              />

              <label className="sr-only" htmlFor="filtro-genero">
                Filtrar por gênero
              </label>
              <select
                id="filtro-genero"
                value={generoSelecionado}
                onChange={(event) => setGeneroSelecionado(event.target.value)}
                className="min-h-11 cursor-pointer rounded-[6px] border border-turquesa/50 bg-transparent px-3 text-sm text-turquesa transition-colors duration-200 hover:border-turquesa focus:border-turquesa focus:outline-none"
              >
                {generos.map((genero) => (

                  <option
                    key={genero}
                    value={genero}
                    className="bg-fundo text-turquesa"
                  >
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
      {/* O rodapé institucional é renderizado globalmente em App.jsx. */}
    </div>
  )
}

export default Home
