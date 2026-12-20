import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { render } from './lib/seo.js'

// Dev-server twin of the rewrites in vercel.json: same URLs, same generated output.
function seoDev() {
  return {
    name: 'seo-dev',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const { pathname } = new URL(req.url, 'http://localhost')
        let kind
        let region
        if (pathname === '/robots.txt') kind = 'robots'
        else if (pathname === '/sitemap.xml') kind = 'index'
        else if (pathname === '/global-sitemap.xml') kind = 'global'
        else {
          const match = pathname.match(/^\/([^/]+)\/sitemap\.xml$/)
          if (!match) return next()
          kind = 'region'
          region = match[1]
        }
        const out = render({ kind, region, origin: `http://${req.headers.host}` })
        if (!out) {
          res.statusCode = 404
          return res.end('Not found')
        }
        res.setHeader('Content-Type', out.type)
        res.end(out.body)
      })
    },
  }
}

// https://vite.dev/config/
const deployedAt = new Date().toISOString()

export default defineConfig({
  plugins: [react(), tailwindcss(), seoDev()],
  define: {
    __DEPLOYED_AT__: JSON.stringify(deployedAt),
  },
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('framer-motion') || id.includes('motion-')) return 'motion'
          if (id.includes('lucide-react')) return 'icons'
          if (id.includes('react-hook-form')) return 'forms'
          return 'vendor'
        },
      },
    },
  },
})
