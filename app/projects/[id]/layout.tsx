import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { generateStructuredData } from '@/lib/seo'
import projectsData from '@/data/projects.json'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const project = projectsData.find(p => p.id === id)

  if (!project) {
    return {
      title: 'Proyecto no encontrado',
      description: 'El proyecto solicitado no existe.',
    }
  }

  const projectUrl = `https://jesusegomez.dev/projects/${id}`

  return {
    title: `${project.title} - Proyecto de Desarrollo`,
    description: project.fullDescription || project.shortDescription,
    keywords: [
      project.title,
      ...project.tech,
      ...project.tags,
      'jesus emanuel gomez',
      'proyecto desarrollo web',
      'case study',
    ],
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      url: projectUrl,
      type: 'article',
      images: [
        {
          url: `/projects/${id}-og.png`,
          width: 1200,
          height: 630,
          alt: `${project.title} - Jesus Emanuel Gomez Project`,
        },
      ],
    },
    twitter: {
      title: project.title,
      description: project.shortDescription,
      images: [`/projects/${id}-og.png`],
    },
    alternates: {
      canonical: projectUrl,
    },
  }
}

export async function generateStaticParams() {
  return projectsData.map(project => ({
    id: project.id,
  }))
}

export default async function ProjectLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const project = projectsData.find(p => p.id === id)

  if (!project) {
    notFound()
  }

  const projectStructuredData = generateStructuredData('project', project)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectStructuredData),
        }}
      />
      {children}
    </>
  )
}
