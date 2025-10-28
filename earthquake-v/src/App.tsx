import './App.css'
import MapView from './components/MapView'
import { useEarthquakes } from './hooks/useEarthquakes'

function App() {
  const { data, loading, error, lastUpdated, summary } = useEarthquakes()

  return (
    <div className="app">
      <header style={{ padding: '12px 16px', borderBottom: '1px solid #333' }}>
        <h1 style={{ margin: 0, fontSize: 22 }}>Earthquake Visualizer</h1>
        <div style={{ fontSize: 13, opacity: 0.8, marginTop: 4 }}>
          {lastUpdated ? `Last updated: ${new Date(lastUpdated).toLocaleTimeString()}` : 'Loading...'}
          {summary && ` • Quakes: ${summary.count} • Max Mag: ${summary.maxMag.toFixed(1)}`}
        </div>
        <div style={{ marginTop: 8, fontSize: 12 }}>
          <strong>Legend:</strong>
          <span style={{ marginLeft: 8, color: '#22c55e' }}>●&nbsp;<span style={{ color: 'inherit' }}>M &lt; 2.5</span></span>
          <span style={{ marginLeft: 12, color: '#f59e0b' }}>●&nbsp;<span style={{ color: 'inherit' }}>2.5–5</span></span>
          <span style={{ marginLeft: 12, color: '#ef4444' }}>●&nbsp;<span style={{ color: 'inherit' }}>≥ 5</span></span>
        </div>
      </header>

      {loading && (
        <div className="mapContainer" style={{ display: 'grid', placeItems: 'center' }}>
          <div>Loading earthquakes…</div>
        </div>
      )}

      {!loading && error && (
        <div className="mapContainer" style={{ display: 'grid', placeItems: 'center', padding: 16 }}>
          <div>
            <div style={{ marginBottom: 8 }}>Failed to load data: {error}</div>
            <button onClick={() => location.reload()}>Retry</button>
          </div>
        </div>
      )}

      {!loading && !error && data && <MapView quakes={data} />}
    </div>
  )
}

export default App
