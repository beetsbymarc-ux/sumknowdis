import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Global SVG Noise Filter Definition */}
    <svg className="hidden">
      <filter id="noiseFilter">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.6"
          stitchTiles="stitch"
        />
      </filter>
    </svg>
    <div className="noise-overlay" style={{ filter: 'url(#noiseFilter)' }}></div>
    <App />
  </StrictMode>,
)
