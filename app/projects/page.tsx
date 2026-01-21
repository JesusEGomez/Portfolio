'use client'

import { useState, useMemo } from 'react'
import { useLocale } from '@/contexts/locale-context'
import { ProjectCard } from '@/components/project-card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { motion, AnimatePresence } from 'framer-motion'
import { Search } from 'lucide-react'
import type { Project, ProjectTag } from '@/lib/types'
import projectsData from '@/data/projects.json'

const ITEMS_PER_PAGE = 6

export default function ProjectsPage() {
  const { t } = useLocale()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTag, setSelectedTag] = useState<ProjectTag | 'all'>('all')
  const [currentPage, setCurrentPage] = useState(1)

  const projects = projectsData as Project[]

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesSearch = project.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase())
      const matchesTag =
        selectedTag === 'all' || project.tags.includes(selectedTag)
      return matchesSearch && matchesTag
    })
  }, [projects, searchQuery, selectedTag])

  const totalPages = Math.ceil(filteredProjects.length / ITEMS_PER_PAGE)
  const paginatedProjects = filteredProjects.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const tags: Array<{ value: ProjectTag | 'all'; label: string }> = [
    { value: 'all', label: t.projects.all },
    { value: 'frontend', label: t.projects.frontend },
    { value: 'backend', label: t.projects.backend },
    { value: 'fullstack', label: t.projects.fullstack },
  ]

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.2 } },
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.15 } },
  }

  return (
    <section className="w-full py-12 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto space-y-10">
          {/* Header centrado */}
          <div className="text-center space-y-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter text-balance px-2">
              {t.projects.title}
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground px-2">
              {filteredProjects.length}{' '}
              {filteredProjects.length === 1 ? 'proyecto' : 'proyectos'}
            </p>
          </div>

          {/* Filtros centrados */}
          <div className="flex flex-col items-center gap-6">
            {/* Botones de categoría */}
            <div className="flex gap-2 flex-wrap justify-center">
              {tags.map(tag => (
                <Button
                  key={tag.value}
                  variant={selectedTag === tag.value ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => {
                    setSelectedTag(tag.value)
                    setCurrentPage(1)
                  }}
                  className="min-w-25"
                >
                  {tag.label}
                </Button>
              ))}
            </div>

            {/* Barra de búsqueda */}
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder={t.projects.search}
                value={searchQuery}
                onChange={e => {
                  setSearchQuery(e.target.value)
                  setCurrentPage(1)
                }}
                className="pl-10"
                aria-label="Search projects"
              />
            </div>
          </div>

          {/* Grid de proyectos */}
          {paginatedProjects.length > 0 ? (
            <div className="space-y-8">
              <div className="flex justify-center">
                <motion.div
                  key={`${selectedTag}-${searchQuery}-${currentPage}`}
                  initial="hidden"
                  animate="visible"
                  variants={containerVariants}
                  className="grid gap-8 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 justify-items-center max-w-5xl"
                >
                  <AnimatePresence mode="popLayout">
                    {paginatedProjects.map(project => (
                      <motion.div
                        key={project.id}
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        layout
                        className="w-full max-w-sm mx-auto"
                      >
                        <ProjectCard project={project} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              </div>

              {/* Paginación */}
              {totalPages > 1 && (
                <div className="flex justify-center gap-2 pt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                  >
                    Anterior
                  </Button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    page => (
                      <Button
                        key={page}
                        variant={currentPage === page ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setCurrentPage(page)}
                      >
                        {page}
                      </Button>
                    )
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setCurrentPage(p => Math.min(totalPages, p + 1))
                    }
                    disabled={currentPage === totalPages}
                  >
                    Siguiente
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-lg text-muted-foreground">
                No se encontraron proyectos con esos criterios.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
