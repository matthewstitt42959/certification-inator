import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { handleTutor } from './server/tutor.js'

// Runs the tutor backend inside `npm run dev` and `npm run preview`, so the API
// key stays in Node and never reaches the browser.
function tutorBackend() {
  const mount = (server) => {
    server.middlewares.use('/api/tutor', (req, res, next) => handleTutor(req, res).catch(next))
  }
  return { name: 'tutor-backend', configureServer: mount, configurePreviewServer: mount }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  for (const name of ['ANTHROPIC_API_KEY', 'TUTOR_MODEL']) {
    if (env[name] && !process.env[name]) process.env[name] = env[name]
  }
  return { plugins: [react(), tutorBackend()] }
})
