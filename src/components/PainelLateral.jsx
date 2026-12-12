import { useEffect } from 'react'
import { IconeFechar } from './Icones.jsx'

export default function PainelLateral({
  aberto,
  aoFechar,
  titulo,
  subtitulo,
  children,
}) {
  useEffect(() => {
    if (!aberto) return

    function aoPressionarTecla(evento) {
      if (evento.key === 'Escape') {
        aoFechar()
      }
    }

    document.addEventListener('keydown', aoPressionarTecla)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', aoPressionarTecla)
      document.body.style.overflow = ''
    }
  }, [aberto, aoFechar])

  if (!aberto) return null

  return (
    <div
      className="painel-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="painel-titulo"
      onClick={(evento) => {
        if (evento.target === evento.currentTarget) {
          aoFechar()
        }
      }}
    >
      <div className="painel-sheet">
        <div className="painel-alca" aria-hidden="true" />
        <div className="painel-cabecalho">
          <div>
            <h2 id="painel-titulo" className="painel-titulo">
              {titulo}
            </h2>
            {subtitulo && <p className="painel-subtitulo">{subtitulo}</p>}
          </div>
          <button
            type="button"
            className="btn-icone"
            onClick={aoFechar}
            aria-label="Fechar painel"
          >
            <IconeFechar />
          </button>
        </div>

        <div className="painel-corpo">{children}</div>
      </div>
    </div>
  )
}
