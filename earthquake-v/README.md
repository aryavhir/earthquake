# Earthquake Visualizer (React + Leaflet)

Visualize recent earthquakes from the USGS feed on an interactive map.

## Tech
- React + Vite + TypeScript
- Leaflet via `react-leaflet`
- Plain CSS

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## StackBlitz
- Open this folder on StackBlitz and it will auto-install and run.
- Ensure internet access is allowed so the USGS API and OSM tiles load.

## Notes
- Data source: `https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson`
- Markers are sized and colored by magnitude; popups show details.
