import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectStopToEditComponent } from './select-stop-to-edit.component';

describe('SelectStopToEditComponent', () => {
  let component: SelectStopToEditComponent;
  let fixture: ComponentFixture<SelectStopToEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SelectStopToEditComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectStopToEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
