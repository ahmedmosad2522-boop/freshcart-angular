import { Component } from '@angular/core';
import { SliderComponent } from '../../components/slider/slider.component';
import { FeaturerProductsComponent } from '../../components/featurer-products/featurer-products.component';
import { GategoryComponent } from '../../components/gategory/gategory.component';
import { NewsletterBannerComponent } from '../../../../shared/ui/newsletter-banner/newsletter-banner.component';

@Component({
  imports: [SliderComponent, FeaturerProductsComponent, GategoryComponent, NewsletterBannerComponent],
  selector: 'app-home',
  styleUrl: './home.component.css',
  templateUrl: './home.component.html',
})
export class HomeComponent {}
