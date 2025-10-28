import { useEffect, useMemo, useState } from 'react'
import type { EarthquakeFeature, UseEarthquakesState } from '../types/earthquake'

const USGS_URL = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson'

export function useEarthquakes() {
  const [state, setState] = useState<UseEarthquakesState>({
    data: null,
    loading: true,
    error: null,
    lastUpdated: null,
  })

  useEffect(() => {
    let isActive = true

    async function load() {
      setState((s) => ({ ...s, loading: true, error: null }))
      try {
        const res = await fetch(USGS_URL, { cache: 'no-store' })
        if (!res.ok) throw new Error(`Network error ${res.status}`)
        const geo = await res.json()
        const features: EarthquakeFeature[] = (geo.features || []).map((f: any) => {
          const id: string = f.id
          const magnitude: number | null = f.properties?.mag ?? null
          const place: string = f.properties?.place ?? 'Unknown location'
          const time: number = f.properties?.time ?? Date.now()
          const url: string = f.properties?.url ?? ''
          const coords: number[] = f.geometry?.coordinates ?? []
          const depthKm: number | null = typeof coords[2] === 'number' ? coords[2] : null
          const lng = typeof coords[0] === 'number' ? coords[0] : 0
          const lat = typeof coords[1] === 'number' ? coords[1] : 0
          return {
            id,
            magnitude,
            place,
            time,
            depthKm,
            coordinates: [lat, lng],
            url,
          }
        })
        if (!isActive) return
        setState({ data: features, loading: false, error: null, lastUpdated: Date.now() })
      } catch (e: any) {
        if (!isActive) return
        setState({ data: null, loading: false, error: e?.message || 'Failed to load', lastUpdated: null })
      }
    }

    load()
    const interval = setInterval(load, 5 * 60 * 1000)
    return () => {
      isActive = false
      clearInterval(interval)
    }
  }, [])

  const summary = useMemo(() => {
    if (!state.data) return null
    const count = state.data.length
    const maxMag = state.data.reduce((m, f) => (f.magnitude != null ? Math.max(m, f.magnitude) : m), 0)
    return { count, maxMag }
  }, [state.data])

  return { ...state, summary }
}


