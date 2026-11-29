import { Injectable } from '@angular/core';

export interface Project {
  id: number;
  title: string;
  role: string;
  year: string;
  description: string;
  highlights: string[];
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
}

export interface Skill {
  name: string;
  level: number;
  category: string;
}

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {

  getProjects(): Project[] {
    return [
      {
        id: 1,
        title: 'Comptes',
        role: 'Full Stack Developer',
        year: '2024',
        description: 'A cloud-based accounting software specifically designed for non-profit organizations, NGOs, religious institutions, trusts, and societies.',
        highlights: [
          'Built intuitive double-entry accounting workflows accessible to non-accountants.',
          'Implemented multi-tenant role-based access control and financial reporting.',
          'Architected REST APIs with Node.js, Express.js, and PostgreSQL.'
        ],
        tags: ['Angular', 'Node.js', 'PostgreSQL', 'MongoDB', 'Express.js'],
        liveUrl: '#',
        githubUrl: '#',
        featured: true
      },
      {
        id: 2,
        title: 'Eden Parish Management Software',
        role: 'Full Stack Developer',
        year: '2023',
        description: 'EDEN is a cloud-based parish family and member management platform enabling parishes to manage families, records, and community operations.',
        highlights: [
          'Developed responsive Angular modules for family directory, sacrament records, and contributions.',
          'Designed optimized PostgreSQL queries for fast search and reporting across thousands of records.',
          'Maintained production reliability with proactive bug fixing and performance tuning.'
        ],
        tags: ['Angular', 'Node.js', 'PostgreSQL', 'Express.js'],
        liveUrl: '#',
        githubUrl: '#',
        featured: true
      },
      {
        id: 3,
        title: 'Eden Parish Management App',
        role: 'Frontend & API Integration',
        year: '2024',
        description: 'Companion web & mobile-ready experience for the EDEN ecosystem, empowering parish administrators and members on the go.',
        highlights: [
          'Integrated secure JWT authentication and real-time notification workflows.',
          'Streamlined member onboarding and event management views.',
          'Collaborated closely with QA and product teams for smooth releases.'
        ],
        tags: ['Angular', 'Node.js', 'PostgreSQL', 'Express.js', 'JWT'],
        liveUrl: '#',
        githubUrl: '#',
        featured: true
      },
      {
        id: 4,
        title: 'Developer Portfolio (Angular 22)',
        role: 'Creator',
        year: '2026',
        description: 'Modern standalone Angular 22 portfolio featuring Signals, Zoneless-ready architecture, interactive terminal card, and custom neon-dark design.',
        highlights: [
          'Upgraded from Angular 9 NgModules to Angular 22 Standalone Components & Signals.',
          'Implemented interactive timeline, project quick-view modal, and scroll-progress UX.',
          'Configured CI-ready static deployment on Render.'
        ],
        tags: ['Angular 22', 'TypeScript 6', 'SCSS', 'Signals'],
        liveUrl: '#',
        githubUrl: 'https://github.com/rahulrach67/rahulportfolio',
        featured: false
      }
    ];
  }

  getSkills(): Skill[] {
    return [
      // Frontend
      { name: 'Angular', level: 92, category: 'Frontend' },
      { name: 'TypeScript', level: 90, category: 'Frontend' },
      { name: 'SCSS / CSS3', level: 88, category: 'Frontend' },
      // Backend
      { name: 'Node.js', level: 87, category: 'Backend' },
      { name: 'REST APIs', level: 92, category: 'Backend' },
      { name: 'Express.js', level: 92, category: 'Backend' },
      // Database & DevOps
      { name: 'PostgreSQL', level: 85, category: 'Database' },
      { name: 'MongoDB', level: 83, category: 'Database' },
      { name: 'Git / GitHub', level: 93, category: 'DevOps' }
    ];
  }
}
