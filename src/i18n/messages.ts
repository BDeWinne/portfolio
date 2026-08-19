import type { Locale } from './types'
import type { ProjectStatus } from '@/types'

export type Messages = {
  meta: {
    title: string
    description: string
  }
  skipToContent: string
  nav: {
    about: string
    projects: string
    experience: string
    contact: string
  }
  language: {
    label: string
    en: string
    es: string
  }
  focus: {
    label: string
    games: string
    web: string
  }
  category: {
    games: string
    web: string
  }
  hero: {
    ariaLabel: string
    viewProjects: string
    contactMe: string
    scrollToAbout: string
    aboutCue: string
    portraitAlt: (name: string) => string
  }
  about: {
    title: string
    subtitle: string
    education: string
    certifications: string
  }
  projects: {
    title: string
    subtitle: string
    emptyTitle: string
    emptyDescription: string
    featured: string
    status: Record<ProjectStatus, string>
    demo: {
      itch: string
      play: string
      view: string
    }
  }
  experience: {
    title: string
    subtitle: string
    technologiesAria: string
  }
  contact: {
    title: string
    subtitle: string
    intro: (location: string) => string
    formAria: string
    name: string
    namePlaceholder: string
    email: string
    emailPlaceholder: string
    message: string
    messagePlaceholder: string
    send: string
    sending: string
    submitted: string
    error: string
  }
  footer: {
    rights: string
    emailAria: string
    linkedinAria: string
  }
}

const en: Messages = {
  meta: {
    title: 'Brian De Winne | Frontend Game Developer — PixiJS & TypeScript',
    description:
      'Brian De Winne — Game and frontend developer specializing in PixiJS, TypeScript and HTML5. Deep iGaming experience, open to interactive projects across any industry.',
  },
  skipToContent: 'Skip to main content',
  nav: {
    about: 'About Me',
    projects: 'Projects',
    experience: 'Experience',
    contact: 'Contact',
  },
  language: {
    label: 'Language',
    en: 'EN',
    es: 'ES',
  },
  focus: {
    label: 'Focus',
    games: 'Games',
    web: 'Web',
  },
  category: {
    games: 'Games',
    web: 'Web',
  },
  hero: {
    ariaLabel: 'Introduction',
    viewProjects: 'View Projects',
    contactMe: 'Contact Me',
    scrollToAbout: 'Scroll to About Me section',
    aboutCue: 'About Me',
    portraitAlt: (name) => `Portrait of ${name}`,
  },
  about: {
    title: 'About Me',
    subtitle:
      'Game & frontend developer from Argentina — versatile with PixiJS, TypeScript and interactive web experiences.',
    education: 'Education',
    certifications: 'Certifications',
  },
  projects: {
    title: 'Projects',
    subtitle:
      "Games and tools I've shipped — from recent work to earlier projects.",
    emptyTitle: 'Projects coming soon',
    emptyDescription:
      "We'll add your games and tools one by one — with screenshots, demos and stack details.",
    featured: 'Featured',
    status: {
      shipped: 'Shipped',
      'in-development': 'In Development',
      template: 'Template',
    },
    demo: {
      itch: 'Play on itch.io',
      play: 'Play Demo',
      view: 'View Demo',
    },
  },
  experience: {
    title: 'Experience',
    subtitle:
      'Versatile game developer with a strong focus on iGaming and HTML5 casino games — demos live in Projects.',
    technologiesAria: 'Technologies used',
  },
  contact: {
    title: 'Contact',
    subtitle: "Have a project in mind? Let's talk.",
    intro: (location) =>
      `Based in ${location}, available for freelance and full-time work — interactive games, PixiJS projects, game UI, frontend engineering and more. iGaming is my forte, but I adapt to any project that needs a versatile developer.`,
    formAria: 'Contact form',
    name: 'Name',
    namePlaceholder: 'Your name',
    email: 'Email',
    emailPlaceholder: 'you@example.com',
    message: 'Message',
    messagePlaceholder: 'Tell me about your project...',
    send: 'Send Message',
    sending: 'Sending…',
    submitted: 'Thanks — I’ll get back to you soon.',
    error: 'Could not send. Try again or email me directly.',
  },
  footer: {
    rights: 'All rights reserved.',
    emailAria: 'Send email',
    linkedinAria: 'LinkedIn profile',
  },
}

