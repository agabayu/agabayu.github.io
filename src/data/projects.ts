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
  /**
   * What I contributed, in detail (shown as cards with their own tech tags).
   * `status` (e.g. 'In progress') adds a small label for work that isn't live yet.
   */
  contributions?: { title: string; body: string; tech: string[]; status?: string }[]
  /** What the product does as a whole (built by the whole team). */
  productFeatures?: string[]
  /** The whole team's stack, grouped by layer. */
  productStack?: { layer: string; items: string[] }[]
  /**
   * A real screenshot of the project in use, shown in its own section. With
   * `before` (the same page without the project), it becomes a Before / After
   * toggle. Use the same image size for both so the frame doesn't jump.
   */
  inAction?: { title: string; sub: string; shot: Screenshot; before?: Screenshot }
  /** Org page this was built at (id from orgPages in src/data/about.ts). */
  orgPage?: string
  /**
   * A demo video, shown big at the top of the project's page. `preview` is a
   * short muted clip that loops on the project's card; `poster` is the frame
   * shown before the video plays. All paths are under /public.
   */
  video?: { src: string; poster: string; preview: string; title: string; length: string }
}

export const projects: Project[] = [
  {
    id: 'project-ratemyhusky',
    event: 'Built at Oasis',
    orgPage: 'org-oasis',
    project: 'RateMyHusky',
    tagline: 'Professor ratings for Northeastern, gathered in one place: on the web, in your browser, and right on the registration page.',
    visual: 'ratemyhusky',
    video: {
      src: '/projects/ratemyhusky/demovideoextension.mp4',
      poster: '/projects/ratemyhusky/demo-poster.jpg',
      preview: '/projects/ratemyhusky/demo-preview.mp4',
      title: 'RateMyHusky for Chrome: the launch video',
      length: '0:33',
    },
    date: 'Jan 2026 – Present',
    location: 'Boston, MA',
    role: 'Software Engineer',
    award: '',
    description:
      'A professor-rating platform for 20K+ Northeastern students that unifies RateMyProfessors ratings, Reddit discussion, and Northeastern’s course schedule into one profile per professor. On the team, I own the Chrome extension: a popup for searching professors from any page, and ratings shown right inside Banner while students register.',
    stats: [
      { value: '20K+', label: 'users' },
      { value: '43K+', label: 'ratings unified' },
      { value: '9K', label: 'Reddit mentions' },
      { value: '3,800+', label: 'professor profiles' },
    ],
    screenshots: [
      { src: '/projects/ratemyhusky/home.jpg', caption: 'Home: search any professor or course' },
      { src: '/projects/ratemyhusky/professors.jpg', caption: 'Professor catalog with filters, ratings, and photos' },
    ],
    contributions: [
      {
        title: 'Extension search popup',
        body: 'Built the Chrome extension’s popup from the ground up: search across 3,800+ professors from any page, then open a profile without leaving the tab.',
        tech: ['React 19', 'TypeScript', 'Vite', 'Manifest V3'],
      },
      {
        title: 'Reviews & TRACE tabs',
        body: 'Added tabs to each professor’s profile in the popup for student reviews and TRACE course-evaluation data.',
        tech: ['React', 'REST API'],
      },
      {
        title: 'Live API connection',
        body: 'Moved the popup from sample data to RateMyHusky’s live API and fixed search and profile-review issues along the way.',
        tech: ['TypeScript', 'Flask API'],
      },
      {
        title: 'Ratings inside Banner',
        body: 'A content script that puts each section’s professor rating right into Banner’s registration results, and opens that professor in the popup when you click it. Banner access is asked for only when needed, as an optional permission.',
        tech: ['Content scripts', 'Service worker', 'Chrome permissions'],
      },
      {
        title: 'Banner sections endpoint',
        body: 'A Flask endpoint that looks up ratings for a term’s sections by CRN, so the extension can rate a whole results page in one request. Covered by unit tests and PostgreSQL integration tests.',
        tech: ['Python', 'Flask', 'PostgreSQL', 'pytest'],
      },
      {
        title: 'Saved professors',
        body: 'Save professors to come back to, kept in the browser and shown as a collapsible Saved bar on both search screens.',
        tech: ['chrome.storage', 'React'],
      },
    ],
    productFeatures: [
      'Professor catalog with filters for college, department, teaching style, rating, and number of ratings',
      'Profile pages combining RateMyProfessors ratings, Reddit reviews, grade distributions, and teaching awards',
      'Course pages showing who taught each course, every term since Fall 2021',
      'Side-by-side professor comparison',
      'Bookmarks with Google sign-in, and a student rating form',
      'Dark mode, and a Feedback tab for corrections',
    ],
    productStack: [
      { layer: 'Frontend', items: ['React 19', 'TypeScript', 'Vite', 'React Router'] },
      { layer: 'Backend', items: ['Python', 'Flask', 'Flask-Limiter'] },
      { layer: 'Data', items: ['PostgreSQL 16', 'pgvector', 'Python scrapers'] },
      { layer: 'Auth & hosting', items: ['Google OAuth 2.0', 'JWT', 'Vercel', 'Railway'] },
    ],
    inAction: {
      title: 'The extension in action',
      sub: 'Banner’s registration page, before and after the extension. Switch between them to see the difference.',
      shot: {
        src: '/projects/ratemyhusky/extension-banner.jpg',
        caption: 'With RateMyHusky: every section shows its professor’s rating, and the popup keeps saved professors one click away.',
      },
      before: {
        src: '/projects/ratemyhusky/banner-before.jpg',
        caption: 'Without it: just names, so every professor means another tab to look them up.',
      },
    },
    highlights: [],
    flow: [
      { title: 'Sources', items: ['RateMyProfessors ratings', 'Reddit mentions', 'Northeastern course schedule'] },
      { title: 'Profile API', items: ['Flask', 'PostgreSQL'] },
      { title: 'Where students see it', items: ['ratemyhusky.com', 'Extension popup', 'Banner registration pages'] },
    ],
    tech: ['React', 'TypeScript', 'Chrome Extension (Manifest V3)', 'Flask', 'PostgreSQL'],
    links: [
      { label: 'Visit RateMyHusky', url: 'https://ratemyhusky.com/' },
      { label: 'GitHub', url: 'https://github.com/RateMyHusky/RateMyHusky' },
      { label: 'RateMyHusky on Instagram', url: 'https://www.instagram.com/ratemyhusky/' },
    ],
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
