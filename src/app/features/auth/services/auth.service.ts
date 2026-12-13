import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Router } from '@angular/router';
import { CartService } from '../../cart/pages/cart/services/cart.service';


@Service()
export class AuthService {

    private readonly httpClient = inject(HttpClient);
    private readonly router = inject(Router);
    private readonly cartService = inject(CartService);

    isLogged = signal(false);

    signUp(data:object): Observable<any> {
        return this.httpClient.post(environment.baseUrl + `/auth/signup`, data);
    };
    signIn(data:object): Observable<any> {
        return this.httpClient.post(environment.baseUrl + `/auth/signin`, data);
    };

    forgetPassword(data:object): Observable<any> {
        return this.httpClient.post(environment.baseUrl + `/auth/forgotPasswords`, data);
    };

    verifyResetCode(data:object):Observable<any> {
        return this.httpClient.post(environment.baseUrl + `/auth/verifyResetCode`, data);
    };

    resetPassword(data:object):Observable<any> {
        return this.httpClient.put(environment.baseUrl + `/auth/resetPassword`, data);
    };

    singOut(): void {
        localStorage.removeItem('token');
        this.isLogged.set(false);
        this.router.navigate(['/login']);
        
        this.cartService.countCard.set(0);
    }

}
