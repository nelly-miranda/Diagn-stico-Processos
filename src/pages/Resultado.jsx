import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { BLOCOS, calcularScore, gerarDiagnostico } from '../data/blocos'
import { gerarPDF } from '../components/PDFExport'

const COR_SCORE = {
  green: { ring: 'ring-green-400', bg: 'bg-green-50', text: 'text-green-700', badge: 'bg-green-100 text-green-800' },
  yellow: { ring: 'ring-yellow-400', bg: 'bg-yellow-50', text: 'text-yellow-700', badge: 'bg-yellow-100 text-yellow-800' },
  orange: { ring: 'ring-orange-400', bg: 'bg-orange-50', text: 'text-orange-700', badge: 'bg-orange-100 text-orange-800' },
  red: { ring: 'ring-red-400', bg: 'bg-red-50', text: 'text-red-700', badge: 'bg-red-100 text-red-800' },
}

const NIVEL_ICON = { green: '🟢', yellow: '🟡', orange: '🟠', red: '🔴' }

function ScoreBloco({ titulo, score }) {
  const cor = score >= 75 ? 'green' : score >= 50 ? 'yellow' : score >= 25 ? 'orange' : 'red'
  const c = COR_SCORE[cor]
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
      <span className="text-sm text-gray-700">{titulo}</span>
      <div className="flex items-center gap-3">
        <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
          <div className={`h-full rounded-full transition-all bg-current ${c.text}`} style={{ width: `${score}%` }} />
        </div>
        <span className={`text-sm font-bold w-8 text-right ${c.text}`}>{score}</span>
      </div>
    </div>
  )
}

export default function Resultado() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [dados, setDados] = useState(null)
  const [resultado, setResultado] = useState(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    async function carregar() {
      const { data, error } = await supabase
        .from('diagnosticos')
        .select('*')
        .eq('id', id)
        .single()

      if (error || !data) { navigate('/dashboard'); return }

      const { scoreGeral, scoresPorBloco } = calcularScore(data.respostas || {})
      const diag = gerarDiagnostico(scoreGeral, scoresPorBloco, data.respostas || {})

      // Salvar score no banco se ainda não foi salvo
      if (data.score_geral === null) {
        await supabase
          .from('diagnosticos')
          .update({ score_geral: scoreGeral, scores_por_bloco: scoresPorBloco })
          .eq('id', id)
      }

      setDados({ ...data, scoreGeral, scoresPorBloco })
      setResultado(diag)
      setCarregando(false)
    }
    carregar()
  }, [id, navigate])

  if (carregando) return (
    <div className="flex items-center justify-center h-screen text-gray-400">Calculando diagnóstico...</div>
  )

  const { cor, nivel, descricao, recomendacoes, destaques } = resultado
  const c = COR_SCORE[cor]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <button onClick={() => navigate('/dashboard')} className="text-sm text-gray-400 hover:text-gray-600">
          ← Dashboard
        </button>
        <button
          onClick={() => gerarPDF(dados, resultado)}
          className="btn-primary text-sm"
        >
          📄 Exportar PDF
        </button>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        {/* Score principal */}
        <div className={`card text-center ${c.bg} border border-current border-opacity-20`}>
          <p className="text-sm font-semibold text-gray-500 mb-2">{dados.empresa}</p>
          <div className={`inline-flex items-center justify-center w-28 h-28 rounded-full ring-4 ${c.ring} bg-white mx-auto mb-4`}>
            <span className={`text-4xl font-black ${c.text}`}>{dados.scoreGeral}</span>
          </div>
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold ${c.badge} mb-3`}>
            {NIVEL_ICON[cor]} {nivel}
          </div>
          <p className="text-sm text-gray-600 max-w-lg mx-auto leading-relaxed">{descricao}</p>
        </div>

        {/* Score por bloco */}
        <div className="card">
          <h3 className="font-bold text-gray-900 mb-4">Score por Dimensão</h3>
          {Object.entries(dados.scoresPorBloco).map(([id, bloco]) => (
            <ScoreBloco key={id} titulo={bloco.titulo} score={bloco.score} />
          ))}
        </div>

        {/* Destaques */}
        {destaques.length > 0 && (
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-4">Destaques</h3>
            <div className="space-y-2">
              {destaques.map((d, i) => (
                <div key={i} className={`flex items-start gap-3 p-3 rounded-xl text-sm ${
                  d.tipo === 'forca' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
                }`}>
                  <span>{d.tipo === 'forca' ? '💪' : '⚠️'}</span>
                  <span>
                    <strong>{d.tipo === 'forca' ? 'Ponto forte' : 'Atenção'}:</strong> {d.bloco} ({d.score}/100)
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recomendações */}
        <div className="card">
          <h3 className="font-bold text-gray-900 mb-4">Recomendações</h3>
          <div className="space-y-3">
            {recomendacoes.map((r, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-traevo-100 text-traevo-700 text-xs font-bold flex items-center justify-center mt-0.5">
                  {i + 1}
                </span>
                <p className="text-sm text-gray-700">{r}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Respostas completas */}
        <details className="card cursor-pointer">
          <summary className="font-bold text-gray-900 select-none">Ver todas as respostas</summary>
          <div className="mt-4 space-y-6">
            {BLOCOS.map(bloco => (
              <div key={bloco.id}>
                <h4 className="text-sm font-bold text-traevo-600 mb-3">{bloco.titulo}</h4>
                <div className="space-y-2">
                  {bloco.perguntas.map(p => {
                    const resp = dados.respostas[p.id]
                    if (!resp) return null
                    return (
                      <div key={p.id} className="text-sm">
                        <span className="text-gray-500">{p.texto}</span>
                        <div className="font-medium text-gray-800 mt-0.5">
                          {Array.isArray(resp)
                            ? resp.map(v => p.opcoes?.find(o => o.value === v)?.label || v).join(', ')
                            : p.opcoes?.find(o => o.value === resp)?.label || resp
                          }
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </details>

        <div className="text-center text-xs text-gray-400 pb-8">
          Diagnóstico gerado em {new Date(dados.updated_at).toLocaleDateString('pt-BR')} · Traevo
        </div>
      </main>
    </div>
  )
}
