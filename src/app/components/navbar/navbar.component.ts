import { Component, HostListener, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NavbarComponent {
  scrolled = signal(false);
  menuOpen = signal(false);
  activeSection = signal('#hero');

  navLinks = [
    { label: '01. About', href: '#about' },
    { label: '02. Journey', href: '#experience' },
    { label: '03. Skills', href: '#skills' },
    { label: '04. Projects', href: '#projects' },
    { label: '05. Contact', href: '#contact' }
  ];

  @HostListener('window:scroll', [])
  onScroll() {
    this.scrolled.set(window.scrollY > 60);

    const sections = ['#hero', '#about', '#experience', '#skills', '#projects', '#contact'];
    const scrollPos = window.scrollY + 180;

    for (let i = sections.length - 1; i >= 0; i--) {
      const el = document.querySelector(sections[i]) as HTMLElement | null;
      if (el && el.offsetTop <= scrollPos) {
        this.activeSection.set(sections[i]);
        break;
      }
    }
  }

  toggleMenu() {
    this.menuOpen.update(v => !v);
  }

  closeMenu() {
    this.menuOpen.set(false);
  }

  scrollTo(href: string) {
    this.closeMenu();
    this.activeSection.set(href);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
