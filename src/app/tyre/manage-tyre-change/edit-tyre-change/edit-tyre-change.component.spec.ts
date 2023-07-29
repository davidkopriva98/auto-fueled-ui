import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditTyreChangeComponent } from './edit-tyre-change.component';

describe('EditTyreChangeComponent', () => {
  let component: EditTyreChangeComponent;
  let fixture: ComponentFixture<EditTyreChangeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [EditTyreChangeComponent]
})
    .compileComponents();

    fixture = TestBed.createComponent(EditTyreChangeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
