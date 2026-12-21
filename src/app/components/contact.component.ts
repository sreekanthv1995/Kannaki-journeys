import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SITE, whatsappLink } from '../data/site.config';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section id="contact" class="section contact">
      <div class="container contact-grid">
        <div>
          <p class="eyebrow">Contact</p>
          <h2 class="light">Plan Your Trip</h2>
          <p class="sub light">
            Send us your dates and we will reply with a free custom plan.
          </p>
          <ul class="contact-list">
            <li>
              📞 <a href="tel:+{{ site.whatsapp }}">{{ site.phoneDisplay }}</a>
            </li>
            <li>
              ✉️ <a href="mailto:{{ site.email }}">{{ site.email }}</a>
            </li>
            <li>📍 {{ site.address }}</li>
            <li>🕘 {{ site.hours }}</li>
          </ul>
          <div class="socials">
            <a [href]="wa" target="_blank" rel="noopener" class="social wa"
              >WhatsApp</a
            >
            <a
              [href]="site.instagram"
              target="_blank"
              rel="noopener"
              class="social ig"
              >Instagram</a
            >
            <a
              [href]="site.facebook"
              target="_blank"
              rel="noopener"
              class="social fb"
              >Facebook</a
            >
          </div>
        </div>

        <form class="form" (ngSubmit)="send()" #f="ngForm">
          <h3>Quick Enquiry</h3>
          <label
            >Your Name
            <input
              name="name"
              [(ngModel)]="model.name"
              required
              placeholder="Full name"
            />
          </label>
          <label
            >Phone
            <input
              name="phone"
              type="tel"
              inputmode="numeric"
              [(ngModel)]="model.phone"
              #phone="ngModel"
              required
              pattern="^[6-9][0-9]{9}$"
              maxlength="10"
              placeholder="10-digit mobile number"
              [class.invalid]="phone.invalid && phone.touched"
            />
            @if (phone.invalid && phone.touched) {
              <span class="error"
                >Enter a valid 10-digit mobile number (starts with 6, 7, 8 or
                9)</span
              >
            }
          </label>
          <div class="vehicle-selection">
            <label class="field-label">Vehicle Needed</label>
            @for (g of vehicleGroups; track g.label) {
              <label class="radio-option">
                <input
                  type="radio"
                  name="vehicle"
                  [value]="g.label"
                  [(ngModel)]="model.vehicle"
                />
                <span>
                  {{ g.label }} ({{ getSeatingOptions(g.options) }})
                </span>
              </label>
            }
          </div>
          <div class="row">
            <label
              >Travel Date
              <input type="date" name="date" [(ngModel)]="model.date" />
            </label>
            <label
              >Travellers
              <input type="number" min="1" name="pax" [(ngModel)]="model.pax" />
            </label>
          </div>
          <label
            >Message
            <textarea
              name="msg"
              rows="3"
              [(ngModel)]="model.msg"
              placeholder="Places you want to visit..."
            ></textarea>
          </label>
          <button
            class="btn btn-gold full"
            type="submit"
            [disabled]="f.invalid"
          >
            Send via WhatsApp
          </button>
          <small>This opens WhatsApp with your details filled in.</small>
        </form>
      </div>
    </section>
  `,
})
export class ContactComponent {
  site = SITE;
  wa = whatsappLink();
  model = { name: '', phone: '', vehicle: '', date: '', pax: 2, msg: '' };

  vehicleGroups = [
    { label: 'Cars', options: ['Car - 4 Seater', 'Car - 7 Seater'] },
    {
      label: 'Tempo Traveller',
      options: [
        'Tempo Traveller - 12 Seater',
        'Tempo Traveller - 14 Seater',
        'Tempo Traveller - 17 Seater',
        'Tempo Traveller - 19 Seater',
      ],
    },
    {
      label: 'Urbania',
      options: [
        'Urbania - 12 Seater',
        'Urbania - 14 Seater',
        'Urbania - 16 Seater',
      ],
    },
    {
      label: 'Mini Bus',
      options: ['Mini Bus - 23 Seater', 'Mini Bus - 33 Seater'],
    },
    {
      label: 'Bus',
      options: ['Bus - 40 Seater', 'Bus - 45 Seater', 'Bus - 49 Seater'],
    },
  ];

  send() {
    const m = this.model;
    const text =
      `Hi, I am ${m.name}.\n` +
      `Phone: +91 ${m.phone}\n` +
      `Vehicle: ${m.vehicle || 'Not sure, please suggest'}\n` +
      `Travel date: ${m.date || 'Not decided'}\n` +
      `Travellers: ${m.pax}\n` +
      `Message: ${m.msg || '-'}`;
    window.open(whatsappLink(text), '_blank', 'noopener');
  }

  getSeatingOptions(options: string[]): string {
    return options.map((option) => option.split(' - ')[1]).join(', ');
  }
}
