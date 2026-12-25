import { AnalyticsService } from '../../services/analytics.service';
import { ResponsiveImageDirective } from '../../responsive-image.directive';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { Product, products } from '../../data/products';
import { CanonicalService } from '../../services/canonicalService';
import { LdJsonService } from '../../services/ld-json.service';
import { Subscription } from 'rxjs';
import { CATEGORY_SLUG_MAP, THERAPEUTIC_SLUG_MAP } from '../../data/product-category.config';

// Related catalog entries across dosage forms or classifications. These are
// portfolio links, not advice to substitute one medicine for another.
const relatedCodes = new Map<string, string>([
  ['RPH-PFC-SYP200', 'RPH-PRO-FC-IRON'], // PRO FC syrup and tablets
  ['RPH-CFD-DCC', 'RPH-MON-LEV-10'], // Respiratory range
  ['RPH-RPB-CAP', 'RPH-ZYM-50-10'], // Digestive health
]);

// Link only formulations covered by a published article.
const compositionArticles = new Map<string, string>([
  ['AZIRAP-500', 'azithromycin-500mg-tablet-uses-benefits-safety'],
  ['RAPIFUR', 'nitrofurantoin-uses-benefits-side-effects-safety'],
  ['D3NOW', 'vitamin-d3-deficiency-symptoms-benefits-india'],
  ['D3NOW NANO', 'vitamin-d3-deficiency-symptoms-benefits-india'],
  ['RAPMOX-CV', 'amoxicillin-clavulanic-acid-uses-side-effects'],
  ['RAPMOX CV', 'amoxicillin-clavulanic-acid-uses-side-effects'],
  ...['CEFIMELT-100DT', 'CEFIMELT-200LB', 'CEFIMELT-S 1.5', 'CEFIMELT LB 50', 'CEFIMELT 1GM']
    .map(name => [name, 'cefixime-ceftriaxone-uses-benefits-cefimelt-range'] as const),
]);

@Component({
  standalone: true,
  imports: [ResponsiveImageDirective, CommonModule, RouterModule, MatIconModule],
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css', './product-information.css', './product-resources.css'],
})
export class ProductDetailComponent implements OnInit, OnDestroy {
  product!: Product;
  similarProducts: Product[] = [];
  compositionArticle?: string;
  selectedImageUrl: string = '';
  selectedImageAlt: string = '';
  private routeSubscription?: Subscription;

  constructor(
    private analytics: AnalyticsService,
    private route: ActivatedRoute,
    public router: Router,
    private meta: Meta,
    private title: Title,
    private canonicalService: CanonicalService,
    private ldJsonService: LdJsonService,
  ) {}

