import type { NextConfig } from 'next'

const basePath = process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? ''

const config: NextConfig = {
  poweredByHeader: false,
  ...(basePath && { basePath, output: 'export', trailingSlash: true, images: { unoptimized: true } }),
  turbopack: { root: process.cwd() },
  ...(!basePath && { async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'DENY' },
      ],
    }]
  } }),
}

export default config
