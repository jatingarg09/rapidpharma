import { isPlatformBrowser } from '@angular/common';
import { Component, ElementRef, Inject, OnInit, PLATFORM_ID, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import emailjs from 'emailjs-com';
import { Meta } from '@angular/platform-browser';
import { CanonicalService } from '../../services/canonicalService';

declare let gtag: Function;

@Component({
  selector: 'appcontact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
  styles: [`
    .error-banner {
      background: #fff1f2;
      border: 1px solid #be123c;
      border-radius: 8px;
      color: #881337;
      padding: 12px;
      margin-top: 16px;
      line-height: 1.5;
    }
    .form-row [aria-invalid="true"] { border-color: #be123c; }
    .submit-btn:disabled { opacity: .7; cursor: wait; }
  `],
})
export class ContactComponent implements OnInit {
  contactForm: FormGroup;
  @ViewChild('errorBanner') errorBanner?: ElementRef<HTMLElement>;
  submitted = false;
  sending = false;
  sendError = '';
  private readonly requestTimeoutMs = 15_000;
  showPopup = false; // Add popup flag

  constructor(
    private fb: FormBuilder,
    @Inject(PLATFORM_ID) private platformId: Object,
    private meta: Meta,
    private canonicalService: CanonicalService,
  ) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.pattern(/\S/)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
      message: ['', [Validators.required, Validators.pattern(/\S/)]],
      time: [''],
    });
  }

  ngOnInit(): void {
    const title = 'Contact Rapid Pharmaceuticals';

    const description =
      'Contact Rapid Pharmaceuticals in Dhuri, Punjab, for PCD Pharma Franchise enquiries, pharmaceutical wholesale pricing, product information and business support.';

    const url = 'https://www.rapidpharmaceuticals.in/contact';
    const image = 'https://www.rapidpharmaceuticals.in/rapidlogo.jpeg';

    this.meta.updateTag({
      name: 'description',
      content: description,
    });

    this.meta.updateTag({
      name: 'robots',
      content: 'index, follow, max-image-preview:large',
    });

    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: image });

    this.meta.updateTag({
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.meta.updateTag({ name: 'twitter:image', content: image });

    this.canonicalService.setCanonicalURL(url);
  }

  trackPhoneClick(): void {
    if (isPlatformBrowser(this.platformId) && typeof gtag === 'function') {
      gtag('event', 'phone_click', {
        event_category: 'engagement',
        event_label: 'Contact Page',
      });
    }
  }

  private revealError(): void {
    // Wait for the form and its validation messages to finish layout.
    requestAnimationFrame(() => {
      const banner = this.errorBanner?.nativeElement;
      if (!banner || banner.hidden) return;
      banner.focus({ preventScroll: true });
      banner.scrollIntoView({ block: 'center' });
    });
  }

  async onSubmit() {
    if (this.sending || !isPlatformBrowser(this.platformId)) return;
    this.submitted = true;
    this.sendError = '';
    this.showPopup = false;
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.revealError();
      return;
    }

    this.sending = true;
    const timeoutError = new Error('EmailJS request timed out');
    let timer: number | undefined;
    try {
      const request = emailjs.send(
        'service_btcpt2j',
        'template_ofwcgmv',
        { ...this.contactForm.value, time: new Date().toLocaleString() },
        'fu9yESWivu9LZ56rt',
      );
      const timeout = new Promise<never>((_, reject) => {
        timer = window.setTimeout(() => reject(timeoutError), this.requestTimeoutMs);
      });
      await Promise.race([request, timeout]);
    } catch (error) {
      // The SDK cannot cancel a pending send. Never retry automatically.
      const timedOut = error === timeoutError;
      const status = (error as { status?: number } | null)?.status;
      console.error('EmailJS submission failed', { timedOut, status });
      if (timedOut) {
        this.sendError = 'No confirmation after 15 seconds. Your request may still arrive. Retrying could send it twice.';
      } else if (status === 429) {
        this.sendError = 'Too many requests. Please wait a minute before retrying.';
      } else {
        this.sendError = 'We could not send your request. Your details are saved on this page. Please retry or contact us by phone.';
      }
      this.revealError();
      return;
    } finally {
      window.clearTimeout(timer);
      this.sending = false;
    }

    this.contactForm.reset();
    this.submitted = false;
    this.showPopup = true;
    setTimeout(() => this.showPopup = false, 3000);
    if (typeof gtag === 'function') {
      gtag('event', 'contact_form_submit', {
        event_category: 'engagement',
        event_label: 'Contact Page',
      });
    }
  }
}
