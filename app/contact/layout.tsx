import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contacto - Hablemos de tu Próximo Proyecto',
  description:
    'Ponte en contacto con Jesus Emanuel Gomez para discutir tu próximo proyecto web. Disponible para colaboraciones, freelance y oportunidades de trabajo.',
  keywords: [
    'contacto jesus emanuel gomez',
    'contratar desarrollador fullstack',
    'freelance react nextjs',
    'colaboración proyectos web',
    'desarrollador disponible argentina',
    'consultoría desarrollo software',
  ],
  openGraph: {
    title: 'Contacto - Jesus Emanuel Gomez',
    description:
      'Disponible para nuevos proyectos y colaboraciones. Especialista en desarrollo web moderno.',
    url: 'https://jesusegomez.dev/contact',
    images: [
      {
        url: '/og-contact.png',
        width: 1200,
        height: 630,
        alt: 'Contacto Jesus Emanuel Gomez - Full-Stack Developer',
      },
    ],
  },
  twitter: {
    title: 'Contacto - Jesus Emanuel Gomez',
    description: 'Disponible para nuevos proyectos y colaboraciones',
  },
  alternates: {
    canonical: 'https://jesusegomez.dev/contact',
  },
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
