import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  AfterViewInit,
  ElementRef,
  ViewChild,
  NgZone,
  OnDestroy,
  Inject,
  PLATFORM_ID,
} from '@angular/core';

@Component({
  selector: 'app-highlight-carousel',
  templateUrl: './highlight-carousel.component.html',
  styleUrls: ['./highlight-carousel.component.css'],
})
export class HighlightCarouselComponent implements AfterViewInit, OnDestroy {
  currentSlide = 0;
  @ViewChild('carousel') private carousel!: ElementRef<HTMLElement>;
  readonly requested = new Set([0]);
  private observer?: IntersectionObserver;
  private visible = false;
  private motion?: MediaQueryList;
  private warmup?: number;
  private rotation?: number;

  constructor(@Inject(PLATFORM_ID) private platformId: Object, private zone: NgZone) {}

  slides = [
    {
      image: '/slide1.webp',
      title: 'Quality Medicines. Trusted Healthcare.',
      description:
        'Rapid Pharmaceuticals offers quality pharmaceutical formulations sourced from WHO-GMP and ISO-certified manufacturing partners.',
    },
    {
      image: '/slide2.webp',
      title: 'Pan-India Pharmaceutical Distribution',
      description:
        'Serving pharmaceutical distributors, wholesalers, pharmacies, and healthcare professionals across India.',
    },
    {
      image: '/slide3.webp',
      title: 'Accessible, Ethical Healthcare',
      description:
        'Competitive pricing, quality pharmaceutical products, and transparent business practices for our healthcare partners.',
    },
    {
      image: '/slide4.webp',
      title: 'PCD Pharma Franchise in India',
      description:
        'Grow your pharmaceutical business with exclusive territorial monopoly rights, promotional support, and competitive wholesale pricing.',
    },
  ];

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.zone.runOutsideAngular(() => {
      this.motion = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.motion.addEventListener('change', this.schedule);
      document.addEventListener('visibilitychange', this.schedule);
      this.observer = new IntersectionObserver(([entry]) => {
        this.visible = entry.isIntersecting;
        this.schedule();
      });
      this.observer.observe(this.carousel.nativeElement);
    });
  }

  private stop(): void {
    window.clearTimeout(this.warmup);
    window.clearTimeout(this.rotation);
  }

  private schedule = (): void => {
    this.stop();
    if (!this.visible || document.hidden || this.motion?.matches) return;

    // Give the first paint priority, then prepare only the next slide.
    const next = (this.currentSlide + 1) % this.slides.length;
    this.zone.runOutsideAngular(() => {
      if (!this.requested.has(next)) {
        this.warmup = window.setTimeout(() => this.zone.run(() => this.requested.add(next)), 3000);
      }
      this.rotation = window.setTimeout(() => this.zone.run(() => this.goToSlide(next)), 5000);
    });
  };

  goToSlide(index: number): void {
    this.requested.add(index);
    this.currentSlide = index;
    this.schedule();
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.visible = false;
    this.stop();
    this.observer?.disconnect();
    this.motion?.removeEventListener('change', this.schedule);
    document.removeEventListener('visibilitychange', this.schedule);
  }
}
