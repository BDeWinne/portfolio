export const siteConfig = {
  name: 'Brian De Winne',
  title: 'Frontend Game Developer',
  role: 'PixiJS Developer at GreenMonks',
  location: 'Rafaela, Argentina',
  tagline:
    'Versatile game and frontend developer — PixiJS, TypeScript, React and HTML5. iGaming is my deepest expertise, but my stack adapts to any interactive project.',
  email: 'brian.dewinne1@gmail.com',
  linkedin: 'https://www.linkedin.com/in/brian-de-winne/',
} as const

export const navItems = [
  { id: 'about', label: 'About Me' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const

export const specializations = [
  'TypeScript',
  'PixiJS',
  'React',
  'HTML5',
  'Unity',
  'Interactive UI',
] as const

export const highlights = [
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
] as const
