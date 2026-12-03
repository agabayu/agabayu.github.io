/** ABOUT — edit these to update the About Me window. */

export const intro = {
  name: 'Angela You',
  tagline: 'Computer Science and Systems @ Northeastern · Minor in Computer Engineering',
  paragraphs: [
    'I’m a student from Queens, New York who likes building things and understanding what makes them work. I started on the frontend with React, JavaScript, HTML, and CSS, and I now build across the stack, from web and mobile interfaces to the APIs, databases, and data pipelines behind them.',
    'Right now I’m a software engineer at Oasis, where I work on RateMyHusky, and a research assistant with Northeastern’s Data Initiative. When something doesn’t make sense, I like going back, finding the gap, and figuring out why.',
  ],
}

export interface Card {
  title: string
  body: string
  eyebrow?: string
}

export const focusAreas: Card[] = [
  {
    eyebrow: 'Building',
    title: 'Full-stack products people use',
    body: 'At Oasis I helped ship RateMyHusky, a professor-rating platform for 20K+ users built with React, Flask, and PostgreSQL, plus a Chrome extension that brings 3,800+ professor profiles into the browser.',
  },
  {
    eyebrow: 'Researching',
    title: 'Reliable data for real questions',
    body: 'With Northeastern’s Data Initiative, I built a Python validation pipeline for 50+ data-collection scripts across DoorDash, Uber Eats, and Grubhub that support algorithmic pricing research.',
  },
  {
    eyebrow: 'Collaborating',
    title: 'Shipping with student teams',
    body: 'I build with campus engineering teams as a software engineer at Forge and Oasis and a senior developer at Scout, and I’m currently building the map and search experience for Yuji.',
  },
]

export const beyondCode: Card[] = [
  {
    title: 'Giving back',
    body: 'At Bridge2Reach Foster Center, I ran hands-on Java and HTML workshops for 50+ foster youth across New York City and helped raise $1,000+ and donate laptops through local outreach.',
  },
  {
    title: 'A creative side',
    body: 'Outside of class and projects, I draw digital art and play piano. I also illustrated the icons and images throughout this website.',
  },
]

/** Quick facts shown in the "At a glance" box on the About page. */
export const atAGlance: { label: string; value: string }[] = [
  { label: 'Studying', value: 'B.S. Computer Science and Systems' },
  { label: 'Minor', value: 'Computer Engineering' },
  { label: 'School', value: 'Northeastern University · May 2029' },
  { label: 'Hometown', value: 'Queens, NY' },
  { label: 'Available', value: 'Jan – Aug 2027' },
]

export interface Role {
  org: string
  title: string
  dates: string
  location: string
  points: string[]
  /** If set, the box is clickable and opens this organization's page (see `orgPages`). */
  page?: string
}

/** Shown in the "Experience" section of the About page, newest first. */
export const experience: Role[] = [
  {
    org: 'Oasis',
    page: 'org-oasis',
    title: 'Software Engineer',
    dates: 'Jan 2026 – Present',
    location: 'Boston, MA',
    points: [
      'Deployed RateMyHusky, a professor-rating platform for 20K+ users, with React, Flask, and PostgreSQL',
      'Built a Chrome extension surfacing 3,800+ professor profiles in-browser with React, TypeScript, and Manifest V3',
      'Unified 43K+ ratings, 9K Reddit mentions, and student submissions into one profile API for comparisons',
    ],
  },
  {
    org: 'Northeastern University Data Initiative',
    title: 'Research Assistant',
    dates: 'Jan 2026 – Present',
    location: 'Boston, MA',
    points: [
      'Validated 50+ automated data-collection scripts across DoorDash, Uber Eats, and Grubhub with a Python data validation pipeline (pandas, NumPy) for algorithmic pricing research',
      'Prevented corrupted datasets by diagnosing an authentication failure and adding fail-fast session checks that stop unauthenticated runs',
    ],
  },
  {
    org: 'Bridge2Reach Foster Center',
    title: 'Programming Workshop Manager',
    dates: 'Oct 2024 – Sep 2025',
    location: 'New York, NY',
    points: [
      'Designed and led hands-on Java and HTML workshops for 50+ foster youth across New York City',
      'Coordinated outreach and fundraising, contributing to $1,000+ raised for Forestdale Foster Care and laptop donations to The New York Foundling',
    ],
  },
]

