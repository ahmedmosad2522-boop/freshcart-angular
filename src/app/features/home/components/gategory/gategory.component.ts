import { Component, inject, OnInit, signal } from '@angular/core';
import { SectionTitleComponent } from '../../../../shared/ui/section-title/section-title.component';
import { RouterLink } from '@angular/router';
import { CategoryService } from '../../../../core/services/category.service';
import { Category } from '../../../../core/models/category.interface';


@Component({
  imports: [SectionTitleComponent, RouterLink],
  selector: 'app-gategory',
  styleUrl: './gategory.component.css',
  templateUrl: './gategory.component.html',
})
export class GategoryComponent implements OnInit{

  private readonly categoryService = inject(CategoryService);

  gategoryData = signal<Category[]>([]);

  ngOnInit(): void {
    this.gatGategory();
  }

  gatGategory():void {
    this.categoryService.GetAllCategories().subscribe({
      next:(res)=> {
        console.log(res);

        this.gategoryData.set(res.data);
      },
      error:(err)=> {
        console.log(err);
      }
    });
  };

}
