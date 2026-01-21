"use client"

import Link from "next/link"
import Image from "next/image"
import type { Project } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, FileText } from "lucide-react"
import { useLocale } from "@/contexts/locale-context"

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { t } = useLocale()

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48 w-full">
        <Image src={project.screenshots[0] || "/placeholder.svg"} alt={project.title} fill className="object-cover" />
      </div>
      <CardHeader>
        <CardTitle className="text-balance">{project.title}</CardTitle>
        <CardDescription className="text-pretty">{project.shortDescription}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {project.tech.slice(0, 4).map((tech) => (
            <Badge key={tech} variant="secondary" className="text-xs">
              {tech}
            </Badge>
          ))}
          {project.tech.length > 4 && (
            <Badge variant="secondary" className="text-xs">
              +{project.tech.length - 4}
            </Badge>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {project.liveUrl && (
            <Button asChild size="sm" variant="default">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                {t.projects.viewLive}
              </a>
            </Button>
          )}
          {project.repoUrl && (
            <Button asChild size="sm" variant="outline">
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" />
                {t.projects.viewCode}
              </a>
            </Button>
          )}
          <Button asChild size="sm" variant="ghost">
            <Link href={`/projects/${project.id}`}>
              <FileText className="mr-2 h-4 w-4" />
              {t.projects.caseStudy}
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
