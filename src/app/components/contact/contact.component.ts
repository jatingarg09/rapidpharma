import { isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import emailjs from 'emailjs-com';
import { Meta } from '@angular/platform-browser';
import { CanonicalService } from '../../services/canonicalService';

declare let gtag: Function;

@Component({
  selector: 'appcontact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
})
export class ContactComponent implements OnInit {
  contactForm: FormGroup;
  submitted = false;
  sending = false;
  sendFailed = false;
  showPopup = false; // Add popup flag

  constructor(
    private fb: FormBuilder,
    @Inject(PLATFORM_ID) private platformId: Object,
    private meta: Meta,
    private canonicalService: CanonicalService,
  ) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.pattern(/^[6-9]\d{9}$/)]],
      message: ['', Validators.required],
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

  async onSubmit() {
    if (this.sending || !isPlatformBrowser(this.platformId)) return;
    this.submitted = true;
    if (this.contactForm.invalid) return;

    this.sending = true;
    this.sendFailed = false;
    this.showPopup = false;
    try {
      await emailjs.send(
        'service_btcpt2j',
        'template_ofwcgmv',
        { ...this.contactForm.value, time: new Date().toLocaleString() },
        'fu9yESWivu9LZ56rt',
      );
    } catch {
      this.sendFailed = true;
      return;
    } finally {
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
