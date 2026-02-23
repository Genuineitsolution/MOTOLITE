import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WarrantyForVendor } from './warranty-for-vendor';

describe('WarrantyForVendor', () => {
  let component: WarrantyForVendor;
  let fixture: ComponentFixture<WarrantyForVendor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WarrantyForVendor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WarrantyForVendor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
