import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DipatchReport } from './dipatch-report';

describe('DipatchReport', () => {
  let component: DipatchReport;
  let fixture: ComponentFixture<DipatchReport>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DipatchReport]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DipatchReport);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
