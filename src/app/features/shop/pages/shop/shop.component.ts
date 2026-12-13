import { Component, inject, OnInit, signal } from '@angular/core';
import { ShopService } from '../../../../core/services/shop.service';
import { ProductShop } from '../../../../core/models/product-shop.interface';
import { RouterLink } from '@angular/router';
import { CardComponent } from '../../../../shared/ui/section-title/card/card.component';

@Component({
  imports: [RouterLink, CardComponent],
  selector: 'app-shop',
  styleUrl: './shop.component.css',
  templateUrl: './shop.component.html',
})
export class ShopComponent implements OnInit{

  private readonly shopService = inject(ShopService);

  productData = signal<ProductShop[]>([]);


  ngOnInit(): void {
    this.loadShopProducts();
  }

    loadShopProducts(): void {

    this.shopService.getAllProducts(1).subscribe({

      next: (res) => {
        console.log(res);
        this.productData.set(res.data);
      },

      error: (err) => {
        console.error(err);
      }

    });

  };

}
