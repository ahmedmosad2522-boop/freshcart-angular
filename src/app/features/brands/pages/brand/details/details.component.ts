import { Brand } from './../../../../../core/models/brand.interface';
import { Component, inject, OnInit, signal } from '@angular/core';
import { BrandsService } from '../../../../../core/services/brands.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductShop } from '../../../../../core/models/product-shop.interface';
import { CardComponent } from '../../../../../shared/ui/section-title/card/card.component';

@Component({
  imports: [CardComponent, RouterLink],
  selector: 'app-details',
  styleUrl: './details.component.css',
  templateUrl: './details.component.html',
})
export class DetailsComponent implements OnInit{

  private readonly brandsService = inject(BrandsService);

  private readonly activatedRoute = inject(ActivatedRoute);

  brandDetails = signal<Brand>({} as Brand);
  brandProducts = signal<ProductShop[]>([]);

  ngOnInit(): void {
    this.getBrandId();
  }


  getBrandId(): void {
    this.activatedRoute.paramMap.subscribe( (params)=> {
      params.get('id');
      this.getBrandDetails(params.get('id')!);
      this.getProductsByBrand(params.get('id')!);
    } );
  };

  getBrandDetails(brandId: string): void {

    this.brandsService.getspecificbrand(brandId).subscribe({
      next:(res) => {
        console.log(res);
        this.brandDetails.set(res.data);
      },
      error:(err) => {
        console.log(err);
      }
    });

  };

  getProductsByBrand(brandId: string): void {

    this.brandsService.getProductsByBrand(brandId).subscribe({
      next:(res)=> {
        console.log(res);
        this.brandProducts.set(res.data);
      },
      error:(err)=> {
        console.log(err);
      }
    });

  };

}
