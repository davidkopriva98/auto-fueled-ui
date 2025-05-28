import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AfCardComponent } from './af-card.component';

describe('AfCardComponent', () => {
  let component: AfCardComponent;
  let fixture: ComponentFixture<AfCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AfCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AfCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
