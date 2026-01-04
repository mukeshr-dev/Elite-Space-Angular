import { Routes } from '@angular/router';
import { PortfolioGalleryComponent } from './components/portfolio-gallery/portfolio-gallery.component';
import { HomeComponent } from './components/home/home.component';
import { ServiceDetailComponent } from './components/service-detail/service-detail.component';
import { PrivacyPolicyComponent } from './components/privacy-policy/privacy-policy.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
  { path: 'section/:name', component: HomeComponent },
  { path: 'service/:type', component: ServiceDetailComponent },
  { path: 'privacy-policy', component: PrivacyPolicyComponent },
  { path: 'portfolio/:type', component: PortfolioGalleryComponent }
];
