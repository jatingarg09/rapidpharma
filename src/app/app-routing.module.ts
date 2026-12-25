import { NgModule } from '@angular/core';
import {
  ExtraOptions,
  RouterModule,
  Routes,
  Route,
  UrlMatchResult,
  UrlSegment,
} from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { legacyDistrictStates, validLocationSlugs } from './data/state-districts';
import {
  CATEGORY_SLUG_MAP,
  THERAPEUTIC_SLUG_MAP,
} from './data/product-category.config';
import { blogSummaries } from './data/blog-summaries';
import { LegalComponent } from './components/legal/legal.component';

export function pcdFranchiseMatcher(url: UrlSegment[]): UrlMatchResult | null {
  const prefix = 'pcd-pharma-franchise-in-';

  if (url.length !== 1 || !url[0].path.startsWith(prefix)) {
    return null;
  }

  const slug = url[0].path.slice(prefix.length);

  if (!validLocationSlugs.has(slug)) {
    return null;
  }

  return {
    consumed: url,
    posParams: {
      slug: new UrlSegment(slug, {}),
    },
  };
}

export function categoryMatcher(url: UrlSegment[]): UrlMatchResult | null {
  if (url.length !== 2 || url[0].path !== 'category') {
    return null;
  }

  const slug = url[1].path;

  if (!Object.prototype.hasOwnProperty.call(CATEGORY_SLUG_MAP, slug)) {
    return null;
  }

  return {
    consumed: url,
    posParams: {
      categorySlug: url[1],
    },
  };
}

export function therapeuticMatcher(url: UrlSegment[]): UrlMatchResult | null {
  if (url.length !== 2 || url[0].path !== 'type') {
    return null;
  }

  const slug = url[1].path;

  if (!Object.prototype.hasOwnProperty.call(THERAPEUTIC_SLUG_MAP, slug)) {
    return null;
  }

  return {
    consumed: url,
    posParams: {
      typeSlug: url[1],
    },
  };
}

const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Rapid Pharmaceuticals | PCD Pharma Franchise in India',
  },
  {
    path: 'about',
    component: AboutComponent,
    title: 'About Rapid Pharmaceuticals | Pharma Distributor Since 1997',
  },
  {
    path: 'products',
    loadComponent: () => import('./components/products/products.component').then(m => m.ProductsComponent),
    title: 'Pharmaceutical Products & PCD Range | Rapid Pharmaceuticals',
  },
  {
    path: 'contact',
    component: ContactComponent,
    title: 'Contact Rapid Pharmaceuticals',
  },
  {
    path: 'privacy-policy',
    component: LegalComponent,
    title: 'Privacy Policy | Rapid Pharmaceuticals',
    data: { page: 'privacy' },
  },
  {
    path: 'terms-and-conditions',
    component: LegalComponent,
    title: 'Terms & Conditions | Rapid Pharmaceuticals',
    data: { page: 'terms' },
  },
  {
    path: 'products/:slug',
    pathMatch: 'full',
    canMatch: [async (_: Route, segments: UrlSegment[]) => {
      const { products } = await import('./data/products');
      return products.some(product => product.slug === segments[1].path);
    }],
    loadComponent: () => import('./components/product-detail/product-detail.component').then(m => m.ProductDetailComponent),
  },
  {
    path: 'blogs',
    loadComponent: () => import('./components/blog-list/blog-list.component').then(m => m.BlogListComponent),
    title: 'Pharma & PCD Franchise Blog | Rapid Pharmaceuticals',
  },
  {
    path: 'blogs/:slug',
    pathMatch: 'full',
    canMatch: [(_: Route, segments: UrlSegment[]) => blogSummaries.some(post => post.slug === segments[1].path)],
    loadComponent: () => import('./components/blog-detail/blog-detail.component').then(m => m.BlogDetailComponent),
  },
  {
    path: 'pcd-pharma-franchise',
    loadComponent: () => import('./components/pcd-franchise/pcd-franchise.component').then(m => m.PcdFranchiseComponent),
    title: 'PCD Pharma Franchise in India: Costs, Documents & District Rights',
  },
  {
    path: 'franchise',
    redirectTo: 'pcd-pharma-franchise',
    pathMatch: 'full',
  },
  ...Array.from(legacyDistrictStates, ([district, state]) => ({
    path: 'pcd-pharma-franchise-in-' + district,
    redirectTo: 'pcd-pharma-franchise-in-' + district + '-' + state,
    pathMatch: 'full' as const,
  })),
  { matcher: pcdFranchiseMatcher, loadComponent: () => import('./components/pcd-franchise/pcd-franchise.component').then(m => m.PcdFranchiseComponent) },
  {
    matcher: categoryMatcher,
    loadComponent: () => import('./components/products/products.component').then(m => m.ProductsComponent),
  },
  {
    matcher: therapeuticMatcher,
    loadComponent: () => import('./components/products/products.component').then(m => m.ProductsComponent),
  },
  {
    path: '**',
    component: NotFoundComponent,
    title: 'Page Not Found | Rapid Pharmaceuticals',
  },
];

const routerOptions: ExtraOptions = {
  scrollPositionRestoration: 'enabled', // <--- enables scroll to top
  anchorScrolling: 'enabled', // <--- allows scrolling to #anchors
  scrollOffset: [0, 0], // <--- optional offset
};

@NgModule({
  imports: [RouterModule.forRoot(routes, routerOptions)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
