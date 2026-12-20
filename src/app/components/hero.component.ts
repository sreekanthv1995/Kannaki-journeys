import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { SITE, whatsappLink } from '../data/site.config';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <section id="home" class="hero">
      <div class="slides" aria-hidden="true">
        @for (s of slides; track s; let i = $index) {
          <div class="slide"
               [class.active]="i === current()"
               [style.background-image]="'url(' + s + ')'"></div>
        }
      </div>
      <div class="hero-overlay"></div>

      <div class="container hero-content">
        <p class="eyebrow">Kannaki Journeys Tour & Travels</p>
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

      <div class="dots">
        @for (s of slides; track s; let i = $index) {
          <button type="button" [class.on]="i === current()" (click)="go(i)"
                  [attr.aria-label]="'Show slide ' + (i + 1)"></button>
        }
      </div>

      <svg class="wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#f3faf4" d="M0,64 C240,120 480,0 720,48 C960,96 1200,110 1440,50 L1440,120 L0,120 Z"/>
      </svg>
    </section>
  `,
  styles: [`
    .hero { background: #0b2a1e; overflow: hidden; }

    .slides { position: absolute; inset: 0; z-index: 0; }
    .slide {
      position: absolute; inset: 0;
      background-size: cover; background-position: center;
      opacity: 0; transform: scale(1);
      transition: opacity 1.4s ease-in-out, transform 7s ease-out;
    }
    .slide.active { opacity: 1; transform: scale(1.08); }

    .hero-overlay { z-index: 1; }
    .hero-content { z-index: 2; }

    .dots {
      position: absolute; bottom: 110px; left: 50%; transform: translateX(-50%);
      display: flex; gap: 10px; z-index: 4;
    }
    .dots button {
      width: 11px; height: 11px; border-radius: 50%; border: 0; cursor: pointer;
      background: rgba(255,255,255,.5); transition: all .3s;
    }
    .dots button.on { background: #f4b942; width: 30px; border-radius: 8px; }

    @media (max-width: 600px) { .dots { bottom: 90px; } }
  `]
})
export class HeroComponent implements OnInit, OnDestroy {
  site = SITE;
  wa = whatsappLink();

  // Put these files in the assets/images folder
  slides = [
    'assets/images/hero-4.jpg',
    'assets/images/hero-5.jpg',
    'assets/images/hero-2.jpg',
    'assets/images/hero-3.jpg',
    'assets/images/hero-1.jpg'
  ];

  current = signal(0);
  private timer?: ReturnType<typeof setInterval>;

  ngOnInit() { this.start(); }
  ngOnDestroy() { this.stop(); }

  go(i: number) {
    this.current.set(i);
    this.start();            // restart the timer after a manual click
  }

  private start() {
    this.stop();
    this.timer = setInterval(
      () => this.current.update(c => (c + 1) % this.slides.length), 7000);
  }

  private stop() {
    if (this.timer) clearInterval(this.timer);
  }
}