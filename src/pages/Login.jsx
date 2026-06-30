import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { signIn, signUp } = useAuth()
  const navigate = useNavigate()
  const [modo, setModo] = useState('login') // 'login' | 'cadastro'
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)
  const [sucesso, setSucesso] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setErro('')
    setSucesso('')
    setCarregando(true)

    try {
      if (modo === 'login') {
        const { error } = await signIn(email, senha)
        if (error) throw error
        navigate('/dashboard')
      } else {
        const { error } = await signUp(email, senha)
        if (error) throw error
        setSucesso('Conta criada! Verifique seu e-mail para confirmar o acesso.')
      }
    } catch (err) {
      setErro(err.message || 'Erro ao processar. Tente novamente.')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-traevo-900 to-traevo-700 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo / Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-2xl mb-4">
            <span className="text-3xl">📋</span>
          </div>
          <h1 className="text-2xl font-bold text-white">Diagnóstico Traevo</h1>
          <p className="text-traevo-100 mt-1 text-sm">Qualificação de Novas Oportunidades</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {/* Toggle */}
          <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
            <button
              onClick={() => { setModo('login'); setErro(''); setSucesso('') }}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                modo === 'login' ? 'bg-white shadow text-traevo-700' : 'text-gray-500'
              }`}
            >
              Entrar
            </button>
            <button
              onClick={() => { setModo('cadastro'); setErro(''); setSucesso('') }}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                modo === 'cadastro' ? 'bg-white shadow text-traevo-700' : 'text-gray-500'
              }`}
            >
              Criar conta
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                placeholder="seu@email.com"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-traevo-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
              <input
                type="password"
                value={senha}
                onChange={e => setSenha(e.target.value)}
                required
                placeholder="••••••••"
                minLength={6}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-traevo-500 text-sm"
              />
            </div>

            {erro && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
                {erro}
              </div>
            )}
            {sucesso && (
              <div className="bg-green-50 border border-green-200 text-green-700 text-sm rounded-xl px-4 py-3">
                {sucesso}
              </div>
            )}

            <button
              type="submit"
              disabled={carregando}
              className="btn-primary w-full"
            >
              {carregando
                ? 'Aguarde...'
                : modo === 'login' ? 'Entrar' : 'Criar conta'
              }
            </button>
          </form>
        </div>

        <p className="text-center text-traevo-200 text-xs mt-6">
          Traevo © {new Date().getFullYear()} — Ferramenta interna de qualificação
        </p>
      </div>
    </div>
  )
}
