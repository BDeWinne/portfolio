import type { Focus, Locale } from '@/i18n'
import type { Project, ProjectCategory } from '@/types'
import benderTattooScreenshot from '@/assets/projects/bender-tattoo.jpg'
import pinkEsteticaScreenshot from '@/assets/projects/pink-estetica.jpg'
import canavesioEventosScreenshot from '@/assets/projects/canavesio-eventos.jpg'
import ayeveliaScreenshot from '@/assets/projects/ayevelia.jpg'
import dotMapMakerScreenshot from '@/assets/projects/dot-map-maker.png'
import casinoTemplateScreenshot from '@/assets/projects/casino-template.jpg'
import flyingMonkeysScreenshot from '@/assets/projects/88-flying-monkeys.png'
import diceScreenshot from '@/assets/projects/dice.png'
import shoppingItScreenshot from '@/assets/projects/shopping-it.png'
import jackpotScreenshot from '@/assets/projects/jackpot.png'
import ecoGuardianesScreenshot from '@/assets/projects/eco-guardianes.png'
import clynBotsScreenshot from '@/assets/projects/clyn-bots.png'
import blastWaveScreenshot from '@/assets/projects/blast-wave-delivery.png'
import aulaSalvajeScreenshot from '@/assets/projects/aula-salvaje.png'
import jefesDelOrdenScreenshot from '@/assets/projects/jefes-del-orden.png'

type ProjectBase = Omit<Project, 'description' | 'context'> & {
  description: Record<Locale, string>
  context?: Record<Locale, string>
  categories: ProjectCategory[]
}

