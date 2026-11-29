import { Component, ChangeDetectionStrategy, signal } from '@angular/core';

interface TimelineItem {
  id: number;
  role: string;
  organization: string;
  period: string;
  location?: string;
  current?: boolean;
  highlights: string[];
  tags: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExperienceComponent {
  activeTab = signal<'experience' | 'education'>('experience');

  experiences: TimelineItem[] = [
    {
      id: 1,
      role: 'Software Developer',
      organization: 'Lutsel Technologies Pvt. Ltd.',
      period: '2023 – Present',
      current: true,
      highlights: [
        'Develop and maintain full-stack web applications using Angular, Node.js, Express.js, and PostgreSQL.',
        'Core contributor to Comptes cloud accounting software, Eden Parish Web Application, and Eden App.',
        'Collaborate across application design, REST API integration, testing, and production deployments.',
        'Investigate production issues, troubleshoot defects, and optimize application reliability.'
      ],
      tags: ['Angular', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'REST APIs']
    },
    {
      id: 2,
      role: 'Technical Support Engineer',
      organization: 'Misuvi Sales (KITE Kerala Project)',
      period: '2022',
      highlights: [
        'Provided Level 1 & Level 2 technical support for application and system issues in production environments.',
        'Diagnosed and resolved hardware, software, and network issues within strict SLAs.',
        'Monitored system performance to maintain high service availability and reliability.'
      ],
      tags: ['L1/L2 Support', 'Linux', 'Networking', 'Troubleshooting', 'SLA']
    },
    {
      id: 3,
      role: 'System Support Engineer',
      organization: 'Volta Technology Pvt. Ltd.',
      period: '2019 – 2020',
      highlights: [
        'Maintained workstation hardware, OS installations, and local network infrastructure.',
        'Provided hands-on system diagnostics and end-user technical assistance.'
      ],
      tags: ['System Support', 'Hardware', 'OS Diagnostics']
    }
  ];

  education: TimelineItem[] = [
    {
      id: 1,
      role: 'Diploma in Computer Applications (DCA)',
      organization: 'Kerala Rutronics',
      period: '2022 – 2023',
      highlights: [
        'Focused on practical software development, database management, and modern office/web tooling.'
      ],
      tags: ['Software Fundamentals', 'Databases', 'Web Technologies']
    },
    {
      id: 2,
      role: 'Diploma in Engineering – Computer Science',
      organization: 'MPTC',
      period: '2014 – 2017',
      location: 'GPA: 8.42',
      highlights: [
        'Completed 3-year engineering diploma in Computer Science with a strong GPA of 8.42.',
        'Built foundational skills in data structures, algorithms, DBMS, and software engineering.'
      ],
      tags: ['Computer Science', 'DBMS', 'Algorithms', 'GPA: 8.42']
    }
  ];

  setTab(tab: 'experience' | 'education'): void {
    this.activeTab.set(tab);
  }
}
