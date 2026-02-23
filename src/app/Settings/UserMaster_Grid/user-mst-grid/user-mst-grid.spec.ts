import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserMstGrid } from './user-mst-grid';

describe('UserMstGrid', () => {
  let component: UserMstGrid;
  let fixture: ComponentFixture<UserMstGrid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserMstGrid]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserMstGrid);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