const projectBases: ProjectBase[] = [
  {
    id: 'bender-tattoo',
    name: 'Bender Tattoo',
    description: {
      en: 'Business website for a fine-line tattoo studio in Rafaela, with online booking and a tattoo quote calculator.',
      es: 'Sitio para un estudio de tatuajes fine line en Rafaela, con reservas online y cotizador de tatuajes.',
    },
    stack: ['Next.js', 'TypeScript', 'React'],
    status: 'shipped',
    categories: ['web'],
    year: 2026,
    featured: true,
    context: {
      en: 'Client web project',
      es: 'Proyecto web para cliente',
    },
    image: benderTattooScreenshot,
    links: {
      demo: 'https://bendertatto.com',
    },
  },
  {
    id: 'pink-estetica',
    name: 'PINK Estética',
    description: {
      en: 'Beauty center website in Rafaela with services, online quotes and booking for independent professionals.',
      es: 'Sitio de centro de estética en Rafaela, con servicios, cotizaciones y reservas online.',
    },
    stack: ['Next.js', 'TypeScript', 'React'],
    status: 'shipped',
    categories: ['web'],
    year: 2026,
    featured: true,
    context: {
      en: 'Client web project',
      es: 'Proyecto web para cliente',
    },
    image: pinkEsteticaScreenshot,
    links: {
      demo: 'https://pinkesteticarafaela.com/',
    },
  },
  {
    id: 'canavesio-eventos',
    name: 'Canavesio Eventos',
    description: {
      en: 'Event venue site in Rafaela with salon pages, availability and online booking for weddings and celebrations.',
      es: 'Sitio de salones de eventos en Rafaela, con presentación de salones, disponibilidad y reservas online.',
    },
    stack: ['Next.js', 'TypeScript', 'React'],
    status: 'shipped',
    categories: ['web'],
    year: 2026,
    featured: true,
    context: {
      en: 'Client web project',
      es: 'Proyecto web para cliente',
    },
    image: canavesioEventosScreenshot,
    links: {
      demo: 'https://canavesioeventos.com/',
    },
  },
  {
    id: 'ayevelia',
    name: 'Ayevelia',
    description: {
      en: 'Product catalog site for a natural cosmetics brand, with categories, kits and combo promotions.',
      es: 'Catálogo de productos para una marca de cosmética natural, con categorías, kits y combos.',
    },
    stack: ['Next.js', 'TypeScript', 'React'],
    status: 'shipped',
    categories: ['web'],
    year: 2026,
    featured: true,
    context: {
      en: 'Client web project',
      es: 'Proyecto web para cliente',
    },
    image: ayeveliaScreenshot,
    links: {
      demo: 'https://ayevelia.com',
    },
  },
  {
    id: 'dot-map-maker',
    name: 'Dot MapMaker',
    description: {
      en: 'Interactive tool for creating and editing dot-based maps for game development.',
      es: 'Herramienta interactiva para crear y editar mapas basados en puntos para desarrollo de juegos.',
    },
    stack: ['TypeScript', 'PixiJS', 'HTML5'],
    status: 'in-development',
    categories: ['games', 'web'],
    year: 2026,
    featured: true,
    image: dotMapMakerScreenshot,
    links: {
      demo: '/dot-map-maker/',
    },
  },
  {
    id: 'casino-template',
    name: 'Casino Slot Template',
    description: {
      en: 'Slot template with a configurable PixiJS client and a Node.js backend. The server runs the RNG, payouts, free spins and jackpots, and keeps a log of every round, on PostgreSQL (Prisma), with a documented API.',
      es: 'Plantilla de slot con un cliente PixiJS configurable y un backend en Node.js. El servidor calcula el RNG, los premios, los free spins y los jackpots, guarda un registro de cada jugada en PostgreSQL (Prisma) y la API está documentada.',
    },
    stack: ['PixiJS', 'TypeScript', 'Node.js', 'PostgreSQL'],
    status: 'in-development',
    categories: ['games'],
    year: 2026,
    featured: true,
    image: casinoTemplateScreenshot,
  },
  {
    id: '88-flying-monkeys',
    name: '88 Flying Monkeys',
    description: {
      en: 'HTML5 casino slot. Public demo from full-time iGaming work. One of 200+ games I contributed to: fantasy theme, 5 reels and bonus features.',
      es: 'Slot de casino HTML5. Demo pública de trabajo full-time en iGaming. Uno de más de 200 juegos en los que aporté: temática fantasy, 5 carretes y features de bonus.',
    },
    stack: ['PixiJS', 'TypeScript', 'HTML5'],
    status: 'shipped',
    categories: ['games'],
    context: {
      en: 'Full-time work demo',
      es: 'Demo de trabajo full-time',
    },
    featured: true,
    image: flyingMonkeysScreenshot,
    links: {
      demo: 'https://slotslaunch.com/arrows-edge/88-flying-monkeys',
    },
  },
  {
    id: 'dice',
    name: 'Dice',
    description: {
      en: 'HTML5 Original / Fast Game. Public demo from full-time iGaming work. Classic dice chance game with instant rounds and prize combinations (not a slot).',
      es: 'HTML5 Original / Fast Game. Demo pública de trabajo full-time en iGaming. Juego clásico de dados con rondas instantáneas y combinaciones de premios (no es un slot).',
    },
    stack: ['PixiJS', 'TypeScript', 'HTML5'],
    status: 'shipped',
    categories: ['games'],
    context: {
      en: 'Full-time work demo',
      es: 'Demo de trabajo full-time',
    },
    featured: true,
    image: diceScreenshot,
    links: {
      demo: 'https://exagaming.com/games/57?lang=en',
    },
  },
  {
    id: 'shopping-it',
    name: 'Shopping It!',
    description: {
      en: 'Mini shopping simulator built as a game jam-style challenge. Restore, run and manage a store.',
      es: 'Mini simulador de shopping armado como desafío tipo game jam. Restaurá, administrá y gestioná un local.',
    },
    stack: ['Unity', 'C#'],
    status: 'shipped',
    categories: ['games'],
    year: 2024,
    featured: false,
    image: shoppingItScreenshot,
    links: {
      demo: 'https://brian-de-winne.itch.io/shopping-it',
    },
  },
  {
    id: 'jackpot',
    name: 'Jackpot',
    description: {
      en: 'HTML5 slot machine built with PixiJS and a TypeScript game template.',
      es: 'Tragamoneda HTML5 armada con PixiJS y una plantilla de juego en TypeScript.',
    },
    stack: ['PixiJS', 'TypeScript', 'HTML5'],
    status: 'shipped',
    categories: ['games'],
    year: 2024,
    featured: false,
    image: jackpotScreenshot,
    links: {
      demo: 'https://brian-de-winne.itch.io/jackpot',
    },
  },
  {
    id: 'eco-guardianes',
    name: 'Eco Guardianes',
    description: {
      en: 'Educational game focused on environmental awareness and interactive learning.',
      es: 'Juego educativo enfocado en conciencia ambiental y aprendizaje interactivo.',
    },
    stack: ['Unity', 'C#'],
    status: 'shipped',
    categories: ['games'],
    year: 2023,
    featured: false,
    image: ecoGuardianesScreenshot,
    links: {
      demo: 'https://brian-de-winne.itch.io/eco-guardianes',
    },
  },
  {
    id: 'clyn-bots',
    name: 'Clyn Bots',
    description: {
      en: 'Educational game featuring robot characters and interactive learning mechanics.',
      es: 'Juego educativo con personajes robot y mecánicas de aprendizaje interactivas.',
    },
    stack: ['Unity', 'C#'],
    status: 'shipped',
    categories: ['games'],
    year: 2022,
    featured: false,
    image: clynBotsScreenshot,
    links: {
      demo: 'https://brian-de-winne.itch.io/clyn-bots',
    },
  },
  {
    id: 'blast-wave-delivery',
    name: 'Blast Wave Delivery',
    description: {
      en: 'Android platformer about delivering packages through action-packed levels.',
      es: 'Platformer para Android sobre entregar paquetes a través de niveles llenos de acción.',
    },
    stack: ['Unity', 'C#', 'Android'],
    status: 'shipped',
    categories: ['games'],
    year: 2021,
    featured: false,
    image: blastWaveScreenshot,
    links: {
      demo: 'https://brian-de-winne.itch.io/blast-wave-delivery',
    },
  },
  {
    id: 'aula-salvaje',
    name: 'Aula Salvaje',
    description: {
      en: 'Educational prototype that turns classroom themes into an interactive game experience.',
      es: 'Prototipo educativo que convierte temas de aula en una experiencia de juego interactiva.',
    },
    stack: ['Unity', 'C#'],
    status: 'shipped',
    categories: ['games'],
    year: 2020,
    featured: false,
    image: aulaSalvajeScreenshot,
    links: {
      demo: 'https://brian-de-winne.itch.io/aula-salvaje',
    },
  },
  {
    id: 'jefes-del-orden',
    name: 'Jefes del Orden',
    description: {
      en: 'Educational Android game exploring leadership and order through interactive gameplay.',
      es: 'Juego educativo para Android que explora liderazgo y orden a través de gameplay interactivo.',
    },
    stack: ['Unity', 'C#', 'Android'],
    status: 'shipped',
    categories: ['games'],
    year: 2019,
    featured: false,
    image: jefesDelOrdenScreenshot,
    links: {
      demo: 'https://brian-de-winne.itch.io/jefes-del-orden',
    },
  },
]

function matchesFocus(categories: ProjectCategory[], focus: Focus) {
  return categories.includes(focus)
}

export function getProjects(locale: Locale, focus: Focus = 'games'): Project[] {
  const mapped = projectBases
    .filter((project) => matchesFocus(project.categories, focus))
    .map(({ description, context, ...rest }) => ({
      ...rest,
      description: description[locale],
      ...(context ? { context: context[locale] } : {}),
    }))

  return [...mapped].sort((a, b) => {
    const aFeatured = a.featured ? 1 : 0
    const bFeatured = b.featured ? 1 : 0
    if (aFeatured !== bFeatured) return bFeatured - aFeatured

    return (b.year ?? 0) - (a.year ?? 0)
  })
}
