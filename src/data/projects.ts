import type { Project } from '@/types'
import dotMapMakerScreenshot from '@/assets/projects/dot-map-maker.png'

export const projects: Project[] = [
  {
    id: 'dot-map-maker',
    name: 'Dot MapMaker',
    description:
      'Interactive tool for creating and editing dot-based maps for game development.',
    stack: ['TypeScript', 'PixiJS', 'HTML5'],
    status: 'in-development',
    featured: true,
    image: dotMapMakerScreenshot,
    links: {
      demo: '/dot-map-maker/',
    },
  },
]
