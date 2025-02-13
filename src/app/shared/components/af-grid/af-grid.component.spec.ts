import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AfGridComponent } from './af-grid.component';

describe('AfGridComponent', () => {
  let component: AfGridComponent;
  let fixture: ComponentFixture<AfGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AfGridComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AfGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
