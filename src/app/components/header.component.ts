import { Component, HostListener, signal } from '@angular/core';
import { SITE, whatsappLink } from '../data/site.config';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="header" [class.scrolled]="scrolled()">
      <div class="container nav">
        <a href="#home" class="logo">🌴 {{ site.name }}</a>
        <button class="burger" (click)="open.set(!open())" aria-label="Toggle menu">
          {{ open() ? '✕' : '☰' }}
        </button>
        <nav [class.open]="open()">
          @for (l of links; track l.href) {
            <a [href]="l.href" (click)="open.set(false)">{{ l.label }}</a>
          }
          <a class="btn btn-gold" [href]="wa()" target="_blank" rel="noopener">Book Now</a>
        </nav>
      </div>
    </header>
  `
})
export class HeaderComponent {
  site = SITE;
  open = signal(false);
  scrolled = signal(false);
  links = [
    { href: '#home', label: 'Home' },
    { href: '#destinations', label: 'Destinations' },
    { href: '#packages', label: 'Packages' },
    { href: '#about', label: 'Why Us' },
    { href: '#contact', label: 'Contact' }
  ];
  wa = () => whatsappLink();

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 40);
  }
}
