import { Component } from '@angular/core';
import { HeaderComponent } from './components/header.component';
import { HeroComponent } from './components/hero.component';
import { DestinationsComponent } from './components/destinations.component';
import { PackagesComponent } from './components/packages.component';
import { AboutComponent } from './components/about.component';
import { ContactComponent } from './components/contact.component';
import { FooterComponent } from './components/footer.component';
import { WhatsappFloatComponent } from './components/whatsapp-float.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent, HeroComponent, DestinationsComponent, PackagesComponent,
    AboutComponent, ContactComponent, FooterComponent, WhatsappFloatComponent
  ],
  template: `
    <app-header />
    <main>
      <app-hero />
      <app-destinations />
      <app-packages />
      <app-about />
      <app-contact />
    </main>
    <app-footer />
    <app-whatsapp-float />
  `
})
export class AppComponent {}
