export const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      resume: 'Resume',
      contact: 'Contact',
    },
    hero: {
      greeting: "Hi, I'm",
      tagline: 'Full-Stack Developer',
      description:
        'Building modern web applications with React, Next.js, Angular and .NET. Specialized in creating scalable solutions for startups and businesses.',
      cta: {
        projects: 'View Projects',
        cv: 'Download CV',
      },
    },
    about: {
      title: 'About Me - Full-Stack Developer',
      experience: '2+ years of experience in startup environments',
      education: 'Currently pursuing technical degree in Software Development',
      technologies: 'Modern Technologies I Master',
    },
    projects: {
      title: 'Projects - Web Development Portfolio',
      filter: 'Filter by technology',
      search: 'Search projects...',
      all: 'All Projects',
      frontend: 'Frontend',
      backend: 'Backend',
      fullstack: 'Full-Stack',
      viewLive: 'Live Demo',
      viewCode: 'View Code',
      caseStudy: 'Detail',
      role: 'Role',
      tech: 'Technologies',
    },
    resume: {
      title: 'Resume',
      download: 'Download PDF',
      experience: 'Experience',
      education: 'Education',
    },
    contact: {
      title: 'Get In Touch',
      subtitle:
        "Have a project in mind? Let's work together to build something amazing.",
      formTitle: 'Send a Message',
      formDescription:
        "Fill out the form below and I'll respond within 24 hours.",
      name: 'Name',
      email: 'Email',
      message: 'Message',
      send: 'Send Message',
      success: 'Message sent successfully!',
      successDescription: "I'll get back to you as soon as possible.",
      error: 'Failed to send message. Please try again.',
      placeholders: {
        name: 'John Doe',
        email: 'john@example.com',
        message: 'Tell me about your project...',
      },
    },
    footer: {
      rights: 'All rights reserved',
      built: 'Built with Next.js and Tailwind CSS',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      about: 'Sobre Mí',
      projects: 'Proyectos',
      resume: 'Currículum',
      contact: 'Contacto',
    },
    hero: {
      greeting: 'Hola, soy',
      tagline: 'Desarrollador Full-Stack',
      description:
        'Creando aplicaciones web modernas con React, Next.js, Angular y .NET. Especializado en soluciones escalables para startups y empresas.',
      cta: {
        projects: 'Ver Proyectos',
        cv: 'Descargar CV',
      },
    },
    about: {
      title: 'Sobre Mí - Desarrollador Full-Stack',
      experience: 'Más de 2 años de experiencia en entornos startup',
      education: 'Actualmente cursando tecnicatura en Desarrollo de Software',
      technologies: 'Tecnologías Modernas que Domino',
    },
    projects: {
      title: 'Proyectos - Portfolio de Desarrollo Web',
      filter: 'Filtrar por tecnología',
      search: 'Buscar proyectos...',
      all: 'Todos los Proyectos',
      frontend: 'Frontend',
      backend: 'Backend',
      fullstack: 'Full-Stack',
      viewLive: 'Ver Demo',
      viewCode: 'Ver Código',
      caseStudy: 'Detalle',
      role: 'Rol',
      tech: 'Tecnologías',
    },
    resume: {
      title: 'Currículum',
      download: 'Descargar PDF',
      experience: 'Experiencia',
      education: 'Educación',
    },
    contact: {
      title: 'Contacto',
      subtitle:
        '¿Tienes un proyecto en mente? Trabajemos juntos para crear algo increíble.',
      formTitle: 'Enviar Mensaje',
      formDescription:
        'Completa el formulario y te responderé en menos de 24 horas.',
      name: 'Nombre',
      email: 'Correo',
      message: 'Mensaje',
      send: 'Enviar Mensaje',
      success: '¡Mensaje enviado exitosamente!',
      successDescription: 'Te responderé lo antes posible.',
      error: 'Error al enviar mensaje. Intenta de nuevo.',
      placeholders: {
        name: 'Juan Pérez',
        email: 'juan@ejemplo.com',
        message: 'Cuéntame sobre tu proyecto...',
      },
    },
    footer: {
      rights: 'Todos los derechos reservados',
      built: 'Hecho con Next.js y Tailwind CSS',
    },
  },
}

export type TranslationKey = keyof typeof translations.en
