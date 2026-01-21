import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Currículum - Experiencia y Habilidades',
  description:
    'Descarga el CV de Jesus Emanuel Gomez, desarrollador Full-Stack con experiencia en startups. Revisa mi trayectoria, habilidades técnicas y educación.',
  keywords: [
    'curriculum jesus emanuel gomez',
    'cv desarrollador fullstack',
    'experiencia programador react',
    'habilidades typescript angular',
    'descargar cv developer',
    'perfil profesional desarrollo',
  ],
  openGraph: {
    title: 'CV - Jesus Emanuel Gomez',
    description:
      'Desarrollador Full-Stack con experiencia comprobada en tecnologías modernas y proyectos desafiantes.',
    url: 'https://jesusegomez.dev/resume',
    images: [
      {
        url: '/og-resume.png',
        width: 1200,
        height: 630,
        alt: 'CV Jesus Emanuel Gomez - Full-Stack Developer',
      },
    ],
  },
  twitter: {
    title: 'CV - Jesus Emanuel Gomez',
    description: 'Experiencia y habilidades de desarrollador Full-Stack',
  },
  alternates: {
    canonical: 'https://jesusegomez.dev/resume',
  },
}

export default function ResumeLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
