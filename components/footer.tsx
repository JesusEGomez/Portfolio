'use client'

import Link from 'next/link'
import { useLocale } from '@/contexts/locale-context'
import { Github, Linkedin, Mail } from 'lucide-react'

export function Footer() {
  const { t } = useLocale()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border/40 bg-card" role="contentinfo">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 max-w-6xl mx-auto">
          <p className="text-xs sm:text-sm text-muted-foreground text-center md:text-left px-2">
            © {currentYear} Jesus Gomez. {t.footer.rights}
            <br className="md:hidden" />
            <span className="hidden md:inline"> • </span>
            {t.footer.built}
          </p>

          <div className="flex items-center gap-4">
            <Link
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </Link>
            <Link
              href="https://www.linkedin.com/in/jesus-emanuel-gomez-33a0ba244/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </Link>
            <Link
              href="mailto:jesus.emanuel.gomez77@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
