import { useEffect } from 'react'
import { IconeAlerta, IconeFechar } from './Icones.jsx'

export default function ModalConfirmacao({
  aberto,
  titulo,
  mensagem,
  textoConfirmar = 'Excluir',
  carregando = false,
  aoConfirmar,
  aoCancelar,
}) {
  useEffect(() => {
    if (!aberto) return
    function aoPressionarTecla(evento) {
      if (evento.key === 'Escape' && !carregando) {
        aoCancelar()
      }
    }
    document.addEventListener('keydown', aoPressionarTecla)
    return () => document.removeEventListener('keydown', aoPressionarTecla)
  }, [aberto, carregando, aoCancelar])

  if (!aberto) return null

  return (
    <div
      className="modal-backdrop"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="modal-titulo"
      onClick={(evento) => {
        if (evento.target === evento.currentTarget && !carregando) {
          aoCancelar()
        }
      }}
    >
      <div className="modal-card">
        <div className="modal-topo">
          <span className="modal-icone-perigo">
            <IconeAlerta size={20} />
          </span>
          <button
            type="button"
            className="btn-icone"
            onClick={aoCancelar}
            disabled={carregando}
            aria-label="Fechar confirmação"
          >
            <IconeFechar />
          </button>
        </div>

        <h3 id="modal-titulo" className="modal-titulo">
          {titulo}
        </h3>
        <p className="modal-mensagem">{mensagem}</p>

        <div className="modal-acoes">
          <button
            type="button"
            className="btn btn-secundario"
            onClick={aoCancelar}
            disabled={carregando}
          >
            Cancelar
          </button>
          <button
            type="button"
            className="btn btn-perigo"
            onClick={aoConfirmar}
            disabled={carregando}
          >
            {carregando ? 'Excluindo...' : textoConfirmar}
          </button>
        </div>
      </div>
    </div>
  )
}
