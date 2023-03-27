import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditKilometresComponent } from './edit-kilometres.component';

describe('EditKilometresComponent', () => {
  let component: EditKilometresComponent;
  let fixture: ComponentFixture<EditKilometresComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditKilometresComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditKilometresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
