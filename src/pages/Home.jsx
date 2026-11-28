import Header from '../components/Header'
import MovieCard from '../components/MovieCard'
import { movies } from '../data/movies'

function Home() {
  return (
    <div className="min-h-screen bg-fundo">

      <Header />

      {/* Container com margens adaptáveis */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">

        {/* Apresentação editorial do cinema */}
        <section className="relative border-b border-dourado/30 py-10 sm:py-16 lg:py-24">

          <div className="mb-4 flex items-center gap-3 md:mb-6 md:gap-4">

            <span className="h-px w-6 shrink-0 bg-dourado md:w-12" />

            <span className="text-[10px] uppercase tracking-[0.2em] text-dourado md:text-xs md:tracking-[0.3em]">
              A experiência cinematográfica
            </span>

          </div>

          {/* Título com tamanho adaptável */}
          <h1 className="max-w-3xl font-titulo text-2xl leading-tight sm:text-4xl md:text-5xl lg:text-6xl">

            Grandes histórias.

            <span className="mt-2 block text-turquesa">
              Grandes experiências.
            </span>

          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-suave md:mt-6 md:text-base">
            Descubra os filmes em cartaz, escolha sua sessão
            e reserve seu lugar para viver o cinema.
          </p>

        </section>

        {/* Catálogo público */}
        <section
          className="py-8 md:py-12"
          aria-labelledby="catalog-title"
        >

          <div className="mb-6 flex items-end justify-between gap-4 md:mb-10">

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

            <span className="shrink-0 text-xs text-suave md:text-sm">
              {movies.length} filmes
            </span>

          </div>

          {/* Duas colunas no celular e tablet.
              Três colunas em telas maiores. */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-8 lg:grid-cols-3 lg:gap-10">

            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}

          </div>

        </section>
      </main>

      {/* Rodapé institucional */}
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