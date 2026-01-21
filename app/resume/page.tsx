'use client'

import { useLocale } from '@/contexts/locale-context'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Download, Briefcase, GraduationCap, Award } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ResumePage() {
  const { t } = useLocale()

  const experience = [
    {
      title: 'Desarrollador Full Stack',
      company: 'Mercurio Soft',
      period: 'Mayo 2024 - Agosto 2025',
      description:
        'Desarrollo de landing pages, dashboards y aplicaciones online adaptadas a las necesidades del proyecto. Diseño y optimización de interfaces frontend, asegurando rendimiento, usabilidad y experiencia de usuario.',
      achievements: [
        'Desarrollo de landing pages y dashboards personalizados',
        'Optimización de interfaces frontend para mejor rendimiento',
        'Desarrollo front end y de páginas web completas',
      ],
    },
    {
      title: 'Programador Full Stack',
      company: 'Packar',
      period: 'Diciembre 2023 - Marzo 2024',
      description:
        'Contrato de prácticas trabajando con TypeScript, Zustand y otras tecnologías modernas en proyectos de desarrollo web.',
      achievements: [
        'Trabajo con TypeScript en entorno profesional',
        'Implementación de gestión de estado con Zustand',
        'Desarrollo de soluciones web en modalidad remota',
      ],
    },
    {
      title: 'Programador Full Stack',
      company: 'Freelance',
      period: 'Septiembre 2023 - Diciembre 2023',
      description:
        'Desarrollo en colaboración estrecha con el cliente, plasmando sus ideas en una solución funcional. Implementación de secciones informativas, de contacto y portfolio para mostrar proyectos realizados.',
      achievements: [
        'Desarrollo en colaboración directa con clientes',
        'Implementación de secciones informativas y portfolio',
        'Creación de Dashboard de administración',
        'Gestión de proyectos con React.js',
      ],
    },
    {
      title: 'Desarrollador Full Stack',
      company: 'Como Amigos',
      period: 'Septiembre 2023 - Octubre 2023',
      description:
        'Colaboración activa en el desarrollo de proyecto, participando en la resolución de desafíos técnicos. Desempeño autónomo en las tareas asignadas, superando con éxito los obstáculos surgidos.',
      achievements: [
        'Aporte de soluciones efectivas en conjunto con el equipo',
        'Contribución significativa al éxito del proyecto',
        'Trabajo con AngularJS y Angular Material',
      ],
    },
  ]

  const education = [
    {
      degree: 'Técnico Superior en Desarrollo de Software',
      institution:
        'Escuela Normal Superior y Superior de Comercio Nro. 46 Domingo Guzmán Silva',
      period: 'Marzo 2025 - Diciembre 2029',
      description:
        'Formación técnica en desarrollo de software, bases de datos y programación',
    },
    {
      degree: 'Programador Full Stack',
      institution: 'Soy Henry',
      period: 'Febrero 2023 - Agosto 2023',
      description:
        'Programación informática, resolución de problemas de software y comunicación',
    },
  ]

  const certifications = [
    {
      title: 'Curso C# Nivel 1',
      issuer: 'Maxi Programa',
      date: 'oct. 2022',
    },
    {
      title: 'Desarrollo Web',
      issuer: 'Coderhouse',
      date: 'ene. 2022',
    },
    {
      title: 'React.js',
      issuer: 'Coderhouse',
      date: 'ene. 2022',
    },
    {
      title: 'Full Stack Developer',
      issuer: 'Soy Henry',
      date: 'ago. 2023',
    },
  ]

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

  return (
    <main id="main-content" className="flex-1">
      <section className="container py-12 md:py-24">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="max-w-4xl mx-auto"
        >
          <div className="flex justify-between items-start mb-12">
            <motion.h1
              variants={itemVariants}
              className="text-4xl font-bold tracking-tighter sm:text-5xl text-balance"
            >
              {t.resume.title}
            </motion.h1>
            <motion.div variants={itemVariants}>
              <Button asChild>
                <a
                  href="https://drive.google.com/file/d/1oaweWEjL0_6g9wgwGp8CuwnssoOTfekM/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="mr-2 h-4 w-4" />
                  {t.resume.download}
                </a>
              </Button>
            </motion.div>
          </div>

          <div className="space-y-12">
            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-2 mb-6">
                <Briefcase className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">{t.resume.experience}</h2>
              </div>
              <div className="space-y-6">
                {experience.map((job, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle>{job.title}</CardTitle>
                      <CardDescription>
                        {job.company} • {job.period}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground">{job.description}</p>
                      <ul className="space-y-2">
                        {job.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-primary mt-1">•</span>
                            <span className="text-sm text-muted-foreground">
                              {achievement}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-2 mb-6">
                <GraduationCap className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">{t.resume.education}</h2>
              </div>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle>{edu.degree}</CardTitle>
                      <CardDescription>
                        {edu.institution} • {edu.period}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{edu.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-2 mb-6">
                <Award className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">Certifications</h2>
              </div>
              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="text-lg">{cert.title}</CardTitle>
                      <CardDescription>
                        {cert.issuer} • Expedición: {cert.date}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </main>
  )
}
