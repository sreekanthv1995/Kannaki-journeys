import { Component, HostListener, signal } from '@angular/core';
import { SITE, whatsappLink } from '../data/site.config';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="header" [class.scrolled]="scrolled()" [class.on-dark]="onDark()">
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
  scrolled = signal(false);
  links = [
    { href: '#home', label: 'Home' },
    { href: '#destinations', label: 'Destinations' },
    { href: '#packages', label: 'Packages' },
    { href: '#about', label: 'Why Us' },
    { href: '#contact', label: 'Contact' },
  ];
  wa = () => whatsappLink();

onDark = signal(false);

@HostListener('window:scroll')
onScroll() {
  this.scrolled.set(window.scrollY > window.innerHeight - 90);

  // true once the Contact section (and the footer below it) reaches the header
  const contact = document.getElementById('contact');
  this.onDark.set(!!contact && contact.getBoundingClientRect().top <= 72);
}
}
