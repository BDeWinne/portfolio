import type { Locale } from '@/i18n'

const byLocale = {
  en: {
    paragraphs: [
      "I'm Brian De Winne, a game and frontend developer from Argentina. My core stack is PixiJS, TypeScript, HTML and CSS — built for high-performance interactive experiences on web and mobile.",
      "iGaming is where I've gone deepest: slots, game logic, animations and UI at production scale. But the same skills translate to any interactive product — games, tools, dashboards or custom web applications.",
      "I've also shipped work with Unity, C# and Unreal across web, mobile and console. Licensed in Game Production, I adapt to whatever the project needs — including backend when required. Open to freelance and full-time opportunities across industries.",
    ],
    education: {
      school: 'Universidad Nacional de Rafaela',
      degree: 'Lic. in Game Production & Digital Entertainment',
      period: '2018 — 2023',
    },
    certifications: [
      'Unity 2021 Game Development',
      'C# TOTAL — Expert Programmer',
      'Game Design: Tools, Theories & Techniques',
    ],
  },
  es: {
    paragraphs: [
      'Soy Brian De Winne, desarrollador de juegos y frontend de Argentina. Mi stack principal es PixiJS, TypeScript, HTML y CSS — pensado para experiencias interactivas de alto rendimiento en web y mobile.',
      'El iGaming es donde más profundicé: slots, lógica de juego, animaciones y UI a escala de producción. Pero las mismas skills aplican a cualquier producto interactivo — juegos, herramientas, dashboards o aplicaciones web a medida.',
      'También publiqué trabajo con Unity, C# y Unreal en web, mobile y consola. Licenciado en Producción de Videojuegos, me adapto a lo que el proyecto necesite — incluyendo backend cuando hace falta. Abierto a freelance y full-time en distintas industrias.',
    ],
    education: {
      school: 'Universidad Nacional de Rafaela',
      degree: 'Lic. en Producción de Videojuegos y Entretenimiento Digital',
      period: '2018 — 2023',
    },
    certifications: [
      'Unity 2021 Game Development',
      'C# TOTAL — Expert Programmer',
      'Game Design: Tools, Theories & Techniques',
    ],
  },
} as const

export function getAboutContent(locale: Locale) {
  return byLocale[locale]
}
