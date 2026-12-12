import {
  IconeEscudo,
  IconeGrafico,
  IconeMarca,
  IconeRaio,
} from './Icones.jsx'

export default function PainelAuth() {
  return (
    <section className="auth-painel" aria-label="Sobre o GestorPRO">
      <div className="auth-painel-interno">
        <div className="marca">
          <span className="marca-icone">
            <IconeMarca size={22} />
          </span>
          <span className="marca-texto">GestorPRO</span>
        </div>

        <div className="auth-hero">
          <h1>Seu estoque e seus fornecedores organizados em um só lugar.</h1>
          <p>
            Acompanhe valores em tempo real, identifique produtos críticos e
            mantenha sua operação sempre no controle.
          </p>
        </div>

        <ul className="auth-beneficios">
          <li>
            <span className="beneficio-icone">
              <IconeGrafico size={18} />
            </span>
            <div>
              <strong>Indicadores claros no topo</strong>
              <span>
                Veja total de itens, valor em estoque e alertas de ruptura num
                relance.
              </span>
            </div>
          </li>

          <li>
            <span className="beneficio-icone">
              <IconeRaio size={18} />
            </span>
            <div>
              <strong>Cadastros rápidos e sem atrito</strong>
              <span>
                Adicione produtos e fornecedores em segundos pelo painel
                lateral.
              </span>
            </div>
          </li>

          <li>
            <span className="beneficio-icone">
              <IconeEscudo size={18} />
            </span>
            <div>
              <strong>Acesso protegido por token</strong>
              <span>
                Sua sessão é autenticada com segurança diretamente na API do
                GestorPRO.
              </span>
            </div>
          </li>
        </ul>
      </div>
    </section>
  )
}
