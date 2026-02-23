import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerWarrantyStatus } from './customer-warranty-status';

describe('CustomerWarrantyStatus', () => {
  let component: CustomerWarrantyStatus;
  let fixture: ComponentFixture<CustomerWarrantyStatus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerWarrantyStatus]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomerWarrantyStatus);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
