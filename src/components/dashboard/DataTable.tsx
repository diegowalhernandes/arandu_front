import { useState, useMemo } from 'react'
import { Search, Download } from 'lucide-react'
import type { RecursoRow } from '../../types'
import { STATUS_COLORS, STATUS_LABELS } from '../../types'

interface DataTableProps {
  data?: RecursoRow[]
  loading?: boolean
  onSearch: (q: string) => void
}

export function DataTable({ data, loading, onSearch }: DataTableProps) {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(0)
  const pageSize = 10

  const rows = data ?? []
  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize))
  const pageRows = useMemo(() => rows.slice(page * pageSize, (page + 1) * pageSize), [rows, page])

  const handleSearch = (q: string) => {
    setSearch(q)
    setPage(0)
    onSearch(q)
  }

  const exportCsv = () => {
    if (!rows.length) return
    const headers = Object.keys(rows[0])
    const csv = [headers.join(','), ...rows.map((r) => headers.map((h) => r[h as keyof RecursoRow] ?? '').join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'arandu_recursos.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="arandu-card">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-slate-200 light:text-slate-800">Tabela Analítica</h2>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-2.5 text-arandu-muted" />
            <input
              className="arandu-select !pl-9 !w-56"
              placeholder="Buscar recursos..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>
          <button onClick={exportCsv} className="arandu-btn-secondary flex items-center gap-1">
            <Download size={16} /> CSV
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-arandu-border text-xs uppercase text-arandu-muted light:border-slate-200">
              {['Nome', 'Tipo', 'Município', 'UF', 'Nível %', 'Status', 'Pop. Impactada'].map((h) => (
                <th key={h} className="px-3 py-2">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={7} className="px-3 py-8 text-center text-arandu-muted">Carregando...</td></tr>
            ) : pageRows.length === 0 ? (
              <tr><td colSpan={7} className="px-3 py-8 text-center text-arandu-muted">Nenhum recurso encontrado</td></tr>
            ) : (
              pageRows.map((r) => (
                <tr key={r.id} className="border-b border-arandu-border/50 hover:bg-arandu-bg/50 light:border-slate-100">
                  <td className="px-3 py-2">{r.nome}</td>
                  <td className="px-3 py-2 capitalize">{r.tipo}</td>
                  <td className="px-3 py-2">{r.municipio}</td>
                  <td className="px-3 py-2">{r.estado}</td>
                  <td className="px-3 py-2">{r.nivel_pct?.toFixed(1) ?? '—'}</td>
                  <td className="px-3 py-2">
                    <span className="status-badge" style={{ color: STATUS_COLORS[r.status], background: `${STATUS_COLORS[r.status]}22` }}>
                      {STATUS_LABELS[r.status] ?? r.status}
                    </span>
                  </td>
                  <td className="px-3 py-2">{r.pop_impactada?.toLocaleString('pt-BR')}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-arandu-muted">
        <span>{rows.length} registros</span>
        <div className="flex gap-2">
          <button disabled={page === 0} onClick={() => setPage((p) => p - 1)} className="arandu-btn-secondary !py-1 !px-2 disabled:opacity-40">Anterior</button>
          <span>{page + 1} / {totalPages}</span>
          <button disabled={page >= totalPages - 1} onClick={() => setPage((p) => p + 1)} className="arandu-btn-secondary !py-1 !px-2 disabled:opacity-40">Próximo</button>
        </div>
      </div>
    </div>
  )
}