  ngOnInit(): void {
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');

      if (slug && slug !== this.product?.slug) {
        this.loadProduct(slug);
      }
    });
  }

  loadProduct(slug: string) {
    // 2) Synchronously set product from your local products array
    const found = products.find((p) => p.slug === slug);

    if (!found) {
      console.error('Product not found:', slug);
      return;
    }
    this.product = found;
    this.selectedImageUrl = this.product.imageUrl;
    this.selectedImageAlt = this.product.imageAlt || this.product.name;

    this.compositionArticle = compositionArticles.get(found.name);

    // Start after the current item so equally relevant matches rotate across the catalog.
    const index = products.indexOf(found);
    const candidates = [...products.slice(index + 1), ...products.slice(0, index)];
    const sameTherapy = candidates.filter(p => p.therapeuticClass === found.therapeuticClass);
    const sameForm = candidates.filter(p =>
      p.category === found.category && p.therapeuticClass !== found.therapeuticClass
    );
    const byMedicalCategory = candidates.filter(p =>
      found.medicalCategory && p.medicalCategory === found.medicalCategory
    );
    const relatedCode = found.productCode && relatedCodes.get(found.productCode);
    const related = relatedCode ? candidates.filter(p => p.productCode === relatedCode) : [];
    // Keep the existing number of card slots and prioritize therapeutic relevance.
    const slots = Math.min(4, sameTherapy.length + sameForm.length);
    this.similarProducts = [...new Set([...sameTherapy, ...byMedicalCategory, ...related, ...sameForm])].slice(0, slots);

    // 3) Always set meta tags (works server-side)
    this.setMetaTags();

    // 4) Create MULTIPLE JSON-LD schemas for comprehensive SEO
    const productUrl = `https://www.rapidpharmaceuticals.in/products/${this.product.slug}`;
    const categorySlug = this.getCategorySlug(this.product.category);

    // Main Product Schema (Merchant Listings & Rich Snippet Compliant)
    const isNutra = this.isNutraceutical();

    // Published catalog records are treated as active until a stock feed is available.
    // Use a rolling 30-day MRP window, independent of medicine expiry dates.
    const validThrough = new Date();
    validThrough.setUTCDate(validThrough.getUTCDate() + 30);

    // Combined Product and Drug Schema
    const productSchema: any = {
      '@context': 'https://schema.org/',
      '@type': isNutra ? 'Product' : ['Product', 'Drug'],
      '@id': `${productUrl}#product`,
      name: this.product.name,
      sku: this.product.productCode || this.product.slug,
      mpn: this.product.productCode,
      url: productUrl,
      image: [
        new URL(this.product.imageUrl, productUrl).href,
        ...(this.product.visualAidUrl
          ? [new URL(this.product.visualAidUrl, productUrl).href]
          : []),
      ],
      description:
        this.product.metaDescription ||
        this.product.introduction ||
        `${this.product.name} containing ${this.product.composition} manufactured under WHO-GMP certified standards by Rapid Pharmaceuticals.`,
      category: this.product.category,

      ...(!isNutra && {
        activeIngredient:
          this.product.activeIngredient || this.product.composition,
        dosageForm: this.product.category,
      }),

      brand: {
        '@type': 'Brand',
        name: 'Rapid Pharmaceuticals',
        url: 'https://www.rapidpharmaceuticals.in',
      },
      manufacturer: {
        '@type': 'Organization',
        name: this.product.manufacturer || 'Rapid Pharmaceuticals',
        url: 'https://www.rapidpharmaceuticals.in',
        logo: 'https://www.rapidpharmaceuticals.in/rapidlogo.jpeg',
      },
      offers: {
        '@type': 'Offer',
        '@id': `${productUrl}#offer`,
        url: productUrl,
        priceCurrency: 'INR',
        price: this.product.mrp,
        availability: 'https://schema.org/InStock',
        priceValidUntil: validThrough.toISOString().slice(0, 10),
        shippingDetails: {
          '@type': 'OfferShippingDetails',
          name: 'Pan-India Express Dispatch',
          description: 'Same-day or 24-48 hour dispatch with tracked road & air cargo partners.',
          shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'IN' },
          deliveryTime: {
            '@type': 'ShippingDeliveryTime',
            handlingTime: {
              '@type': 'QuantitativeValue',
              minValue: 0,
              maxValue: 2,
              unitCode: 'DAY',
            },
          },
        },
        hasMerchantReturnPolicy: {
          '@type': 'MerchantReturnPolicy',
          applicableCountry: 'IN',
          returnPolicyCategory: 'https://schema.org/MerchantReturnUnspecified',
          merchantReturnLink: 'https://www.rapidpharmaceuticals.in/terms-and-conditions',
          description: 'Returns are governed by applicable law and the commercial terms agreed for each transaction.',
        },
        seller: {
          '@type': 'Organization',
          name: 'Rapid Pharmaceuticals',
          '@id': 'https://www.rapidpharmaceuticals.in/#organization',
          url: 'https://www.rapidpharmaceuticals.in',
        },
      },
      ...(this.product.avgRating && this.product.reviewCount && {
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: this.product.avgRating,
          bestRating: '5',
          worstRating: '1',
          reviewCount: this.product.reviewCount,
        },
      }),
    };

    // Breadcrumb Navigation Schema with Canonical Category Slug
    const breadcrumbSchema = {
      '@context': 'https://schema.org/',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.rapidpharmaceuticals.in',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Products',
          item: 'https://www.rapidpharmaceuticals.in/products',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: this.product.category,
          item: `https://www.rapidpharmaceuticals.in/category/${categorySlug}`,
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: this.product.name,
          item: productUrl,
        },
      ],
    };

    // Comprehensive FAQ Schema (Clinical & PCD Franchise Q&A)
    const allFaqs = this.getAllFaqs();
    const faqSchema = {
      '@context': 'https://schema.org/',
      '@type': 'FAQPage',
      mainEntity: allFaqs.map((item: any) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    };

    // Combine all schemas into a single array block
    const schemas: any[] = [
      productSchema,
      breadcrumbSchema,
      faqSchema,
    ];

    this.ldJsonService.setSchema(schemas);
  }

  ngOnDestroy(): void {
    this.routeSubscription?.unsubscribe();
    for (const name of ['keywords', 'publisher', 'publish_date', 'last-modified',
      'product-category', 'active-ingredient', 'twitter:domain']) {
      this.meta.removeTag(`name='${name}'`);
    }
    for (const property of ['product:brand', 'product:price:amount', 'product:price:currency']) {
      this.meta.removeTag(`property='${property}'`);
    }
    this.meta.updateTag({ name: 'author', content: 'Rapid Pharmaceuticals' });
    this.ldJsonService.removeSchema();
  }

  isNutraceutical(product?: Product): boolean {
    const p = product || this.product;
    if (!p) return false;
    const c = (p.category || '').toLowerCase();
    const t = (p.therapeuticClass || '').toLowerCase();
    return (
      c.includes('nutra') || t.includes('nutra') || t.includes('supplement')
    );
  }

  getCategorySlug(category: string): string {
    return Object.keys(CATEGORY_SLUG_MAP).find(
      slug => CATEGORY_SLUG_MAP[slug] === category,
    ) ?? '';
  }

  getTherapeuticSlug(medicalCategory?: string): string {
    return (
      Object.keys(THERAPEUTIC_SLUG_MAP).find(
        (slug) => THERAPEUTIC_SLUG_MAP[slug] === medicalCategory,
      ) || ''
    );
  }

  trackWhatsAppClick(label: string): void {
    this.analytics.track('whatsapp_click', label, this.analytics.sourcePage, this.product.name);
  }

  getWhatsAppInquiryUrl(): string {
    if (!this.product) return '';
    const text = `Hello Rapid Pharmaceuticals, I am interested in PCD Pharma Franchise & wholesale supply for ${this.product.name} (${this.product.composition}). Please share brochure and price list.`;
    return `https://wa.me/919530931539?text=${encodeURIComponent(text)}`;
  }

  getAllFaqs(): Array<{ question: string; answer: string }> {
    if (!this.product) return [];
    const list = this.product.faqItems ? [...this.product.faqItems] : [];
    list.push({
      question: `How can I obtain a PCD Pharma Franchise for ${this.product.name}?`,
      answer: `You can secure exclusive monopoly marketing and distribution rights for ${this.product.name} (${this.product.composition}) in your designated district by contacting Rapid Pharmaceuticals with your Drug License and GST number. Full promotional visual aids, product glossaries, and marketing support are provided.`,
    });
    list.push({
      question: `Is ${this.product.name} manufactured under certified quality standards?`,
      answer: `Yes, ${this.product.name} is sourced from WHO-GMP certified manufacturing partners and marketed by Rapid Pharmaceuticals, an ISO 9001:2015 certified pharmaceutical distribution company.`,
    });
    return list;
  }

  selectImage(view: 'product' | 'visualAid') {
    if (view === 'product') {
      this.selectedImageUrl = this.product.imageUrl;
      this.selectedImageAlt = this.product.imageAlt || this.product.name;
    } else if (view === 'visualAid' && this.product.visualAidUrl) {
      this.selectedImageUrl = this.product.visualAidUrl;
      this.selectedImageAlt =
        this.product.visualAidAlt || `${this.product.name} Visual Aid`;
    }
  }

  /** ✅ SEO Meta + OG + Twitter — call this for SSR too */
  setMetaTags(): void {
    // Use SEO fields if available, otherwise fall back to defaults
    const pageTitle =
      this.product.metaTitle ||
      `${this.product.name} | ${this.product.composition} | Rapid Pharmaceuticals`;

    const pageDescription =
      this.product.metaDescription ||
      `${this.product.name} containing ${this.product.composition} — high-quality medicines by Rapid Pharmaceuticals, available for PCD franchise.`;

    const productUrl = `https://www.rapidpharmaceuticals.in/products/${this.product.slug}`;

    const imageUrl = new URL(this.product.imageUrl || '/rapidlogo.jpeg', productUrl).href;
    this.title.setTitle(pageTitle);
    this.meta.updateTag({ name: 'description', content: pageDescription });

    // Add keywords if available
    if (this.product.keywords && this.product.keywords.length > 0) {
      this.meta.updateTag({
        name: 'keywords',
        content: this.product.keywords.join(', '),
      });
    }

    // Author & Publisher Tags
    if (this.product.authorName) {
      this.meta.updateTag({ name: 'author', content: this.product.authorName });
    }
    this.meta.updateTag({
      name: 'publisher',
      content: 'Rapid Pharmaceuticals',
    });

    // Publication & Update Dates (RFC3339 format for better semantic meaning)
    if (this.product.publicationDate) {
      this.meta.updateTag({
        name: 'publish_date',
        content: this.product.publicationDate,
      });
    }
    if (this.product.updatedDate) {
      this.meta.updateTag({
        name: 'last-modified',
        content: this.product.updatedDate,
      });
    }

    // Medical/Healthcare specific meta tags
    if (this.product.medicalCategory) {
      this.meta.updateTag({
        name: 'product-category',
        content: this.product.medicalCategory,
      });
    }
    if (this.product.activeIngredient) {
      this.meta.updateTag({
        name: 'active-ingredient',
        content: this.product.activeIngredient,
      });
    }

    // Open Graph (Enhanced)
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({
      property: 'og:description',
      content: pageDescription,
    });
    this.meta.updateTag({ property: 'og:image', content: imageUrl });
    this.meta.updateTag({ property: 'og:url', content: productUrl });
    this.meta.updateTag({ property: 'og:type', content: 'product' });

    // OpenGraph type-specific (product)
    this.meta.updateTag({
      property: 'product:brand',
      content: this.product.manufacturer || 'Rapid Pharmaceuticals',
    });
    if (this.product.mrp) {
      this.meta.updateTag({
        property: 'product:price:amount',
        content: String(this.product.mrp),
      });
      this.meta.updateTag({
        property: 'product:price:currency',
        content: 'INR',
      });
    }

    // Twitter Card (Enhanced)
    this.meta.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    this.meta.updateTag({ name: 'twitter:title', content: pageTitle });
    this.meta.updateTag({
      name: 'twitter:description',
      content: pageDescription,
    });
    this.meta.updateTag({ name: 'twitter:image', content: imageUrl });
    this.meta.updateTag({
      name: 'twitter:domain',
      content: 'www.rapidpharmaceuticals.in',
    });

    // Robots Meta Tag (index all product pages)
    this.meta.updateTag({
      name: 'robots',
      content: 'index, follow, max-image-preview:large',
    });

    // Viewport & Mobile Optimization
    this.meta.updateTag({
      name: 'viewport',
      content: 'width=device-width, initial-scale=1.0',
    });

    // Language
    this.meta.updateTag({ 'http-equiv': 'content-language', content: 'en-IN' });

    this.canonicalService.setCanonicalURL(productUrl);
  }
}
