import { BrandsService } from './../../../../core/services/brands.service';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Brand } from '../../../../core/models/brand.interface';

@Component({
  imports: [RouterLink],
  selector: 'app-brands',
  styleUrl: './brands.component.css',
  templateUrl: './brands.component.html',
})
export class BrandsComponent implements OnInit{

  private readonly brandsService = inject(BrandsService);

  brandsData = signal<Brand[]>([]);

  ngOnInit(): void {
    this.getBrands();
  }

  getBrands():void {
    this.brandsService.getAllBrands().subscribe({
      next:(res)=>{
        console.log(res.data);
        this.brandsData.set(res.data);
      },
      error:(err)=>{
        console.log(err);
      }
    });
  };

}
