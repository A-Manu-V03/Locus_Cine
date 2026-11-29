# Locus Cine

Aplicação web acadêmica de bilheteria digital para consultar filmes em cartaz,
escolher sessões e assentos e acompanhar ingressos.

## Funcionalidades

- Catálogo público de filmes com busca por título e filtro por gênero.
- Destaques em carrossel na página inicial.
- Cadastro e login simulados, além de navegação como visitante.
- Fluxo protegido de seleção de sessão e assentos, checkout simulado e confirmação
  de compra.
- Página de ingressos do usuário e persistência local de compras.
- Rodapé institucional com navegação para as páginas e para a programação.
- Interface responsiva em português.

## Tecnologias

- React 19
- Vite 8
- React Router 7
- Tailwind CSS 4
- Oxlint

## Requisitos

- Node.js compatível com a versão do Vite definida no projeto.
- npm.

## Executar localmente

Na raiz do repositório, instale as dependências e inicie o servidor de
desenvolvimento:

```bash
npm install
npm run dev
```

O Vite informará o endereço local da aplicação no terminal.

## Verificações

```bash
npm run build
npm run lint
git diff --check
```

## Limitações conhecidas e melhorias futuras

- Autenticação, sessão e compras são simuladas no navegador; os dados ficam em
  `localStorage` ou `sessionStorage` e não são sincronizados entre dispositivos.
- O checkout não processa pagamentos reais.
- O catálogo, os horários e os dados da bilheteria são demonstrativos.
- Ainda não há painel administrativo, backend ou banco de dados.
- Não há gerenciamento de unidades ou cidades.
- A logo com a mascote grega ainda depende da imagem original; a abertura animada
  também não está implementada.

Melhorias futuras planejadas:

- Painel administrativo.
- Backend e banco de dados.
- Gerenciamento de unidades e cidades.
- Logo com mascote grega.
- Abertura animada.
