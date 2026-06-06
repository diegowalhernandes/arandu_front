import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ScatterChart, Scatter, LineChart, Line,
} from 'recharts'

interface AnalysisProps {
  ranking?: Record<string, unknown>[]
  volume?: Record<string, unknown>[]
  vulnerabilidade?: Record<string, unknown>[]
  loading?: boolean
}

const tickStyle = { fill: '#94A3B8', fontSize: 11 }

export function Analysis({ ranking, volume, vulnerabilidade, loading }: AnalysisProps) {
  if (loading) {
    return <div className="grid gap-4 md:grid-cols-2"><div className="arandu-card h-64 animate-pulse" /><div className="arandu-card h-64 animate-pulse" /></div>
  }

  const rankData = (ranking ?? []).map((r) => ({
    nome: String(r.nome ?? '').slice(0, 15),
    indice: Number(r.indice_hidrico ?? 0),
  }))

  const volData = (volume ?? []).map((v) => ({
    bacia: String(v.bacia ?? '').replace(/_/g, ' '),
    volume: Number(v.volume_hm3 ?? 0),
  }))

  const vulnData = (vulnerabilidade ?? []).map((v) => ({
    regiao: String(v.regiao ?? ''),
    indice: Number(v.indice_hidrico ?? 0),
    pop: Number(v.populacao ?? 0),
  }))

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="arandu-card">
        <h3 className="mb-3 text-sm font-semibold">Municípios Mais Críticos</h3>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rankData} layout="vertical">
              <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
              <XAxis type="number" tick={tickStyle} />
              <YAxis type="category" dataKey="nome" tick={tickStyle} width={90} />
              <Tooltip contentStyle={{ background: '#1E293B', border: '1px solid #334155' }} />
              <Bar dataKey="indice" fill="#EF4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="arandu-card">
        <h3 className="mb-3 text-sm font-semibold">Vulnerabilidade por Região</h3>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart>
              <CartesianGrid stroke="#334155" />
              <XAxis type="number" dataKey="indice" name="Índice" tick={tickStyle} />
              <YAxis type="number" dataKey="pop" name="População" tick={tickStyle} />
              <Tooltip contentStyle={{ background: '#1E293B', border: '1px solid #334155' }} />
              <Scatter data={vulnData} fill="#2563EB" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="arandu-card">
        <h3 className="mb-3 text-sm font-semibold">Volume por Bacia</h3>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={volData}>
              <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
              <XAxis dataKey="bacia" tick={tickStyle} />
              <YAxis tick={tickStyle} />
              <Tooltip contentStyle={{ background: '#1E293B', border: '1px solid #334155' }} />
              <Bar dataKey="volume" fill="#133B5C" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="arandu-card">
        <h3 className="mb-3 text-sm font-semibold">Ranking Territorial</h3>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={rankData.map((r, i) => ({ pos: i + 1, indice: r.indice, nome: r.nome }))}>
              <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
              <XAxis dataKey="pos" tick={tickStyle} />
              <YAxis tick={tickStyle} />
              <Tooltip contentStyle={{ background: '#1E293B', border: '1px solid #334155' }} />
              <Line type="monotone" dataKey="indice" stroke="#2563EB" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
