import { Component, inject, OnInit, signal } from '@angular/core';
import { OrdersService } from './orders.service';
import { Order } from '../../../../core/models/order.interface';
import { DatePipe,  CurrencyPipe } from '@angular/common';

@Component({
  imports: [DatePipe, CurrencyPipe],
  selector: 'app-orders',
  styleUrl: './orders.component.css',
  templateUrl: './orders.component.html',
})
export class OrdersComponent implements OnInit{

    private readonly ordersService = inject(OrdersService);
    userId : string = '';

    allOrders = signal<Order[]>([]);


    toggleDetails(order: any) {
      order.isExpanded = !order.isExpanded;
    }

    ngOnInit(): void {
      this.getOrders();
    }

    getOrders(): void {
  
    const token = localStorage.getItem('token');
    if (!token) {
      console.log('Token is missing');
    }
    const userData  = token?.split('.')[1];
    // console.log(userData);
    const tokenData = JSON.parse(atob(userData!));
    const userId = tokenData.id;
    console.log(userId);
    

      this.ordersService.getUserOrders(userId).subscribe({
        next:(res)=> {
          console.log(res);

          this.allOrders.set(res);
        }, 
        error:(err)=>{
          console.log(err);
        
        }
      })
    }









}
