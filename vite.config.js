import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Vercel serves /api/chat in production. This runs the same function under `npm run dev`.
const devApi = (env) => ({
  name: 'dev-api',
  apply: 'serve',
  configureServer(server) {
    process.env.GROQ_API_KEY ||= env.GROQ_API_KEY || env.VITE_GROQ_API_KEY || ''
    server.middlewares.use('/api/chat', async (req, res) => {
      if (req.method !== 'POST') { res.statusCode = 405; return res.end() }
      const chunks = []
      for await (const c of req) chunks.push(c)
      const { POST } = await server.ssrLoadModule('/api/chat.js')
      const out = await POST(new Request(`http://${req.headers.host}/api/chat`, {
        method: 'POST', headers: req.headers, body: Buffer.concat(chunks),
      }))
      res.statusCode = out.status
      res.setHeader('Content-Type', 'application/json')
      res.end(await out.text())
    })
  },
})

export default defineConfig(({ mode }) => ({
  plugins: [
    tailwindcss(),
    react(),
    devApi(loadEnv(mode, process.cwd(), '')),
  ],
}))
