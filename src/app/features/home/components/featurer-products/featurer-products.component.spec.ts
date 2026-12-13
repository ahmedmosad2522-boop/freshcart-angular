import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeaturerProductsComponent } from './featurer-products.component';

describe('FeaturerProductsComponent', () => {
  let component: FeaturerProductsComponent;
  let fixture: ComponentFixture<FeaturerProductsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeaturerProductsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FeaturerProductsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
