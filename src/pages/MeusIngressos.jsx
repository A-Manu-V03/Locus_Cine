import { Link } from 'react-router-dom'

import Header from '../components/Header'
import { useAuth } from '../context/AuthContext'
import { listarComprasUsuario } from '../data/purchases'
import { movies } from '../data/movies'

function MeusIngressos() {
  const { user } = useAuth()
  const ingressos = listarComprasUsuario(user?.email)
    .slice()
    .sort((a, b) => (b.dataCompra ?? '').localeCompare(a.dataCompra ?? ''))

  return (
    <div className="min-h-screen bg-fundo">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
        <Link
          to="/"
          className="text-sm text-turquesa hover:underline"
        >
          ← Voltar ao catálogo
        </Link>

        <section className="mt-8 border-b border-dourado/30 pb-8">
          <p className="mb-3 text-xs uppercase tracking-widest text-dourado">
            Sua conta
          </p>
          <h1 className="font-titulo text-3xl text-turquesa md:text-5xl">
            Meus ingressos
          </h1>
          <p className="mt-4 text-sm text-suave">
            Histórico de compras associado a {user?.email}.
          </p>
        </section>

        {ingressos.length === 0 ? (
          <p className="border-b border-dourado/30 py-10 text-sm text-suave">
            Você ainda não possui ingressos comprados.
          </p>
        ) : (
          <div className="mt-8 space-y-6">
            {ingressos.map((ingresso) => {
              const filme = movies.find(
                (movie) => movie.id === ingresso.movieId,
              )

              return (
                <article
                  key={ingresso.id}
                  className="grid gap-5 border-b border-dourado/30 pb-6 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-8"
                >
                  {filme && (
                    <img
                      src={filme.poster}
                      alt={`Pôster do filme ${filme.title}`}
                      className="aspect-[2/3] w-32 border border-borda object-cover"
                      loading="lazy"
                    />
                  )}

                  <div className="min-w-0">
                    <h2 className="font-titulo text-xl text-turquesa md:text-2xl">
                      {ingresso.filme}
                    </h2>
                    <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-suave">Sessão</dt>
                        <dd className="mt-1">{ingresso.horario}</dd>
                      </div>
                      <div>
                        <dt className="text-suave">Assentos</dt>
                        <dd className="mt-1">
                          {ingresso.assentos.join(', ')}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-suave">Total</dt>
                        <dd className="mt-1">
                          {ingresso.valorTotal.toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL',
                          })}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-suave">Pagamento</dt>
                        <dd className="mt-1">
                          {ingresso.pagamento === 'pix'
                            ? 'PIX'
                            : ingresso.pagamento === 'cartao'
                              ? 'Cartão'
                              : 'Registro anterior'}
                        </dd>
                      </div>
                    </dl>
                    <p className="mt-4 break-all text-xs text-suave">
                      Pedido: {ingresso.id}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}

export default MeusIngressos
