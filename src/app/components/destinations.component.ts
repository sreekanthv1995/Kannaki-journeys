import { Component } from '@angular/core';
import { DESTINATIONS } from '../data/travel.data';
import { whatsappLink } from '../data/site.config';

@Component({
  selector: 'app-destinations',
  standalone: true,
  template: `
    <section id="destinations" class="section">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow dark">Explore</p>
          <h2>Beautiful Places in Kerala</h2>
          <p class="sub">From cool hill stations to warm sandy beaches, pick your favourite green escape.</p>
        </div>
        <div class="grid grid-4">
          @for (d of places; track d.name) {
            <article class="card dest">
              <div class="card-img"
                   [style.background-image]="'url(assets/images/' + d.image + '), ' + d.gradient">
                <span class="chip">{{ d.tag }}</span>
              </div>
              <div class="card-body">
                <h3>{{ d.name }}</h3>
                <p>{{ d.description }}</p>
                <div class="meta">
                  <span>🗓️ Best: {{ d.bestTime }}</span>
                  <a [href]="link(d.name)" target="_blank" rel="noopener">Enquire →</a>
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `
})
export class DestinationsComponent {
  places = DESTINATIONS;
  link = (name: string) => whatsappLink(`Hi! I am interested in visiting ${name}. Please share details.`);
}