/**
 * RESUME — to update it, replace public/Angela_You_Resume.pdf with the new
 * PDF (same file name) and change `updated` below.
 */
export const resume = {
  /** The id of its tab in the About Me window. */
  tabId: 'resume',
  href: '/Angela_You_Resume.pdf',
  fileName: 'Angela_You_Resume.pdf',
  updated: 'November 2026',
}

/**
 * ORGANIZATION PAGES — opened as a tab in the About Me window when an
 * Experience box with a matching `page` is clicked. Facts about each
 * organization come from its own website.
 */
export interface OrgPage {
  id: string
  name: string
  /** Short line under the name. */
  tagline: string
  /** What the organization is, in a few short paragraphs. */
  about: string[]
  /** Big numbers / quick facts shown as a strip. */
  stats: { value: string; label: string }[]
  /** How the program runs, step by step (shown as a flow). */
  howItWorks: { title: string; body: string }[]
  /** The organization's values, shown as numbered features. */
  values: { title: string; body: string }[]
  /** My path through the organization, oldest first (shown as a timeline). */
  journey: { stage: string; title: string; body: string }[]
  /** A project I built there (id from src/data/projects.ts). */
  projectId?: string
  links: { label: string; url: string }[]
}

export const orgPages: OrgPage[] = [
  {
    id: 'org-oasis',
    name: 'Oasis',
    tagline: 'Northeastern’s community for building your first website or app, no experience required.',
    about: [
      'Oasis is a Northeastern student organization that helps students build their first full-stack software projects. Members are paired with a team and a mentor, learn the skills they need in weekly Hack Sessions, and build a real project over the semester.',
      'It started in Fall 2020 as a Sandbox program and became an independent club in Spring 2023, growing into the project accelerator and larger organization it is today.',
    ],
    stats: [
      { value: '2020', label: 'founded' },
      { value: '~80', label: 'students a semester' },
      { value: '~10', label: 'mentors a semester' },
      { value: '4', label: 'students per team' },
    ],
    howItWorks: [
      { title: 'Get a team', body: 'Join a team of four with a mentor, and pick an idea to build together.' },
      { title: 'Hack Sessions', body: 'Every Sunday: a 30-minute workshop, then 90 minutes building with your team.' },
      { title: 'Learn the stack', body: 'React, Git, databases, APIs, authentication, and deployment, one week at a time.' },
      { title: 'Demo Day', body: 'Every team presents the project they built over the semester.' },
    ],
    values: [
      { title: 'Remain open', body: 'Anyone can join. Acceptance is first come, first served, not based on experience.' },
      { title: 'Learning to learn', body: 'Teach how to pick up new tools over memorizing any one framework.' },
      { title: 'Learn by doing', body: 'The best way to learn is to build something real.' },
    ],
    journey: [
      {
        stage: 'Project Series',
        title: 'Where I started',
        body: 'I joined Oasis through the Project Series, its semester-long program for building a first full-stack web app. I worked with a team and a mentor, learned something new at every Sunday Hack Session, and took our project all the way to Demo Day.',
      },
      {
        stage: 'Accelerated Series',
        title: 'Moving up',
        body: 'After the Project Series, I kept going and moved into the Accelerated Series, taking on a bigger, real-world product instead of a first project.',
      },
      {
        stage: 'Software Engineer',
        title: 'Building RateMyHusky',
        body: 'As a software engineer, I build RateMyHusky’s Chrome extension and the API behind it, for a platform used by 20K+ Northeastern students.',
      },
    ],
    projectId: 'project-ratemyhusky',
    links: [
      { label: 'Oasis website', url: 'https://oasisneu.com/' },
      { label: 'Oasis on Instagram', url: 'https://www.instagram.com/oasisneu/' },
    ],
  },
]
