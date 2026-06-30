import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

const COR = (s) => s >= 75 ? 'text-green-600 bg-green-50' : s >= 50 ? 'text-yellow-600 bg-yellow-50' : s >= 25 ? 'text-orange-600 bg-orange-50' : 'text-red-600 bg-red-50'

export default function Admin() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [diagnosticos, setDiagnosticos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [busca, setBusca] = useState('')

  useEffect(() => {
    async function carregar() {
      const { data } = await supabase
        .from('diagnosticos')
        .select('id, empresa, status, score_geral, created_at, consultor, user_id')
        .order('created_at', { ascending: false })

      setDiagnosticos(data || [])
      setCarregando(false)
    }
    carregar()
  }, [])

  const filtrados = diagnosticos.filter(d =>
    d.empresa?.toLowerCase().includes(busca.toLowerCase()) ||
    d.consultor?.toLowerCase().includes(busca.toLowerCase())
  )

  const total = diagnosticos.length
  const concluidos = diagnosticos.filter(d => d.status === 'concluido').length
  const mediaScore = diagnosticos.filter(d => d.score_geral !== null).length > 0
    ? Math.round(diagnosticos.filter(d => d.score_geral !== null).reduce((a, b) => a + b.score_geral, 0) / diagnosticos.filter(d => d.score_geral !== null).length)
    : null

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-traevo-900 text-white px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="font-bold text-lg">Painel Admin</h1>
          <p className="text-traevo-300 text-xs">{user.email}</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => navigate('/dashboard')} className="text-traevo-300 hover:text-white text-sm">
            Meu dashboard
          </button>
          <button onClick={signOut} className="text-traevo-300 hover:text-white text-sm">Sair</button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="card text-center">
            <div className="text-3xl font-black text-traevo-600">{total}</div>
            <div className="text-sm text-gray-500 mt-1">Total de diagnósticos</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-black text-green-600">{concluidos}</div>
            <div className="text-sm text-gray-500 mt-1">Concluídos</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-black text-traevo-600">{mediaScore ?? '—'}</div>
            <div className="text-sm text-gray-500 mt-1">Score médio</div>
          </div>
        </div>

        {/* Busca */}
        <div className="mb-4">
          <input
            type="text"
            value={busca}
            onChange={e => setBusca(e.target.value)}
            placeholder="Buscar por empresa ou consultor..."
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-traevo-500 text-sm"
          />
        </div>

        {/* Tabela */}
        {carregando ? (
          <div className="text-center py-16 text-gray-400">Carregando...</div>
        ) : (
          <div className="card p-0 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Empresa</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Consultor</th>
                  <th className="text-left px-4 py-3 font-semibold text-gray-600">Data</th>
                  <th className="text-center px-4 py-3 font-semibold text-gray-600">Status</th>
                  <th className="text-center px-4 py-3 font-semibold text-gray-600">Score</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {filtrados.map(d => (
                  <tr key={d.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-gray-900">{d.empresa}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{d.consultor || '—'}</td>
                    <td className="px-4 py-3 text-gray-400 text-xs">
                      {new Date(d.created_at).toLocaleDateString('pt-BR')}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        d.status === 'concluido' ? 'bg-green-50 text-green-700' : 'bg-blue-50 text-blue-700'
                      }`}>
                        {d.status === 'concluido' ? 'Concluído' : 'Em progresso'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      {d.score_geral !== null ? (
                        <span className={`font-bold px-2 py-0.5 rounded-lg ${COR(d.score_geral)}`}>
                          {d.score_geral}
                        </span>
                      ) : '—'}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {d.status === 'concluido' && (
                        <button
                          onClick={() => navigate(`/diagnostico/${d.id}/resultado`)}
                          className="text-traevo-600 hover:underline text-xs font-medium"
                        >
                          Ver →
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                {filtrados.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-8 text-gray-400">
                      Nenhum diagnóstico encontrado
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  )
}
