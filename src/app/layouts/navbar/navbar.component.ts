import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { initFlowbite } from 'flowbite';
import { FlowbiteService } from '../../core/services/flowbite.service';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../features/auth/services/auth.service';
import { CartService } from '../../features/cart/pages/cart/services/cart.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { CategoryService } from '../../core/services/category.service';
import { Category } from '../../core/models/category.interface';
import { LanguageServiceService } from '../../core/services/language-service.service';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.component.css',
  templateUrl: './navbar.component.html',
})
export class NavbarComponent implements OnInit{

  private readonly authService = inject(AuthService);
  private readonly cartService = inject(CartService);
  private readonly wishlistService = inject(WishlistService);
  private readonly categoryService = inject(CategoryService);
  protected readonly langService = inject(LanguageServiceService);

  categories = signal<Category[]>([]);

  isLogged = computed( ()=> this.authService.isLogged() );

  count = computed ( ()=> this.cartService.countCard() );

    constructor(private flowbiteService: FlowbiteService) {}

    ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });

    this.getCartData();
    this.getWishlistData();

    this.loadNavbarCategories();

  }
  

  singOut(): void {
    this.authService.singOut();
  }

  getCartData () :void {
    if (this.authService.isLogged()) {
      this.cartService.GetLoggedUserCart().subscribe ({ 
      next:(res) => {
        this.cartService.countCard.set(res.numOfCartItems);
      }
    })
    }
    else {
      this.cartService.countCard.set(0);
    }
  };

  getWishlistData(): void {

    if (this.authService.isLogged()) {
      this.wishlistService.getLoggedUserWishlist().subscribe({
        next:(res)=> {
          
          if (res.status === 'success') {
            this.wishlistService.countWishlist.set(res.count);
            this.wishlistService.wishlistRed.set(res.data.map(
              (item:any) => item.id
            ));
          }

        }
      });
    };

  };

  loadNavbarCategories(): void {
    this.categoryService.GetAllCategories().subscribe ( {
      next:(res)=> {
        if (res.data) {
          this.categories.set(res.data);
        }
      },
      error:(err)=> {
        console.log(err);
      }
    })
  }
  

}
