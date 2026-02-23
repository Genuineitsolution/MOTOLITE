import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WarrantyForUser } from './warranty-for-user';

describe('WarrantyForUser', () => {
  let component: WarrantyForUser;
  let fixture: ComponentFixture<WarrantyForUser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WarrantyForUser]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WarrantyForUser);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
