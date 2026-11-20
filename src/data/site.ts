import type { Focus, Locale } from '@/i18n'

const shared = {
  name: 'Brian De Winne',
  email: 'brian.dewinne1@gmail.com',
  linkedin: 'https://www.linkedin.com/in/brian-de-winne/',
  location: 'Rafaela, Argentina',
} as const

const byLocaleAndFocus = {
  games: {
    en: {
      title: 'Frontend Game Developer',
      role: 'Frontend Game Developer',
      tagline:
        'I build games and interactive interfaces with PixiJS, TypeScript and React. Most of my recent work is in iGaming.',
      specializations: [
        'TypeScript',
        'PixiJS',
        'React',
        'HTML5',
        'Unity',
        'Interactive UI',
      ],
      meta: {
        title:
          'Brian De Winne | Frontend Game Developer - PixiJS & TypeScript',
        description:
          'Brian De Winne - Game and frontend developer specializing in PixiJS, TypeScript and HTML5. Deep iGaming experience, open to interactive projects across any industry.',
      },
      aboutSubtitle: 'A bit about me and how I work.',
      projectsSubtitle: 'Selected games and tools.',
      experienceSubtitle: 'Roles and projects over the years.',
      contactSubtitle: 'If you want to work together, write me.',
      contactIntro: (location: string) =>
        `Based in ${location}. Open to freelance and full-time work on games, PixiJS projects and frontend.`,
      highlights: [
        {
          label: 'iGaming Expertise',
          description:
            'Production experience in HTML5 casino games',
        },
        {
          label: 'PixiJS & Web Games',
          description:
            '2D rendering, animations, game logic and UI for any web project',
        },
        {
          label: 'Versatile Stack',
          description:
            'TypeScript, React, Unity and C# for games, tools or interactive apps',
        },
        {
          label: 'Full Pipeline',
          description:
            'From architecture and polish to performance optimization',
        },
      ],
    },
    es: {
      title: 'Desarrollador Frontend de Juegos',
      role: 'Desarrollador Frontend de Juegos',
      tagline:
        'Hago juegos e interfaces interactivas con PixiJS, TypeScript y React. Últimamente trabajo mucho en iGaming.',
      specializations: [
        'TypeScript',
        'PixiJS',
        'React',
        'HTML5',
        'Unity',
        'Interactive UI',
      ],
      meta: {
        title:
          'Brian De Winne | Desarrollador Frontend de Juegos - PixiJS y TypeScript',
        description:
          'Brian De Winne - Desarrollador de juegos y frontend especializado en PixiJS, TypeScript y HTML5. Experiencia profunda en iGaming, abierto a proyectos interactivos en cualquier industria.',
      },
      aboutSubtitle: 'Un poco sobre mí y cómo trabajo.',
      projectsSubtitle: 'Algunos juegos y herramientas.',
      experienceSubtitle: 'Roles y proyectos a lo largo de los años.',
      contactSubtitle: 'Si querés laburar juntos, escribime.',
      contactIntro: (location: string) =>
        `Vivo en ${location}. Abierto a freelance y full-time en juegos, proyectos PixiJS y frontend.`,
      highlights: [
        {
          label: 'Expertise en iGaming',
          description:
            'Experiencia en producción de juegos de casino HTML5',
        },
        {
          label: 'PixiJS y juegos web',
          description:
            'Render 2D, animaciones, lógica de juego y UI para cualquier proyecto web',
        },
        {
          label: 'Stack versátil',
          description:
            'TypeScript, React, Unity y C# para juegos, herramientas o apps interactivas',
        },
        {
          label: 'Pipeline completo',
          description:
            'Desde arquitectura y polish hasta optimización de rendimiento',
        },
      ],
    },
  },
  web: {
    en: {
      title: 'Web Developer',
      role: 'Web Developer',
      tagline:
        'I build websites with React, TypeScript and Next.js: bookings, quotes and clear product UI.',
      specializations: [
        'React',
        'Next.js',
        'TypeScript',
        'HTML5',
        'CSS',
        'Product UI',
      ],
      meta: {
        title: 'Brian De Winne | Web Developer - React, Next.js & TypeScript',
        description:
          'Brian De Winne - Web developer building modern sites, booking systems and quote tools with React, Next.js and TypeScript. Based in Rafaela, Argentina.',
      },
      aboutSubtitle: 'A bit about me and how I work.',
      projectsSubtitle: 'Selected client websites and tools.',
      experienceSubtitle: 'Roles and projects over the years.',
      contactSubtitle: 'If you need a site, write me.',
      contactIntro: (location: string) =>
        `Based in ${location}. Open to freelance and full-time web work: sites, bookings, quote tools and custom frontend.`,
      highlights: [
        {
          label: 'Product Websites',
          description:
            'Landing pages and business sites with clear conversion paths',
        },
        {
          label: 'Booking & Quotes',
          description:
            'Reservation flows and estimate tools that reduce friction for clients',
        },
        {
          label: 'Modern Frontend',
          description:
            'React, Next.js and TypeScript for clear, maintainable UI',
        },
        {
          label: 'Interactive Craft',
          description:
            'Years in games sharpen motion, polish and performance on the web',
        },
      ],
    },
    es: {
      title: 'Desarrollador Web',
      role: 'Desarrollador Web',
      tagline:
        'Armo sitios con React, TypeScript y Next.js. Reservas, cotizadores y UI clara.',
      specializations: [
        'React',
        'Next.js',
        'TypeScript',
        'HTML5',
        'CSS',
        'Product UI',
      ],
      meta: {
        title:
          'Brian De Winne | Desarrollador Web - React, Next.js y TypeScript',
        description:
          'Brian De Winne - Desarrollador web: sitios modernos, sistemas de reserva y cotizadores con React, Next.js y TypeScript. Rafaela, Argentina.',
      },
      aboutSubtitle: 'Un poco sobre mí y cómo trabajo.',
      projectsSubtitle: 'Sitios y herramientas para clientes.',
      experienceSubtitle: 'Roles y proyectos a lo largo de los años.',
      contactSubtitle: 'Si necesitás un sitio, escribime.',
      contactIntro: (location: string) =>
        `Vivo en ${location}. Abierto a freelance y full-time web: sitios, reservas, cotizadores y frontend a medida.`,
      highlights: [
        {
          label: 'Sitios de producto',
          description:
            'Landings y sitios de negocio con caminos de conversión claros',
        },
        {
          label: 'Reservas y cotizaciones',
          description:
            'Flujos de reserva y cotizadores que bajan fricción para clientes',
        },
        {
          label: 'Frontend moderno',
          description:
            'React, Next.js y TypeScript para UI clara y mantenible',
        },
        {
          label: 'Craft interactivo',
          description:
            'Años en juegos aportan motion, polish y performance en la web',
        },
      ],
    },
  },
} as const

export function getSiteConfig(locale: Locale, focus: Focus = 'games') {
  return {
    ...shared,
    ...byLocaleAndFocus[focus][locale],
  }
}
