export interface FilterOption {
  label: string
  value: string
}

export interface Filters {
  estado: string
  municipio: string
  regiao: string
  bacia: string
  tipo_recurso: string
  criticidade: string
  periodo: string
}

export interface FilterOptions {
  estados: FilterOption[]
  municipios: FilterOption[]
  regioes: FilterOption[]
  bacias: FilterOption[]
  tipos_recurso: FilterOption[]
  criticidade: FilterOption[]
  periodos: FilterOption[]
  camadas_mapa: FilterOption[]
}

export interface Kpis {
  reservatorios_monitorados: number
  municipios_alerta: number
  volume_total_hm3: number
  populacao_impactada: number
  indice_hidrico_medio: number
  ocorrencias_criticas: number
}

export interface SeriePoint {
  data: string
  valor: number
  indicador: string
}

export interface MapPoint {
  id: string
  nome: string
  lat: number
  lon: number
  tipo: string
  status: string
  valor?: number | null
  camada: string
  estado: string
}

export interface MapCenter {
  lat: number
  lon: number
  zoom: number
}

export interface RecursoRow {
  id: string
  nome: string
  tipo: string
  municipio: string
  estado: string
  bacia: string
  regiao: string
  nivel_pct?: number | null
  volume_hm3?: number | null
  vazao_m3s?: number | null
  chuva_mm?: number | null
  status: string
  pop_impactada: number
}

export const DEFAULT_FILTERS: Filters = {
  estado: 'BR',
  municipio: 'todos',
  regiao: 'todos',
  bacia: 'todos',
  tipo_recurso: 'todos',
  criticidade: 'todas',
  periodo: '30d',
}

export const STATUS_COLORS: Record<string, string> = {
  normal: '#10B981',
  atencao: '#F59E0B',
  critico: '#EF4444',
  sem_dados: '#94A3B8',
}

export const STATUS_LABELS: Record<string, string> = {
  normal: 'Normal',
  atencao: 'Atenção',
  critico: 'Crítico',
  sem_dados: 'Sem dados',
}
