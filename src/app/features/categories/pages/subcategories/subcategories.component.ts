import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  imports: [RouterLink],
  selector: 'app-subcategories',
  styleUrl: './subcategories.component.css',
  templateUrl: './subcategories.component.html',
})
export class SubcategoriesComponent {

  // private readonly cartService = inject(CartService);

  // product = input.required<ProductShop>()

  // addProduct(id:string): void {
  //   this.cartService.addProduct(id);
  // };

  private readonly location = inject(Location);

  goBack(): void {
    this.location.back();
  }

}
