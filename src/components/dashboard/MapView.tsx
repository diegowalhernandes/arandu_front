import { useEffect, useMemo } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup, Tooltip, useMap } from 'react-leaflet'
import type { MapPoint, MapCenter } from '../../types'
import { STATUS_COLORS, STATUS_LABELS } from '../../types'

interface MapViewProps {
  points: MapPoint[]
  center: MapCenter
  layers: string[]
  theme: 'dark' | 'light'
  onLayersChange: (layers: string[]) => void
  layerOptions: { label: string; value: string }[]
}

function MapController({ center }: { center: MapCenter }) {
  const map = useMap()
  useEffect(() => {
    map.setView([center.lat, center.lon], center.zoom)
  }, [map, center.lat, center.lon, center.zoom])
  return null
}

export function MapView({ points, center, layers, theme, onLayersChange, layerOptions }: MapViewProps) {
  const tileUrl = theme === 'dark'
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png'

  const filtered = useMemo(() => {
    const layerSet = new Set(layers)
    return points.filter((p) => {
      if (p.camada === 'municipios') return layerSet.has('municipios')
      if (p.camada === 'reservatorios') return layerSet.has('reservatorios') || layerSet.has('nascentes')
      if (p.camada === 'estacoes') return layerSet.has('estacoes_hidro') || layerSet.has('estacoes_meteo')
      return true
    })
  }, [points, layers])

  const toggleLayer = (value: string) => {
    onLayersChange(
      layers.includes(value) ? layers.filter((l) => l !== value) : [...layers, value],
    )
  }

  return (
    <div className="arandu-card !p-0 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-arandu-border p-4 light:border-slate-200">
        <h2 className="text-base font-semibold text-slate-200 light:text-slate-800">Mapa Territorial — Brasil</h2>
        <div className="flex flex-wrap gap-2">
          {layerOptions.map((l) => (
            <label key={l.value} className="flex cursor-pointer items-center gap-1 text-xs text-arandu-muted light:text-slate-600">
              <input
                type="checkbox"
                checked={layers.includes(l.value)}
                onChange={() => toggleLayer(l.value)}
                className="accent-blue-600"
              />
              {l.label}
            </label>
          ))}
        </div>
      </div>
      <div className="h-[50vh] min-h-[400px] p-2">
        <MapContainer center={[center.lat, center.lon]} zoom={center.zoom} className="h-full w-full" scrollWheelZoom>
          <TileLayer url={tileUrl} attribution='&copy; <a href="https://carto.com/">CARTO</a>' />
          <MapController center={center} />
          {filtered.map((p) => (
            <CircleMarker
              key={p.id}
              center={[p.lat, p.lon]}
              radius={p.tipo === 'municipio' ? 8 : 6}
              pathOptions={{
                color: STATUS_COLORS[p.status] ?? '#2563EB',
                fillColor: STATUS_COLORS[p.status] ?? '#2563EB',
                fillOpacity: 0.75,
                weight: 2,
              }}
            >
              <Popup>
                <strong>{p.nome}</strong><br />
                {STATUS_LABELS[p.status] ?? p.status}<br />
                {p.estado} — {p.tipo}
                {p.valor != null && <><br />Valor: {p.valor.toFixed(1)}</>}
              </Popup>
              <Tooltip>{p.nome}</Tooltip>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
    </div>
  )
}
