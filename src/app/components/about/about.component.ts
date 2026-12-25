import { Component, OnInit, OnDestroy } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { CanonicalService } from '../../services/canonicalService';
import { LdJsonService } from '../../services/ld-json.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css'],
})
export class AboutComponent implements OnInit, OnDestroy {
  constructor(
    private metaService: Meta,
    private canonicalService: CanonicalService,
    private titleService: Title,
    private ldJsonService: LdJsonService,
  ) {}

  ngOnInit(): void {
    this.titleService.setTitle(
      'About Rapid Pharmaceuticals | Pharma Distributor Since 1997',
    );

    this.metaService.updateTag({
      name: 'description',
      content:
        'Established in 1997, Rapid Pharmaceuticals is a pharmaceutical distributor and PCD Pharma Franchise company based in Dhuri, Punjab, serving India.',
    });

    this.metaService.updateTag({
      name: 'keywords',
      content:
        'About Rapid Pharmaceuticals, Pharma Distributor India, PCD Pharma Franchise, Pharma Company Punjab',
    });

    this.metaService.updateTag({
      name: 'robots',
      content: 'index, follow, max-image-preview:large',
    });

    // Open Graph Tags
    this.metaService.updateTag({
      property: 'og:title',
      content: 'About Rapid Pharmaceuticals | Pharma Distributor Since 1997',
    });

    this.metaService.updateTag({
      property: 'og:description',
      content:
        'Pharmaceutical distribution and PCD Pharma Franchise services across India since 1997. Based in Dhuri, Punjab.',
    });

    this.metaService.updateTag({
      property: 'og:type',
      content: 'website',
    });

    this.metaService.updateTag({
      property: 'og:url',
      content: 'https://www.rapidpharmaceuticals.in/about',
    });

    this.metaService.updateTag({
      property: 'og:image',
      content: 'https://www.rapidpharmaceuticals.in/images/about-hero-2.png',
    });

    // Twitter Tags
    this.metaService.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image',
    });

    this.metaService.updateTag({
      name: 'twitter:title',
      content: 'About Rapid Pharmaceuticals | Pharma Distributor Since 1997',
    });

    this.metaService.updateTag({
      name: 'twitter:description',
      content:
        'Pharmaceutical distribution and PCD Pharma Franchise services across India since 1997.',
    });

    this.metaService.updateTag({
      name: 'twitter:image',
      content: 'https://www.rapidpharmaceuticals.in/images/about-hero-2.png',
    });

    // Canonical URL
    this.canonicalService.setCanonicalURL(
      'https://www.rapidpharmaceuticals.in/about',
    );

    this.ldJsonService.setSchema({
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      '@id': 'https://www.rapidpharmaceuticals.in/about#webpage',
      name: 'About Rapid Pharmaceuticals',
      url: 'https://www.rapidpharmaceuticals.in/about',
      description:
        'Learn about Rapid Pharmaceuticals, its pharmaceutical distribution experience since 1997, business licenses, manufacturing partnerships and PCD Pharma Franchise services across India.',
      inLanguage: 'en-IN',
      mainEntity: {
        '@id': 'https://www.rapidpharmaceuticals.in/#organization',
      },
      publisher: {
        '@id': 'https://www.rapidpharmaceuticals.in/#organization',
      },
    });
  }

  ngOnDestroy(): void {
    this.metaService.removeTag("name='keywords'");
    this.ldJsonService.removeSchema();
  }
}
