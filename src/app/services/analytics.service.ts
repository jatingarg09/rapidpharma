import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

declare function gtag(...args: unknown[]): void;

const measurementId = 'G-3BLCMKNGZT';
type LeadEvent = 'phone_click' | 'whatsapp_click' | 'contact_form_submit';

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private current = '';
  private previous = '';

  constructor(router: Router, @Inject(PLATFORM_ID) platform: object) {
    if (!isPlatformBrowser(platform)) return;

    router.events.subscribe(event => {
      if (!(event instanceof NavigationEnd) || typeof gtag !== 'function') return;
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
        gtag('config', measurementId, { send_page_view: false });
      }
      gtag('event', 'page_view', this.pageContext());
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
    if (!this.current || typeof gtag !== 'function') return;
    gtag('event', event, {
      ...this.pageContext(),
      event_category: 'engagement',
      event_label: label,
      source_page: source,
      ...(productName && { product_name: productName }),
    });
  }
}
