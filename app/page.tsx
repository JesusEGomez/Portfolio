'use client'

import Link from 'next/link'
import { useLocale } from '@/contexts/locale-context'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { motion } from 'framer-motion'
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react'

export default function HomePage() {
  const { t } = useLocale()

  const techStack = [
    'React',
    'Next.js',
    'TypeScript',
    'Angular',
    'PostgreSQL',
    'Firebase',
    'MongoDB',
    'C#',
    '.NET',
  ]

  return (
    <>
      {/* Hero Section */}
      <section
        className="w-full min-h-[calc(100vh-8rem)] flex items-center py-12 px-4 sm:px-6 lg:px-8"
        itemScope
        itemType="https://schema.org/Person"
      >
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            {/* Greeting */}
            <p className="text-primary font-mono text-sm md:text-base">
              {t.hero.greeting}
            </p>

            {/* Name and Title - SEO Optimized H1 */}
            <div className="space-y-4">
              <h1
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance px-2"
                itemProp="name"
              >
                Jesus Emanuel Gomez
                <span className="sr-only">
                  {' '}
                  - Desarrollador Full-Stack especializado en React, Next.js,
                  Angular y .NET
                </span>
              </h1>
              <p
                className="text-xl sm:text-2xl md:text-3xl text-muted font-semibold px-2"
                itemProp="jobTitle"
              >
                {t.hero.tagline}
              </p>
            </div>

            {/* Description */}
            <p
              className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed px-2"
              itemProp="description"
            >
              {t.hero.description}
            </p>

            {/* Tech Stack Badges */}
            <div className="flex flex-wrap justify-center gap-2 py-4">
              {techStack.map(tech => (
                <Badge
                  key={tech}
                  variant="secondary"
                  className="bg-secondary/50 text-secondary-foreground border border-border/40 px-3 py-1"
                  itemProp="knowsAbout"
                >
                  {tech}
                </Badge>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 px-2">
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto"
              >
                <Link href="/projects">
                  {t.hero.cta.projects}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-border/40 bg-transparent w-full sm:w-auto"
              >
                <a
                  href="https://drive.google.com/file/d/1oaweWEjL0_6g9wgwGp8CuwnssoOTfekM/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="mr-2 h-4 w-4" />
                  {t.hero.cta.cv}
                </a>
              </Button>
            </div>

            {/* Social Icons */}
            <div className="flex items-center justify-center gap-6 pt-8">
              <Link
                href="https://github.com/JesusEGomez"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-md hover:bg-accent"
                aria-label="Visitar perfil de GitHub de Jesus Emanuel Gomez"
                itemProp="sameAs"
              >
                <Github className="h-5 w-5" />
              </Link>
              <Link
                href="https://www.linkedin.com/in/jesus-emanuel-gomez-33a0ba244/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-md hover:bg-accent"
                aria-label="Conectar en LinkedIn con Jesus Emanuel Gomez"
                itemProp="sameAs"
              >
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link
                href="mailto:jesus.emanuel.gomez77@gmail.com"
                className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-md hover:bg-accent"
                aria-label="Enviar email a Jesus Emanuel Gomez"
                itemProp="email"
              >
                <Mail className="h-5 w-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="bg-muted/30 py-16 px-4 sm:px-6 lg:px-8">
        <div className="container max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-8"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold px-4">
              Desarrollador Full-Stack Especializado
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4">
              Con más de 2 años de experiencia en startups, me especializo en
              crear aplicaciones web modernas y escalables utilizando las
              últimas tecnologías.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 px-4">
              <div className="text-center space-y-3 p-6 rounded-lg bg-background/50">
                <h3 className="text-lg sm:text-xl font-semibold">Frontend</h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  React, Next.js, Angular, TypeScript
                </p>
              </div>
              <div className="text-center space-y-3 p-6 rounded-lg bg-background/50">
                <h3 className="text-lg sm:text-xl font-semibold">Backend</h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Node.js, .NET, C#, APIs RESTful
                </p>
              </div>
              <div className="text-center space-y-3 p-6 rounded-lg bg-background/50">
                <h3 className="text-lg sm:text-xl font-semibold">
                  Bases de Datos
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  PostgreSQL, MongoDB, Firebase
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
