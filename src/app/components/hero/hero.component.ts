import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, signal } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroComponent implements OnInit, OnDestroy {
  typedText = signal('');
  cursorVisible = signal(true);
  activeCodeTab = signal<'code' | 'terminal'>('code');
  codeCopied = signal(false);

  marqueeItems = [
    'Angular 22',
    'TypeScript',
    'Node.js',
    'Express.js',
    'PostgreSQL',
    'MongoDB',
    'REST APIs',
    'Apache Kafka',
    'RxJS',
    'HTML5 / SCSS',
    'Git & GitHub'
  ];

  private roles = [
    'Full Stack Developer',
    'Angular Specialist',
    'Node.js & API Architect',
    'Problem Solver'
  ];
  private roleIndex = 0;
  private charIndex = 0;
  private isDeleting = false;
  private typeTimer: ReturnType<typeof setTimeout> | null = null;
  private cursorTimer: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    this.startTyping();
    this.cursorTimer = setInterval(() => {
      this.cursorVisible.update(v => !v);
    }, 530);
  }

  ngOnDestroy(): void {
    if (this.typeTimer) clearTimeout(this.typeTimer);
    if (this.cursorTimer) clearInterval(this.cursorTimer);
  }

  setCodeTab(tab: 'code' | 'terminal'): void {
    this.activeCodeTab.set(tab);
  }

  copyDeveloperSnippet(): void {
    const snippet = `const rahul = {
  name: 'Rahul O',
  role: 'Full Stack Developer',
  location: 'Kozhikode, India',
  experience: '3+ years',
  skills: ['Angular', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'MongoDB', 'Kafka'],
  status: 'Open to work'
};`;
    navigator.clipboard?.writeText(snippet).then(() => {
      this.codeCopied.set(true);
      setTimeout(() => this.codeCopied.set(false), 2000);
    });
  }

  private startTyping() {
    const currentRole = this.roles[this.roleIndex];
    const typingSpeed = this.isDeleting ? 60 : 110;
    const pauseOnComplete = 2200;
    const pauseOnDelete = 500;

    if (!this.isDeleting && this.charIndex < currentRole.length) {
      this.typedText.set(currentRole.substring(0, this.charIndex + 1));
      this.charIndex++;
      this.typeTimer = setTimeout(() => this.startTyping(), typingSpeed);
    } else if (!this.isDeleting && this.charIndex === currentRole.length) {
      this.typeTimer = setTimeout(() => {
        this.isDeleting = true;
        this.startTyping();
      }, pauseOnComplete);
    } else if (this.isDeleting && this.charIndex > 0) {
      this.typedText.set(currentRole.substring(0, this.charIndex - 1));
      this.charIndex--;
      this.typeTimer = setTimeout(() => this.startTyping(), typingSpeed);
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.roleIndex = (this.roleIndex + 1) % this.roles.length;
      this.typeTimer = setTimeout(() => this.startTyping(), pauseOnDelete);
    }
  }

  scrollTo(href: string) {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
}
