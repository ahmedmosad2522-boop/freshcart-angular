import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Service()
export class WishlistService {

    private readonly httpClient  = inject(HttpClient);
    private readonly toastrService = inject(ToastrService);
    private readonly router = inject(Router);


    countWishlist = signal(0);
    wishlistRed = signal<string[]>([]);

    addProductToWishlist(productId: string): Observable<any> {

        return this.httpClient.post( environment.baseUrl + `/wishlist`, {
            productId: productId
        });

    };

    removeProductFromWishlist(productId: string): Observable<any> {
        return this.httpClient.delete( environment.baseUrl + `/wishlist/${productId}` );
    };



    getLoggedUserWishlist(): Observable<any> {
        return this.httpClient.get( environment.baseUrl + `/wishlist` );
    };

    addWishlist(id:string): void {
        if (localStorage.getItem ('token') ) {
            this.addProductToWishlist(id).subscribe( {
                next:(res)=> {
                    console.log(res);
                    if (res.status === 'success') {
                        this.countWishlist.set(res.data.length);
                        this.toastrService.success(res.message, 'FreshCart', {
                            closeButton: true,
                            progressBar: true
                        });
                        this.wishlistRed.set(res.data);
                    }
                },
                error:(err)=> {
                    console.error(err);
                }
            });  
        }
        else {
                this.router.navigate( ['/login'] );
            }
    };

};
