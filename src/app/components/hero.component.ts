import { Component } from '@angular/core';
import { SITE, whatsappLink } from '../data/site.config';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <section id="home" class="hero">
      <div class="hero-overlay"></div>
      <div class="container hero-content">
        <p class="eyebrow">Kerala Tour & Travels</p>
        <h1>{{ site.tagline }}</h1>
        <p class="lead">
          Misty hills, emerald backwaters, golden beaches. Custom Kerala trips
          with comfortable stays, private cabs and friendly local guides.
        </p>
        <div class="hero-actions">
          <a class="btn btn-gold" href="#packages">View Packages</a>
          <a class="btn btn-outline" [href]="wa" target="_blank" rel="noopener">Chat on WhatsApp</a>
        </div>
        <ul class="hero-stats">
          <li><strong>500+</strong><span>Happy Travellers</span></li>
          <li><strong>25+</strong><span>Destinations</span></li>
          <li><strong>24/7</strong><span>Support</span></li>
        </ul>
      </div>
      <svg class="wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#f3faf4" d="M0,64 C240,120 480,0 720,48 C960,96 1200,110 1440,50 L1440,120 L0,120 Z"/>
      </svg>
    </section>
  `
})
export class HeroComponent {
  site = SITE;
  wa = whatsappLink();
}
