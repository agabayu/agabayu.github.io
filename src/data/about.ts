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
}

/** Shown in the "Experience" section of the About page, newest first. */
export const experience: Role[] = [
  {
    org: 'Oasis',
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
