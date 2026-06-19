import fs from 'fs'
import path from 'path' 

// Automatically rename files with spaces/special chars in public/images to safe URL-friendly names
try {
  const imagesDir = path.join(process.cwd(), 'public', 'images')

  if (fs.existsSync(imagesDir)) {
    const files = fs.readdirSync(imagesDir)

    files.forEach((file) => {
      if (file.includes(' ') || file.includes('(') || file.includes(')')) {
        const cleanName = file
          .replace(/\s+/g, '-')
          .replace(/[()]/g, '')
          .toLowerCase()

        const oldPath = path.join(imagesDir, file)
        const newPath = path.join(imagesDir, cleanName)

        if (oldPath !== newPath && !fs.existsSync(newPath)) {
          fs.renameSync(oldPath, newPath)
          console.log(`[Config] Renamed image: ${file} -> ${cleanName}`)
        }
      }
    })
  }
} catch (err) {
  console.error('[Config] Error renaming images:', err)
}

const contentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.me;
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: blob: https://api.dicebear.com https://*.dicebear.com https://cdn.sanity.io;
  font-src 'self' data:;
  connect-src 'self' ws: wss: http://localhost:* https://vitals.vercel-analytics.com https://*.sanity.io https://*.api.sanity.io;
  frame-src 'self' https://maps.google.com https://www.google.com;
  media-src 'self' https://cdn.sanity.io;
`.replace(/\s{2,}/g, ' ').trim()

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },

  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    formats: ['image/avif', 'image/webp'],

    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'api.dicebear.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        pathname: '/**',
      },
    ],
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Content-Security-Policy',
            value: contentSecurityPolicy,
          },
        ],
      },
    ]
  },
}

export default nextConfig