import type { Experience } from '@/types'

/**
 * Role-focused timeline — no employer names.
 * Keep project demos in Projects; experience describes what you do.
 */
export const experience: Experience[] = [
  {
    id: 'html5-games',
    role: 'iGaming & HTML5 Game Developer',
    period: '2024 — Present',
    description:
      'Focused on iGaming and casino games: building and shipping HTML5 slots and interactive experiences for web and mobile with PixiJS and TypeScript — game logic, animations and polished UI.',
    highlights: [
      'End-to-end HTML5 casino / slot game development',
      'Performance, loading and cross-device optimization',
      'Reusable game UI architecture and production support',
    ],
    technologies: ['PixiJS', 'TypeScript', 'HTML5', 'CSS', 'JavaScript'],
  },
  {
    id: 'multiplatform-games',
    role: 'Multiplatform Game Developer',
    period: '2022 — 2025',
    description:
      'Shipped games across web, mobile and console — gameplay systems, UI and optimization with Unity, PixiJS and Unreal Engine.',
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
    period: '2019 — 2023',
    description:
      'Combined production leadership with hands-on Unity development — planning, delivery and feature implementation for interactive projects.',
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
    period: '2021 — 2022',
    description:
      'Built responsive web interfaces and internal tools while completing a degree in game production.',
    highlights: [
      'Modern frontend practices for public and internal sites',
      'Support and maintenance of web platforms',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Git'],
  },
]
