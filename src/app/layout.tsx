import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Gestor de Empleados',
  description: 'Sistema de gestión de empleados moderno y eficiente',
  keywords: ['empleados', 'gestión', 'recursos humanos', 'dashboard'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <div className="min-h-screen bg-gray-50">
          <header className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                <div className="flex items-center">
                  <h1 className="text-xl font-semibold text-gray-900">
                    Gestor de Empleados
                  </h1>
                </div>
                <nav className="hidden md:flex space-x-8">
                  <a
                    href="/"
                    className="text-gray-900 hover:text-blue-600 transition-colors"
                  >
                    Dashboard
                  </a>
                  <a
                    href="/empleados"
                    className="text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    Empleados
                  </a>
                  <a
                    href="/reportes"
                    className="text-gray-500 hover:text-blue-600 transition-colors"
                  >
                    Reportes
                  </a>
                </nav>
              </div>
            </div>
          </header>
          <main>{children}</main>
        </div>
      </body>
    </html>
  )
}