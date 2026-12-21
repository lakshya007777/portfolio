import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ isPreview }) => ({
  appType: isPreview ? 'mpa' : 'spa',
  optimizeDeps: { entries: ['index.html'] },
  build: { copyPublicDir: false },
  plugins: [react(), tailwindcss(), {
    name: 'dev-resume',
    configureServer(server) {
      // The production PDF comes from the static build. Keep local downloads in sync too.
      server.middlewares.use('/lakshya-kumar-singh-resume.pdf', async (_req, res, next) => {
        try {
          const { createResume } = await server.ssrLoadModule('/scripts/resume.mjs')
          const content = await server.ssrLoadModule('/src/data/site.ts')
          const pdf = await createResume(content)
          res.setHeader('Content-Type', 'application/pdf')
          res.end(pdf)
        } catch (error) {
          next(error)
        }
      })
    },
  }],
}))
