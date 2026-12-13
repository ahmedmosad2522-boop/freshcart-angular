import { CartService } from './../../../cart/pages/cart/services/cart.service';
import { WishlistService } from './../../../../core/services/wishlist.service';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductShop } from '../../../../core/models/product-shop.interface';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [RouterLink, CurrencyPipe],
  selector: 'app-wishlist',
  styleUrl: './wishlist.component.css',
  templateUrl: './wishlist.component.html',
})
export class WishlistComponent implements OnInit{

  private readonly wishlistService = inject(WishlistService);
  private readonly cartService = inject(CartService);

  wishlistProducts = signal<ProductShop[]>([] as ProductShop[]);


  ngOnInit(): void {
    this.getWishlistData();
  }

  getWishlistData(): void {
    this.wishlistService.getLoggedUserWishlist().subscribe({
      next:(res) => {
        console.log(res);
        if (res.status === 'success') {

          this.wishlistProducts.set(res.data);

          this.wishlistService.countWishlist.set(res.count);

          this.wishlistService.wishlistRed.set(res.data.map((item:any) => item.id));

        }
      },
      error:(err)=> {
        console.log(err);
      }
    });
  };

  deleteWishlist(id: string): void {
    this.wishlistService.removeProductFromWishlist(id).subscribe({
      next:(res) => {
        console.log(res);
        if (res.status === 'success') {
          this.wishlistProducts.update( (items) => items.filter( (item)=>item.id !== id ) );
          this.wishlistService.countWishlist.set(res.data.length);
        };
      },
    });
  };

  addToCart(id: string): void {
    this.cartService.addProduct(id);
    this.deleteWishlist(id);
  }

}
