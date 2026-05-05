import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'VPR Detail LLC | Premium Car Detailing',
  description: 'Professional mobile and local auto detailing services with pride and precision.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
