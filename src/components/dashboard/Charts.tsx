import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import type { SeriePoint } from '../../types'

interface ChartsProps {
  reservatorios?: SeriePoint[]
  chuvas?: SeriePoint[]
  vazao?: SeriePoint[]
  loading?: boolean
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="arandu-card">
      <h3 className="mb-3 text-sm font-semibold text-slate-300 light:text-slate-700">{title}</h3>
      <div className="h-56">{children}</div>
    </div>
  )
}

const tickStyle = { fill: '#94A3B8', fontSize: 11 }
const gridColor = '#334155'

export function Charts({ reservatorios, chuvas, vazao, loading }: ChartsProps) {
  if (loading) {
    return (
      <div className="grid gap-4 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="arandu-card h-64 animate-pulse" />
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <ChartCard title="Evolução dos Reservatórios">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={reservatorios}>
            <CartesianGrid stroke={gridColor} strokeDasharray="3 3" />
            <XAxis dataKey="data" tick={tickStyle} tickFormatter={(v) => v.slice(5, 10)} />
            <YAxis tick={tickStyle} />
            <Tooltip contentStyle={{ background: '#1E293B', border: '1px solid #334155' }} />
            <Line type="monotone" dataKey="valor" stroke="#2563EB" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Evolução das Chuvas">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chuvas}>
            <CartesianGrid stroke={gridColor} strokeDasharray="3 3" />
            <XAxis dataKey="data" tick={tickStyle} tickFormatter={(v) => v.slice(5, 10)} />
            <YAxis tick={tickStyle} />
            <Tooltip contentStyle={{ background: '#1E293B', border: '1px solid #334155' }} />
            <Bar dataKey="valor" fill="#2563EB" opacity={0.8} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Tendência de Vazão">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={vazao}>
            <CartesianGrid stroke={gridColor} strokeDasharray="3 3" />
            <XAxis dataKey="data" tick={tickStyle} tickFormatter={(v) => v.slice(5, 10)} />
            <YAxis tick={tickStyle} />
            <Tooltip contentStyle={{ background: '#1E293B', border: '1px solid #334155' }} />
            <Line type="monotone" dataKey="valor" stroke="#10B981" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  )
}
