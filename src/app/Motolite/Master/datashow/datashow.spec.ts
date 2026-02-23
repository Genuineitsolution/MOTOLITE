import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Datashow } from './datashow';

describe('Datashow', () => {
  let component: Datashow;
  let fixture: ComponentFixture<Datashow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Datashow]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Datashow);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
