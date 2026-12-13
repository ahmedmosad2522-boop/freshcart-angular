import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { error } from 'console';
import { ToastrService } from 'ngx-toastr';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  const   toastr = inject(ToastrService);


  return next(req).pipe(catchError( (err: HttpErrorResponse) => {

    toastr.error(err.error.message || 'An error occurred');

    return throwError( () => err)

  }));
};
