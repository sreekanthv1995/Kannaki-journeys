import { Component } from '@angular/core';
import { FEATURES } from '../data/travel.data';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <section id="about" class="section">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow dark">Why Travel With Us</p>
          <h2>Comfortable, Safe &amp; Memorable</h2>
          <p class="sub">We are a Kerala-based travel team who love showing our home to visitors.</p>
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
      </div>
    </section>
  `
})
export class AboutComponent {
  features = FEATURES;
}
