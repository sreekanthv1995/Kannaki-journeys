import { Component } from '@angular/core';
import { SITE } from '../data/site.config';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="container foot">
        <span> <img src="assets/logo/logo.png" alt="" class="logo-img" /> {{ site.name }} &copy; {{ year }}. All rights reserved.</span>
        <span class="links">
          <a [href]="site.instagram" target="_blank" rel="noopener">Instagram</a>
          <a [href]="site.facebook" target="_blank" rel="noopener">Facebook</a>
          <a [href]="site.youtube" target="_blank" rel="noopener">YouTube</a>
        </span>
      </div>
    </footer>
  `
})
export class FooterComponent {
  site = SITE;
  year = new Date().getFullYear();
}
