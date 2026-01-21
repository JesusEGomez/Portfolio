'use client'

import { useLocale } from '@/contexts/locale-context'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, Code2 } from 'lucide-react'

export default function AboutPage() {
  const { t, locale } = useLocale()

  const technologies = {
    frontend: [
      'React',
      'Next.js',
      'Angular',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
    ],
    backend: ['Node.js', 'C#', '.NET', 'PostgreSQL', 'Firebase', 'MongoDB'],
    tools: ['Git', 'GitHub', 'Vercel', 'Visual Studio Code'],
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  const aboutContent = {
    en: {
      intro:
        "I'm a Full Stack Developer with a strong focus on Frontend, passionate about creating modern, intuitive, and functional interfaces. I have experience working in startups and diverse projects, collaborating with teams to bring innovative ideas to life.",
      journey:
        "My professional journey began at Soy Henry, where I participated in various projects collaborating with multidisciplinary teams. Since then, I've worked in startups and as a freelancer, developing web solutions from landing pages to complex dashboards.",
      focus:
        'I specialize in Full Stack development with technologies like React, Next.js, Angular, TypeScript, .NET, and databases like PostgreSQL and MongoDB. My goal is to continue growing as a developer, learning new technologies and facing challenges that generate impact.',
    },
    es: {
      intro:
        'Soy Desarrollador Full Stack con un fuerte enfoque en Frontend, apasionado por crear interfaces modernas, intuitivas y funcionales. Tengo experiencia trabajando en startups y proyectos diversos, colaborando con equipos para dar vida a ideas innovadoras.',
      journey:
        'Mi experiencia laboral comenzó en Soy Henry, donde participé en diversos proyectos colaborando con equipos multidisciplinarios. Desde entonces, he trabajado en startups y como freelance, desarrollando soluciones web desde landing pages hasta dashboards complejos.',
      focus:
        'Me especializo en desarrollo Full Stack con tecnologías como React, Next.js, Angular, TypeScript, .NET y bases de datos como PostgreSQL y MongoDB. Mi objetivo es seguir creciendo como desarrollador, aprendiendo nuevas tecnologías y enfrentándome a desafíos que generen impacto.',
    },
  }

  const content = aboutContent[locale]

  return (
    <section className="w-full py-12 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="max-w-5xl mx-auto"
        >
          <motion.h1
            variants={itemVariants}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter mb-6 text-balance text-center px-2"
          >
            {t.about.title}
          </motion.h1>

          <motion.div
            variants={itemVariants}
            className="prose prose-gray dark:prose-invert max-w-none mb-12 text-center"
          >
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-4xl mx-auto px-2">
              {content.intro}
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {content.journey}
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {content.focus}
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 mb-12">
            <motion.div variants={itemVariants}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-primary" />
                    {t.resume.experience}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{t.about.experience}</p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-primary" />
                    {t.resume.education}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{t.about.education}</p>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code2 className="h-5 w-5 text-primary" />
                  {t.about.technologies}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold mb-2">
                    {locale === 'es' ? 'Frontend' : 'Frontend'}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {technologies.frontend.map(tech => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold mb-2">
                    {locale === 'es' ? 'Backend' : 'Backend'}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {technologies.backend.map(tech => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold mb-2">
                    {locale === 'es'
                      ? 'Herramientas y DevOps'
                      : 'Tools & DevOps'}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {technologies.tools.map(tech => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
