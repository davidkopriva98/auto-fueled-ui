import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddTyreChangeComponent } from './add-tyre-change.component';

describe('AddTyreChangeComponent', () => {
  let component: AddTyreChangeComponent;
  let fixture: ComponentFixture<AddTyreChangeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddTyreChangeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddTyreChangeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
