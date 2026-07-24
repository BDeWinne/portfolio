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
        'Versatile game and frontend developer — PixiJS, TypeScript, React and HTML5. iGaming is my deepest expertise, but my stack adapts to any interactive project.',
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
          'Brian De Winne | Frontend Game Developer — PixiJS & TypeScript',
        description:
          'Brian De Winne — Game and frontend developer specializing in PixiJS, TypeScript and HTML5. Deep iGaming experience, open to interactive projects across any industry.',
      },
      aboutSubtitle:
        'Game & frontend developer from Argentina — versatile with PixiJS, TypeScript and interactive web experiences.',
      projectsSubtitle:
        "Games and tools I've shipped — from recent work to earlier projects.",
      experienceSubtitle:
        'Versatile game developer with a strong focus on iGaming and HTML5 casino games — demos live in Projects.',
      contactSubtitle: "Have a project in mind? Let's talk.",
      contactIntro: (location: string) =>
        `Based in ${location}, available for freelance and full-time work — interactive games, PixiJS projects, game UI, frontend engineering and more. iGaming is my forte, but I adapt to any project that needs a versatile developer.`,
      highlights: [
        {
          label: 'iGaming Expertise',
          description:
            'Deep production experience in HTML5 casino games — my strongest domain',
        },
        {
          label: 'PixiJS & Web Games',
          description:
            '2D rendering, animations, game logic and UI for any web project',
        },
        {
          label: 'Versatile Stack',
          description:
            'TypeScript, React, Unity, C# — games, tools or interactive apps',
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
        'Desarrollador de juegos y frontend versátil — PixiJS, TypeScript, React y HTML5. El iGaming es mi expertise más profunda, pero mi stack se adapta a cualquier proyecto interactivo.',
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
          'Brian De Winne | Desarrollador Frontend de Juegos — PixiJS y TypeScript',
        description:
          'Brian De Winne — Desarrollador de juegos y frontend especializado en PixiJS, TypeScript y HTML5. Experiencia profunda en iGaming, abierto a proyectos interactivos en cualquier industria.',
      },
      aboutSubtitle:
        'Desarrollador de juegos y frontend de Argentina — versátil con PixiJS, TypeScript y experiencias web interactivas.',
      projectsSubtitle:
        'Juegos y herramientas que publiqué — del trabajo reciente a proyectos anteriores.',
      experienceSubtitle:
        'Desarrollador de juegos versátil con fuerte foco en iGaming y slots HTML5 — las demos están en Proyectos.',
      contactSubtitle: '¿Tenés un proyecto en mente? Hablemos.',
      contactIntro: (location: string) =>
        `Basado en ${location}, disponible para freelance y full-time — juegos interactivos, proyectos PixiJS, UI de juegos, frontend y más. El iGaming es mi fuerte, pero me adapto a cualquier proyecto que necesite un desarrollador versátil.`,
      highlights: [
        {
          label: 'Expertise en iGaming',
          description:
            'Experiencia profunda en producción de juegos de casino HTML5 — mi dominio más fuerte',
        },
        {
          label: 'PixiJS y juegos web',
          description:
            'Render 2D, animaciones, lógica de juego y UI para cualquier proyecto web',
        },
        {
          label: 'Stack versátil',
          description:
            'TypeScript, React, Unity, C# — juegos, herramientas o apps interactivas',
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
        'I build modern websites and product UIs — booking flows, quote tools and polished frontend experiences with React, TypeScript and Next.js. Background in interactive games means clean UX and attention to detail.',
      specializations: [
        'React',
        'Next.js',
        'TypeScript',
        'HTML5',
        'CSS',
        'Product UI',
      ],
      meta: {
        title: 'Brian De Winne | Web Developer — React, Next.js & TypeScript',
        description:
          'Brian De Winne — Web developer building modern sites, booking systems and quote tools with React, Next.js and TypeScript. Based in Rafaela, Argentina.',
      },
      aboutSubtitle:
        'Web developer from Argentina — modern sites, booking flows and interactive frontend with React and TypeScript.',
      projectsSubtitle:
        'Web products and tools I have shipped — live sites first, then related interactive work.',
      experienceSubtitle:
        'Frontend and interactive product experience — from web apps to high-performance HTML5 interfaces.',
      contactSubtitle: 'Need a site, booking flow or quote tool? Let’s talk.',
      contactIntro: (location: string) =>
        `Based in ${location}, available for freelance and full-time web work — marketing sites, booking systems, quote tools, dashboards and custom frontend. Strong UI craft from years building interactive products.`,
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
            'React, Next.js and TypeScript — maintainable UI and solid UX',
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
        'Armo sitios modernos y UIs de producto — reservas, cotizadores y experiencias frontend con React, TypeScript y Next.js. Mi background en juegos interactivos se nota en el UX y el detalle.',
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
          'Brian De Winne | Desarrollador Web — React, Next.js y TypeScript',
        description:
          'Brian De Winne — Desarrollador web: sitios modernos, sistemas de reserva y cotizadores con React, Next.js y TypeScript. Rafaela, Argentina.',
      },
      aboutSubtitle:
        'Desarrollador web de Argentina — sitios modernos, flujos de reserva y frontend interactivo con React y TypeScript.',
      projectsSubtitle:
        'Productos web y herramientas que publiqué — primero sitios en vivo, después trabajo interactivo relacionado.',
      experienceSubtitle:
        'Experiencia en frontend y productos interactivos — de apps web a interfaces HTML5 de alto rendimiento.',
      contactSubtitle: '¿Necesitás un sitio, reservas o un cotizador? Hablemos.',
      contactIntro: (location: string) =>
        `Basado en ${location}, disponible para freelance y full-time web — sitios, sistemas de reserva, cotizadores, dashboards y frontend a medida. Años haciendo productos interactivos se notan en el craft de la UI.`,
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
            'React, Next.js y TypeScript — UI mantenible y buen UX',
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
