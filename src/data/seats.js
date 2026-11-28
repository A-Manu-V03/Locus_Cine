// Configuração demonstrativa da sala de cinema.
export const fileiras = ['A', 'B', 'C', 'D', 'E', 'F']

export const assentosPorFileira = 8

// Valor unitário do ingresso em reais.
export const precoIngresso = 25

// Simulação de assentos previamente ocupados.
export const assentosOcupados = [
  'A3',
  'A4',
  'B5',
  'C2',
  'C3',
  'D7',
  'D8',
  'E4',
  'F5',
]

// Gera todos os assentos da sala automaticamente.
// Cada assento possui um identificador único: A1, A2, B1...
export const assentos = fileiras.flatMap((fileira) =>
  Array.from(
    { length: assentosPorFileira },
    (_, indice) => {
      const numero = indice + 1
      const id = `${fileira}${numero}`

      return {
        id,
        fileira,
        numero,
        ocupado: assentosOcupados.includes(id),
      }
    }
  )
)