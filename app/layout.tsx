import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Affiliate Marketing Agent',
  description: 'Automated affiliate marketing system',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
