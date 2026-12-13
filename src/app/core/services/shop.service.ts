import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Service()
export class ShopService {
    
    private readonly httpClient = inject(HttpClient);

    getAllProducts(pageNumber:number): Observable<any> {
        return this.httpClient.get( environment.baseUrl + `/products?page=${pageNumber}` );
    };

    getSingleProduct(productId: string): Observable<any> {
        return this.httpClient.get( environment.baseUrl + `/products/${productId}`);
    };

    getProductsBySubCategory( subCategoryId:string , pageNumber=1 ): Observable<any> {
        return this.httpClient.get( `${environment.baseUrl}/products?subcategory=${subCategoryId}&page=${pageNumber}`);
    };

    getProductsByCategory( categoryId:string ): Observable<any> {
        return this.httpClient.get( `${environment.baseUrl}/products?category=${categoryId}`  );
    };

}