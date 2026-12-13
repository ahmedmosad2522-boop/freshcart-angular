import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CategoryService } from '../../../../core/services/category.service';
import { Category } from '../../../../core/models/category.interface';


@Component({
  imports: [RouterLink],
  selector: 'app-categories-details',
  styleUrl: './categories-details.component.css',
  templateUrl: './categories-details.component.html',
})
export class CategoriesDetailsComponent implements OnInit {

  private readonly categoryService = inject(CategoryService);

  categoryDetails = signal<Category[]>([]);


  ngOnInit(): void {
    this.getCategories();
  }

  getCategories(): void {
    this.categoryService.GetAllCategories().subscribe({
      next:(res)=> {
        console.log(res);
        this.categoryDetails.set(res.data);
      }
    });
  };

}
