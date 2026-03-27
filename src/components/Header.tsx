import { useState } from 'react'
import { Menu, X, Phone, Home } from 'lucide-react'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-dark-950/90 backdrop-blur-md border-b border-dark-700/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-brand-500 rounded-lg flex items-center justify-center group-hover:bg-brand-400 transition-colors">
              <Home className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <span className="block text-sm sm:text-base font-bold text-white">One Stop</span>
              <span className="block text-xs text-brand-400">Handyman Service</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-dark-300 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="tel:5208911004"
              className="hidden sm:inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-400 text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors"
            >
              <Phone className="w-4 h-4" />
              (520) 891-1004
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-dark-300 hover:text-white"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-dark-900 border-t border-dark-700/50">
          <nav className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-dark-300 hover:text-white hover:bg-dark-800 px-4 py-3 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:5208911004"
              className="mt-2 flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-400 text-white font-semibold px-5 py-3 rounded-lg transition-colors"
            >
              <Phone className="w-4 h-4" />
              (520) 891-1004
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
