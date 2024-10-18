import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateSavedRouteComponent } from './create-saved-route.component';

describe('CreateSavedRouteComponent', () => {
  let component: CreateSavedRouteComponent;
  let fixture: ComponentFixture<CreateSavedRouteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateSavedRouteComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CreateSavedRouteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
