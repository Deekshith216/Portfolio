export interface ExperienceEntry {
  role: string
  company: string
  when: string
  location: string
  description?: string
  bullets?: string[]
  tech?: string[]
}

export const experience: ExperienceEntry[] = [
  {
    role: 'Software Engineer',
    company: 'MicroDegree',
    when: 'March 2025 to Present',
    location: 'Mangaluru, India',
    description:
      'Developed and maintained web-based platforms and digital experiences supporting learners and internal operations.',
    bullets: [
      'Worked on website interfaces and platform improvements with attention to usability, content organization, and user experience.',
      'Built and updated websites including resources.microdegree.work, portal.microdegree.work',
      'Used Claude and ChatGPT to assist with UI ideas, content structuring, design exploration, and development workflows.',
      'Collaborated with developers and internal teams to implement website changes based on functional and user requirements.',
      'Developed Python-based automation workflows supporting platform operations and communication processes.',
      'Worked with Supabase for database management, data validation, and backend integrations.',
      'Assisted with testing and deployment of web and browser automation solutions using Playwright.',
      'Validated AI-generated content and workflows to improve consistency and user experience.',
      'Troubleshot production issues across cloud-hosted applications and supported reliable platform operations.',
    ],
    tech: ['Python', 'AWS', 'DigitalOcean', 'Docker', 'Supabase', 'Playwright', 'Listmonk', 'Automation', 'AI'],
  },
  {
    role: 'Quality Control and Production Intern',
    company: 'Rexnord Electronics and Control Ltd',
    when: '06/2024 to 12/2024',
    location: 'Vasai, Maharashtra',
    bullets: [
      'Worked in the DC fan assembly division, supporting quality control and inspection processes.',
      'Assisted in testing electronic components and ensuring compliance with production and quality standards.',
      'Monitored manufacturing workflows to identify defects and deviations.',
      'Gained practical exposure to electronics systems, production testing, and process quality assurance.',
    ],
  },
  {
    role: 'Software Developer Intern',
    company: 'EvoluteIQ Intelligent Business Automation',
    when: 'February 2024 to April 2024',
    location: 'Remote',
    bullets: [
      'Worked on workflow automation projects.',
      'Validated system logic and data flow.',
      'Assisted in testing low-code/no-code automation platforms.',
      'Participated in test case validation.',
      'Worked on process mapping and automation strategy discussions.',
    ],
  },
]
