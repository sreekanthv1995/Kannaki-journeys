import { Component } from '@angular/core';
import { SITE, whatsappLink } from '../data/site.config';

@Component({
  selector: 'app-whatsapp-float',
  standalone: true,
  template: `
    <div class="float-stack">
      <a class="float ig" [href]="site.instagram" target="_blank" rel="noopener" aria-label="Instagram">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" stroke-width="2">
          <rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/>
          <circle cx="17.5" cy="6.5" r="1" fill="#fff" stroke="none"/>
        </svg>
      </a>
      <a class="float wa" [href]="wa" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.700-5.200A8.500 8.500 0 1 1 21 11.500z"/>
          <path d="M9 8.500c0 3.500 3 6.500 6.500 6.500l1.200-1.700-2.200-1.100-.9.900c-1-.4-2-1.400-2.400-2.400l.9-.9-1.100-2.200z" fill="#fff" stroke="none"/>
        </svg>
      </a>
    </div>
  `
})
export class WhatsappFloatComponent {
  site = SITE;
  wa = whatsappLink();
}
