import { useEffect, useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import api, { removerToken } from '../services/api.js'
import {
  IconeFornecedores,
  IconeMarca,
  IconeProdutos,
  IconeSair,
} from './Icones.jsx'

function gerarIniciais(nome) {
  if (!nome) return 'GP'
  const partes = nome.trim().split(/\s+/)
  if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase()
  return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase()
}

export default function Layout() {
  const navigate = useNavigate()
  const [usuario, setUsuario] = useState(null)
  const [carregandoUsuario, setCarregandoUsuario] = useState(true)

  useEffect(() => {
    let ativo = true
    api
      .get('/auth/eu')
      .then((resposta) => {
        if (ativo) setUsuario(resposta.data)
      })
      .catch(() => {})
      .finally(() => {
        if (ativo) setCarregandoUsuario(false)
      })

    return () => {
      ativo = false
    }
  }, [])

  function sair() {
    removerToken()
    navigate('/entrar', { replace: true })
  }

  return (
    <div className="app-shell">
      <header className="mobile-topbar">
        <div className="marca-compacta">
          <span className="marca-icone">
            <IconeMarca size={18} />
          </span>
          <span className="marca-texto">GestorPRO</span>
        </div>

        <div className="mobile-usuario">
          {carregandoUsuario ? (
            <div className="skeleton skeleton-texto-curto" />
          ) : (
            usuario && (
              <>
                <div className="mobile-usuario-dados">
                  <span className="mobile-usuario-nome">{usuario.nome}</span>
                  <span className="mobile-usuario-email">{usuario.email}</span>
                </div>
                <span className="avatar-usuario">{gerarIniciais(usuario.nome)}</span>
              </>
            )
          )}
        </div>
      </header>

      <aside className="sidebar" aria-label="Menu principal">
        <div className="sidebar-topo">
          <div className="marca">
            <span className="marca-icone">
              <IconeMarca size={20} />
            </span>
            <div>
              <span className="marca-texto">GestorPRO</span>
              <span className="marca-sub">Painel de gestão</span>
            </div>
          </div>

          <nav className="nav-lista">
            <NavLink
              to="/produtos"
              className={({ isActive }) =>
                `nav-item${isActive ? ' nav-item-ativo' : ''}`
              }
            >
              <IconeProdutos />
              <span>Produtos</span>
            </NavLink>

            <NavLink
              to="/fornecedores"
              className={({ isActive }) =>
                `nav-item${isActive ? ' nav-item-ativo' : ''}`
              }
            >
              <IconeFornecedores />
              <span>Fornecedores</span>
            </NavLink>
          </nav>
        </div>

        <div className="sidebar-rodape">
          <div className="usuario-box">
            {carregandoUsuario ? (
              <div className="usuario-skeleton">
                <div className="skeleton skeleton-dark skeleton-linha-1" />
                <div className="skeleton skeleton-dark skeleton-linha-2" />
              </div>
            ) : (
              <>
                <span className="avatar-usuario">
                  {gerarIniciais(usuario?.nome)}
                </span>
                <div className="usuario-info">
                  <span className="usuario-nome" title={usuario?.nome}>
                    {usuario?.nome || 'Usuário'}
                  </span>
                  <span className="usuario-email" title={usuario?.email}>
                    {usuario?.email || ''}
                  </span>
                </div>
              </>
            )}
          </div>

          <button type="button" className="btn-sair" onClick={sair}>
            <IconeSair />
            <span>Sair</span>
          </button>
        </div>
      </aside>

      <main className="conteudo">
        <div className="conteudo-interno">
          <Outlet />
        </div>
      </main>

      <nav className="mobile-bottom-nav" aria-label="Navegação inferior">
        <NavLink
          to="/produtos"
          className={({ isActive }) =>
            `mobile-nav-item${isActive ? ' mobile-nav-item-ativo' : ''}`
          }
        >
          <IconeProdutos size={20} />
          <span>Produtos</span>
        </NavLink>

        <NavLink
          to="/fornecedores"
          className={({ isActive }) =>
            `mobile-nav-item${isActive ? ' mobile-nav-item-ativo' : ''}`
          }
        >
          <IconeFornecedores size={20} />
          <span>Fornecedores</span>
        </NavLink>

        <button
          type="button"
          className="mobile-nav-item mobile-nav-sair"
          onClick={sair}
        >
          <IconeSair size={20} />
          <span>Sair</span>
        </button>
      </nav>
    </div>
  )
}
