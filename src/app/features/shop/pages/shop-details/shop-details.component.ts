import { Component, computed, inject, OnInit, signal, input } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ShopService } from '../../../../core/services/shop.service';
import { ProductShop } from '../../../../core/models/product-shop.interface';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../../../cart/pages/cart/services/cart.service';


@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-shop-details',
  styleUrl: './shop-details.component.css',
  templateUrl: './shop-details.component.html',
})
export class ShopDetailsComponent implements OnInit{

        private readonly activatedRoute = inject(ActivatedRoute);
        private readonly shopService = inject(ShopService);
        private readonly cartService = inject(CartService);
        
        product = signal<ProductShop>( {} as ProductShop );
        activeImage = signal<string>('');
        quantity = signal<number>(1);


        ngOnInit(): void {
          this.getId();
        }



        getId(): void {
          this.activatedRoute.paramMap.subscribe( (params) => {
            console.log(params.get('id'));

            this.getProductDetails(params.get('id')!);
          });
        };



        getProductDetails(id:string): void {
          this.shopService.getSingleProduct(id).subscribe({
                next: (res) => {
                  console.log(res.data);

                  this.product.set(res.data);
                  // this.activeImage.set(res.data.imageCover || res.data.images?.[0] ||'');
                  const fristImg = res.data.images?.[0] || res.data.imageCover || '';
                  this.activeImage.set(fristImg);
                },
          });
        };

        increaseQuantity(): void {
          this.quantity.update( (Q) => Q + 1 );
        };
        decreaseQuantity(): void {
          if (this.quantity() <= 1) {
            return
          };
          this.quantity.update( (Q) => Q - 1 );
        };

        totalPrice = computed( () => {
          return (this.product()?.price ?? 0) * this.quantity();
        } );

        onQuantityChange(event:Event): void {
          const input = event.target as HTMLInputElement;
          const value = Number(input.value);

          if (!value || value < 1) {
            this.quantity.set(1);
            input.value = '1';
            return
          };
          this.quantity.set(value);
        };

        addProduct(id:string):void {
          this.cartService.addProduct(id);
        }

}
