import { Component } from '@angular/core';
import { PACKAGES } from '../data/travel.data';
import { whatsappLink } from '../data/site.config';

@Component({
  selector: 'app-packages',
  standalone: true,
  template: `
    <section id="packages" class="section alt">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow dark">Tour Packages</p>
          <h2>Popular Kerala Packages</h2>
          <p class="sub">Prices are per person (twin sharing). Contact us for group and family rates.</p>
        </div>
        <div class="grid grid-3">
          @for (p of packages; track p.title) {
            <article class="card pkg" [class.featured]="p.featured">
              @if (p.featured) { <div class="ribbon">Most Popular</div> }
              <div class="card-img short"
                   [style.background-image]="'url(assets/images/' + p.image + '), ' + p.gradient"></div>
              <div class="card-body">
                <h3>{{ p.title }}</h3>
                <p class="route">📍 {{ p.route }}</p>
                <p class="days">⏱️ {{ p.days }}</p>
                <ul class="ticks">
                  @for (h of p.highlights; track h) { <li>{{ h }}</li> }
                </ul>
                <div class="price-row">
                  <div class="price"><small>From</small> {{ p.price }}</div>
                  <a class="btn btn-green" [href]="link(p.title)" target="_blank" rel="noopener">Book on WhatsApp</a>
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `
})
export class PackagesComponent {
  packages = PACKAGES;
  link = (t: string) => whatsappLink(`Hi! I want to book the "${t}" package. Please share availability and details.`);
}
