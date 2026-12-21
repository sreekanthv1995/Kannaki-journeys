import { Component, signal } from '@angular/core';
import { SITE, whatsappLink } from '../data/site.config';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="header">
      <div class="topbar">
        GST REGISTERED &amp; AUTHORIZED | 24/7 Travel Service
      </div>
      <div class="container nav">
        <a href="#home" class="logo">
          <img src="assets/logo/logo.png" alt="" class="logo-img" />
          <span class="brand">
            <span class="brand-top">KANNAKI</span>
            <span class="brand-bottom">Journeys</span>
          </span>
        </a>
        <button
          class="burger"
          (click)="open.set(!open())"
          aria-label="Toggle menu"
        >
          {{ open() ? '✕' : '☰' }}
        </button>
        <nav [class.open]="open()">
          @for (l of links; track l.href) {
            <a [href]="l.href" (click)="open.set(false)">{{ l.label }}</a>
          }
          <a class="btn btn-gold" [href]="wa()" target="_blank" rel="noopener"
            >Book Now</a
          >
        </nav>
      </div>
    </header>
  `,
})
export class HeaderComponent {
  site = SITE;
  open = signal(false);
  links = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'Why Us' },
    { href: '#contact', label: 'Contact' },
  ];
  wa = () => whatsappLink();
}
