import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageTyreComponent } from './manage-tyre.component';

describe('ManageTyreComponent', () => {
  let component: ManageTyreComponent;
  let fixture: ComponentFixture<ManageTyreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManageTyreComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageTyreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
