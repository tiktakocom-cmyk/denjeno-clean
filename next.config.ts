import type { NextConfig } from 'next'

const basePath = process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? ''
const staticPages = Boolean(basePath) || process.env.NEXT_PUBLIC_PAGES_EXPORT === '1'
const isDev = process.env.NODE_ENV === 'development'

const config: NextConfig = {
  poweredByHeader: false,
  ...(staticPages && { basePath, output: 'export', trailingSlash: true, images: { unoptimized: true } }),
  turbopack: { root: process.cwd() },
  // Allow the Arena preview hosts to load the dev server (dev-only; static export unaffected).
  ...(!staticPages && { allowedDevOrigins: ['**.e2b.app'] }),
  ...(!staticPages && { async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        // Keep the iframe-embedding block for production, but allow the Arena preview
        // environment to embed the dev server.
        ...(!isDev ? [{ key: 'X-Frame-Options', value: 'DENY' }] : []),
      ],
    }]
  } }),
}

export default config
