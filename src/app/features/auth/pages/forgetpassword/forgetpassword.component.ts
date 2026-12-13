import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';


@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-forgetpassword',
  styleUrl: './forgetpassword.component.css',
  templateUrl: './forgetpassword.component.html',
})
export class ForgetpasswordComponent {

  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  step = signal(1);

  email = new FormControl('', [Validators.required,Validators.email] );

  code = new FormControl('', [Validators.required]);

  newPassword = new FormControl('', [Validators.required]);
  

  submitEmail(e: Event): void {
    e.preventDefault();

    if (this.email.valid) {
      
      const data = {
        email : this.email.value
      };

      this.authService.forgetPassword(data).subscribe({
        next:(res)=> {
          if (res.statusMsg === 'success') {
            console.log(res);
            this.step.set(2);
          }
        },
        error:(err)=>{
          console.log(err);
          
        }
      });

    }
  };
// submitEmail(e: Event): void {
//     e.preventDefault();
//     console.log('1. Button clicked successfully');

//     const data = {
//         email: this.email.value
//     };

//     console.log('2. Sending data to API:', data);

//     this.authService.forgetPassword(data).subscribe({
//         next: (res) => {
//             console.log('3. API Response received:', res);
//             // 
//             this.step.set(2);
//         },
//         error: (err) => {
//             console.log('4. API Error occurred:', err);
//         }
//     });
// }

  resendCode(): void {

    const data = {
      email : this.email.value
    }

    this.authService.forgetPassword(data).subscribe({
      next:(res)=> {
        console.log('Code resent successfully:', res);
      },
      error:(err)=> {
        console.log('Error resending code:', err);
      }
    });

  };



  submitCode(e: Event): void {
    e.preventDefault();

    if (this.code.valid) {
      
      const data =  {
        resetCode : this.code.value
      }

      this.authService.verifyResetCode(data).subscribe({
        next:(res)=> {
          // console.log('Response from verify code:', res);
          if (res.status === 'Success' || res.status === 'success') {
            console.log(res);
            this.step.set(3);
          }
        },
      })

    }
  };

  submitnewPassword(e: Event): void {
    e.preventDefault();
    console.log('Data being sent:', {
      email: this.email.value,
      newPassword: this.newPassword.value
  });
    if (this.newPassword.valid) {
      
      const data = {

        email: this.email.value,
        newPassword: this.newPassword.value

      };

      this.authService.resetPassword(data).subscribe({
        next:(res)=> {

          // console.log('Full Server Response:', res);

            console.log(res);

            this.router.navigate(['/login']);
          
        },
        error: (err) => {
        console.log('Full Server Error:', err.error); 
    }
      })

    }
  }

}
