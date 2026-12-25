import { Component } from '@angular/core';
import { AnalyticsService } from './services/analytics.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'rapid-pharmaceuticals';

  constructor(private analytics: AnalyticsService) {}

  trackWhatsapp(): void {
    this.analytics.track('whatsapp_click', 'Floating WhatsApp Button');
  }
}
