export type EarthquakeFeature = {
  id: string
  magnitude: number | null
  place: string
  time: number
  depthKm: number | null
  coordinates: [number, number]
  url: string
}

export type UseEarthquakesState = {
  data: EarthquakeFeature[] | null
  loading: boolean
  error: string | null
  lastUpdated: number | null
}


