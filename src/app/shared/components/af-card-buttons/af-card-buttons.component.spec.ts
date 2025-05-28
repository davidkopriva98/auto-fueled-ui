import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AfCardButtonsComponent } from './af-card-buttons.component';

describe('AfCardButtonsComponent', () => {
  let component: AfCardButtonsComponent;
  let fixture: ComponentFixture<AfCardButtonsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AfCardButtonsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AfCardButtonsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
