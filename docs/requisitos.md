# Requisitos

| ID | Requisito | Origem | Status | PR |
|---|---|---|---|---|
| RF01 | Catálogo de filmes visível sem login | Cliente | Implementado | #6 |
| RF02 | Login obrigatório para comprar o ingresso | Cliente | Implementado | #6 |
| RF03 | Interface em azul turquesa e dourado | Cliente | Implementado | #1, #6 |
| RF04 | Escolha de assento | Equipe | Implementado | #6 |
| RF05 | Checkout simulado | Equipe | Implementado | #6 |
| RF06 | Página "Meus ingressos" | Equipe | Implementado | #6 |
| RF07 | Login inicial com opção de visitante e pop-up para ações restritas | Equipe | Implementado | #6 |

## Padronização da integração

- O catálogo usa identificadores numéricos e os campos `title`, `genre`,
  `duration`, `rating`, `synopsis`, `poster` e `sessions`.
- As sessões usam os horários `14:00`, `16:30`, `19:00` e `21:30`.
- A sala tem 48 assentos e o ingresso custa R$ 25,00.
- Compras novas e ingressos importados são mantidos em `locus_purchases`.
  Registros antigos em `locuscine_tickets` são lidos e compatibilizados sem
  apagar a chave original do navegador.