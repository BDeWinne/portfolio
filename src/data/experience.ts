import type { Locale } from '@/i18n'
import type { Experience } from '@/types'

/**
 * Role-focused timeline - no employer names.
 * Keep project demos in Projects; experience describes what you do.
 */
const byLocale: Record<Locale, Experience[]> = {
  en: [
    {
      id: 'freelance-web',
      role: 'Independent Web Developer',
      period: 'Aug 2026 - Present',
      description:
        'Building websites for local businesses: bookings, quote tools and product sites with React, Next.js and TypeScript.',
      highlights: [
        'Client sites with online booking and quote flows',
        'Databases and production servers for my projects',
        'Delivery from design to launch',
      ],
      technologies: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Git'],
    },
    {
      id: 'html5-games',
      role: 'iGaming & HTML5 Game Developer',
      period: '2024 - Present',
      description:
        'Focused on iGaming and casino games: HTML5 slots and interactive experiences for web and mobile with PixiJS and TypeScript. Game logic, animations, real-time features and polished UI.',
      highlights: [
        'End-to-end HTML5 casino / slot game development',
        'Real-time features over WebSockets',
        'Game economies and monetization systems',
        'Profiling and optimization across devices',
      ],
      technologies: [
        'PixiJS',
        'TypeScript',
        'HTML5',
        'WebSockets',
        'CSS',
        'JavaScript',
        'Figma',
      ],
    },
    {
      id: 'multiplatform-games',
      role: 'Multiplatform Game Developer',
      period: '2022 - 2025',
      description:
        'Shipped games across web, mobile and console with Unity, PixiJS and Unreal Engine. Gameplay systems, UI and optimization.',
      highlights: [
        'Web and mobile titles with Unity and PixiJS',
        'Console contributions with Unreal Engine',
        'Cross-platform gameplay and UI work',
      ],
      technologies: ['Unity', 'PixiJS', 'Unreal Engine', 'C#', 'TypeScript'],
    },
    {
      id: 'production-unity',
      role: 'Game Producer & Unity Developer',
      period: '2019 - 2023',
      description:
        'Combined production leadership with hands-on Unity development: planning, delivery and feature implementation for interactive projects.',
      highlights: [
        'Led production from planning to release',
        'Gameplay systems and features in Unity / C#',
        'Coordinated design, development and quality',
      ],
      technologies: ['Unity', 'C#', 'Game Production', 'Git'],
    },
    {
      id: 'web-frontend',
      role: 'Web Developer',
      period: '2021 - 2022',
      description:
        'Built responsive web interfaces and internal tools while completing a degree in game production.',
      highlights: [
        'Modern frontend practices for public and internal sites',
        'Support and maintenance of web platforms',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'Git'],
    },
  ],
  es: [
    {
      id: 'freelance-web',
      role: 'Desarrollador web independiente',
      period: 'Ago 2026 - Actualidad',
      description:
        'Sitios para negocios locales: reservas, cotizadores y páginas de producto con React, Next.js y TypeScript.',
      highlights: [
        'Sitios con reservas y cotizaciones online',
        'Bases de datos y servidores en producción para mis proyectos',
        'Entrega del diseño al lanzamiento',
      ],
      technologies: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Git'],
    },
    {
      id: 'html5-games',
      role: 'Desarrollador iGaming y juegos HTML5',
      period: '2024 - Actualidad',
      description:
        'Enfocado en iGaming y juegos de casino: slots HTML5 y experiencias interactivas para web y mobile con PixiJS y TypeScript. Lógica de juego, animaciones, funciones en tiempo real y UI pulida.',
      highlights: [
        'Desarrollo end-to-end de slots / casino HTML5',
        'Funciones en tiempo real con WebSockets',
        'Economía y monetización de los juegos',
        'Medición y optimización del rendimiento en distintos dispositivos',
      ],
      technologies: [
        'PixiJS',
        'TypeScript',
        'HTML5',
        'WebSockets',
        'CSS',
        'JavaScript',
        'Figma',
      ],
    },
    {
      id: 'multiplatform-games',
      role: 'Desarrollador de juegos multiplataforma',
      period: '2022 - 2025',
      description:
        'Publiqué juegos en web, mobile y consola con Unity, PixiJS y Unreal Engine. Sistemas de gameplay, UI y optimización.',
      highlights: [
        'Títulos web y mobile con Unity y PixiJS',
        'Aportes en consolas con Unreal Engine',
        'Gameplay y UI multiplataforma',
      ],
      technologies: ['Unity', 'PixiJS', 'Unreal Engine', 'C#', 'TypeScript'],
    },
    {
      id: 'production-unity',
      role: 'Productor de juegos y desarrollador Unity',
      period: '2019 - 2023',
      description:
        'Combiné liderazgo de producción con desarrollo hands-on en Unity: planificación, entrega e implementación de features para proyectos interactivos.',
      highlights: [
        'Lideré producción desde la planificación hasta el release',
        'Sistemas de gameplay y features en Unity / C#',
        'Coordiné diseño, desarrollo y calidad',
      ],
      technologies: ['Unity', 'C#', 'Game Production', 'Git'],
    },
    {
      id: 'web-frontend',
      role: 'Desarrollador web',
      period: '2021 - 2022',
      description:
        'Construí interfaces web responsive y herramientas internas mientras terminaba la carrera de producción de videojuegos.',
      highlights: [
        'Prácticas frontend modernas para sitios públicos e internos',
        'Soporte y mantenimiento de plataformas web',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'Git'],
    },
  ],
}

export function getExperience(locale: Locale) {
  return byLocale[locale]
}
