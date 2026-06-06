import axios from 'axios'
import type {
  FilterOptions,
  Filters,
  Kpis,
  MapCenter,
  MapPoint,
  RecursoRow,
  SeriePoint,
} from '../types'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
    ? `${import.meta.env.VITE_API_URL}/api/v1`
    : '/api/v1',
  timeout: 30000,
})

function filterParams(filters: Filters): Record<string, string> {
  return {
    estado: filters.estado,
    municipio: filters.municipio,
    regiao: filters.regiao,
    bacia: filters.bacia,
    tipo_recurso: filters.tipo_recurso,
    criticidade: filters.criticidade,
    periodo: filters.periodo,
  }
}

export async function fetchFilterOptions(estado: string): Promise<FilterOptions> {
  const { data } = await api.get<FilterOptions>('/filtros/opcoes', { params: { estado } })
  return data
}

export async function fetchKpis(filters: Filters): Promise<Kpis> {
  const { data } = await api.get<Kpis>('/dashboard/kpis', { params: filterParams(filters) })
  return data
}

export async function fetchSerie(indicador: string, periodo: string): Promise<SeriePoint[]> {
  const { data } = await api.get<SeriePoint[]>(`/dashboard/series/${indicador}`, { params: { periodo } })
  return data
}

export async function fetchRanking(filters: Filters): Promise<Record<string, unknown>[]> {
  const { data } = await api.get('/dashboard/ranking', { params: filterParams(filters) })
  return data
}

export async function fetchVolumeBacia(estado: string): Promise<Record<string, unknown>[]> {
  const { data } = await api.get('/dashboard/volume-bacia', { params: { estado } })
  return data
}

export async function fetchVulnerabilidade(estado: string): Promise<Record<string, unknown>[]> {
  const { data } = await api.get('/dashboard/vulnerabilidade', { params: { estado } })
  return data
}

export async function fetchTabela(filters: Filters, busca = ''): Promise<RecursoRow[]> {
  const { data } = await api.get<RecursoRow[]>('/dashboard/tabela', {
    params: { ...filterParams(filters), busca },
  })
  return data
}

export async function fetchMapPoints(filters: Filters, layers: string[]): Promise<MapPoint[]> {
  const { data } = await api.get<MapPoint[]>('/dashboard/mapa/pontos', {
    params: { ...filterParams(filters), layers: layers.join(',') },
  })
  return data
}

export async function fetchMapCenter(estado: string): Promise<MapCenter> {
  const { data } = await api.get<MapCenter>('/dashboard/mapa/centro', { params: { estado } })
  return data
}
