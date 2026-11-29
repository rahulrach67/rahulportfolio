import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AboutComponent {

  stats = [
    { value: '3+', label: 'Years Experience' },
    { value: '30+', label: 'Projects Built' },
    { value: '15+', label: 'Happy Clients' },
    { value: '∞', label: 'Lines of Code' }
  ];
}
