import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeatureBarComponent } from './feature-bar.component';

describe('FeatureBarComponent', () => {
  let component: FeatureBarComponent;
  let fixture: ComponentFixture<FeatureBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeatureBarComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FeatureBarComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
