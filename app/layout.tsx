import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TabSuspend — Automatically Suspend Memory-Heavy Browser Tabs',
  description: 'Browser extension that monitors tab memory usage and automatically suspends tabs based on usage patterns and memory thresholds. Save RAM, boost performance.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1fc348fd-9f03-49ce-8652-4720c1894cba"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
