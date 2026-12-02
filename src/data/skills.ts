/** SKILLS — grouped by context, with an honest indication of familiarity. */

export type SkillLevel = 'active' | 'experienced' | 'learning'

export interface Skill {
  name: string
  level: SkillLevel
}

export interface SkillGroup {
  category: string
  icon: string
  description: string
  skills: Skill[]
}

export const skillLevels: Record<SkillLevel, { label: string; detail: string }> = {
  active: { label: 'Actively use', detail: 'Part of my current project or coursework toolkit' },
  experienced: { label: 'Experience with', detail: 'Used in past projects, research, or classes' },
  learning: { label: 'Currently learning', detail: 'An area I’m intentionally building depth in' },
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages', icon: '⌨️', description: 'What I write in day to day, and what my systems coursework runs on.',
    skills: [
      { name: 'Python', level: 'active' }, { name: 'TypeScript', level: 'active' },
      { name: 'JavaScript', level: 'active' }, { name: 'Java', level: 'active' },
      { name: 'SQL', level: 'active' }, { name: 'C', level: 'experienced' },
      { name: 'C++', level: 'experienced' }, { name: 'Assembly', level: 'experienced' },
      { name: 'Swift', level: 'experienced' },
    ],
  },
  {
    category: 'Frontend & Mobile', icon: '🖥️', description: 'Interfaces for the web, the browser, and phones.',
    skills: [
      { name: 'React', level: 'active' }, { name: 'React Native', level: 'active' },
      { name: 'Expo', level: 'active' }, { name: 'HTML & CSS', level: 'active' },
      { name: 'Chrome Extensions (Manifest V3)', level: 'experienced' },
      { name: 'Leaflet', level: 'experienced' }, { name: 'Chart.js', level: 'experienced' },
    ],
  },
  {
    category: 'Backend & Databases', icon: '🔗', description: 'The APIs and data behind the interface.',
    skills: [
      { name: 'Flask', level: 'active' }, { name: 'NestJS', level: 'active' },
      { name: 'PostgreSQL', level: 'active' }, { name: 'Prisma', level: 'active' },
      { name: 'REST APIs', level: 'active' }, { name: 'Django', level: 'experienced' },
      { name: 'SQLAlchemy', level: 'experienced' }, { name: 'SQLite', level: 'experienced' },
      { name: 'MongoDB', level: 'experienced' }, { name: 'Supabase', level: 'learning' },
    ],
  },
  {
    category: 'Data & Research', icon: '🔎', description: 'Collecting, cleaning, and checking data for research.',
    skills: [
      { name: 'pandas', level: 'active' }, { name: 'NumPy', level: 'active' },
      { name: 'Data validation pipelines', level: 'active' }, { name: 'Web scraping', level: 'experienced' },
      { name: 'BeautifulSoup', level: 'experienced' },
    ],
  },
  {
    category: 'Cloud & Tools', icon: '🧰', description: 'Shipping, deploying, and working on a team.',
    skills: [
      { name: 'Git', level: 'active' }, { name: 'AWS (S3, DynamoDB, EC2)', level: 'experienced' },
      { name: 'Docker', level: 'experienced' }, { name: 'Jenkins', level: 'experienced' },
      { name: 'Jira', level: 'experienced' }, { name: 'F Prime', level: 'learning' },
    ],
  },
  {
    category: 'Coursework', icon: '🎓', description: 'Foundations from my Northeastern classes.',
    skills: [
      { name: 'Algorithms', level: 'experienced' }, { name: 'Systems', level: 'experienced' },
      { name: 'Object-Oriented Design', level: 'experienced' }, { name: 'Theory of Computation', level: 'experienced' },
      { name: 'Databases', level: 'experienced' },
    ],
  },
]

export const personalStrengths = [
  { title: 'Curious debugging', detail: 'I like tracing a problem back to its cause, like finding the authentication failure behind broken data-collection runs and adding checks so it can’t happen silently again.' },
  { title: 'Teaching & explaining', detail: 'Running coding workshops for foster youth taught me to break ideas down and meet people where they are.' },
  { title: 'Creative practice', detail: 'Digital art, design, and piano give me other ways to notice patterns and make ideas tangible.' },
  { title: 'Collaborative research', detail: 'I’m comfortable contributing carefully to team projects and detail-oriented research workflows.' },
]
