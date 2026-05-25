import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API Response Time Monitor — Track Uptime & Latency Globally',
  description: 'Monitor API endpoints from multiple geographic locations. Track response times, uptime, and get instant alerts when performance degrades. $14/mo.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a4a705d4-a2e5-4242-8d73-8bbf4ebac7a2"></script>
      </head>
      <body style={{ backgroundColor: '#0d1117', color: '#c9d1d9', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
