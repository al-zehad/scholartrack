import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite configuration for ScholarTrack.
// The React plugin enables JSX transformation and Fast Refresh during development.
export default defineConfig({
  plugins: [react()],
})
