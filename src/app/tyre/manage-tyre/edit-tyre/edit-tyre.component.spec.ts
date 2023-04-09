import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditTyreComponent } from './edit-tyre.component';

describe('EditTyreComponent', () => {
  let component: EditTyreComponent;
  let fixture: ComponentFixture<EditTyreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditTyreComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditTyreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
