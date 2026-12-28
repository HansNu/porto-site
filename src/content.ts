// All text and links on the page live here. Edit this file, not the components.
// Anything marked `todo` shows on the page as a visible "TODO: ..." label.
// To resolve a link, replace `todo: '...'` with `href: '...'`.

export type SiteLink = { label: string; href: string } | { label: string; todo: string }
export type Text = string | { todo: string }

export type Project = {
  title: string
  note?: string
  problem: string
  tags: string[]
  built: string[]
  improve: Text
  links: SiteLink[]
}

export type Role = { title: string; place: string; period: string }

const github: SiteLink = { label: 'GitHub', href: 'https://github.com/HansNu' }
const email: SiteLink = { label: 'Email', href: 'mailto:hannugrahahil@protonmail.com' }
const linkedin: SiteLink = {
  label: 'LinkedIn',
  href: 'https://www.linkedin.com/in/hilkia-hans-nugraha-764469268',
}

export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const hero: {
  name: string
  shortName: string
  tagline: string
  intro: string
  primary: SiteLink
  secondary: SiteLink
} = {
  name: 'Hilkia Hans Nugraha',
  shortName: 'Han', // used in the nav bar
  tagline: 'Backend and DevOps engineer, Jakarta',
  intro:
    'I build backend services in Go and Node, and run them with Docker, PostgreSQL and GitHub Actions. I work in IT support today and am learning Terraform, Kubernetes and AWS.',
  primary: github,
  secondary: email,
}

export const projects: Project[] = [
  {
    title: 'Inventory Tracker',
    note: 'Personal project',
    problem: 'A REST API for keeping track of IT assets in one place.',
    tags: ['Go', 'Gin', 'PostgreSQL', 'JWT', 'Swagger', 'Docker Compose', 'GitHub Actions'],
    built: [
      'Layered architecture: handler, service, repository',
      'JWT auth with an admin role',
      'PostgreSQL storage and Swagger docs',
      'Docker Compose setup and GitHub Actions CI',
    ],
    improve:
      'CI builds the Docker image but stops there. Next I would publish it and deploy automatically, and replace the single schema.sql with versioned migrations.',
    links: [
      { label: 'API code', href: 'https://github.com/HansNu/inventory-tracker' },
      { label: 'Frontend code', href: 'https://github.com/HansNu/inventory-tracker-fe' },
      // Offline on 28 Dec 2026 ("Application not found"). Once redeployed, use:
      // href: 'https://inventory-tracker-production-a38f.up.railway.app'
      { label: 'Live demo', todo: 'demo link' },
    ],
  },
  {
    title: 'WalletWatch',
    problem: 'A personal finance app that no longer depends on a hosted backend.',
    tags: ['Node', 'Express', 'React', 'Vite', 'PostgreSQL', 'JWT'],
    built: [
      'Migration off a hosted backend to local PostgreSQL',
      'JWT auth with bcrypt',
      'API hardening with helmet and rate limiting',
    ],
    improve:
      'The server has tests, but nothing runs them automatically. I would add a GitHub Actions workflow, and move the login token out of localStorage.',
    links: [{ label: 'Code', href: 'https://github.com/HansNu/WalletWatch' }],
  },
  {
    title: 'Self-hosted deployment',
    note: 'Personal learning setup',
    problem: 'Learning to set up, secure and document a Linux server of my own.',
    tags: ['Linux', 'SSH', 'Docker Compose', 'Caddy', 'HTTPS'],
    built: [
      'Linux VPS with key-only SSH and a firewall',
      'Services run with Docker Compose',
      'Caddy with automatic HTTPS',
      'A written runbook',
    ],
    improve:
      'I would add tested backups, monitoring and alerts, and script the setup so the server can be rebuilt from code.',
    links: [{ label: 'Write-up', todo: 'link to the write-up once published' }],
  },
]

export const experience: Role[] = [
  {
    title: 'IT Support',
    place: 'Springfield International School',
    period: 'Jan 2026 - present',
  },
  {
    title: 'Full Stack Developer Intern',
    place: 'PT. Adicipta Inovasi Teknologi',
    period: 'Feb 2024 - Feb 2025',
  },
]

export const education = { place: 'BINUS University', period: '2021 - 2025' }

export const skills = {
  workingWith: [
    'Go',
    'SQL and PostgreSQL',
    'Docker and Compose',
    'Linux',
    'Caddy',
    'GitHub Actions',
    'Node/Express',
    'React',
  ],
  learning: ['Terraform', 'Kubernetes', 'AWS'],
}

export const contact = {
  heading: "Let's talk",
  line: 'Open to DevOps, cloud, platform and backend roles.',
  links: [email, github, linkedin],
}
