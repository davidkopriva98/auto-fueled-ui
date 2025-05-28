import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AfTitleComponent } from './af-title.component';

describe('AfTitleComponent', () => {
  let component: AfTitleComponent;
  let fixture: ComponentFixture<AfTitleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AfTitleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AfTitleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
