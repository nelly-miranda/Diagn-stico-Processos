import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { BLOCOS } from '../data/blocos'

const NIVEL_COR = {
  green:  [34, 197, 94],
  yellow: [234, 179, 8],
  orange: [249, 115, 22],
  red:    [239, 68, 68],
}

export function gerarPDF(dados, resultado) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  const W = 210
  const margin = 16
  let y = 0

  // ─── Capa ────────────────────────────────────────────────
  doc.setFillColor(30, 27, 75) // traevo-900
  doc.rect(0, 0, W, 60, 'F')

  doc.setTextColor(255, 255, 255)
  doc.setFontSize(22)
  doc.setFont('helvetica', 'bold')
  doc.text('Diagnóstico Traevo', margin, 28)

  doc.setFontSize(11)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(200, 200, 230)
  doc.text('Qualificação de Novas Oportunidades', margin, 37)

  doc.setFontSize(10)
  doc.text(dados.empresa, margin, 50)
  doc.text(`Data: ${new Date(dados.updated_at).toLocaleDateString('pt-BR')}`, W - margin - 50, 50)

  y = 72

  // ─── Score geral ─────────────────────────────────────────
  const corRGB = NIVEL_COR[resultado.cor] || [79, 70, 229]
  doc.setFillColor(...corRGB)
  doc.roundedRect(margin, y, W - margin * 2, 28, 4, 4, 'F')

  doc.setTextColor(255, 255, 255)
  doc.setFontSize(28)
  doc.setFont('helvetica', 'bold')
  doc.text(String(dados.scoreGeral), margin + 8, y + 19)

  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.text(resultado.nivel, margin + 28, y + 14)

  doc.setFontSize(9)
  doc.setFont('helvetica', 'normal')
  const descLines = doc.splitTextToSize(resultado.descricao, W - margin * 2 - 32)
  doc.text(descLines.slice(0, 2), margin + 28, y + 21)

  y += 38

  // ─── Score por bloco ─────────────────────────────────────
  doc.setTextColor(30, 27, 75)
  doc.setFontSize(11)
  doc.setFont('helvetica', 'bold')
  doc.text('Score por Dimensão', margin, y)
  y += 6

  const blocosRows = Object.entries(dados.scoresPorBloco).map(([_, b]) => {
    const cor = b.score >= 75 ? '🟢' : b.score >= 50 ? '🟡' : b.score >= 25 ? '🟠' : '🔴'
    return [b.titulo, `${cor} ${b.score}/100`]
  })

  autoTable(doc, {
    startY: y,
    head: [['Dimensão', 'Score']],
    body: blocosRows,
    theme: 'striped',
    headStyles: { fillColor: [79, 70, 229], textColor: 255, fontStyle: 'bold', fontSize: 9 },
    bodyStyles: { fontSize: 9 },
    columnStyles: { 1: { halign: 'center', fontStyle: 'bold' } },
    margin: { left: margin, right: margin },
  })

  y = doc.lastAutoTable.finalY + 10

  // ─── Recomendações ───────────────────────────────────────
  if (y > 240) { doc.addPage(); y = 20 }

  doc.setTextColor(30, 27, 75)
  doc.setFontSize(11)
  doc.setFont('helvetica', 'bold')
  doc.text('Recomendações', margin, y)
  y += 6

  resultado.recomendacoes.forEach((rec, i) => {
    if (y > 270) { doc.addPage(); y = 20 }
    doc.setFillColor(238, 242, 255)
    const linhas = doc.splitTextToSize(`${i + 1}. ${rec}`, W - margin * 2 - 8)
    const h = linhas.length * 5 + 4
    doc.roundedRect(margin, y, W - margin * 2, h, 2, 2, 'F')
    doc.setTextColor(55, 48, 163)
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    doc.text(linhas, margin + 4, y + 5)
    y += h + 3
  })

  y += 6

  // ─── Respostas completas ─────────────────────────────────
  if (y > 240) { doc.addPage(); y = 20 }

  doc.setTextColor(30, 27, 75)
  doc.setFontSize(11)
  doc.setFont('helvetica', 'bold')
  doc.text('Detalhamento das Respostas', margin, y)
  y += 6

  for (const bloco of BLOCOS) {
    const rows = []
    for (const p of bloco.perguntas) {
      const resp = dados.respostas[p.id]
      if (!resp) continue
      const valor = Array.isArray(resp)
        ? resp.map(v => p.opcoes?.find(o => o.value === v)?.label || v).join(', ')
        : p.opcoes?.find(o => o.value === resp)?.label || resp
      rows.push([p.texto, valor])
    }
    if (rows.length === 0) continue

    autoTable(doc, {
      startY: y,
      head: [[{ content: bloco.titulo, colSpan: 2 }]],
      body: rows,
      theme: 'grid',
      headStyles: { fillColor: [238, 242, 255], textColor: [79, 70, 229], fontStyle: 'bold', fontSize: 9 },
      bodyStyles: { fontSize: 8, textColor: [55, 65, 81] },
      columnStyles: { 0: { cellWidth: 80 }, 1: { cellWidth: 'auto', fontStyle: 'bold' } },
      margin: { left: margin, right: margin },
    })

    y = doc.lastAutoTable.finalY + 4
  }

  // ─── Rodapé ──────────────────────────────────────────────
  const totalPages = doc.internal.getNumberOfPages()
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i)
    doc.setFontSize(8)
    doc.setTextColor(160, 160, 160)
    doc.text(`Traevo · Diagnóstico de Qualificação · Página ${i} de ${totalPages}`, W / 2, 292, { align: 'center' })
  }

  doc.save(`Diagnostico_Traevo_${dados.empresa.replace(/\s+/g, '_')}_${new Date().toISOString().slice(0, 10)}.pdf`)
}
