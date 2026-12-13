import { Component, inject, OnInit, signal } from '@angular/core';
import { SectionTitleComponent } from '../../../../shared/ui/section-title/section-title.component';
import { ShopService } from '../../../../core/services/shop.service';
import { ProductShop } from '../../../../core/models/product-shop.interface';
import { CardComponent } from '../../../../shared/ui/section-title/card/card.component';
import {NgxPaginationModule} from 'ngx-pagination';


@Component({
  imports: [SectionTitleComponent, CardComponent, NgxPaginationModule],
  selector: 'app-featurer-products',
  styleUrl: './featurer-products.component.css',
  templateUrl: './featurer-products.component.html',
})
export class FeaturerProductsComponent implements OnInit {

  private readonly shopService = inject(ShopService);

  productData  = signal<ProductShop[]>([]);
  pageSize = signal(0);
  p = signal(0);
  total = signal(0);

  ngOnInit(): void {
    this.getAllProductsData();
  }

  getAllProductsData(pageNumber:number = 1): void {

    this.shopService.getAllProducts(pageNumber).subscribe({

      next: (res) => {
        console.log(res);

        this.pageSize.set(res.metadata.limit);
        this.p.set(res.metadata.limit);
        this.total.set(res.results);

        this.productData.set(res.data);
      },

      error: (err) => {
        console.error(err);
      }

    });

  };

  pageChanged(e:number): void {
    this.getAllProductsData(e);
  }

}
