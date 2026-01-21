// SEO and Analytics utilities
export function generateStructuredData(
  type: 'person' | 'website' | 'project',
  data: any
) {
  const baseUrl = 'https://jesusegomez.dev'

  switch (type) {
    case 'person':
      return {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Jesus Emanuel Gomez',
        jobTitle: 'Full-Stack Developer',
        url: baseUrl,
        sameAs: [
          'https://github.com/JesusEGomez',
          'https://linkedin.com/in/jesus-emanuel-gomez-dev',
          'https://twitter.com/jesusegomez_dev',
        ],
        worksFor: {
          '@type': 'Organization',
          name: 'Freelance Developer',
        },
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'Argentina',
        },
        knowsAbout: [
          'React',
          'Next.js',
          'TypeScript',
          'Angular',
          'Node.js',
          'PostgreSQL',
          'MongoDB',
          'C#',
          '.NET',
          'Web Development',
        ],
      }

    case 'website':
      return {
        '@context': 'https://schema.org',
        '@type': 'Website',
        '@id': `${baseUrl}/#website`,
        url: baseUrl,
        name: 'Jesus Emanuel Gomez - Full-Stack Developer Portfolio',
        description:
          'Portfolio profesional de Jesus Emanuel Gomez, desarrollador Full-Stack especializado en React, Next.js, Angular y .NET.',
        publisher: {
          '@type': 'Person',
          name: 'Jesus Emanuel Gomez',
        },
        inLanguage: ['es', 'en'],
      }

    case 'project':
      return {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: data.title,
        description: data.shortDescription,
        url: `${baseUrl}/projects/${data.id}`,
        author: {
          '@type': 'Person',
          name: 'Jesus Emanuel Gomez',
        },
        programmingLanguage: data.tech,
        dateCreated: data.dateCreated || new Date().toISOString(),
        keywords: data.tags?.join(', '),
      }

    default:
      return null
  }
}

export function generateOpenGraphImage(title: string, description?: string) {
  const baseUrl = 'https://jesusegomez.dev'

  // For now, return a default OG image, but you could generate dynamic ones
  return {
    url: `${baseUrl}/og-image.png`,
    width: 1200,
    height: 630,
    alt: `${title} - Jesus Emanuel Gomez Portfolio`,
    type: 'image/png',
  }
}

export const defaultMetadata = {
  metadataBase: new URL('https://jesusegomez.dev'),
  title: {
    template: '%s | Jesus Emanuel Gomez - Full-Stack Developer',
    default: 'Jesus Emanuel Gomez - Full-Stack Developer Portfolio',
  },
  description:
    'Portfolio profesional de Jesus Emanuel Gomez, desarrollador Full-Stack con 2+ años de experiencia. Especialista en React, Next.js, Angular, TypeScript, .NET y bases de datos.',
  keywords: [
    'Jesus Emanuel Gomez',
    'desarrollador full-stack',
    'portfolio programador',
    'React developer Argentina',
    'Next.js developer',
    'Angular developer',
    'TypeScript developer',
    '.NET developer',
    'desarrollador web',
    'programador freelance',
    'frontend developer',
    'backend developer',
  ],
  authors: [{ name: 'Jesus Emanuel Gomez', url: 'https://jesusegomez.dev' }],
  creator: 'Jesus Emanuel Gomez',
  publisher: 'Jesus Emanuel Gomez',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large' as const,
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    alternateLocale: ['en_US'],
    url: 'https://jesusegomez.dev',
    siteName: 'Jesus Emanuel Gomez Portfolio',
    title: 'Jesus Emanuel Gomez - Full-Stack Developer Portfolio',
    description:
      'Portfolio profesional de Jesus Emanuel Gomez, desarrollador Full-Stack especializado en tecnologías modernas como React, Next.js, Angular y .NET.',
    images: [
      generateOpenGraphImage('Jesus Emanuel Gomez - Full-Stack Developer'),
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jesus Emanuel Gomez - Full-Stack Developer',
    description:
      'Desarrollador Full-Stack especializado en React, Next.js, Angular y .NET',
    site: '@jesusegomez_dev',
    creator: '@jesusegomez_dev',
    images: ['/og-image.png'],
  },
  verification: {
    google: 'your-google-site-verification-code',
    // yandex: 'your-yandex-verification-code',
    // yahoo: 'your-yahoo-verification-code',
  },
  alternates: {
    canonical: 'https://jesusegomez.dev',
    languages: {
      'es-AR': 'https://jesusegomez.dev',
      'en-US': 'https://jesusegomez.dev/en',
    },
  },
  category: 'Technology',
}
