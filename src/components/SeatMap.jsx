import { fileiras } from '../data/seats'

function SeatMap({ assentos, selecionados, aoSelecionar }) {
  return (
    <section
      aria-label="Mapa de assentos"
      className="w-full min-w-0"
    >

      {/* Representação da tela do cinema */}
      <div className="mx-auto mb-8 max-w-md text-center md:mb-12">

        <div className="h-2 rounded-t-[50%] bg-dourado shadow-[0_8px_30px_#c9a24b40]" />

        <p className="mt-4 text-xs tracking-[0.4em] text-suave">
          TELA
        </p>

      </div>

      {/* Mapa organizado por fileiras */}
      <div className="mx-auto flex max-w-lg flex-col gap-3">

        {fileiras.map((fileira) => (
          <div
            key={fileira}
            className="flex items-center justify-center gap-1 sm:gap-2"
          >

            {/* Identificação da fileira */}
            <span className="w-3 shrink-0 text-center text-xs text-suave sm:w-5">
              {fileira}
            </span>

            {assentos
              .filter(
                (assento) => assento.fileira === fileira
              )
              .map((assento) => {

                // Verifica o estado atual do assento.
                const selecionado = selecionados.includes(
                  assento.id
                )

                // Define a aparência conforme a disponibilidade.
                const estilo = assento.ocupado
                  ? 'cursor-not-allowed border-borda bg-slate-700 text-slate-400'
                  : selecionado
                    ? 'cursor-pointer border-turquesa bg-turquesa text-fundo'
                    : 'cursor-pointer border-turquesa/40 bg-painel text-turquesa hover:border-turquesa'

                return (
                  <button
                    key={assento.id}
                    type="button"
                    disabled={assento.ocupado}
                    aria-pressed={selecionado}
                    aria-label={`Assento ${assento.id}${
                      assento.ocupado
                        ? ', ocupado'
                        : selecionado
                          ? ', selecionado'
                          : ', disponível'
                    }`}
                    title={`Assento ${assento.id}`}
                    onClick={() => aoSelecionar(assento)}
                    className={`
                      aspect-square
                      w-full max-w-11 min-w-0
                      rounded-t-md rounded-b-sm
                      border border-b-4
                      text-xs font-medium
                      transition-colors
                      focus-visible:outline-2
                      focus-visible:outline-dourado
                      ${estilo}
                      ${assento.numero === 5
                        ? 'ml-2 sm:ml-4'
                        : ''}
                    `}
                  >
                    {assento.numero}
                  </button>
                )
              })}

            <span className="w-3 shrink-0 text-center text-xs text-suave sm:w-5">
              {fileira}
            </span>

          </div>
        ))}

      </div>

      {/* Legenda dos estados dos assentos */}
      <div className="mt-8 flex flex-wrap justify-center gap-4 text-xs text-suave">

        <div className="flex items-center gap-2">
          <span className="h-4 w-4 rounded-sm border border-turquesa/40 bg-painel" />
          Disponível
        </div>

        <div className="flex items-center gap-2">
          <span className="h-4 w-4 rounded-sm bg-turquesa" />
          Selecionado
        </div>

        <div className="flex items-center gap-2">
          <span className="h-4 w-4 rounded-sm bg-slate-700" />
          Ocupado
        </div>

      </div>

    </section>
  )
}

export default SeatMap