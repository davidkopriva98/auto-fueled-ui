import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllTyresComponent } from './all-tyres.component';

describe('AllTyresComponent', () => {
  let component: AllTyresComponent;
  let fixture: ComponentFixture<AllTyresComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AllTyresComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllTyresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
