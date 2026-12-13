import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NewsletterBannerComponent } from './newsletter-banner.component';

describe('NewsletterBannerComponent', () => {
  let component: NewsletterBannerComponent;
  let fixture: ComponentFixture<NewsletterBannerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewsletterBannerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NewsletterBannerComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
