import { useState, useCallback } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Header } from '../components/layout/Header'
import { Sidebar } from '../components/layout/Sidebar'
import { KpiCards } from '../components/dashboard/KpiCards'
import { MapView } from '../components/dashboard/MapView'
import { Charts } from '../components/dashboard/Charts'
import { Analysis } from '../components/dashboard/Analysis'
import { DataTable } from '../components/dashboard/DataTable'
import { useTheme } from '../context/ThemeContext'
import {
  fetchFilterOptions, fetchKpis, fetchSerie, fetchRanking,
  fetchVolumeBacia, fetchVulnerabilidade, fetchTabela,
  fetchMapPoints, fetchMapCenter,
} from '../api/client'
import { DEFAULT_FILTERS, type Filters } from '../types'

export function DashboardPage() {
  const { theme } = useTheme()
  const qc = useQueryClient()
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mapLayers, setMapLayers] = useState(['municipios', 'reservatorios', 'estacoes_hidro'])
  const [tableSearch, setTableSearch] = useState('')
  const [lastUpdate, setLastUpdate] = useState(new Date().toLocaleString('pt-BR'))

  const { data: filterOptions } = useQuery({
    queryKey: ['filterOptions', filters.estado],
    queryFn: () => fetchFilterOptions(filters.estado),
  })

  const queryFilters = { ...filters }

  const { data: kpis, isLoading: kpisLoading } = useQuery({
    queryKey: ['kpis', queryFilters],
    queryFn: () => fetchKpis(queryFilters),
  })

  const { data: reservatorios } = useQuery({
    queryKey: ['serie', 'nivel_reservatorio', filters.periodo],
    queryFn: () => fetchSerie('nivel_reservatorio', filters.periodo),
  })

  const { data: chuvas } = useQuery({
    queryKey: ['serie', 'chuva', filters.periodo],
    queryFn: () => fetchSerie('chuva', filters.periodo),
  })

  const { data: vazao } = useQuery({
    queryKey: ['serie', 'vazao', filters.periodo],
    queryFn: () => fetchSerie('vazao', filters.periodo),
  })

  const { data: ranking } = useQuery({
    queryKey: ['ranking', queryFilters],
    queryFn: () => fetchRanking(queryFilters),
  })

  const { data: volume } = useQuery({
    queryKey: ['volume', filters.estado],
    queryFn: () => fetchVolumeBacia(filters.estado),
  })

  const { data: vulnerabilidade } = useQuery({
    queryKey: ['vuln', filters.estado],
    queryFn: () => fetchVulnerabilidade(filters.estado),
  })

  const { data: tabela, isLoading: tabelaLoading } = useQuery({
    queryKey: ['tabela', queryFilters, tableSearch],
    queryFn: () => fetchTabela(queryFilters, tableSearch),
  })

  const { data: mapPoints } = useQuery({
    queryKey: ['mapPoints', queryFilters, mapLayers],
    queryFn: () => fetchMapPoints(queryFilters, mapLayers),
  })

  const { data: mapCenter } = useQuery({
    queryKey: ['mapCenter', filters.estado],
    queryFn: () => fetchMapCenter(filters.estado),
  })

  const handleFilterChange = useCallback((key: keyof Filters, value: string) => {
    setFilters((prev) => {
      const next = { ...prev, [key]: value }
      if (key === 'estado') {
        next.municipio = 'todos'
        next.bacia = 'todos'
      }
      return next
    })
    setLastUpdate(new Date().toLocaleString('pt-BR'))
  }, [])

  const handleRefresh = () => {
    qc.invalidateQueries()
    setLastUpdate(new Date().toLocaleString('pt-BR'))
  }

  const handleClear = () => {
    setFilters(DEFAULT_FILTERS)
    setTableSearch('')
    setLastUpdate(new Date().toLocaleString('pt-BR'))
  }

  return (
    <div className="min-h-screen bg-arandu-bg light:bg-slate-50">
      <Header lastUpdate={lastUpdate} />
      <div className="flex">
        <Sidebar
          filters={filters}
          options={filterOptions}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed((c) => !c)}
          onChange={handleFilterChange}
          onRefresh={handleRefresh}
          onClear={handleClear}
        />
        <main className="flex-1 space-y-6 overflow-x-hidden p-4 md:p-6">
          <KpiCards kpis={kpis} loading={kpisLoading} />

          <MapView
            points={mapPoints ?? []}
            center={mapCenter ?? { lat: -14.235, lon: -51.925, zoom: 4 }}
            layers={mapLayers}
            theme={theme}
            onLayersChange={setMapLayers}
            layerOptions={filterOptions?.camadas_mapa ?? []}
          />

          <section>
            <h2 className="mb-3 text-base font-semibold text-slate-200 light:text-slate-800">Evolução Temporal</h2>
            <Charts reservatorios={reservatorios} chuvas={chuvas} vazao={vazao} />
          </section>

          <section>
            <h2 className="mb-3 text-base font-semibold text-slate-200 light:text-slate-800">Análises Territoriais</h2>
            <Analysis ranking={ranking} volume={volume} vulnerabilidade={vulnerabilidade} />
          </section>

          <DataTable data={tabela} loading={tabelaLoading} onSearch={setTableSearch} />

          <footer className="flex flex-wrap justify-between border-t border-arandu-border pt-4 text-xs text-arandu-muted light:border-slate-200">
            <span>ARANDU © 2026 — Inteligência Territorial</span>
            <span className="text-arandu-accent">Cobertura Nacional • 27 UFs</span>
          </footer>
        </main>
      </div>
    </div>
  )
}
