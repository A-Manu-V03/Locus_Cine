import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import Header from '../components/Header'
import SeatMap from '../components/SeatMap'

import { movies } from '../data/movies'
import { precoIngresso } from '../data/seats'

// Formata valores monetários no padrão brasileiro.
const formatarMoeda = (valor) =>
  valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })

function Seats() {

  // Recupera o filme e o horário presentes na URL.
  const { movieId, time } = useParams()

  // Localiza os dados completos do filme selecionado.
  const filme = movies.find(
    (movie) => movie.id === movieId
  )

  // Valida se o filme e o horário realmente existem.
  if (!filme || !filme.sessions.includes(time)) {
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

  // A chave reinicia a seleção se o usuário mudar de sessão.
  return (
    <SelecaoAssentos
      key={`${movieId}-${time}`}
      filme={filme}
      horario={time}
    />
  )
}

// Componente responsável pelo estado da seleção.
function SelecaoAssentos({ filme, horario }) {

  // Armazena os identificadores dos assentos selecionados.
  const [selecionados, setSelecionados] = useState([])

  // Seleciona ou remove um assento ao clicar nele.
  function alternarAssento(assento) {

    // Impede a seleção de assentos ocupados.
    if (assento.ocupado) return

    setSelecionados((anteriores) => {

      if (anteriores.includes(assento.id)) {
        return anteriores.filter(
          (id) => id !== assento.id
        )
      }

      return [...anteriores, assento.id]
    })
  }

  // Limpa todos os assentos selecionados.
  function limparSelecao() {
    setSelecionados([])
  }

  // Calcula o valor total conforme a quantidade selecionada.
  const quantidade = selecionados.length
  const valorTotal = quantidade * precoIngresso

  return (
    <div className="min-h-screen bg-fundo">

      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">

        {/* Navegação de retorno */}
        <Link
          to="/"
          className="inline-block text-sm text-turquesa hover:underline"
        >
          ← Voltar ao catálogo
        </Link>

        {/* Identificação do filme e da sessão */}
        <section className="mt-8 border-b border-dourado/30 pb-8">

          <p className="mb-3 text-xs uppercase tracking-widest text-dourado">
            01 — Seleção de assentos
          </p>

          <h1 className="font-titulo text-3xl sm:text-4xl lg:text-5xl">
            {filme.title}
          </h1>

          <p className="mt-4 text-sm text-suave">
            Sessão das {horario} · {filme.duration} min
          </p>

          <p className="mt-2 text-sm text-turquesa">
            {filme.genre}
          </p>

        </section>

        {/* Mapa e resumo: empilhados no celular,
            lado a lado no desktop. */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">

          {/* Área de seleção */}
          <section className="min-w-0">

            <h2 className="mb-3 font-titulo text-xl md:text-2xl">
              Escolha seus assentos
            </h2>

            <p className="mb-10 text-sm text-suave">
              Selecione os lugares que deseja reservar.
            </p>

            <SeatMap
              selecionados={selecionados}
              aoSelecionar={alternarAssento}
            />

          </section>

          {/* Resumo dinâmico da seleção */}
          <aside className="h-fit border border-dourado/30 bg-painel p-5 sm:p-6">

            <p className="mb-3 text-xs uppercase tracking-widest text-dourado">
              Sua seleção
            </p>

            <h2 className="font-titulo text-2xl">
              Resumo da compra
            </h2>

            <div className="mt-6 border-b border-borda pb-5">

              <p className="text-sm text-suave">
                Filme
              </p>

              <p className="mt-1 text-texto">
                {filme.title}
              </p>

              <p className="mt-4 text-sm text-suave">
                Horário
              </p>

              <p className="mt-1 text-texto">
                {horario}
              </p>

            </div>

            {/* Exibe os assentos selecionados */}
            <div
              className="border-b border-borda py-5"
              aria-live="polite"
            >

              <p className="text-sm text-suave">
                Assentos selecionados
              </p>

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

            {/* Valores da compra */}
            <div className="space-y-3 py-5">

              <div className="flex justify-between text-sm">

                <span className="text-suave">
                  Quantidade
                </span>

                <span>{quantidade}</span>

              </div>

              <div className="flex justify-between text-sm">

                <span className="text-suave">
                  Valor unitário
                </span>

                <span>
                  {formatarMoeda(precoIngresso)}
                </span>

              </div>

              <div className="flex items-center justify-between border-t border-dourado/30 pt-4">

                <span>Valor total</span>

                <strong className="text-xl text-turquesa">
                  {formatarMoeda(valorTotal)}
                </strong>

              </div>

            </div>

            {/* Permite reiniciar a seleção */}
            <button
              type="button"
              disabled={quantidade === 0}
              onClick={limparSelecao}
              className="min-h-11 w-full cursor-pointer border border-dourado/40 px-4 py-3 text-sm text-dourado transition-colors hover:bg-dourado/10 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Limpar seleção
            </button>

            {/* Checkout será implementado no RF05 */}
            <p className="mt-4 text-center text-xs leading-relaxed text-suave">
              A confirmação da compra estará disponível
              na etapa de pagamento.
            </p>

          </aside>

        </div>

      </main>
    </div>
  )
}

export default Seats