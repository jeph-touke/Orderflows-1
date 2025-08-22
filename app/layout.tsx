import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'OrderFlow - Gestion des Commandes',
  description: 'SaaS de gestion des commandes',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <div className="flex h-screen bg-gray-100">
          <div className="w-64 bg-slate-900 text-white p-4">
            <h1 className="text-2xl font-bold mb-8">OrderFlow</h1>
            <nav className="space-y-2">
              <a href="/" className="flex items-center gap-3 p-3 rounded-lg bg-slate-800 text-white">
                Dashboard
              </a>
              <a href="/orders" className="flex items-center gap-3 p-3 rounded-lg text-slate-300 hover:bg-slate-800">
                Commandes
              </a>
              <a href="/customers" className="flex items-center gap-3 p-3 rounded-lg text-slate-300 hover:bg-slate-800">
                Clients
              </a>
              <a href="/inventory" className="flex items-center gap-3 p-3 rounded-lg text-slate-300 hover:bg-slate-800">
                Stocks
              </a>
              <a href="/settings" className="flex items-center gap-3 p-3 rounded-lg text-slate-300 hover:bg-slate-800">
                Paramètres
              </a>
            </nav>
          </div>
          <main className="flex-1 p-6 overflow-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
