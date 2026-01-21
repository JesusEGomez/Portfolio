import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sobre Mí - Desarrollador Full-Stack',
  description:
    'Conoce más sobre Jesus Emanuel Gomez, desarrollador Full-Stack con 2+ años de experiencia en startups. Especialista en React, Next.js, Angular, TypeScript y .NET.',
  keywords: [
    'sobre jesus emanuel gomez',
    'experiencia desarrollador',
    'habilidades programación',
    'carrera desarrollo software',
    'frontend backend developer',
    'tecnologías web modernas',
  ],
  openGraph: {
    title: 'Sobre Mí - Jesus Emanuel Gomez',
    description:
      'Desarrollador Full-Stack apasionado por crear interfaces modernas e intuitivas. Experiencia en startups y proyectos diversos.',
    url: 'https://jesusegomez.dev/about',
    images: [
      {
        url: '/og-about.png',
        width: 1200,
        height: 630,
        alt: 'Sobre Jesus Emanuel Gomez - Full-Stack Developer',
      },
    ],
  },
  twitter: {
    title: 'Sobre Mí - Jesus Emanuel Gomez',
    description:
      'Desarrollador Full-Stack especializado en tecnologías modernas',
  },
  alternates: {
    canonical: 'https://jesusegomez.dev/about',
  },
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
