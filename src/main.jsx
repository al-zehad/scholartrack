import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/inter'
import App from './App.jsx'
import './styles/tokens.css'
import './styles/global.css'

// Entry point: mounts the React tree into the #root element from index.html.
// Token styles are imported before global styles so base rules can use them.
// BrowserRouter is added here so route-based screens (Milestone 03) can be
// introduced without touching this file again.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
