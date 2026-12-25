import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, NgZone, PLATFORM_ID } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

declare global {
  interface Window {
    dataLayer?: IArguments[];
    gtag?: (...args: unknown[]) => void;
  }
}

const productionOrigins = new Set([
  'https://www.rapidpharmaceuticals.in',
  'https://rapidpharmaceuticals.in',
]);

const measurementId = 'G-3BLCMKNGZT';
type LeadEvent = 'phone_click' | 'whatsapp_click' | 'contact_form_submit';

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private current = '';
  private previous = '';

  constructor(router: Router, zone: NgZone, @Inject(PLATFORM_ID) platform: object) {
    // Never initialize the production stream on previews, localhost or SSR.
    if (!isPlatformBrowser(platform) || !productionOrigins.has(location.origin)) return;

    const queue = window.dataLayer ??= [];
    const gtag = window.gtag = function (..._args: unknown[]) {
      queue.push(arguments);
    };
    gtag('js', new Date());

    router.events.subscribe(event => {
      if (!(event instanceof NavigationEnd)) return;
      const route = router.routerState.snapshot.root.firstChild;
      // Only the router's validated catalog, location and static segments are safe.
      // Never copy arbitrary 404 paths, matrix parameters, queries or fragments.
      const path = !route || route.routeConfig?.path === '**'
        ? '/404'
        : '/' + route.url.map(segment => segment.path).join('/');
      if (path === this.current) return;
      this.previous = this.current;
      this.current = path;

      gtag('set', this.pageContext());
      if (!this.previous) {
        // Keep GA4's browser-history page changes disabled in Enhanced Measurement.
        gtag('config', measurementId, { send_page_view: false });
        zone.runOutsideAngular(() => window.setTimeout(() => {
          const script = document.createElement('script');
          script.async = true;
          script.referrerPolicy = 'no-referrer';
          script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
          document.head.appendChild(script);
        }, 3500));
      }
      // Angular writes the route title just after NavigationEnd.
      const context = this.pageContext();
      queueMicrotask(() => gtag('event', 'page_view', {
        ...context,
        page_title: path === '/404' ? 'Page Not Found' : document.title,
      }));
    });
  }

  private pageContext() {
    return {
      page_path: this.current,
      page_location: location.origin + this.current,
      page_referrer: this.previous ? location.origin + this.previous : '',
    };
  }

  get sourcePage(): string {
    return this.current === '/contact' && this.previous ? this.previous : this.current;
  }

  track(event: LeadEvent, label: string, source = this.sourcePage, productName?: string): void {
    if (!this.current) return;
    window.gtag?.('event', event, {
      ...this.pageContext(),
      event_category: 'engagement',
      event_label: label,
      source_page: source,
      ...(productName && { product_name: productName }),
    });
  }
}
