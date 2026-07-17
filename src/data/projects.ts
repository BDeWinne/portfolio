import type { Project } from '@/types'
import dotMapMakerScreenshot from '@/assets/projects/dot-map-maker.png'
import flyingMonkeysScreenshot from '@/assets/projects/88-flying-monkeys.png'
import diceScreenshot from '@/assets/projects/dice.png'
import shoppingItScreenshot from '@/assets/projects/shopping-it.png'
import jackpotScreenshot from '@/assets/projects/jackpot.png'
import ecoGuardianesScreenshot from '@/assets/projects/eco-guardianes.png'
import clynBotsScreenshot from '@/assets/projects/clyn-bots.png'
import blastWaveScreenshot from '@/assets/projects/blast-wave-delivery.png'
import aulaSalvajeScreenshot from '@/assets/projects/aula-salvaje.png'
import jefesDelOrdenScreenshot from '@/assets/projects/jefes-del-orden.png'

export const projects: Project[] = [
  {
    id: 'dot-map-maker',
    name: 'Dot MapMaker',
    description:
      'Interactive tool for creating and editing dot-based maps for game development.',
    stack: ['TypeScript', 'PixiJS', 'HTML5'],
    status: 'in-development',
    year: 2026,
    featured: true,
    image: dotMapMakerScreenshot,
    links: {
      demo: '/dot-map-maker/',
    },
  },
  {
    id: '88-flying-monkeys',
    name: '88 Flying Monkeys',
    description:
      'HTML5 casino slot — public demo from full-time iGaming work. One of 50+ games I contributed to in that role: fantasy theme, 5 reels and bonus features.',
    stack: ['PixiJS', 'TypeScript', 'HTML5'],
    status: 'shipped',
    context: 'Full-time work demo',
    featured: true,
    image: flyingMonkeysScreenshot,
    links: {
      demo: 'https://slotslaunch.com/arrows-edge/88-flying-monkeys',
    },
  },
  {
    id: 'dice',
    name: 'Dice',
    description:
      'HTML5 Original / Fast Game — public demo from full-time iGaming work. Classic dice chance game with instant rounds and prize combinations (not a slot).',
    stack: ['PixiJS', 'TypeScript', 'HTML5'],
    status: 'shipped',
    context: 'Full-time work demo',
    featured: true,
    image: diceScreenshot,
    links: {
      demo: 'https://exagaming.com/games/57?lang=en',
    },
  },
  {
    id: 'shopping-it',
    name: 'Shopping It!',
    description:
      'Mini shopping simulator built as a game jam-style challenge — restore, run and manage a store experience.',
    stack: ['Unity', 'C#'],
    status: 'shipped',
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
    description:
      'HTML5 slot machine built with PixiJS and a TypeScript game template.',
    stack: ['PixiJS', 'TypeScript', 'HTML5'],
    status: 'shipped',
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
    description:
      'Educational game focused on environmental awareness and interactive learning.',
    stack: ['Unity', 'C#'],
    status: 'shipped',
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
    description:
      'Educational game featuring robot characters and interactive learning mechanics.',
    stack: ['Unity', 'C#'],
    status: 'shipped',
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
    description:
      'Android platformer about delivering packages through action-packed levels.',
    stack: ['Unity', 'C#', 'Android'],
    status: 'shipped',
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
    description:
      'Educational prototype that turns classroom themes into an interactive game experience.',
    stack: ['Unity', 'C#'],
    status: 'shipped',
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
    description:
      'Educational Android game exploring leadership and order through interactive gameplay.',
    stack: ['Unity', 'C#', 'Android'],
    status: 'shipped',
    year: 2019,
    featured: false,
    image: jefesDelOrdenScreenshot,
    links: {
      demo: 'https://brian-de-winne.itch.io/jefes-del-orden',
    },
  },
]
