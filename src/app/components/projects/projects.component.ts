import { Component, OnInit, ChangeDetectionStrategy, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService, Project } from '../../services/portfolio.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsComponent implements OnInit {
  projects: Project[] = [];
  showAll = signal(false);
  selectedProject = signal<Project | null>(null);

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit(): void {
    this.projects = this.portfolioService.getProjects();
  }

  get displayedProjects(): Project[] {
    return this.showAll() ? this.projects : this.projects.slice(0, 3);
  }

  toggleShowAll(): void {
    this.showAll.update(v => !v);
  }

  openProject(project: Project): void {
    this.selectedProject.set(project);
  }

  closeProject(): void {
    this.selectedProject.set(null);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeProject();
  }
}
