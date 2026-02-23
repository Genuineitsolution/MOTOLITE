import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WarrantyClaimed } from './warranty-claimed';

describe('WarrantyClaimed', () => {
  let component: WarrantyClaimed;
  let fixture: ComponentFixture<WarrantyClaimed>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WarrantyClaimed]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WarrantyClaimed);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