const es: Messages = {
  meta: {
    title:
      'Brian De Winne | Desarrollador Frontend de Juegos — PixiJS y TypeScript',
    description:
      'Brian De Winne — Desarrollador de juegos y frontend especializado en PixiJS, TypeScript y HTML5. Experiencia profunda en iGaming, abierto a proyectos interactivos en cualquier industria.',
  },
  skipToContent: 'Saltar al contenido principal',
  nav: {
    about: 'Sobre mí',
    projects: 'Proyectos',
    experience: 'Experiencia',
    contact: 'Contacto',
  },
  language: {
    label: 'Idioma',
    en: 'EN',
    es: 'ES',
  },
  focus: {
    label: 'Enfoque',
    games: 'Juegos',
    web: 'Web',
  },
  category: {
    games: 'Juegos',
    web: 'Web',
  },
  hero: {
    ariaLabel: 'Introducción',
    viewProjects: 'Ver proyectos',
    contactMe: 'Contactame',
    scrollToAbout: 'Ir a la sección Sobre mí',
    aboutCue: 'Sobre mí',
    portraitAlt: (name) => `Retrato de ${name}`,
  },
  about: {
    title: 'Sobre mí',
    subtitle:
      'Desarrollador de juegos y frontend de Argentina — versátil con PixiJS, TypeScript y experiencias web interactivas.',
    education: 'Educación',
    certifications: 'Certificaciones',
  },
  projects: {
    title: 'Proyectos',
    subtitle:
      'Juegos y herramientas que publiqué — del trabajo reciente a proyectos anteriores.',
    emptyTitle: 'Proyectos próximamente',
    emptyDescription:
      'Vamos a sumar tus juegos y herramientas de a uno — con capturas, demos y detalles del stack.',
    featured: 'Destacado',
    status: {
      shipped: 'Publicado',
      'in-development': 'En desarrollo',
      template: 'Plantilla',
    },
    demo: {
      itch: 'Jugar en itch.io',
      play: 'Jugar demo',
      view: 'Ver demo',
    },
  },
  experience: {
    title: 'Experiencia',
    subtitle:
      'Desarrollador de juegos versátil con fuerte foco en iGaming y slots HTML5 — las demos están en Proyectos.',
    technologiesAria: 'Tecnologías usadas',
  },
  contact: {
    title: 'Contacto',
    subtitle: '¿Tenés un proyecto en mente? Hablemos.',
    intro: (location) =>
      `Basado en ${location}, disponible para freelance y full-time — juegos interactivos, proyectos PixiJS, UI de juegos, frontend y más. El iGaming es mi fuerte, pero me adapto a cualquier proyecto que necesite un desarrollador versátil.`,
    formAria: 'Formulario de contacto',
    name: 'Nombre',
    namePlaceholder: 'Tu nombre',
    email: 'Email',
    emailPlaceholder: 'tunombre@ejemplo.com',
    message: 'Mensaje',
    messagePlaceholder: 'Contame sobre tu proyecto...',
    send: 'Enviar mensaje',
    sending: 'Enviando…',
    submitted: 'Gracias — te respondo a la brevedad.',
    error: 'No se pudo enviar. Probá de nuevo o escribime por mail.',
  },
  footer: {
    rights: 'Todos los derechos reservados.',
    emailAria: 'Enviar email',
    linkedinAria: 'Perfil de LinkedIn',
  },
}

export const messages: Record<Locale, Messages> = { en, es }
