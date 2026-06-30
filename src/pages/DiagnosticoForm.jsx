import { useEffect, useState, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { BLOCOS } from '../data/blocos'

// ─── Barra de progresso ────────────────────────────────────
function ProgressBar({ atual, total, empresa }) {
  const pct = Math.round(((atual) / total) * 100)
  return (
    <div className="bg-white border-b border-gray-100 px-6 py-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-gray-700 truncate">{empresa}</span>
          <span className="text-xs text-gray-400">Bloco {atual + 1} de {total}</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-traevo-500 rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="flex mt-2 gap-1">
          {BLOCOS.map((b, i) => (
            <div
              key={b.id}
              className={`flex-1 h-1 rounded-full transition-colors ${
                i < atual ? 'bg-traevo-500' : i === atual ? 'bg-traevo-300' : 'bg-gray-100'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Botão de opção single ─────────────────────────────────
function OpcaoBtn({ opcao, selecionado, onClick }) {
  return (
    <button
      type="button"
      onClick={() => onClick(opcao.value)}
      className={`option-btn ${selecionado ? 'selected' : ''}`}
    >
      <span className="flex items-start gap-3">
        <span className={`mt-0.5 w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all ${
          selecionado ? 'border-traevo-500 bg-traevo-500' : 'border-gray-300'
        }`}>
          {selecionado && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
        </span>
        {opcao.label}
      </span>
    </button>
  )
}

// ─── Botão de opção múltipla ────────────────────────────────
function OpcaoMultiBtn({ opcao, selecionado, onClick }) {
  return (
    <button
      type="button"
      onClick={() => onClick(opcao.value)}
      className={`option-btn ${selecionado ? 'selected' : ''}`}
    >
      <span className="flex items-start gap-3">
        <span className={`mt-0.5 w-4 h-4 rounded border-2 flex-shrink-0 flex items-center justify-center transition-all ${
          selecionado ? 'border-traevo-500 bg-traevo-500' : 'border-gray-300'
        }`}>
          {selecionado && <span className="text-white text-xs leading-none">✓</span>}
        </span>
        {opcao.label}
      </span>
    </button>
  )
}

// ─── Renderer de pergunta ───────────────────────────────────
function Pergunta({ pergunta, respostas, onChange }) {
  const valor = respostas[pergunta.id]

  // Condicionais
  if (pergunta.condicional) {
    const { campo, valor: valEsperado } = pergunta.condicional
    if (respostas[campo] !== valEsperado) return null
  }

  if (pergunta.tipo === 'text') {
    return (
      <div className="space-y-2">
        <p className="font-semibold text-gray-800">{pergunta.texto}</p>
        <textarea
          value={valor || ''}
          onChange={e => onChange(pergunta.id, e.target.value)}
          placeholder={pergunta.placeholder || ''}
          rows={3}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-traevo-500 text-sm resize-none"
        />
      </div>
    )
  }

  if (pergunta.tipo === 'multi') {
    const selecionados = Array.isArray(valor) ? valor : []
    const toggle = (v) => {
      const novo = selecionados.includes(v)
        ? selecionados.filter(x => x !== v)
        : [...selecionados, v]
      onChange(pergunta.id, novo)
    }
    return (
      <div className="space-y-2">
        <p className="font-semibold text-gray-800">{pergunta.texto}</p>
        <p className="text-xs text-gray-400">Selecione quantas quiser</p>
        <div className="space-y-2 mt-3">
          {pergunta.opcoes.map(op => (
            <OpcaoMultiBtn
              key={op.value}
              opcao={op}
              selecionado={selecionados.includes(op.value)}
              onClick={toggle}
            />
          ))}
        </div>
      </div>
    )
  }

  // single
  return (
    <div className="space-y-2">
      <p className="font-semibold text-gray-800">{pergunta.texto}</p>
      {pergunta.dica && <p className="text-xs text-gray-400 italic">{pergunta.dica}</p>}
      <div className="space-y-2 mt-3">
        {pergunta.opcoes.map(op => (
          <OpcaoBtn
            key={op.value}
            opcao={op}
            selecionado={valor === op.value}
            onClick={(v) => onChange(pergunta.id, v)}
          />
        ))}
      </div>
    </div>
  )
}

// ─── Página principal ───────────────────────────────────────
export default function DiagnosticoForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [diagnostico, setDiagnostico] = useState(null)
  const [respostas, setRespostas] = useState({})
  const [blocoAtual, setBlocoAtual] = useState(0)
  const [salvando, setSalvando] = useState(false)
  const [carregando, setCarregando] = useState(true)

  // Carregar diagnóstico existente
  useEffect(() => {
    async function carregar() {
      const { data, error } = await supabase
        .from('diagnosticos')
        .select('*')
        .eq('id', id)
        .single()

      if (error || !data) { navigate('/dashboard'); return }
      if (data.status === 'concluido') { navigate(`/diagnostico/${id}/resultado`); return }

      setDiagnostico(data)
      setRespostas(data.respostas || {})
      setBlocoAtual(data.bloco_atual || 0)
      setCarregando(false)
    }
    carregar()
  }, [id, navigate])

  // Auto-save ao mudar respostas
  const salvar = useCallback(async (novasRespostas, bloco) => {
    setSalvando(true)
    await supabase
      .from('diagnosticos')
      .update({ respostas: novasRespostas, bloco_atual: bloco, updated_at: new Date().toISOString() })
      .eq('id', id)
    setTimeout(() => setSalvando(false), 600)
  }, [id])

  function handleChange(campo, valor) {
    const novas = { ...respostas, [campo]: valor }
    setRespostas(novas)
    salvar(novas, blocoAtual)
  }

  async function handleProximo() {
    await salvar(respostas, blocoAtual + 1)
    if (blocoAtual < BLOCOS.length - 1) {
      setBlocoAtual(prev => prev + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      // Finalizar
      await supabase
        .from('diagnosticos')
        .update({ status: 'concluido', updated_at: new Date().toISOString() })
        .eq('id', id)
      navigate(`/diagnostico/${id}/resultado`)
    }
  }

  function handleAnterior() {
    if (blocoAtual > 0) {
      setBlocoAtual(prev => prev - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  if (carregando) return (
    <div className="flex items-center justify-center h-screen text-gray-400">Carregando diagnóstico...</div>
  )

  const bloco = BLOCOS[blocoAtual]
  const ehUltimoBloco = blocoAtual === BLOCOS.length - 1

  // Verifica se perguntas obrigatórias (single sem condicional) estão respondidas
  const perguntasPendentes = bloco.perguntas.filter(p => {
    if (p.tipo === 'text' || p.tipo === 'multi') return false
    if (p.condicional) {
      const { campo, valor } = p.condicional
      if (respostas[campo] !== valor) return false
    }
    return !respostas[p.id]
  })
  const podeProsseguir = perguntasPendentes.length === 0

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header com progresso */}
      <div className="sticky top-0 z-10">
        <div className="bg-traevo-700 px-6 py-3 flex items-center justify-between">
          <button
            onClick={() => navigate('/dashboard')}
            className="text-traevo-200 hover:text-white text-sm transition-colors"
          >
            ← Sair
          </button>
          <span className="text-traevo-100 text-xs">
            {salvando ? '💾 Salvando...' : '✓ Salvo'}
          </span>
        </div>
        <ProgressBar atual={blocoAtual} total={BLOCOS.length} empresa={diagnostico?.empresa} />
      </div>

      {/* Conteúdo do bloco */}
      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="card">
          {/* Cabeçalho do bloco */}
          <div className="mb-8 pb-6 border-b border-gray-100">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold text-traevo-500 uppercase tracking-wider">
                Bloco {blocoAtual + 1} de {BLOCOS.length}
              </span>
            </div>
            <h2 className="text-xl font-bold text-gray-900">{bloco.titulo}</h2>
            {bloco.descricao && (
              <p className="text-sm text-gray-500 mt-1 italic">{bloco.descricao}</p>
            )}
          </div>

          {/* Perguntas */}
          <div className="space-y-8">
            {bloco.subsecoes ? (
              // Bloco com subsecções (ex: lógica × física)
              bloco.subsecoes.map(sub => {
                const perguntasSub = bloco.perguntas.filter(p => p.subsecao === sub.id)
                return (
                  <div key={sub.id}>
                    <h3 className="text-sm font-bold text-gray-600 mb-4 pb-2 border-b border-gray-100">
                      {sub.titulo}
                    </h3>
                    <div className="space-y-8">
                      {perguntasSub.map(p => (
                        <Pergunta key={p.id} pergunta={p} respostas={respostas} onChange={handleChange} />
                      ))}
                    </div>
                  </div>
                )
              })
            ) : (
              bloco.perguntas.map(p => (
                <Pergunta key={p.id} pergunta={p} respostas={respostas} onChange={handleChange} />
              ))
            )}
          </div>

          {/* Navegação */}
          <div className="flex items-center justify-between mt-10 pt-6 border-t border-gray-100">
            <button
              onClick={handleAnterior}
              disabled={blocoAtual === 0}
              className="btn-secondary text-sm disabled:opacity-30"
            >
              ← Anterior
            </button>

            <div className="text-center">
              {!podeProsseguir && (
                <p className="text-xs text-gray-400 mb-1">
                  {perguntasPendentes.length} pergunta{perguntasPendentes.length > 1 ? 's' : ''} sem resposta
                </p>
              )}
              <button
                onClick={handleProximo}
                disabled={!podeProsseguir}
                className="btn-primary text-sm"
              >
                {ehUltimoBloco ? 'Ver Diagnóstico →' : 'Próximo Bloco →'}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
