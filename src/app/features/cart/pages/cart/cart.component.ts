import { Component, inject, OnInit, signal } from '@angular/core';
import { CartService } from './services/cart.service';
import { Cart } from '../../models/cart.interface';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-cart',
  styleUrl: './cart.component.css',
  templateUrl: './cart.component.html',
})
export class CartComponent implements OnInit {

  private readonly cartService = inject(CartService);

  cartDetails = signal<Cart>({} as Cart);

  ngOnInit(): void {
    this.getCartData();
  }

  getCartData(): void {
    this.cartService.GetLoggedUserCart().subscribe({
      next:(res) => {
        // console.log(res);
        console.log(res.data);

        this.cartDetails.set(res.data);

        this.cartService.countCard.set(res.numOfCartItems);
      },
    });
  };

  deleteItem(id:string): void {
    this.cartService.RemoveSpecificCartItem(id).subscribe ({
      next:(res)=> {
        // console.log(res);

        this.cartService.countCard.set(res.numOfCartItems);

        this.cartDetails.set(res.data);
      },
    });
  };

  updateProduct(id:string , count: number): void {

    this.cartService.UpdateCartProduct(id , count).subscribe( {
      next:(res)=> {
        // console.log(res);
        this.cartDetails.set(res.data);
      },
    } );

  };

  clearCart(): void {
    this.cartService.ClearUserCart().subscribe( {
      next:(res) => {
        // console.log(res);
        
        this.cartService.countCard.set(0);

        this.cartDetails.set({} as Cart)
      },
    } );
  };

}
