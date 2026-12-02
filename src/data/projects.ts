/**
 * PROJECTS — edit this file to update the "Featured" section of the Projects
 * window (shown above Hackathons). Each project gets a preview card, and
 * clicking the card opens its own page with the details below.
 *
 * `event` is the organization or team, and anything left blank is hidden.
 * The `id` is used for the project's page and lets a notification link to its
 * card (see src/data/notifications.ts).
 */
import type { Hackathon } from './hackathons'

export interface Stat {
  /** The big number, e.g. "20K+". */
  value: string
  label: string
}

export interface Screenshot {
  /** Path under /public, e.g. '/projects/ratemyhusky/home.png'. */
  src: string
  caption: string
}

export interface Project extends Hackathon {
  id: string
  /** One line under the title on the project's page. */
  tagline: string
  /** Which drawn mockup to show (see src/components/ProjectVisuals.tsx). */
  visual: 'ratemyhusky' | 'yuji'
  /** Big numbers shown in a strip on the project's page. */
  stats?: Stat[]
  /** "What I built" bullet points. */
  highlights: string[]
  /** "How it fits together": columns from left to right, joined by arrows. */
  flow: { title: string; items: string[] }[]
  /**
   * Real screenshots. Drop image files into public/projects/<name>/ and list
   * them here; they appear in a gallery on the project's page.
   */
  screenshots?: Screenshot[]
}

export const projects: Project[] = [
  {
    id: 'project-ratemyhusky',
    event: 'Oasis',
    project: 'RateMyHusky',
    tagline: 'Professor ratings for Northeastern, gathered in one place: on the web and right in your browser.',
    visual: 'ratemyhusky',
    date: 'Jan 2026 – Present',
    location: 'Boston, MA',
    role: 'Software Engineer',
    award: '',
    description:
      'A professor-rating platform for 20K+ Northeastern students. I unified 43K+ ratings, 9K Reddit mentions, and student submissions into one profile API for side-by-side comparisons, and built a Chrome extension that surfaces 3,800+ professor profiles right in the browser.',
    stats: [
      { value: '20K+', label: 'users' },
      { value: '43K+', label: 'ratings unified' },
      { value: '9K', label: 'Reddit mentions' },
      { value: '3,800+', label: 'profiles in the extension' },
    ],
    highlights: [
      'Deployed RateMyHusky, a professor-rating platform for 20K+ users, with React, Flask, and PostgreSQL',
      'Built a Chrome extension that surfaces 3,800+ professor profiles in the browser with React, TypeScript, and Manifest V3',
      'Unified 43K+ ratings, 9K Reddit mentions, and student submissions into one profile API for side-by-side comparisons',
    ],
    flow: [
      { title: 'Sources', items: ['Professor ratings', 'Reddit mentions', 'Student submissions'] },
      { title: 'Profile API', items: ['Flask', 'PostgreSQL'] },
      { title: 'Where students see it', items: ['ratemyhusky.com (React)', 'Chrome extension'] },
    ],
    tech: ['React', 'TypeScript', 'Flask', 'PostgreSQL', 'Chrome Extension (Manifest V3)'],
    links: [{ label: 'Visit RateMyHusky', url: 'https://ratemyhusky.com/' }],
  },
  {
    id: 'project-yuji',
    event: 'Social travel discovery app',
    project: 'Yuji',
    tagline: 'Explore travel destinations from the world view all the way down to a single place.',
    visual: 'yuji',
    date: 'Sep 2026 – Present',
    location: '',
    role: '',
    award: '',
    description:
      'An app for exploring travel destinations by location, from the world view down to individual places. I built its interactive search and map interface, plotting destinations as rating pins with React Native maps and connecting that location data to the app’s search, filters, and place details.',
    highlights: [
      'Built the interactive search and map interface for exploring destinations by location',
      'Plotted destinations as rating pins with React Native maps, from the world view down to individual places',
      'Connected the location data to the app’s search, filters, and place details',
    ],
    flow: [
      { title: 'Explore', items: ['Search', 'Filters'] },
      { title: 'Backend', items: ['NestJS API', 'Prisma', 'AWS S3'] },
      { title: 'On the map', items: ['Rating pins', 'Place details'] },
    ],
    tech: ['React Native', 'TypeScript', 'Expo', 'NestJS', 'Prisma', 'AWS (S3)'],
    links: [],
  },
]
