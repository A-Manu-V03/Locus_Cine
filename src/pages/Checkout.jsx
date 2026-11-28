import { useState, useRef } from 'react'
import {
  Link,
  useLocation,
  useParams,
} from 'react-router-dom'

import Header from '../components/Header'
import { useAuth } from '../context/AuthContext'
import { precoIngresso } from '../data/seats'

import {
  registrarCompra,
  validarSelecao,
} from '../data/purchases'

// Formata os valores monetários.
const formatarMoeda = (valor) =>
  valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })

function Checkout() {
  const { user } = useAuth()
  const { movieId, time } = useParams()
  const location = useLocation()

  // Recebe os assentos escolhidos na página anterior.
  const selecionados = location.state?.selecionados ?? []

  const [pagamento, setPagamento] = useState('')
  const [compra, setCompra] = useState(null)
  const [erro, setErro] = useState('')

  // Evita confirmações repetidas no mesmo componente.
  const confirmando = useRef(false)

  const voltar = `/comprar/${movieId}/${time}`

  // Confirma o pagamento simulado e registra a compra.
  function confirmarPagamento(event) {
    event.preventDefault()

    if (confirmando.current || compra) return

    if (!pagamento) {
      setErro('Escolha uma forma de pagamento.')
      return
    }

    confirmando.current = true
    setErro('')

    const resultado = registrarCompra({
      email: user?.email,
      movieId,
      horario: time,
      selecionados,
      pagamento,
    })

    if (!resultado.ok) {
      setErro(resultado.erro)
      confirmando.current = false
      return
    }

    setCompra(resultado.compra)
  }

  // Tela exibida após a confirmação da compra.
  if (compra) {
    return (
      <div className="min-h-screen bg-fundo">

        <Header />

        <main className="mx-auto max-w-xl px-4 py-12 sm:px-6 md:py-20">

          <section className="border border-dourado/40 bg-painel p-6 text-center md:p-10">

            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center border border-turquesa text-3xl text-turquesa">
              ✓
            </div>

            <p className="mb-3 text-xs uppercase tracking-widest text-dourado">
              03 — Confirmação
            </p>

            <h1 className="font-titulo text-2xl text-turquesa md:text-3xl">
              Compra confirmada!
            </h1>

            <p className="mt-4 text-sm text-suave">
              Seu pagamento demonstrativo foi aprovado.
              Seus ingressos foram registrados.
            </p>

            {/* Resumo da compra confirmada */}
            <div className="mt-8 space-y-4 border-y border-dourado/30 py-6">

              <h2 className="font-titulo text-xl">
                {compra.filme}
              </h2>

              <p className="text-sm text-suave">
                Sessão das {compra.horario}
              </p>

              <p className="text-turquesa">
                Assentos: {compra.assentos.join(', ')}
              </p>

              <p className="text-xl font-medium">
                {formatarMoeda(compra.valorTotal)}
              </p>

              <p className="break-all text-xs text-suave">
                Pedido: {compra.id}
              </p>

            </div>

            <Link
              to="/"
              replace
              className="mt-8 flex min-h-11 items-center justify-center bg-turquesa px-4 py-3 text-sm font-medium text-fundo"
            >
              Voltar ao catálogo
            </Link>

          </section>

        </main>
      </div>
    )
  }

  // Impede o checkout sem uma seleção válida.
  const validacao = validarSelecao(
    movieId,
    time,
    selecionados
  )

  if (!validacao.ok) {
    return (
      <div className="min-h-screen bg-fundo">

        <Header />

        <main className="mx-auto max-w-3xl px-4 py-12">

          <h1 className="font-titulo text-3xl text-dourado">
            Pedido indisponível
          </h1>

          <p className="mt-4 text-suave">
            {validacao.erro}
          </p>

          <Link
            to={voltar}
            className="mt-6 inline-block text-turquesa underline"
          >
            Voltar para a seleção de assentos
          </Link>

        </main>
      </div>
    )
  }

  const filme = validacao.filme
  const valorTotal =
    selecionados.length * precoIngresso

  return (
    <div className="min-h-screen bg-fundo">

      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">

        <Link
          to={voltar}
          className="text-sm text-turquesa hover:underline"
        >
          ← Voltar aos assentos
        </Link>

        {/* Identificação da etapa atual */}
        <section className="mt-8 border-b border-dourado/30 pb-8">

          <p className="mb-3 text-xs uppercase tracking-widest text-dourado">
            02 — Pagamento
          </p>

          <h1 className="font-titulo text-3xl md:text-5xl">
            Finalize sua compra
          </h1>

          <p className="mt-4 text-sm text-suave">
            Confira seu pedido e escolha como pagar.
          </p>

        </section>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">

          {/* Formulário de pagamento */}
          <form
            onSubmit={confirmarPagamento}
            className="min-w-0"
          >

            <fieldset>

              <legend className="mb-6 font-titulo text-xl md:text-2xl">
                Forma de pagamento
              </legend>

              <div className="space-y-4">

                {/* Opções disponíveis */}
                {[
                  {
                    id: 'pix',
                    nome: 'PIX',
                    descricao: 'Pagamento instantâneo simulado.',
                  },
                  {
                    id: 'cartao',
                    nome: 'Cartão de crédito',
                    descricao: 'Pagamento simulado à vista.',
                  },
                ].map((opcao) => (

                  <label
                    key={opcao.id}
                    className={`
                      flex cursor-pointer items-center gap-4
                      border p-4 transition-colors md:p-6
                      ${
                        pagamento === opcao.id
                          ? 'border-turquesa bg-turquesa/5'
                          : 'border-borda bg-painel'
                      }
                    `}
                  >

                    <input
                      type="radio"
                      name="pagamento"
                      value={opcao.id}
                      checked={pagamento === opcao.id}
                      onChange={() => {
                        setPagamento(opcao.id)
                        setErro('')
                      }}
                      className="h-5 w-5 shrink-0 accent-turquesa"
                    />

                    <div>

                      <p className="font-medium text-texto">
                        {opcao.nome}
                      </p>

                      <p className="mt-1 text-xs text-suave md:text-sm">
                        {opcao.descricao}
                      </p>

                    </div>

                  </label>

                ))}

              </div>

            </fieldset>

            {/* Aviso sobre o caráter acadêmico */}
            <div className="mt-6 border-l-2 border-dourado bg-painel p-4">

              <p className="text-sm text-dourado">
                Ambiente demonstrativo
              </p>

              <p className="mt-2 text-xs leading-relaxed text-suave">
                Nenhum valor será cobrado.
                Esta operação simula um pagamento
                para fins acadêmicos.
              </p>

            </div>

            {/* Mensagens de validação */}
            {erro && (
              <p
                role="alert"
                className="mt-4 text-sm text-red-400"
              >
                {erro}
              </p>
            )}

            <button
              type="submit"
              disabled={!pagamento}
              className="mt-8 min-h-12 w-full cursor-pointer bg-turquesa px-6 py-3 font-medium text-fundo transition-colors hover:bg-turquesa/80 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Confirmar pagamento
            </button>

          </form>

          {/* Resumo do pedido */}
          <aside className="h-fit border border-dourado/30 bg-painel p-5 md:p-6">

            <p className="mb-3 text-xs uppercase tracking-widest text-dourado">
              Seu pedido
            </p>

            <h2 className="font-titulo text-2xl">
              Resumo da compra
            </h2>

            <div className="mt-6 space-y-3 border-b border-borda pb-5">

              <p className="text-sm text-suave">
                Filme
              </p>

              <p>{filme.title}</p>

              <p className="text-sm text-suave">
                Horário
              </p>

              <p>{time}</p>

              <p className="text-sm text-suave">
                Assentos
              </p>

              <div className="flex flex-wrap gap-2">

                {[...selecionados].sort().map((id) => (
                  <span
                    key={id}
                    className="border border-turquesa/40 px-3 py-1 text-sm text-turquesa"
                  >
                    {id}
                  </span>
                ))}

              </div>

            </div>

            <div className="space-y-4 pt-5">

              <div className="flex justify-between text-sm">

                <span className="text-suave">
                  Quantidade
                </span>

                <span>{selecionados.length}</span>

              </div>

              <div className="flex justify-between text-sm">

                <span className="text-suave">
                  Valor unitário
                </span>

                <span>
                  {formatarMoeda(precoIngresso)}
                </span>

              </div>

              <div className="flex items-center justify-between border-t border-dourado/30 pt-5">

                <span>Valor total</span>

                <strong className="text-xl text-turquesa">
                  {formatarMoeda(valorTotal)}
                </strong>

              </div>

            </div>

          </aside>

        </div>

      </main>
    </div>
  )
}

export default Checkout