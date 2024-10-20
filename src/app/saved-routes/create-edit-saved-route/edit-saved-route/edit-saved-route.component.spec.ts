import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditSavedRouteComponent } from './edit-saved-route.component';

describe('EditSavedRouteComponent', () => {
  let component: EditSavedRouteComponent;
  let fixture: ComponentFixture<EditSavedRouteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditSavedRouteComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EditSavedRouteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
