import type { Locale } from '@/i18n'

const shared = {
  name: 'Brian De Winne',
  phone: '+54 9 (3492) 566603',
  phoneHref: 'tel:+5493492566603',
  email: 'brian.dewinne1@gmail.com',
  location: 'Rafaela, Santa Fe, Argentina',
  nationality: {
    en: 'Argentinian',
    es: 'Argentino',
  },
  skills: [
    'PixiJS',
    'TypeScript',
    'HTML5 / WebGL',
    'Node.js',
    'C#',
    'WebSockets',
    'Azure',
    'Databases',
    'Pixi Spine',
    'Texture Packer',
    'Unity',
    'Godot',
    'React',
    'Next.js',
    'Git',
  ],
} as const

/** Skills used / learned per role - shared across locales. */
const experienceTechnologies: Record<string, string[]> = {
  'freelance-web': [
    'Next.js',
    'React',
    'TypeScript',
    'Node.js',
    'Databases',
    'Git',
  ],
  greenmonks: [
    'PixiJS',
    'TypeScript',
    'HTML5 / WebGL',
    'WebSockets',
    'Pixi Spine',
    'Texture Packer',
    'Figma',
  ],
  killabunnies: ['PixiJS', 'Unity', 'C#', 'TypeScript', 'Git'],
  'darm-lab': ['Unity', 'C#', 'Git', 'Figma'],
  unraf: ['HTML5', 'CSS', 'JavaScript', 'Git'],
}

