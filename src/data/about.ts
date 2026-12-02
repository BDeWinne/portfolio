import type { Locale } from '@/i18n'

const byLocale = {
  en: {
    paragraphs: [
      "I'm Brian De Winne, an iGaming developer from Argentina. I build HTML5 games with PixiJS and TypeScript, and I work with them every day.",
      "iGaming is where I've gone deepest: slots, game logic, animations, game economies and monetization at production scale. I also work on the server side with Node.js, C# and WebSockets, and I profile and optimize performance across devices.",
      "I set up and run the databases and production servers behind my web projects. Licensed in Game Production, with Unity and C# experience on top. Open to full-time and contract work.",
    ],
    education: {
      school: 'Universidad Nacional de Rafaela',
      degree: 'Lic. in Game Production & Digital Entertainment',
      period: '2018 - 2023',
    },
    certifications: [
      'Unity 2021 Game Development',
      'C# TOTAL - Expert Programmer',
      'Game Design: Tools, Theories & Techniques',
    ],
  },
  es: {
    paragraphs: [
      'Soy Brian De Winne, desarrollador iGaming de Argentina. Armo juegos HTML5 con PixiJS y TypeScript, y los uso a diario.',
      'El iGaming es donde más profundicé: slots, lógica de juego, animaciones, economías de juego y monetización a escala de producción. También trabajo del lado del servidor con Node.js, C# y WebSockets, y hago profiling y optimización de performance en distintos dispositivos.',
      'Armo y mantengo las bases de datos y los servidores de producción de mis proyectos web. Licenciado en Producción de Videojuegos, con experiencia en Unity y C#. Abierto a full-time y contratos.',
    ],
    education: {
      school: 'Universidad Nacional de Rafaela',
      degree: 'Lic. en Producción de Videojuegos y Entretenimiento Digital',
      period: '2018 - 2023',
    },
    certifications: [
      'Unity 2021 Game Development',
      'C# TOTAL - Expert Programmer',
      'Game Design: Tools, Theories & Techniques',
    ],
  },
} as const

export function getAboutContent(locale: Locale) {
  return byLocale[locale]
}
