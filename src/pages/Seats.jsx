import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

import Header from '../components/Header'
import SeatMap from '../components/SeatMap'
import { movies } from '../data/movies'
import { obterAssentosSessao } from '../data/purchases'
import { precoIngresso } from '../data/seats'

const formatarMoeda = (valor) =>
  valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })

function Seats() {
  const { movieId, time } = useParams()
  const filme = movies.find((movie) => String(movie.id) === movieId)
  const sessaoValida = filme?.sessions.includes(time)

  if (!filme || !sessaoValida) {
    return (
      <div className="min-h-screen bg-fundo">
        <Header />
        <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <h1 className="font-titulo text-3xl text-dourado">
            Sessão indisponível
          </h1>
          <p className="mt-4 text-suave">
            O filme ou horário informado não foi encontrado.
          </p>
          <Link
            to="/"
            className="mt-6 inline-block text-turquesa underline"
          >
            Voltar ao catálogo
          </Link>
        </main>
      </div>
    )
  }

  return (
    <SelecaoAssentos
      key={`${movieId}-${time}`}
      filme={filme}
      movieId={movieId}
      time={time}
    />
  )
}

function SelecaoAssentos({ filme, movieId, time }) {
  const navigate = useNavigate()
  const [selecionados, setSelecionados] = useState([])
  const [assentosSessao] = useState(() =>
    obterAssentosSessao(movieId, time),
  )

  const quantidade = selecionados.length
  const valorTotal = quantidade * precoIngresso

  function alternarAssento(assento) {
    if (assento.ocupado) return

    setSelecionados((anteriores) =>
      anteriores.includes(assento.id)
        ? anteriores.filter((id) => id !== assento.id)
        : [...anteriores, assento.id],
    )
  }

  function continuarParaCheckout() {
    navigate(`/checkout/${movieId}/${time}`, {
      state: { selecionados },
    })
  }

  return (
    <div className="min-h-screen bg-fundo">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
        <Link
          to="/"
          className="inline-block text-sm text-turquesa hover:underline"
        >
          ← Voltar ao catálogo
        </Link>

        <section className="mt-8 border-b border-dourado/30 pb-8">
          <p className="mb-3 text-xs uppercase tracking-widest text-dourado">
            01 — Seleção de assentos
          </p>
          <h1 className="font-titulo text-3xl sm:text-4xl lg:text-5xl">
            {filme.title}
          </h1>
          <p className="mt-4 text-sm text-suave">
            Sessão das {time} · {filme.duration} min
          </p>
          <p className="mt-2 text-sm text-turquesa">{filme.genre}</p>
        </section>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
          <section className="min-w-0">
            <h2 className="mb-3 font-titulo text-xl md:text-2xl">
              Escolha seus assentos
            </h2>
            <p className="mb-10 text-sm text-suave">
              Selecione os lugares que deseja reservar.
            </p>
            <SeatMap
              assentos={assentosSessao}
              selecionados={selecionados}
              aoSelecionar={alternarAssento}
            />
          </section>

          <aside className="h-fit border border-dourado/30 bg-painel p-5 sm:p-6">
            <p className="mb-3 text-xs uppercase tracking-widest text-dourado">
              Sua seleção
            </p>
            <h2 className="font-titulo text-2xl">Resumo da compra</h2>

            <div className="mt-6 border-b border-borda pb-5">
              <p className="text-sm text-suave">Filme</p>
              <p className="mt-1 text-texto">{filme.title}</p>
              <p className="mt-4 text-sm text-suave">Horário</p>
              <p className="mt-1 text-texto">{time}</p>
            </div>

            <div
              className="border-b border-borda py-5"
              aria-live="polite"
            >
              <p className="text-sm text-suave">Assentos selecionados</p>
              {quantidade > 0 ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {[...selecionados].sort().map((id) => (
                    <span
                      key={id}
                      className="border border-turquesa/40 px-3 py-1 text-sm text-turquesa"
                    >
                      {id}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-sm text-suave">
                  Nenhum assento selecionado.
                </p>
              )}
            </div>

            <div className="space-y-3 py-5">
              <div className="flex justify-between text-sm">
                <span className="text-suave">Quantidade</span>
                <span>{quantidade}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-suave">Valor unitário</span>
                <span>{formatarMoeda(precoIngresso)}</span>
              </div>
              <div className="flex items-center justify-between border-t border-dourado/30 pt-4">
                <span>Valor total</span>
                <strong className="text-xl text-turquesa">
                  {formatarMoeda(valorTotal)}
                </strong>
              </div>
            </div>

            <button
              type="button"
              disabled={quantidade === 0}
              onClick={continuarParaCheckout}
              className="min-h-12 w-full cursor-pointer bg-turquesa px-4 py-3 font-medium text-fundo transition-colors hover:bg-turquesa/80 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Continuar para pagamento
            </button>
          </aside>
        </div>
      </main>
    </div>
  )
}

export default Seats
