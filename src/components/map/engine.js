import * as maplibregl from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import 'maplibre-gl/dist/maplibre-gl.css'
import { borders, coast } from 'src/services/map/outlines'

if (maplibregl.setWorkerUrl) maplibregl.setWorkerUrl(new URL(workerUrl, document.baseURI).href)
const base = () => new URL(import.meta.env.BASE_URL || './', document.baseURI).href
export const colors = { site: '#d0ab62', artefact: '#efe6d2', museum: '#7fa9cf', monument: '#c98f52', cave: '#d4603f', wreck: '#4fb0a6', disputed: '#c48bd0', lost: '#e0526c', custody: '#9fd08c' }
export const icons = { site: 'foundation', artefact: 'diamond', museum: 'museum', monument: 'account_balance', cave: 'landscape', wreck: 'sailing', disputed: 'balance', lost: 'search_off', custody: 'inventory_2' }

/** Self-hosted style: relief tiles made for this atlas plus Natural Earth borders. No token, no outside requests. */
export const style = (dark, projection, online) => ({
  version: 8, projection: { type: projection },
  sky: { 'atmosphere-blend': dark ? 0.7 : 0.35 },
  sources: {
    relief: { type: 'raster', tiles: [`${base()}tiles/${dark ? 'dark' : 'light'}/{z}/{x}/{y}.webp`], tileSize: 512, maxzoom: 2, attribution: 'Relief: NASA; borders: Natural Earth' },
    borders: { type: 'geojson', data: borders }, coast: { type: 'geojson', data: coast },
    ...(online && { osm: { type: 'raster', tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'], tileSize: 256, maxzoom: 19, attribution: '© OpenStreetMap contributors' } })
  },
  layers: [
    { id: 'bg', type: 'background', paint: { 'background-color': dark ? '#0b1322' : '#b9c6c2' } },
    { id: 'relief', type: 'raster', source: 'relief', paint: { 'raster-fade-duration': 150 } },
    ...(online ? [{ id: 'osm', type: 'raster', source: 'osm', minzoom: 5, paint: { 'raster-opacity': ['interpolate', ['linear'], ['zoom'], 5, 0, 6.5, 1] } }] : []),
    { id: 'coast', type: 'line', source: 'coast', paint: { 'line-color': dark ? '#e3c98e' : '#4d4a3a', 'line-width': ['interpolate', ['linear'], ['zoom'], 1, 0.5, 6, 1.6], 'line-opacity': dark ? 0.55 : 0.6 } },
    { id: 'borders', type: 'line', source: 'borders', paint: { 'line-color': dark ? '#e9dcc0' : '#4b3c26', 'line-width': ['interpolate', ['linear'], ['zoom'], 1, 0.3, 6, 1.1], 'line-opacity': 0.32, 'line-dasharray': [3, 2] } }
  ]
})
export const dot = (kind, big) => { const e = document.createElement('span'); e.className = `mdot${big ? ' big' : ''}`; e.style.setProperty('--c', colors[kind] || colors.site); return e }
export { maplibregl }
