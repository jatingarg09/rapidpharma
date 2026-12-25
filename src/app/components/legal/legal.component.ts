import { AnalyticsService } from '../../services/analytics.service';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { Subscription } from 'rxjs';
import { CanonicalService } from '../../services/canonicalService';
import { LdJsonService } from '../../services/ld-json.service';

@Component({
  selector: 'app-legal',
  templateUrl: './legal.component.html',
  styleUrls: ['./legal.component.css'],
})
export class LegalComponent implements OnInit, OnDestroy {
  isPrivacyPolicy = true;
  private routeSubscription?: Subscription;

  constructor(
    readonly analytics: AnalyticsService,
    private route: ActivatedRoute,
    private metaService: Meta,
    private canonicalService: CanonicalService,
    private titleService: Title,
    private ldJsonService: LdJsonService,
  ) {}

  ngOnInit(): void {
    this.routeSubscription = this.route.data.subscribe((data) => {
      this.isPrivacyPolicy = data['page'] === 'privacy';
      this.updateSeo();
    });
  }

  private updateSeo(): void {
    const baseUrl = 'https://www.rapidpharmaceuticals.in';

    const pageName = this.isPrivacyPolicy
      ? 'Privacy Policy'
      : 'Terms & Conditions';

    const title = `${pageName} | Rapid Pharmaceuticals`;

    const description = this.isPrivacyPolicy
      ? 'Learn how Rapid Pharmaceuticals collects, uses and handles personal information, website analytics, cookies and business enquiries.'
      : 'Read the terms governing the use of the Rapid Pharmaceuticals website, pharmaceutical product information, distribution and PCD franchise enquiries.';

    const url = this.isPrivacyPolicy
      ? `${baseUrl}/privacy-policy`
      : `${baseUrl}/terms-and-conditions`;

    const image = `${baseUrl}/imagelogo.webp`;

    this.titleService.setTitle(title);

    this.metaService.updateTag({
      name: 'description',
      content: description,
    });

    this.metaService.updateTag({
      name: 'keywords',
      content: `${pageName}, Rapid Pharmaceuticals`,
    });

    this.metaService.updateTag({
      name: 'robots',
      content: 'index, follow, max-image-preview:large',
    });

    // Open Graph
    this.metaService.updateTag({
      property: 'og:title',
      content: title,
    });

    this.metaService.updateTag({
      property: 'og:description',
      content: description,
    });

    this.metaService.updateTag({
      property: 'og:type',
      content: 'website',
    });

    this.metaService.updateTag({
      property: 'og:url',
      content: url,
    });

    this.metaService.updateTag({
      property: 'og:image',
      content: image,
    });

    // Twitter
    this.metaService.updateTag({
      name: 'twitter:card',
      content: 'summary',
    });

    this.metaService.updateTag({
      name: 'twitter:title',
      content: title,
    });

    this.metaService.updateTag({
      name: 'twitter:description',
      content: description,
    });

    this.metaService.updateTag({
      name: 'twitter:image',
      content: image,
    });

    // Canonical
    this.canonicalService.setCanonicalURL(url);

    // Structured data
    this.ldJsonService.setSchema({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      name: pageName,
      url: url,
      description: description,
      inLanguage: 'en-IN',
      publisher: {
        '@id': `${baseUrl}/#organization`,
      },
    });
  }

  ngOnDestroy(): void {
    this.routeSubscription?.unsubscribe();
    this.metaService.removeTag("name='keywords'");
    this.ldJsonService.removeSchema();
  }
}
