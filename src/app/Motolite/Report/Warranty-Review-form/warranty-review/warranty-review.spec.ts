import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WarrantyReview } from './warranty-review';

describe('WarrantyReview', () => {
  let component: WarrantyReview;
  let fixture: ComponentFixture<WarrantyReview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WarrantyReview]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WarrantyReview);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
