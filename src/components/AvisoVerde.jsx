import { IconeCheck, IconeFechar } from './Icones.jsx'

export default function AvisoVerde({ mensagem, aoFechar }) {
  if (!mensagem) return null

  return (
    <div className="toast-sucesso" role="status" aria-live="polite">
      <IconeCheck size={18} />
      <span>{mensagem}</span>
      {aoFechar && (
        <button
          type="button"
          className="toast-fechar"
          onClick={aoFechar}
          aria-label="Fechar aviso"
        >
          <IconeFechar size={15} />
        </button>
      )}
    </div>
  )
}
