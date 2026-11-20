import type { Locale } from '@/i18n'

const byLocale = {
  en: {
    paragraphs: [
      "I'm Brian De Winne, a game and frontend developer from Argentina. My core stack is PixiJS, TypeScript, HTML and CSS for interactive experiences on web and mobile.",
      "iGaming is where I've gone deepest: slots, game logic, animations and UI at production scale. The same skills apply to games, tools, dashboards or custom web apps.",
      "I've also shipped work with Unity, C# and Unreal across web, mobile and console. Licensed in Game Production. I adapt to what the project needs, including backend when required. Open to freelance and full-time work.",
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
      'Soy Brian De Winne, desarrollador de juegos y frontend de Argentina. Mi stack principal es PixiJS, TypeScript, HTML y CSS para experiencias interactivas en web y mobile.',
      'El iGaming es donde más profundicé: slots, lógica de juego, animaciones y UI a escala de producción. Las mismas skills aplican a juegos, herramientas, dashboards o apps web a medida.',
      'También publiqué trabajo con Unity, C# y Unreal en web, mobile y consola. Licenciado en Producción de Videojuegos. Me adapto a lo que el proyecto necesite, incluyendo backend cuando hace falta. Abierto a freelance y full-time.',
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
