import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stripe Payment Intent Debugger — Debug Failed Payments Instantly',
  description: 'Analyze failed Stripe payment intents with actionable fixes and customer communication templates. Built for e-commerce developers processing $10k+/month.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="51d013b6-86d8-45eb-8788-67f995d0725c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
