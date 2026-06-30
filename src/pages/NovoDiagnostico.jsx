import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

export default function NovoDiagnostico() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [empresa, setEmpresa] = useState('')
  const [consultor, setConsultor] = useState('')
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')

  async function handleIniciar(e) {
    e.preventDefault()
    if (!empresa.trim()) return
    setCarregando(true)
    setErro('')

    const { data, error } = await supabase
      .from('diagnosticos')
      .insert({
        user_id: user.id,
        empresa: empresa.trim(),
        consultor: consultor.trim() || user.email,
        status: 'em_progresso',
        respostas: {},
        bloco_atual: 0,
      })
      .select('id')
      .single()

    if (error) {
      setErro('Erro ao criar diagnóstico. Tente novamente.')
      setCarregando(false)
      return
    }

    navigate(`/diagnostico/${data.id}`)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <button
          onClick={() => navigate('/dashboard')}
          className="text-sm text-gray-400 hover:text-gray-600 mb-6 flex items-center gap-1"
        >
          ← Voltar
        </button>

        <div className="card">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">Novo Diagnóstico</h2>
            <p className="text-sm text-gray-500 mt-1">Cada diagnóstico é único e salvo de forma independente.</p>
          </div>

          <form onSubmit={handleIniciar} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Nome da empresa <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={empresa}
                onChange={e => setEmpresa(e.target.value)}
                required
                placeholder="Ex: Construtora Horizonte Ltda"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-traevo-500 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Consultor responsável
              </label>
              <input
                type="text"
                value={consultor}
                onChange={e => setConsultor(e.target.value)}
                placeholder={user.email}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-traevo-500 text-sm"
              />
              <p className="text-xs text-gray-400 mt-1">Deixe em branco para usar seu e-mail</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Data</label>
              <input
                type="text"
                value={new Date().toLocaleDateString('pt-BR')}
                readOnly
                className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 text-sm text-gray-500"
              />
            </div>

            {erro && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
                {erro}
              </div>
            )}

            <button
              type="submit"
              disabled={carregando || !empresa.trim()}
              className="btn-primary w-full"
            >
              {carregando ? 'Criando...' : 'Iniciar Diagnóstico →'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
