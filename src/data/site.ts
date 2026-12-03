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
      title: 'iGaming Developer',
      role: 'iGaming Developer',
      tagline:
        'I build HTML5 iGaming products with PixiJS and TypeScript, from game logic to performance on every device.',
      specializations: [
        'PixiJS',
        'TypeScript',
        'HTML5 / WebGL',
        'Node.js',
        'C#',
        'WebSockets',
      ],
      meta: {
        title: 'Brian De Winne | iGaming Developer - PixiJS & TypeScript',
        description:
          'Brian De Winne - iGaming developer building HTML5 games with PixiJS and TypeScript, from game logic to performance.',
      },
      aboutSubtitle: 'A bit about me and how I work.',
      projectsSubtitle: 'Selected games and tools.',
      experienceSubtitle: 'Roles and projects over the years.',
      contactSubtitle: 'If you want to work together, write me.',
      contactIntro: (location: string) =>
        `Based in ${location}. Open to full-time and contract work on iGaming and HTML5 games.`,
      highlights: [
        {
          label: 'iGaming Expertise',
          description:
            'HTML5 casino games, game economies and monetization systems',
        },
        {
          label: 'PixiJS & HTML5',
          description:
            'Games built day to day with PixiJS and TypeScript',
        },
        {
          label: 'Server Side',
          description:
            'Node.js, C# and WebSockets, plus the databases and servers behind my projects',
        },
        {
          label: 'Performance',
          description:
            'Profiling and optimizing across devices',
        },
      ],
    },
    es: {
      title: 'Desarrollador iGaming',
      role: 'Desarrollador iGaming',
      tagline:
        'Desarrollo productos de iGaming en HTML5 con PixiJS y TypeScript, desde la lógica de juego hasta el rendimiento en cualquier dispositivo.',
      specializations: [
        'PixiJS',
        'TypeScript',
        'HTML5 / WebGL',
        'Node.js',
        'C#',
        'WebSockets',
      ],
      meta: {
        title: 'Brian De Winne | Desarrollador iGaming - PixiJS y TypeScript',
        description:
          'Brian De Winne - Desarrollador iGaming que construye juegos HTML5 con PixiJS y TypeScript, desde la lógica de juego hasta el rendimiento.',
      },
      aboutSubtitle: 'Un poco sobre mí y cómo trabajo.',
      projectsSubtitle: 'Algunos juegos y herramientas.',
      experienceSubtitle: 'Roles y proyectos a lo largo de los años.',
      contactSubtitle: 'Si querés laburar juntos, escribime.',
      contactIntro: (location: string) =>
        `Vivo en ${location}. Abierto a full-time y contratos en iGaming y juegos HTML5.`,
      highlights: [
        {
          label: 'Expertise en iGaming',
          description:
            'Juegos de casino HTML5, economías de juego y sistemas de monetización',
        },
        {
          label: 'PixiJS y HTML5',
          description:
            'Juegos hechos a diario con PixiJS y TypeScript',
        },
        {
          label: 'Lado servidor',
          description:
            'Node.js, C# y WebSockets, además de las bases de datos y servidores de mis proyectos',
        },
        {
          label: 'Performance',
          description:
            'Medición y optimización del rendimiento en distintos dispositivos',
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
        `Based in ${location}. Open to freelance and full-time web work: sites, bookings, quote tools and custom web apps.`,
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
          label: 'Modern Stack',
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
        `Vivo en ${location}. Abierto a freelance y full-time web: sitios, reservas, cotizadores y apps web a medida.`,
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
          label: 'Stack moderno',
          description:
            'React, Next.js y TypeScript para UI clara y mantenible',
        },
        {
          label: 'Craft interactivo',
          description:
            'Años en juegos se notan en el movimiento, el pulido y el rendimiento de la web',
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
