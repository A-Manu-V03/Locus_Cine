import { Link } from 'react-router-dom'

// Ícones próprios em SVG: não exigem novas dependências.
function Icone({ tipo }) {
  const desenhos = {
    local: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    telefone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.6 3.2a2 2 0 0 1-.6 2.1L7.8 10.3a16 16 0 0 0 5.9 5.9l1.3-1.3a2 2 0 0 1 2.1-.6l3.2.6a2 2 0 0 1 1.7 2Z"/>,
    email: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></>,
    relogio: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  }
  return <svg aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-dourado" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{desenhos[tipo]}</svg>
}

const estiloLink = 'inline-block transition-colors hover:text-turquesa focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-turquesa'
const estiloTitulo = 'mb-4 font-titulo text-sm font-semibold tracking-widest text-dourado'

function Footer() {
  // Navegação para a programação também funciona quando já estamos na Home.
  function abrirProgramacao() {
    requestAnimationFrame(() => {
      document.getElementById('catalog-title')?.scrollIntoView({ block: 'start' })
    })
  }

  return (
    <footer lang="pt-BR" translate="no" className="border-t border-dourado/40 bg-[#081522] text-suave">
      {/* Faixa ornamental inspirada no meandro grego. */}
      <div aria-hidden="true" className="h-7 overflow-hidden border-b border-dourado/20 text-dourado">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="meandro-rodape" width="40" height="28" patternUnits="userSpaceOnUse">
              <path d="M0 22H34V6H6V16H24V11H12" fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.8"/>
              <path d="M0 2H40M0 26H40" stroke="currentColor" strokeWidth="0.5" opacity="0.35"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#meandro-rodape)"/>
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 py-10 text-sm leading-relaxed sm:grid-cols-2 lg:grid-cols-[1.15fr_0.85fr_1.25fr_1fr] lg:gap-8 lg:py-12">
          {/* Identidade institucional. */}
          <div>
            <Link to="/" className={estiloLink}>
              <span className="font-titulo text-2xl tracking-wider text-dourado">Locus Cine</span>
            </Link>
            <p className="mt-3 max-w-xs">Grandes histórias.<br/>Grandes experiências.</p>
            <p className="mt-2 max-w-xs">O cinema como ponto de encontro entre arte, cultura e entretenimento.</p>
            <span className="mt-5 block h-px w-16 bg-dourado/60" aria-hidden="true"/>
          </div>

          <nav aria-label="Navegação do rodapé">
            <h2 className={estiloTitulo}>Navegação</h2>
            <ul className="space-y-3">
              <li><Link to="/" onClick={() => window.scrollTo(0, 0)} className={estiloLink}>Início</Link></li>
              <li><Link to="/#catalog-title" onClick={abrirProgramacao} className={estiloLink}>Filmes em cartaz</Link></li>
              <li><Link to="/meus-ingressos" className={estiloLink}>Meus ingressos</Link></li>
            </ul>
          </nav>

          {/* Contatos fictícios: não direcionam para terceiros. */}
          <div>
            <h2 className={estiloTitulo}>Fale conosco</h2>
            <address className="space-y-3 not-italic">
              <div className="flex items-start gap-2"><Icone tipo="local"/><span>Recife – PE, Brasil</span></div>
              <div className="flex items-start gap-2"><Icone tipo="telefone"/><span>(81) 0000-0000</span></div>
              <div className="flex items-start gap-2"><Icone tipo="email"/><span className="min-w-0 break-all">contato@locuscine.example</span></div>
            </address>
          </div>

          <div>
            <h2 className={estiloTitulo}>Horário de funcionamento</h2>
            <div className="flex items-start gap-2"><Icone tipo="relogio"/><p>Todos os dias, das 13h às 23h.</p></div>
            <p className="mt-3 text-turquesa">Bilheteria online disponível 24 horas.</p>
          </div>
        </div>

        <div className="border-t border-dourado/25 py-5 text-center text-xs leading-relaxed">
          <p>© 2026 Locus Cine.</p>
          <p className="mt-1">Projeto acadêmico desenvolvido para a disciplina de Maturidade em Desenvolvimento de Software. Informações institucionais fictícias.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
