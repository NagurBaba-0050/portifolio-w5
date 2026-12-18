import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/sonner'
import { person } from '@/lib/data'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk', display: 'swap' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' })

const description = `${person.name} — ${person.role} at ${person.university}. Embedded systems, IoT and robotics projects built with Arduino, Raspberry Pi and MATLAB.`

export const metadata: Metadata = {
  title: `${person.name} · ECE Portfolio`,
  description,
  keywords: ['Elluru Nagur Baba', 'ECE', 'Embedded Systems', 'IoT', 'Arduino', 'Raspberry Pi', 'MATLAB', 'Portfolio'],
  authors: [{ name: person.name, url: person.github }],
  openGraph: {
    title: `${person.name} · ECE Portfolio`,
    description,
    type: 'website',
    images: [{ url: '/images/greenhouse-1.png', width: 1024, height: 1024, alt: 'Greenhouse monitoring system prototype' }],
  },
  twitter: { card: 'summary_large_image', title: `${person.name} · ECE Portfolio`, description },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0a0f1c' },
    { media: '(prefers-color-scheme: light)', color: '#f3f6fa' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrains.variable} bg-background`}
    >
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          {children}
          <Toaster position="bottom-center" />
        </ThemeProvider>
      </body>
    </html>
  )
}
