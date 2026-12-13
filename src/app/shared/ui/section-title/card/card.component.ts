import { Component, computed, inject, input } from '@angular/core';
import { ProductShop } from '../../../../core/models/product-shop.interface';
import { CurrencyPipe, NgClass } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../../../features/cart/pages/cart/services/cart.service';
import { WishlistService } from '../../../../core/services/wishlist.service';


@Component({
  imports: [CurrencyPipe, RouterLink, NgClass],
  selector: 'app-card',
  styleUrl: './card.component.css',
  templateUrl: './card.component.html',
})
export class CardComponent {

  product = input.required<ProductShop>();

  private readonly cartService = inject(CartService);
  private readonly wishlistService = inject(WishlistService);


  // addProduct(id:string): void {
  //   if (localStorage.getItem ('token') ) {
  //     this.cartService.addProductToCart(id).subscribe({
      
  //     next:(res)=>{
  //       console.log(res);
  //       if (res.status === 'success') {
  //         /// show message

  //         this.cartService.countCard.set(res.numOfCartItems);

  //         this.toastrService.success(res.message, 'FreshCart', {
  //           closeButton: true, 
  //           progressBar: true
  //         })
  //       }
  //     },
  //     error:(err)=> {
  //       console.log( err);
  //     }
  //   });
  //   }
  //   else{
  //     this.router.navigate(['/login'])
  //   }
  // };

  addProduct( id:string ): void {
    this.cartService.addProduct(id);
  };

  addWishlist(id:string): void {
    this.wishlistService.addWishlist(id);
  }

  discountPercent = computed( ()=>{
    const discount = this.product();
    if (!discount.priceAfterDiscount || discount.priceAfterDiscount >= discount.price) {
      return 0 ;
    };
    return Math.round( ( (discount.price - discount.priceAfterDiscount) / discount.price) * 100)
  } )

  isWishlist = computed( ()=> 
    this.wishlistService.wishlistRed().includes(this.product().id)
  );

}
