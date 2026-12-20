import { Component } from '@angular/core';
import { FEATURES } from '../data/travel.data';
import { whatsappLink } from '../data/site.config';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <section id="about" class="section">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow dark">Why Travel With Us</p>
          <h2>Comfortable, Safe &amp; Memorable</h2>
          <p class="sub">We are a Kerala-based travel team who plan trips across Kerala and all over India.</p>
        </div>

        <div class="grid grid-3">
          @for (f of features; track f.title) {
            <div class="feature">
              <div class="icon">{{ f.icon }}</div>
              <h3>{{ f.title }}</h3>
              <p>{{ f.text }}</p>
            </div>
          }
        </div>

        <!-- ===== Temple Tours ===== -->
        <div id="temple" class="temple">
          <div class="temple-head">
            <span class="temple-icon">🛕</span>
            <div>
              <p class="eyebrow dark">Temple Tours</p>
              <h3>Pilgrimage &amp; Temple Tour Packages</h3>
              <p>
                Peaceful, well-planned temple trips for families, groups and senior citizens.
                Tell us the temples you want to visit and we plan the route, vehicle and timings.
              </p>
            </div>
          </div>

          <div class="temple-grid">
            <div>
              <h4>Popular Circuits</h4>
              <ul class="ticks">
                @for (c of circuits; track c) { <li>{{ c }}</li> }
              </ul>
            </div>
            <div>
              <h4>What We Arrange</h4>
              <ul class="ticks">
                @for (a of arrangements; track a) { <li>{{ a }}</li> }
              </ul>
            </div>
            <div>
              <h4>Good to Know</h4>
              <ul class="ticks">
                @for (t of tips; track t) { <li>{{ t }}</li> }
              </ul>
            </div>
          </div>

          <div class="temple-cta">
            <a class="btn btn-green" [href]="templeLink" target="_blank" rel="noopener">
              Enquire about Temple Tour
            </a>
            <span>Share your temples, dates and group size. We will reply with a plan.</span>
          </div>
        </div>
      </div>
    </section>
  `
})
export class AboutComponent {
  features = FEATURES;

  circuits = [
    'Kerala temples: Guruvayur, Padmanabhaswamy, Ettumanoor, Vaikom, Chottanikkara',
    'Tamil Nadu: Madurai Meenakshi, Rameswaram, Kanyakumari',
    'Tirupati and other South India temples',
    'North India and other pilgrimages on request'
  ];

  arrangements = [
    'Vehicles from cars to 49 seater buses',
    'Stay near the temples',
    'Experienced drivers who know the routes',
    'Darshan timing and route planning',
    'Vegetarian food arrangements on request',
    'Custom plans for any group size'
  ];

  tips = [
    'Many temples have a dress code and rules on mobile phones and photography',
    'Early morning darshan is best, so we plan early starts',
    'Festival days are crowded, so book early',
    'Some temples have special entry rules, which we help you check in advance'
  ];

  templeLink = whatsappLink(
    'Hi! I would like details about a temple tour. Please share the available packages and plan.'
  );
}