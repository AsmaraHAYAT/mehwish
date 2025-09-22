import './globals.css'
import Link from 'next/link'
import { ReactNode } from 'react'

export const metadata = {
  title: 'Two Images Demo',
  description: 'Next.js 15 + TailwindCSS + TypeScript',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <header className="bg-blue-600 text-white">
          <nav className="container mx-auto flex gap-6 p-4">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/about" className="hover:underline">About</Link>
            <Link href="/contact" className="hover:underline">Contact</Link>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="bg-gray-100 text-center p-4 text-sm">
          © 2025 Two Images Demo
        </footer>
      </body>
    </html>
  )
}
