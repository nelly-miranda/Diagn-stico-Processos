import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase, isAdmin } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

const COR_SCORE = (s) => s >= 75 ? 'text-green-600 bg-green-50' : s >= 50 ? 'text-yellow-600 bg-yellow-50' : s >= 25 ? 'text-orange-600 bg-orange-50' : 'text-red-600 bg-red-50'
const STATUS_LABEL = { em_progresso: 'Em progresso', concluido: 'Concluído' }

export default function Dashboard() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [diagnosticos, setDiagnosticos] = useState([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    async function carregar() {
      const { data, error } = await supabase
        .from('diagnosticos')
        .select('id, empresa, status, score_geral, created_at, updated_at')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (!error) setDiagnosticos(data || [])
      setCarregando(false)
    }
    carregar()
  }, [user.id])

  async function excluir(id) {
    if (!confirm('Excluir este diagnóstico? Esta ação não pode ser desfeita.')) return
    await supabase.from('diagnosticos').delete().eq('id', id)
    setDiagnosticos(prev => prev.filter(d => d.id !== id))
  }

  const formatarData = (iso) => new Date(iso).toLocaleDateString('pt-BR', {
    day: '2-digit', month: '2-digit', year: 'numeric'
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">📋</span>
          <div>
            <h1 className="font-bold text-gray-900 text-lg">Diagnóstico Traevo</h1>
            <p className="text-xs text-gray-500">{user.email}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {isAdmin(user.email) && (
            <button
              onClick={() => navigate('/admin')}
              className="text-sm text-traevo-600 font-medium hover:underline"
            >
              Painel Admin
            </button>
          )}
          <button onClick={signOut} className="text-sm text-gray-400 hover:text-gray-600">
            Sair
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Novo diagnóstico */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Meus Diagnósticos</h2>
          <button
            onClick={() => navigate('/diagnostico/novo')}
            className="btn-primary text-sm"
          >
            + Novo Diagnóstico
          </button>
        </div>

        {/* Lista */}
        {carregando ? (
          <div className="text-center py-16 text-gray-400">Carregando...</div>
        ) : diagnosticos.length === 0 ? (
          <div className="card text-center py-16">
            <p className="text-4xl mb-4">🗂️</p>
            <p className="text-gray-500 font-medium">Nenhum diagnóstico ainda</p>
            <p className="text-gray-400 text-sm mt-1">Crie o primeiro para começar</p>
            <button
              onClick={() => navigate('/diagnostico/novo')}
              className="btn-primary mt-6 text-sm"
            >
              + Novo Diagnóstico
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {diagnosticos.map(d => (
              <div key={d.id} className="card flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-gray-900 truncate">{d.empresa}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      d.status === 'concluido' ? 'bg-green-50 text-green-700' : 'bg-blue-50 text-blue-700'
                    }`}>
                      {STATUS_LABEL[d.status] || d.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Criado em {formatarData(d.created_at)}
                    {d.updated_at !== d.created_at && ` · Atualizado ${formatarData(d.updated_at)}`}
                  </p>
                </div>

                {d.score_geral !== null && (
                  <div className={`text-center px-3 py-1.5 rounded-xl font-bold text-lg min-w-[60px] ${COR_SCORE(d.score_geral)}`}>
                    {d.score_geral}
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigate(
                      d.status === 'concluido'
                        ? `/diagnostico/${d.id}/resultado`
                        : `/diagnostico/${d.id}`
                    )}
                    className="btn-secondary text-sm py-2 px-4"
                  >
                    {d.status === 'concluido' ? 'Ver resultado' : 'Continuar'}
                  </button>
                  <button
                    onClick={() => excluir(d.id)}
                    className="text-gray-300 hover:text-red-500 transition-colors text-xl leading-none px-1"
                    title="Excluir"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
