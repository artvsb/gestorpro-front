import axios from 'axios'

const CHAVE_TOKEN = 'gestorpro_token'

export function obterToken() {
  return localStorage.getItem(CHAVE_TOKEN)
}

export function salvarToken(token) {
  localStorage.setItem(CHAVE_TOKEN, token)
}

export function removerToken() {
  localStorage.removeItem(CHAVE_TOKEN)
}

const api = axios.create({
  baseURL: '/api',
})

api.interceptors.request.use((config) => {
  const token = obterToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (resposta) => resposta,
  (erro) => {
    const status = erro.response?.status
    const naTelaEntrar = window.location.pathname === '/entrar'

    if (status === 401 && !naTelaEntrar) {
      removerToken()
      window.location.assign('/entrar')
    }

    return Promise.reject(erro)
  }
)

export function extrairMensagemErro(erro, contexto = '') {
  if (!erro.response) {
    return 'Não foi possível conectar ao servidor. Verifique se a API está em execução.'
  }

  const { status, data } = erro.response

  if (typeof data === 'string' && data.trim()) {
    return data.trim()
  }

  if (data && typeof data === 'object') {
    if (typeof data.mensagem === 'string' && data.mensagem.trim()) {
      return data.mensagem.trim()
    }
    if (typeof data.message === 'string' && data.message.trim()) {
      return data.message.trim()
    }

    const chavesPadrao = new Set(['timestamp', 'status', 'error', 'erro', 'path', 'trace'])
    const mensagensCampos = Object.entries(data)
      .filter(([chave, valor]) => !chavesPadrao.has(chave) && typeof valor === 'string' && valor.trim())
      .map(([, valor]) => valor.trim())

    if (mensagensCampos.length > 0) {
      return mensagensCampos.join(' · ')
    }
  }

  if (status === 401) {
    if (contexto === 'login') {
      return 'E-mail ou senha inválidos.'
    }
    return 'Sua sessão expirou. Entre novamente para continuar.'
  }
  if (status === 404) {
    return 'Registro não encontrado.'
  }
  if (status === 409) {
    if (contexto === 'registro') {
      return 'Este e-mail já está cadastrado.'
    }
    return 'Já existe um registro com esses dados.'
  }
  if (status === 400) {
    return 'Verifique os dados informados e tente novamente.'
  }
  if (status >= 500) {
    return 'Erro interno no servidor. Tente novamente em instantes.'
  }

  return 'Não foi possível concluir a solicitação.'
}

export default api
