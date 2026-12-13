import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../../cart/pages/cart/services/cart.service';


@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.component.css',
  templateUrl: './login.component.html',
})
export class LoginComponent {

  private readonly fb  = inject(FormBuilder);
        private readonly authService = inject(AuthService);
        private readonly router = inject(Router);
        private readonly cartService = inject(CartService);

    loginForm = this.fb.group({

    

      email: ['',  [Validators.required , Validators.email] ],

      password: ['', [Validators.required, Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/) ] ],

    } );

    confirmPassword(group:AbstractControl)
      {

          const password = group.get('password')?.value;

          const rePassword = group.get('rePassword')?.value;

          if ( password !== rePassword ) {

              return {mismatch:true};

          }

          else {
            return null;
          }

      };

      submitForm(): void {

        if (this.loginForm.valid) {
          
          this.authService.signIn(this.loginForm.value).subscribe({
            next:(res)=> {

              if (res.message === 'success') {
                localStorage.setItem('token', res.token);
                localStorage.setItem('user', JSON.stringify(res.user));

                console.log(res);
                this.router.navigate(['/'])
                this.authService.isLogged.set(true);

                this.cartService.GetLoggedUserCart().subscribe({
                  next:(res) => {
                    this.cartService.countCard.set(res.numOfCartItems);
                  },
                });
              };

            },
          });

        }

        else {
          this.loginForm.markAllAsTouched();
        }

      } 


}
