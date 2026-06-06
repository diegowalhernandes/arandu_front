import { Droplets, AlertTriangle, Waves, Users, Gauge, Zap } from 'lucide-react'
import type { Kpis } from '../../types'

interface KpiCardsProps {
  kpis?: Kpis
  loading?: boolean
}

const cards = [
  { key: 'reservatorios_monitorados' as const, label: 'Reservatórios Monitorados', icon: Droplets, color: 'text-blue-400' },
  { key: 'municipios_alerta' as const, label: 'Municípios em Alerta', icon: AlertTriangle, color: 'text-amber-400' },
  { key: 'volume_total_hm3' as const, label: 'Volume Total (hm³)', icon: Waves, color: 'text-blue-400', decimals: 1 },
  { key: 'populacao_impactada' as const, label: 'População Impactada', icon: Users, color: 'text-red-400' },
  { key: 'indice_hidrico_medio' as const, label: 'Índice Hídrico Médio', icon: Gauge, color: 'text-emerald-400', decimals: 1 },
  { key: 'ocorrencias_criticas' as const, label: 'Ocorrências Críticas', icon: Zap, color: 'text-red-400' },
]

function formatNum(n: number, decimals = 0) {
  return n.toLocaleString('pt-BR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
}

export function KpiCards({ kpis, loading }: KpiCardsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
      {cards.map(({ key, label, icon: Icon, color, decimals }) => (
        <div key={key} className="arandu-card flex items-center gap-3">
          <div className={`rounded-lg bg-arandu-bg p-3 ${color} light:bg-slate-100`}>
            <Icon size={20} />
          </div>
          <div>
            <p className="text-xs text-arandu-muted light:text-slate-500">{label}</p>
            <p className="text-xl font-bold text-slate-100 light:text-slate-900">
              {loading || !kpis ? '—' : formatNum(kpis[key], decimals)}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
