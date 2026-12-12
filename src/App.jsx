import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Entrar from './pages/Entrar.jsx'
import CriarConta from './pages/CriarConta.jsx'
import Produtos from './pages/Produtos.jsx'
import Fornecedores from './pages/Fornecedores.jsx'
import { obterToken } from './services/api.js'

function RotaPrivada({ children }) {
  if (!obterToken()) {
    return <Navigate to="/entrar" replace />
  }
  return children
}

function RotaPublica({ children }) {
  if (obterToken()) {
    return <Navigate to="/produtos" replace />
  }
  return children
}

export default function App() {
  return (
    <Routes>
      <Route
        path="/entrar"
        element={
          <RotaPublica>
            <Entrar />
          </RotaPublica>
        }
      />
      <Route
        path="/criar-conta"
        element={
          <RotaPublica>
            <CriarConta />
          </RotaPublica>
        }
      />
      <Route
        element={
          <RotaPrivada>
            <Layout />
          </RotaPrivada>
        }
      >
        <Route path="/produtos" element={<Produtos />} />
        <Route path="/fornecedores" element={<Fornecedores />} />
      </Route>
      <Route path="*" element={<Navigate to="/produtos" replace />} />
    </Routes>
  )
}
