import type { Locale } from '@/i18n'
import benderTattoo from '@/assets/projects/bender-tattoo.jpg'
import pinkEstetica from '@/assets/projects/pink-estetica.jpg'
import flyingMonkeys from '@/assets/projects/88-flying-monkeys.png'
import jefesDelOrden from '@/assets/projects/jefes-del-orden.png'
import aulaSalvaje from '@/assets/projects/aula-salvaje.png'
import blastWave from '@/assets/projects/blast-wave-delivery.png'
import clynBots from '@/assets/projects/clyn-bots.png'
import ecoGuardianes from '@/assets/projects/eco-guardianes.png'
import roosterFox from '@/assets/projects/the-rooster-the-fox.jpg'
import bouncyFarm from '@/assets/projects/bouncy-farm.jpg'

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
    'PostgreSQL',
    'Docker',
    'CI/CD',
    'Pixi Spine',
    'Texture Packer',
    'Unity',
    'Godot',
    'React',
    'Next.js',
    'Git',
    'AI agents (Cursor)',
  ],
} as const

/** Skills used / learned per role - shared across locales. */
const experienceTechnologies: Record<string, string[]> = {
  'freelance-web': [
    'Next.js',
    'React',
    'TypeScript',
    'Node.js',
    'PostgreSQL',
    'Docker',
    'GitHub Actions',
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

/** Shown samples are not the full body of work. */
const projectVolume: Record<string, { label: Record<Locale, string>; hint: Record<Locale, string> }> = {
  'freelance-web': {
    label: { en: 'Selected projects · 6+', es: 'Proyectos seleccionados · 6+' },
    hint: {
      en: 'A sample. I shipped 6+ sites.',
      es: 'Una muestra. Publiqué más de 6 sitios.',
    },
  },
  greenmonks: {
    label: { en: 'Selected projects · 200+', es: 'Proyectos seleccionados · 200+' },
    hint: {
      en: 'A sample. I worked on 200+ games.',
      es: 'Una muestra. Trabajé en más de 200 juegos.',
    },
  },
  killabunnies: {
    label: { en: 'Studio games · 20+', es: 'Juegos del estudio · 20+' },
    hint: {
      en: 'A public game from the studio. I worked on 20+ games there.',
      es: 'Un juego público del estudio. Trabajé en más de 20 juegos ahí.',
    },
  },
  'darm-lab': {
    label: { en: 'Projects', es: 'Proyectos' },
    hint: { en: '', es: '' },
  },
}

/** Public work samples shown under each role. */
const experienceWork: Record<
  string,
  { label: string; href: string; image?: string }[]
> = {
  'freelance-web': [
    {
      label: 'Bender Tattoo',
      href: 'https://bendertatto.com',
      image: benderTattoo,
    },
    {
      label: 'PINK Estética',
      href: 'https://pinkesteticarafaela.com/',
      image: pinkEstetica,
    },
  ],
  'darm-lab': [
    {
      label: 'Jefes del Orden',
      href: 'https://brian-de-winne.itch.io/jefes-del-orden',
      image: jefesDelOrden,
    },
    {
      label: 'Aula Salvaje',
      href: 'https://brian-de-winne.itch.io/aula-salvaje',
      image: aulaSalvaje,
    },
    {
      label: 'Blast Wave Delivery',
      href: 'https://brian-de-winne.itch.io/blast-wave-delivery',
      image: blastWave,
    },
    {
      label: 'Clyn Bots',
      href: 'https://brian-de-winne.itch.io/clyn-bots',
      image: clynBots,
    },
    {
      label: 'Eco Guardianes',
      href: 'https://brian-de-winne.itch.io/eco-guardianes',
      image: ecoGuardianes,
    },
  ],
  killabunnies: [
    {
      label: 'Bouncy Farm!',
      href: 'https://poki.ink/game/boncy-farm',
      image: bouncyFarm,
    },
  ],
  greenmonks: [
    {
      label: '88 Flying Monkeys',
      href: 'https://slotslaunch.com/arrows-edge/88-flying-monkeys',
      image: flyingMonkeys,
    },
    {
      label: 'The Rooster & The Fox',
      href: 'https://slotslaunch.com/arrows-edge/the-rooster-the-fox',
      image: roosterFox,
    },
  ],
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
    samplesLabel: 'Sample work',
    sections: {
      personal: 'Personal information',
      contact: 'Contact',
      links: 'Links',
      languages: 'Languages',
      education: 'Education',
      experience: 'Experience',
      projects: 'Personal projects',
      demo: 'Demo',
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
          'Websites for local businesses: bookings, quote tools and product sites. I manage the databases, deploy pipelines and production servers.',
      },
      {
        id: 'greenmonks',
        company: 'GreenMonks',
        role: 'iGaming Developer',
        period: 'Apr 2024 - Present',
        description:
          'HTML5 casino games with PixiJS and TypeScript, including real-time features over WebSockets, game economies and monetization systems. Profiling and performance optimization across devices.',
        brief:
          'HTML5 casino games with PixiJS and TypeScript: WebSockets, economies, monetization and performance across devices.',
      },
      {
        id: 'killabunnies',
        company: 'Killabunnies',
        role: 'Game Developer',
        period: 'May 2022 - Feb 2025',
        description:
          "Games for web and mobile with PixiJS and Unity, including Armanda's Armventure (mobile).",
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
    personalProjects: [
      {
        id: 'casino-template',
        name: 'Casino Slot Template',
        status: 'In development',
        description:
          'Slot template with a configurable PixiJS client and a Node.js backend (Express, TypeScript). The server runs the RNG, payouts, free spins, bonus buy and jackpots. Each spin is processed once, with JWT auth and a log of every round. PostgreSQL (Prisma) stores players, sessions, rounds, jackpots and that log. The API is documented with OpenAPI.',
        brief:
          'PixiJS slot client and Node.js backend. The server runs the RNG, payouts, free spins and jackpots, on PostgreSQL, with a documented API.',
        technologies: [
          'PixiJS',
          'TypeScript',
          'Node.js',
          'Express',
          'PostgreSQL',
          'Prisma',
          'OpenAPI',
        ],
      },
      {
        id: 'dot-map-maker',
        name: 'Dot MapMaker',
        status: 'In development',
        description:
          'Interactive tool for creating and editing dot-based maps for game development.',
        demo: 'https://briandewinne.com/dot-map-maker/',
        technologies: ['PixiJS', 'TypeScript', 'HTML5'],
      },
      {
        id: 'tool-hub',
        name: 'Tool Hub',
        status: '',
        description:
          'Platform I built to run my client sites. It tracks every deploy from GitHub Actions, checks each site every 15 minutes and emails me when one goes down or recovers, and shows the status of the VPS. Email, webhooks and scheduled tasks go through Redis and BullMQ. Unit tests with Vitest.',
        brief:
          'Runs my client sites: deploy history, health checks every 15 minutes with email alerts, and VPS status. Redis and BullMQ for background jobs. Unit tests with Vitest.',
        technologies: [
          'Next.js',
          'TypeScript',
          'PostgreSQL',
          'Prisma',
          'Redis',
          'BullMQ',
          'Vitest',
          'Docker',
          'Caddy',
        ],
      },
      {
        id: 'web-deploys',
        name: 'Web deploy pipelines',
        status: '',
        description:
          'CI/CD with GitHub Actions for each site: build, database migrations when needed, deploy to my VPS over SSH with Docker Compose behind Caddy, and the deploy status reported to Tool Hub.',
        brief:
          'GitHub Actions per site: build, migrations and deploy to my VPS with Docker and Caddy. Status reported to Tool Hub.',
        technologies: ['GitHub Actions', 'Docker', 'Caddy', 'Prisma'],
      },
      {
        id: 'ai-workflow',
        name: 'AI-assisted development',
        status: '',
        description:
          'I use Cursor and AI agents every day to plan, build and review code across my personal and client projects.',
        brief:
          'Cursor and AI agents, every day, to plan, build and review code.',
        technologies: ['Cursor'],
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
    samplesLabel: 'Muestras de trabajo',
    sections: {
      personal: 'Información personal',
      contact: 'Contacto',
      links: 'Enlaces',
      languages: 'Idiomas',
      education: 'Educación',
      experience: 'Experiencia',
      projects: 'Proyectos personales',
      demo: 'Demo',
      skills: 'Tecnologías',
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
          'Sitios web para negocios locales: reservas, cotizadores y páginas de producto. Administro las bases de datos, los deploys y los servidores en producción.',
      },
      {
        id: 'greenmonks',
        company: 'GreenMonks',
        role: 'Desarrollador iGaming',
        period: 'Abr 2024 - Actualidad',
        description:
          'Juegos de casino HTML5 con PixiJS y TypeScript, con funciones en tiempo real por WebSockets, la economía del juego y la monetización. Mido y optimizo el rendimiento en distintos dispositivos.',
        brief:
          'Juegos de casino HTML5 con PixiJS y TypeScript: WebSockets, economía, monetización y rendimiento en distintos dispositivos.',
      },
      {
        id: 'killabunnies',
        company: 'Killabunnies',
        role: 'Desarrollador de juegos',
        period: 'May 2022 - Feb 2025',
        description:
          "Juegos para web y mobile con PixiJS y Unity, incluyendo Armanda's Armventure (mobile).",
      },
      {
        id: 'darm-lab',
        company: 'DARM Lab',
        role: 'Fundador, Lead Unity Programmer',
        period: 'Mar 2019 - Feb 2023',
        description:
          'Fundé el estudio y lideré el desarrollo en Unity de proyectos interactivos.',
      },
      {
        id: 'unraf',
        company: 'Universidad Nacional de Rafaela',
        role: 'Desarrollador web',
        period: 'Sep 2021 - Abr 2022',
        description: 'Sistemas administrativos y desarrollo web.',
      },
    ],
    personalProjects: [
      {
        id: 'casino-template',
        name: 'Casino Slot Template',
        status: 'En desarrollo',
        description:
          'Plantilla de slot con un cliente PixiJS configurable y un backend en Node.js (Express, TypeScript). El servidor calcula el RNG, los premios, los free spins, el bonus buy y los jackpots. Cada giro se procesa una sola vez, con autenticación por JWT y un registro de cada jugada. En PostgreSQL (Prisma) quedan jugadores, sesiones, rondas, jackpots y ese registro. La API está documentada con OpenAPI.',
        brief:
          'Cliente PixiJS y backend Node.js. RNG, premios, free spins y jackpots en el servidor, con base PostgreSQL y API documentada.',
        technologies: [
          'PixiJS',
          'TypeScript',
          'Node.js',
          'Express',
          'PostgreSQL',
          'Prisma',
          'OpenAPI',
        ],
      },
      {
        id: 'dot-map-maker',
        name: 'Dot MapMaker',
        status: 'En desarrollo',
        description:
          'Herramienta interactiva para crear y editar mapas basados en puntos para desarrollo de juegos.',
        demo: 'https://briandewinne.com/dot-map-maker/',
        technologies: ['PixiJS', 'TypeScript', 'HTML5'],
      },
      {
        id: 'tool-hub',
        name: 'Tool Hub',
        status: '',
        description:
          'Plataforma que armé para administrar los sitios de mis clientes. Registra cada deploy de GitHub Actions, revisa cada sitio cada 15 minutos y me avisa por mail cuando uno se cae o vuelve, y muestra el estado del VPS. Los mails, webhooks y tareas programadas pasan por Redis y BullMQ. Tiene tests unitarios con Vitest.',
        brief:
          'Administra los sitios de mis clientes: deploys, revisión cada 15 minutos con aviso por mail y estado del VPS. Los mails y las tareas pasan por Redis y BullMQ. Tests unitarios con Vitest.',
        technologies: [
          'Next.js',
          'TypeScript',
          'PostgreSQL',
          'Prisma',
          'Redis',
          'BullMQ',
          'Vitest',
          'Docker',
          'Caddy',
        ],
      },
      {
        id: 'web-deploys',
        name: 'Publicación de los sitios',
        status: '',
        description:
          'Cada sitio se publica con GitHub Actions: se compila, se migra la base cuando hace falta y se sube a mi VPS por SSH, con Docker Compose detrás de Caddy. Tool Hub muestra cómo terminó cada publicación.',
        brief:
          'GitHub Actions en cada sitio: compila, migra la base si hace falta y publica en mi VPS con Docker y Caddy. El resultado queda en Tool Hub.',
        technologies: ['GitHub Actions', 'Docker', 'Caddy', 'Prisma'],
      },
      {
        id: 'ai-workflow',
        name: 'Desarrollo asistido por IA',
        status: '',
        description:
          'Uso Cursor y agentes de IA todos los días para planificar, construir y revisar código en mis proyectos personales y de clientes.',
        brief:
          'Cursor y agentes de IA, todos los días, para planificar, construir y revisar código.',
        technologies: ['Cursor'],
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
      work: experienceWork[item.id] ?? [],
      sampleLabel: projectVolume[item.id]?.label[locale] ?? '',
      sampleHint: projectVolume[item.id]?.hint[locale] ?? '',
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
