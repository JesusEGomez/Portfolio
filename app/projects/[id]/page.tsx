import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  ExternalLink,
  Github,
  ArrowLeft,
  Calendar,
  User,
  Target,
  Lightbulb,
  Wrench,
  Code,
} from 'lucide-react'
import type { Project } from '@/lib/types'
import projectsData from '@/data/projects.json'

interface ProjectPageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  const projects = projectsData as Project[]
  return projects.map(project => ({
    id: project.id,
  }))
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params
  const projects = projectsData as Project[]
  const project = projects.find(p => p.id === id)

  if (!project) {
    notFound()
  }

  // TypeScript now knows project is defined after the notFound() check
  // Using non-null assertion since we've verified project exists

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project!.title,
    description: project!.shortDescription,
    author: {
      '@type': 'Person',
      name: 'Alex Developer',
    },
    datePublished: project!.date,
    keywords: project!.tech.join(', '),
  }

  return (
    <main id="main-content" className="flex-1">
      <article className="container py-12 md:py-24">
        <div className="max-w-4xl mx-auto space-y-8">
          <Button asChild variant="ghost" size="sm">
            <Link href="/projects">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver a Proyectos
            </Link>
          </Button>

          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl text-balance">
              {project!.title}
            </h1>
            <p className="text-xl text-muted-foreground text-pretty">
              {project!.shortDescription}
            </p>

            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{project!.role}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <time>
                  {new Date(project!.date).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                  })}
                </time>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {project!.liveUrl && (
                <Button asChild>
                  <a
                    href={project!.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Ver Demo
                  </a>
                </Button>
              )}
              {project!.repoUrl && (
                <Button asChild variant="outline">
                  <a
                    href={project!.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="mr-2 h-4 w-4" />
                    Ver Código
                  </a>
                </Button>
              )}
            </div>
          </div>

          <div className="relative w-full aspect-video rounded-lg overflow-hidden">
            <Image
              src={project!.screenshots[0] || '/placeholder.svg'}
              alt={project!.title}
              fill
              className="object-cover"
            />
          </div>

          <Card>
            <CardContent className="pt-6">
              <div>
                <h2 className="text-lg font-semibold mb-2">Categoría</h2>
                <div className="flex flex-wrap gap-2">
                  {project!.tags.map(tag => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sección: El Desafío */}
          {project!.challenge && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  El Desafío
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  {project!.challenge.description}
                </p>
                {project!.challenge.requirements.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-2">
                      Requerimientos del cliente:
                    </h3>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      {project!.challenge.requirements.map((req, index) => (
                        <li key={index}>{req}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Sección: La Solución */}
          {project!.solution && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  La Solución
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground">
                  {project!.solution.summary}
                </p>
                {project!.solution.features.map((feature, index) => (
                  <div key={index}>
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                      {feature.items.map((item, itemIndex) => (
                        <li key={itemIndex}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Sección: Stack Tecnológico */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5 text-primary" />
                Stack Tecnológico
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {project!.tech.map(tech => (
                  <div
                    key={tech}
                    className="flex items-center gap-2 p-3 rounded-lg bg-muted/50"
                  >
                    <Wrench className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{tech}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Sección: Aprendizajes y Desafíos Superados */}
          {project!.learning && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" />
                  Desafíos Superados
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {project!.learning.challenges.length > 0 && (
                  <ul className="space-y-2">
                    {project!.learning.challenges.map((challenge, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-primary mt-1">✓</span>
                        <span className="text-muted-foreground">
                          {challenge}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                {project!.learning.quote && (
                  <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground">
                    "{project!.learning.quote}"
                  </blockquote>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </article>
    </main>
  )
}
