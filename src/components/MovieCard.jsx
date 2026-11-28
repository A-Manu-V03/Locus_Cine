import { Link } from 'react-router-dom'

function MovieCard({ movie }) {
  return (
    <article className="flex min-w-0 flex-col border-b border-dourado/30 pb-5 md:pb-8">

      {/* Pôster com proporção fixa e largura adaptável */}
      <div className="relative aspect-[2/3] w-full overflow-hidden border border-borda bg-painel">

        {movie.poster ? (
          <img
            src={movie.poster}
            alt={`Pôster do filme ${movie.title}`}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center bg-linear-to-b from-painel to-fundo p-3 sm:p-5 lg:p-8 text-center">

            {/* Elemento geométrico responsivo */}
            <div className="mb-4 h-8 w-8 rotate-45 border border-dourado/50 sm:mb-6 sm:h-12 sm:w-12 lg:mb-8 lg:h-20 lg:w-20" />

            <span className="mb-2 text-[8px] tracking-widest text-dourado sm:text-[10px] lg:mb-4 lg:text-xs">
              LOCUS CINE
            </span>

            {/* Título proporcional ao tamanho da tela */}
            <h3 className="font-titulo text-sm leading-relaxed sm:text-xl lg:text-3xl">
              {movie.title}
            </h3>

            <span className="mt-3 text-[8px] uppercase tracking-wider text-turquesa sm:text-[10px] lg:mt-6 lg:text-xs">
              {movie.genre}
            </span>

          </div>
        )}

        {/* Classificação indicativa */}
        <span
          aria-label={`Classificação indicativa: ${movie.rating}`}
          className="absolute right-2 top-2 border border-dourado bg-fundo px-2 py-1 text-xs text-dourado lg:right-3 lg:top-3 lg:px-3 lg:text-sm"
        >
          {movie.rating}
        </span>
      </div>

      {/* Informações do filme */}
      <div className="mt-3 flex flex-1 flex-col md:mt-6">

        <p className="text-[10px] uppercase tracking-wide text-turquesa md:text-xs md:tracking-widest">
          {movie.genre} · {movie.duration} min
        </p>

        <h2 className="mt-2 font-titulo text-base text-texto sm:text-xl lg:mt-3 lg:text-2xl">
          {movie.title}
        </h2>

        <p className="mt-2 text-xs leading-relaxed text-suave md:mt-3 md:text-sm">
          {movie.synopsis}
        </p>

        {/* Horários e navegação para a rota de compra */}
        <div className="mt-auto pt-4 md:pt-6">

          <h3 className="mb-2 text-[10px] uppercase tracking-wider text-dourado md:mb-3 md:text-xs">
            Horários das sessões
          </h3>

          <div className="flex flex-wrap gap-2">
            {movie.sessions.map((time) => (
              <Link
                key={time}
                to={`/comprar/${movie.id}/${time}`}
                aria-label={`Comprar ingresso para ${movie.title}, sessão das ${time}`}
                className="flex min-h-11 items-center justify-center border border-turquesa/40 px-2 py-2 text-xs text-turquesa transition-colors hover:border-turquesa hover:bg-turquesa hover:text-fundo focus-visible:outline-2 focus-visible:outline-dourado md:px-4 md:text-sm"
              >
                {time}
              </Link>
            ))}
          </div>

        </div>
      </div>
    </article>
  )
}

export default MovieCard