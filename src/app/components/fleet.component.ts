import { Component } from '@angular/core';
import { whatsappLink } from '../data/site.config';

interface SeatGroup {
  label?: string; // optional sub-heading, e.g. "Mini Bus"
  seats: number[];
}

interface Vehicle {
  name: string;
  range: string; // badge on the image
  image: string;
  gradient: string;
  description: string;
  groups: SeatGroup[];
  features: string[];
}

@Component({
  selector: 'app-fleet',
  standalone: true,
  template: `
    <section id="fleet" class="section alt">
      <div class="container">
        <div class="section-head">
          <p class="eyebrow dark">Our Fleet</p>
          <h2>The Right Vehicle for Every Group</h2>
          <p class="sub">
            We provide all types of vehicles. Clean, comfortable and
            well-maintained, with experienced drivers.
          </p>
        </div>

        <div class="grid grid-4">
          @for (v of vehicles; track v.name) {
            <article class="card vehicle">
              <div
                class="card-img short"
                [style.background-image]="
                  'url(assets/images/' + v.image + '), ' + v.gradient
                "
              >
                <span class="seat-badge">{{ v.range }}</span>
              </div>
              <div class="card-body">
                <h3>{{ v.name }}</h3>
                <p>{{ v.description }}</p>

                @for (g of v.groups; track $index) {
                  <div class="seat-group">
                    @if (g.label) {
                      <span class="group-label">{{ g.label }}</span>
                    }
                    <div class="seat-chips">
                      @for (s of g.seats; track s) {
                        <span class="seat-chip">{{ s }} Seater</span>
                      }
                    </div>
                  </div>
                }

                <ul class="ticks">
                  @for (f of v.features; track f) {
                    <li>{{ f }}</li>
                  }
                </ul>
                <a
                  class="btn btn-green full"
                  [href]="link(v.name)"
                  target="_blank"
                  rel="noopener"
                >
                  Enquire on WhatsApp
                </a>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class FleetComponent {
  vehicles: Vehicle[] = [
    {
      name: 'Cars',
      range: '4 - 7 Seats',
      image: 'fleet-car.jpg',
      gradient: 'linear-gradient(135deg,#2e7d32,#a5d6a7)',
      description:
        'Private cars with a driver for couples, honeymooners and small families.',
      groups: [{ seats: [4, 7] }],
      features: [
        'Air conditioned',
        'Airport / station pickup',
        'Flexible timings',
      ],
    },
    {
      name: 'Urbania',
      range: '12 - 16 Seats',
      image: 'fleet-urbania.jpg',
      gradient: 'linear-gradient(135deg,#00695c,#80cbc4)',
      description:
        'A modern, premium van with a smooth ride and extra comfort on long journeys.',
      groups: [{ seats: [12, 14, 16] }],
      features: [
        'Air conditioned',
        'Premium seating',
        'Smooth long-distance ride',
      ],
    },
    {
      name: 'Tempo Traveller',
      range: '12 - 19 Seats',
      image: 'fleet-traveller.jpg',
      gradient: 'linear-gradient(135deg,#33691e,#aed581)',
      description:
        'The most popular choice for family and friends groups, with room for luggage.',
      groups: [{ seats: [12, 14, 17, 19] }],
      features: ['Air conditioned', 'Pushback seats', 'Music system'],
    },
    {
      name: 'Mini Bus & Bus',
      range: '23 - 49 Seats',
      image: 'fleet-bus.jpg',
      gradient: 'linear-gradient(135deg,#1b5e20,#81c784)',
      description:
        'Spacious buses for large groups, college tours, weddings and pilgrimages.',
      groups: [
        { label: 'Mini Bus', seats: [23, 33] },
        { label: 'Bus', seats: [40, 45, 49] },
      ],
      features: [
        'Air conditioned',
        'Large luggage space',
        'Music & mic system',
      ],
    },
  ];

  link = (name: string) =>
    whatsappLink(
      `Hi! I need details and rates for ${name}. Please share the available seat options.`,
    );
}
