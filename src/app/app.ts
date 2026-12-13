import { register } from 'swiper/element/bundle';
import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgxSpinnerComponent } from 'ngx-spinner';
import { NavbarComponent } from './layouts/navbar/navbar.component';
import { FooterComponent } from './layouts/footer/footer.component';
import { AuthService } from './features/auth/services/auth.service';
import { isPlatformBrowser } from '@angular/common';
import { FeaturerProductsComponent } from './features/home/components/featurer-products/featurer-products.component';
import { FeatureBarComponent } from './shared/ui/feature-bar/feature-bar.component';

@Component({
  imports: [RouterOutlet, NgxSpinnerComponent, NavbarComponent, FooterComponent, FeaturerProductsComponent, FeatureBarComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit{
  protected readonly title = signal('ecommerce-app');

  private readonly authService = inject(AuthService);

  private readonly pLATFORM_ID = inject(PLATFORM_ID);

  ngOnInit(): void {

    if (isPlatformBrowser(this.pLATFORM_ID)) {
      if (localStorage.getItem('token') ) {
          this.authService.isLogged.set(true);
      };
    };
      register();
  };

}
