// import { CartService } from './cart.service';
import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../../environments/environment';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';


@Service()
export class CartService {

    private readonly httpClient = inject(HttpClient);
    private readonly toastrService = inject(ToastrService);
    private readonly router = inject(Router);
    

    countCard = signal(0);

    addProductToCart(productId : string): Observable<any> {
        return this.httpClient.post( environment.baseUrl + `/cart`, {
            productId : productId
        });
    };

    UpdateCartProduct(productId: string , count: number):Observable<any> {
        return this.httpClient.put( environment.baseUrl + `/cart/${productId}`, {
            count : count ,
        });
    };

    GetLoggedUserCart(): Observable<any> {
        return this.httpClient.get( environment.baseUrl + `/cart` )
    };

    RemoveSpecificCartItem(productId: string): Observable<any> {
        return this.httpClient.delete( environment.baseUrl + `/cart/${productId}` )
    };

    ClearUserCart(): Observable<any> {
        return this.httpClient.delete( environment.baseUrl + `/cart` )
    };

    CreateCashOrder( cartId:string ,  data:object): Observable<any> {
        return this.httpClient.post( environment.baseUrl + `/orders/${cartId}`, data );
    };

    checkoutSession( cartId:string ,  data:object): Observable<any> {
        return this.httpClient.post( environment.baseUrl + `/orders/checkout-session/${cartId}?url=http://localhost:4200`, data )
    };


    addProduct(id:string): void {
    if (localStorage.getItem ('token') ) {
    this.addProductToCart(id).subscribe({

    next:(res)=>{
        console.log(res);
        if (res.status === 'success') {
          /// show message

        this.countCard.set(res.numOfCartItems);

        this.toastrService.success(res.message, 'FreshCart', {
            closeButton: true, 
            progressBar: true
        })
        }
    },
    error:(err)=> {
        console.log( err);
    }
    });
    }
    else{
        this.router.navigate(['/login']);
    }
    };
}
