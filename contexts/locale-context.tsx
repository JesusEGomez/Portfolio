'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import { translations } from '@/lib/i18n'

type LocaleCode = 'en' | 'es'

interface LocaleContextType {
  locale: LocaleCode
  setLocale: (locale: LocaleCode) => void
  t: typeof translations.en
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<LocaleCode>('es')

  return (
    <LocaleContext.Provider
      value={{ locale, setLocale, t: translations[locale] }}
    >
      {children}
    </LocaleContext.Provider>
  )
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) {
    throw new Error('useLocale must be used within LocaleProvider')
  }
  return context
}
