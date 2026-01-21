'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLocale } from '@/contexts/locale-context'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet'
import { Globe, Menu } from 'lucide-react'
import { useState } from 'react'

export function Header() {
  const pathname = usePathname()
  const { t, locale, setLocale } = useLocale()
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/projects', label: t.nav.projects },
    { href: '/resume', label: t.nav.resume },
    { href: '/contact', label: t.nav.contact },
  ]

  const handleNavClick = () => {
    setIsOpen(false)
  }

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

          <div className="flex items-center gap-4">
            {/* Desktop Navigation */}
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

            {/* Language Toggle Button */}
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

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="md:hidden"
                  aria-label="Open menu"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] sm:w-[350px]">
                <SheetHeader>
                  <SheetTitle className="text-left">
                    {'<Developer />'}
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-4 mt-6">
                  {navItems.map(item => (
                    <SheetClose asChild key={item.href}>
                      <Link
                        href={item.href}
                        onClick={handleNavClick}
                        className={`text-left py-3 px-2 rounded-md transition-colors hover:bg-accent hover:text-accent-foreground ${
                          pathname === item.href
                            ? 'bg-accent text-accent-foreground font-medium'
                            : 'text-muted-foreground'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                  ))}
                  <div className="border-t pt-4 mt-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setLocale(locale === 'en' ? 'es' : 'en')
                        handleNavClick()
                      }}
                      className="w-full justify-start gap-2"
                    >
                      <Globe className="h-4 w-4" />
                      {locale === 'en'
                        ? 'Cambiar a Español'
                        : 'Change to English'}
                    </Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </header>
    </>
  )
}
