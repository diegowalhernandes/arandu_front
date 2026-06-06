import { Filter, RefreshCw, XCircle, ChevronLeft } from 'lucide-react'
import clsx from 'clsx'
import type { FilterOptions, Filters } from '../../types'

interface SidebarProps {
  filters: Filters
  options: FilterOptions | undefined
  collapsed: boolean
  onToggle: () => void
  onChange: (key: keyof Filters, value: string) => void
  onRefresh: () => void
  onClear: () => void
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: { label: string; value: string }[]
  onChange: (v: string) => void
}) {
  return (
    <div className="mb-3">
      <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-400 light:text-slate-600">
        {label}
      </label>
      <select className="arandu-select" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  )
}

export function Sidebar({
  filters, options, collapsed, onToggle, onChange, onRefresh, onClear,
}: SidebarProps) {
  if (!options) {
    return (
      <aside className={clsx('border-r border-arandu-border bg-arandu-sidebar p-4 light:bg-slate-50', collapsed ? 'w-14' : 'w-72')}>
        <div className="animate-pulse text-sm text-arandu-muted">Carregando filtros...</div>
      </aside>
    )
  }

  return (
    <aside
      className={clsx(
        'sticky top-16 h-[calc(100vh-4rem)] shrink-0 overflow-y-auto border-r border-arandu-border bg-arandu-sidebar transition-all light:bg-slate-50 light:border-slate-200',
        collapsed ? 'w-14 px-2' : 'w-72 p-4',
      )}
    >
      <div className="mb-4 flex items-center justify-between">
        {!collapsed && (
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-200 light:text-slate-800">
            <Filter size={16} /> Filtros
          </div>
        )}
        <button onClick={onToggle} className="rounded p-1 text-arandu-muted hover:text-slate-200">
          <ChevronLeft size={18} className={clsx(collapsed && 'rotate-180')} />
        </button>
      </div>

      {!collapsed && (
        <>
          <SelectField label="Estado" value={filters.estado} options={options.estados} onChange={(v) => onChange('estado', v)} />
          <SelectField label="Município" value={filters.municipio} options={options.municipios} onChange={(v) => onChange('municipio', v)} />
          <SelectField label="Região" value={filters.regiao} options={options.regioes} onChange={(v) => onChange('regiao', v)} />
          <SelectField label="Bacia Hidrográfica" value={filters.bacia} options={options.bacias} onChange={(v) => onChange('bacia', v)} />
          <SelectField label="Tipo de Recurso" value={filters.tipo_recurso} options={options.tipos_recurso} onChange={(v) => onChange('tipo_recurso', v)} />
          <SelectField label="Criticidade" value={filters.criticidade} options={options.criticidade} onChange={(v) => onChange('criticidade', v)} />
          <SelectField label="Período" value={filters.periodo} options={options.periodos} onChange={(v) => onChange('periodo', v)} />

          <hr className="my-4 border-arandu-border light:border-slate-200" />

          <button onClick={onRefresh} className="arandu-btn-primary mb-2 flex w-full items-center justify-center gap-2">
            <RefreshCw size={16} /> Atualizar
          </button>
          <button onClick={onClear} className="arandu-btn-secondary flex w-full items-center justify-center gap-2">
            <XCircle size={16} /> Limpar Filtros
          </button>
        </>
      )}
    </aside>
  )
}
