import { Component, inject, input, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CartService } from '../../../cart/pages/cart/services/cart.service';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-checkout',
  styleUrl: './checkout.component.css',
  templateUrl: './checkout.component.html',
})
export class CheckoutComponent implements OnInit{

  private readonly formBuilder = inject(FormBuilder);
  private readonly cartService = inject(CartService);
  private readonly router = inject(Router);

  id = input<string>();

    flag = signal('cash');

  ngOnInit(): void {
    console.log(this.id());
  }

  checkoutForm = this.formBuilder.group({
    shippingAddress : this.formBuilder.group({
      details: ['', Validators.required],
      phone: ['', Validators.required],
      city: ['', Validators.required]
    })
  });

  submitForm(): void {
    // console.log(this.checkoutForm.value);


    if (this.flag() === 'cash') {
      // console.log(this.flag());

      this.cartService.CreateCashOrder(this.id()!, this.checkoutForm.value).subscribe({
        next:(res) => {
          console.log(res);
          if (res.status === 'success') {
            this.router.navigate(['/allorders']);
          }
        }
      })
      
    }
    else {
      // console.log(this.flag());
      this.cartService.checkoutSession(this.id()!, this.checkoutForm.value).subscribe({
        next:(res) => {
          console.log(res);

          // open navigate path 
          window.open(res.session.url, '_self');
        }
      })
    }

  }

}
