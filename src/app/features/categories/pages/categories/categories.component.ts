import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CategoryService } from '../../../../core/services/category.service';
import { Category } from '../../../../core/models/category.interface';
import { ProductShop } from '../../../../core/models/product-shop.interface';
import { ShopService } from '../../../../core/services/shop.service';

@Component({
  imports: [RouterLink],
  selector: 'app-categories',
  styleUrl: './categories.component.css',
  templateUrl: './categories.component.html',
})
export class CategoriesComponent implements OnInit{

    private readonly activatedRoute = inject(ActivatedRoute);

    private readonly categoryService = inject(CategoryService);

    private readonly shopService = inject(ShopService);

    categoryDetails = signal<Category | null>(null);

    subcategories = signal<any[]>([]);

    

  // categoryId = signal('');

  ngOnInit(): void {

    this.getId();

    this.getSubCategories();

  }

  getId(): void {
    this.activatedRoute.paramMap.subscribe( (params)=> {
      const id =   params.get('id');
      console.log('route id:', id);
      if (id) {
        this.getAllCategory(id);
      }
      // this.getAllCategory();
    });
  };


  getSubCategories(): void {
    this.categoryService.getAllSubCategories().subscribe ({
      next:(res)=>{
        console.log(res.data);
        console.log(res.data);
        this.subcategories.set(res.data)     
      },
    })
  }



  getAllCategory(id:string): void {
    this.categoryService.getSpecificCategory(id).subscribe({
      next:(res)=> {
        // console.log(res.data);
        this.categoryDetails.set(res.data);
      },
    });
  };


}
