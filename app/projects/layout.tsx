import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Proyectos - Portfolio de Desarrollo Web',
  description:
    'Explora los proyectos de Jesus Emanuel Gomez: aplicaciones web modernas desarrolladas con React, Next.js, Angular, .NET y más tecnologías de vanguardia.',
  keywords: [
    'proyectos jesus emanuel gomez',
    'portfolio desarrollador web',
    'aplicaciones react nextjs',
    'proyectos typescript angular',
    'desarrollo fullstack ejemplos',
    'casos de estudio desarrollo',
  ],
  openGraph: {
    title: 'Proyectos - Jesus Emanuel Gomez Portfolio',
    description:
      'Descubre proyectos reales desarrollados con tecnologías modernas: React, Next.js, Angular, TypeScript, .NET y más.',
    url: 'https://jesusegomez.dev/projects',
    images: [
      {
        url: '/og-projects.png',
        width: 1200,
        height: 630,
        alt: 'Proyectos de Jesus Emanuel Gomez - Full-Stack Developer',
      },
    ],
  },
  twitter: {
    title: 'Proyectos - Jesus Emanuel Gomez',
    description:
      'Portfolio de proyectos desarrollados con tecnologías modernas',
  },
  alternates: {
    canonical: 'https://jesusegomez.dev/projects',
  },
}

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
