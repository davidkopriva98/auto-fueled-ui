import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageTyreChangeComponent } from './manage-tyre-change.component';

describe('ManageTyreChangeComponent', () => {
  let component: ManageTyreChangeComponent;
  let fixture: ComponentFixture<ManageTyreChangeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManageTyreChangeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageTyreChangeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
