'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLocale } from '@/contexts/locale-context'
import { Button } from '@/components/ui/button'
import { Globe } from 'lucide-react'

export function Header() {
  const pathname = usePathname()
  const { t, locale, setLocale } = useLocale()

  const navItems = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/projects', label: t.nav.projects },
    { href: '/resume', label: t.nav.resume },
    { href: '/contact', label: t.nav.contact },
  ]

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:rounded-md"
      >
        Skip to main content
      </a>
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <nav
          className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8"
          role="navigation"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className="text-lg sm:text-xl font-mono font-bold text-primary hover:text-primary/80 transition-colors"
          >
            {'<Developer />'}
          </Link>

          <div className="flex items-center gap-8">
            <ul className="hidden md:flex items-center gap-8">
              {navItems.map(item => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`text-sm font-medium transition-colors hover:text-primary ${
                      pathname === item.href
                        ? 'text-foreground'
                        : 'text-muted-foreground'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocale(locale === 'en' ? 'es' : 'en')}
              aria-label="Toggle language"
              className="gap-2"
            >
              <Globe className="h-4 w-4" />
              {locale.toUpperCase()}
            </Button>
          </div>
        </nav>
      </header>
    </>
  )
}
