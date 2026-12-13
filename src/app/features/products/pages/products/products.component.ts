import { Component, inject, OnInit, signal } from '@angular/core';
import { ShopService } from '../../../../core/services/shop.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductShop } from '../../../../core/models/product-shop.interface';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../../../cart/pages/cart/services/cart.service';


@Component({
  imports: [RouterLink, CurrencyPipe],
  selector: 'app-products',
  styleUrl: './products.component.css',
  templateUrl: './products.component.html',
})
export class ProductsComponent implements OnInit{

  private readonly shopService = inject(ShopService);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly cartService = inject(CartService);


  subCategoryId = signal<string | null>(null);
  products = signal<ProductShop[]>([]);
  currentPage = signal<number>(1);
  subCategoryName = signal<string>('');
  categoryId = signal<string | null>(null);

  ngOnInit(): void {
    this.getSubCategoryId();
  };

  getSubCategoryId(): void {
    this.activatedRoute.queryParamMap.subscribe( (params)=>{
      const Id = params.get('subcategory');
      this.subCategoryId.set(Id);

      const catId = params.get('category');
      this.categoryId.set(catId);

      if (!Id) {
        this.subCategoryName.set('');
      }

      this.currentPage.set(1);
      if (Id) {
        this.getProducts(Id, 1);
      }
      else if (catId) {
        this.getCategoryProducts(catId);
      }
      else {
        this.getProducts(null, 1);
        this.subCategoryName.set('');
      }
    } );
  };

  getProducts(subId: string | null , page: number): void {

    this.currentPage.set(page);

    if (subId) {
      this.shopService.getProductsBySubCategory(subId ,page).subscribe({
        next:(res)=>{
          console.log(res.data);
          this.products.set(res.data);

          const matchedSub = res.data?.[0]?.subcategory?.find((item:any)=> item._id === subId);
          this.subCategoryName.set(matchedSub?.name ?? '');
        },
      });
    }
    else{
      this.shopService.getAllProducts(page).subscribe({
        next:(res)=> {
          this.products.set(res.data);
        },
      });
    };

  };

  getCategoryProducts(catId: string): void {
    this.shopService.getProductsByCategory(catId).subscribe ({
      next:(res)=> {
        this.products.set(res.data);
        this.subCategoryName.set(res.data?.[0]?.category?.name ?? '')
      },
      error:(err) => {
        console.log(err);
      }
    });
  }

  clearSubCatgory():void {
    this.router.navigate(['/products']);
  }

  getDiscountPercent(product: ProductShop): number {

    if (!product.priceAfterDiscount || product.priceAfterDiscount >= product.price) {
      return 0
    }

    const discount = ( (product.price - product.priceAfterDiscount)/ product.price ) * 100;
    return Math.round(discount);

  };

  addProduct( id:string ): void {
    this.cartService.addProduct(id);
  }

}