const byLocale = {
  en: {
    meta: {
      title: 'Resume - Brian De Winne',
      description:
        'Professional resume of Brian De Winne - iGaming developer.',
    },
    title: 'Resume',
    subtitle: 'iGaming Developer. HTML5 games, real-time systems and web.',
    download: 'Download PDF',
    downloading: 'Generating…',
    backHome: 'Back to portfolio',
    sections: {
      personal: 'Personal information',
      contact: 'Contact',
      links: 'Links',
      languages: 'Languages',
      education: 'Education',
      experience: 'Experience',
      skills: 'Skills',
      courses: 'Courses',
      ongoing: 'Ongoing courses',
    },
    labels: {
      location: 'Location',
      nationality: 'Nationality',
      phone: 'Phone',
      email: 'Email',
    },
    linkLabels: {
      linkedin: 'LinkedIn',
      web: 'Web portfolio',
      games: 'Games portfolio',
    },
    languages: [
      { name: 'Spanish', level: 'Native' },
      { name: 'English', level: 'B2' },
    ],
    education: [
      {
        school: 'National University of Rafaela',
        degree: 'Bachelor of Video Game Production',
        period: '2018 - 2023',
      },
    ],
    courses: [
      'C# TOTAL - Expert Programmer in 28 days',
      'Game Design: Basic Tools, Theories and Techniques',
      'Video game development with Unity 2021',
    ],
    ongoingCourses: [],
    experience: [
      {
        id: 'freelance-web',
        company: 'Independent',
        role: 'Web Developer',
        period: 'Aug 2026 - Present',
        description:
          'Websites for local businesses: bookings, quote tools and product sites. I manage the databases and production servers.',
      },
      {
        id: 'greenmonks',
        company: 'GreenMonks',
        role: 'iGaming Developer',
        period: 'Apr 2024 - Present',
        description:
          'HTML5 casino games with PixiJS and TypeScript, including real-time features over WebSockets, game economies and monetization systems. Profiling and performance optimization across devices.',
      },
      {
        id: 'killabunnies',
        company: 'Killabunnies',
        role: 'PixiJS and Unity Developer',
        period: 'May 2022 - Feb 2025',
        description: 'Game development and project management.',
      },
      {
        id: 'darm-lab',
        company: 'DARM Lab',
        role: 'Founder, Lead Unity Programmer',
        period: 'Mar 2019 - Feb 2023',
        description:
          'Founded and led Unity development for interactive projects.',
      },
      {
        id: 'unraf',
        company: 'National University of Rafaela',
        role: 'Web Developer',
        period: 'Sep 2021 - Apr 2022',
        description: 'Administrative systems and web development.',
      },
    ],
  },
  es: {
    meta: {
      title: 'CV - Brian De Winne',
      description:
        'CV profesional de Brian De Winne - desarrollador iGaming.',
    },
    title: 'CV',
    subtitle: 'Desarrollador iGaming. Juegos HTML5, tiempo real y web.',
    download: 'Descargar PDF',
    downloading: 'Generando…',
    backHome: 'Volver al portfolio',
    sections: {
      personal: 'Información personal',
      contact: 'Contacto',
      links: 'Enlaces',
      languages: 'Idiomas',
      education: 'Educación',
      experience: 'Experiencia',
      skills: 'Skills',
      courses: 'Cursos',
      ongoing: 'Cursos en curso',
    },
    labels: {
      location: 'Ubicación',
      nationality: 'Nacionalidad',
      phone: 'Teléfono',
      email: 'Email',
    },
    linkLabels: {
      linkedin: 'LinkedIn',
      web: 'Portfolio web',
      games: 'Portfolio juegos',
    },
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'B2' },
    ],
    education: [
      {
        school: 'Universidad Nacional de Rafaela',
        degree: 'Lic. en Producción de Videojuegos',
        period: '2018 - 2023',
      },
    ],
    courses: [
      'C# TOTAL - Programador experto en 28 días',
      'Game Design: herramientas, teorías y técnicas básicas',
      'Desarrollo de videojuegos con Unity 2021',
    ],
    ongoingCourses: [],
    experience: [
      {
        id: 'freelance-web',
        company: 'Independiente',
        role: 'Desarrollador web',
        period: 'Ago 2026 - Actualidad',
        description:
          'Sitios web para negocios locales: reservas, cotizadores y páginas de producto. Administro las bases de datos y los servidores en producción.',
      },
      {
        id: 'greenmonks',
        company: 'GreenMonks',
        role: 'Desarrollador iGaming',
        period: 'Abr 2024 - Actualidad',
        description:
          'Juegos de casino HTML5 con PixiJS y TypeScript, incluyendo funciones en tiempo real con WebSockets, economías de juego y sistemas de monetización. Profiling y optimización de performance en distintos dispositivos.',
      },
      {
        id: 'killabunnies',
        company: 'Killabunnies',
        role: 'Desarrollador PixiJS y Unity',
        period: 'May 2022 - Feb 2025',
        description: 'Desarrollo de juegos y gestión de proyectos.',
      },
      {
        id: 'darm-lab',
        company: 'DARM Lab',
        role: 'Fundador, Lead Unity Programmer',
        period: 'Mar 2019 - Feb 2023',
        description:
          'Fundé y lideré el desarrollo Unity de proyectos interactivos.',
      },
      {
        id: 'unraf',
        company: 'Universidad Nacional de Rafaela',
        role: 'Desarrollador web',
        period: 'Sep 2021 - Abr 2022',
        description: 'Sistemas administrativos y desarrollo web.',
      },
    ],
  },
} as const

export function getResumeContent(locale: Locale) {
  const copy = byLocale[locale]
  const { linkLabels, experience, ...rest } = copy

  return {
    ...shared,
    ...rest,
    nationality: shared.nationality[locale],
    experience: experience.map((item) => ({
      ...item,
      technologies: experienceTechnologies[item.id] ?? [],
    })),
    links: [
      {
        id: 'linkedin',
        label: linkLabels.linkedin,
        href: 'https://www.linkedin.com/in/brian-de-winne/',
        external: true as const,
      },
      {
        id: 'portfolio-web',
        label: linkLabels.web,
        href: `/${locale}/web#projects`,
        pdfHref: `https://briandewinne.com/${locale}/web`,
        external: false as const,
      },
      {
        id: 'portfolio-games',
        label: linkLabels.games,
        href: `/${locale}#projects`,
        pdfHref: `https://briandewinne.com/${locale}`,
        external: false as const,
      },
    ],
  }
}
