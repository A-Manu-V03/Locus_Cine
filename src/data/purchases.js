import { movies } from './movies'
import { assentos, precoIngresso } from './seats'

const CHAVE_COMPRAS = 'locus_purchases'
const CHAVE_INGRESSOS_LEGADO = 'locuscine_tickets'

function lerLista(chave) {
  try {
    const dados = localStorage.getItem(chave)
    if (dados === null) return []

    const registros = JSON.parse(dados)
    if (Array.isArray(registros)) return registros

    console.error(`Os dados armazenados em "${chave}" não são uma lista.`)
  } catch (erro) {
    console.error(`Não foi possível ler "${chave}".`, erro)
  }

  return []
}

function normalizarCompra(registro) {
  if (!registro || typeof registro !== 'object') {
    console.error(
      'Um registro de compra armazenado foi ignorado por estar inválido.',
    )
    return null
  }

  const movieId = Number(registro.movieId)
  const horario = registro.horario ?? registro.time
  const assentosComprados = registro.assentos ?? registro.seats
  if (typeof registro.email !== 'string') return null

  const email = registro.email.trim().toLocaleLowerCase('pt-BR')

  if (
    !Number.isInteger(movieId) ||
    typeof horario !== 'string' ||
    !Array.isArray(assentosComprados) ||
    !email
  ) {
    console.error(
      'Um registro de compra armazenado foi ignorado por estar incompleto.',
    )
    return null
  }

  const filme = movies.find((movie) => movie.id === movieId)
  const assentosNormalizados = assentosComprados
    .filter((id) => typeof id === 'string')
    .sort()

  return {
    id: String(registro.id ?? `legado-${movieId}-${horario}-${email}-${assentosNormalizados.join('-')}`),
    email,
    movieId,
    filme: registro.filme ?? filme?.title ?? 'Filme indisponível',
    horario,
    assentos: assentosNormalizados,
    quantidade: Number(registro.quantidade) || assentosNormalizados.length,
    valorUnitario: Number(registro.valorUnitario) || precoIngresso,
    valorTotal:
      Number(registro.valorTotal) ||
      assentosNormalizados.length * precoIngresso,
    pagamento: registro.pagamento ?? 'legado',
    status: registro.status ?? 'confirmado',
    dataCompra: registro.dataCompra ?? null,
  }
}

function chaveCompra(compra) {
  return [
    compra.email,
    compra.movieId,
    compra.horario,
    [...compra.assentos].sort().join(','),
  ].join('|')
}

export function listarCompras() {
  const canonicas = lerLista(CHAVE_COMPRAS)
    .map(normalizarCompra)
    .filter(Boolean)
  const legado = lerLista(CHAVE_INGRESSOS_LEGADO)
    .map(normalizarCompra)
    .filter(Boolean)
  const compras = [...canonicas]
  const identificadores = new Set(compras.map(chaveCompra))

  for (const compra of legado) {
    const chave = chaveCompra(compra)
    if (!identificadores.has(chave)) {
      identificadores.add(chave)
      compras.push(compra)
    }
  }

  if (compras.length > canonicas.length) {
    try {
      localStorage.setItem(CHAVE_COMPRAS, JSON.stringify(compras))
    } catch (erro) {
      console.error('Não foi possível migrar os ingressos antigos.', erro)
    }
  }

  return compras
}

export function listarComprasUsuario(email) {
  const emailNormalizado = email?.trim().toLocaleLowerCase('pt-BR')
  return listarCompras().filter(
    (compra) => compra.email === emailNormalizado,
  )
}

export function obterAssentosSessao(movieId, horario) {
  const comprados = new Set(
    listarCompras()
      .filter(
        (compra) =>
          String(compra.movieId) === String(movieId) &&
          compra.horario === horario,
      )
      .flatMap((compra) => compra.assentos),
  )

  return assentos.map((assento) => ({
    ...assento,
    ocupado: assento.ocupado || comprados.has(assento.id),
  }))
}

export function validarSelecao(movieId, horario, selecionados) {
  const filme = movies.find(
    (movie) => String(movie.id) === String(movieId),
  )

  if (!filme || !filme.sessions.includes(horario)) {
    return { ok: false, erro: 'Sessão inválida.' }
  }

  if (!Array.isArray(selecionados) || selecionados.length === 0) {
    return { ok: false, erro: 'Selecione pelo menos um assento.' }
  }

  if (new Set(selecionados).size !== selecionados.length) {
    return {
      ok: false,
      erro: 'Existem assentos duplicados na seleção.',
    }
  }

  const disponiveis = obterAssentosSessao(movieId, horario)
  const selecaoValida = selecionados.every((id) =>
    disponiveis.some(
      (assento) => assento.id === id && !assento.ocupado,
    ),
  )

  if (!selecaoValida) {
    return {
      ok: false,
      erro: 'Um ou mais assentos estão indisponíveis.',
    }
  }

  return { ok: true, filme }
}

export function registrarCompra({
  email,
  movieId,
  horario,
  selecionados,
  pagamento,
}) {
  if (!email) {
    return { ok: false, erro: 'Usuário não autenticado.' }
  }

  if (!['pix', 'cartao'].includes(pagamento)) {
    return { ok: false, erro: 'Forma de pagamento inválida.' }
  }

  const validacao = validarSelecao(movieId, horario, selecionados)
  if (!validacao.ok) return validacao

  const assentosOrdenados = [...selecionados].sort()
  const compra = {
    id: crypto.randomUUID(),
    email: email.trim().toLocaleLowerCase('pt-BR'),
    movieId: validacao.filme.id,
    filme: validacao.filme.title,
    horario,
    assentos: assentosOrdenados,
    quantidade: assentosOrdenados.length,
    valorUnitario: precoIngresso,
    valorTotal: assentosOrdenados.length * precoIngresso,
    pagamento,
    status: 'confirmado',
    dataCompra: new Date().toISOString(),
  }

  try {
    localStorage.setItem(
      CHAVE_COMPRAS,
      JSON.stringify([...listarCompras(), compra]),
    )

    return { ok: true, compra }
  } catch (erro) {
    console.error('Não foi possível registrar a compra.', erro)
    return {
      ok: false,
      erro: 'Não foi possível registrar a compra.',
    }
  }
}
