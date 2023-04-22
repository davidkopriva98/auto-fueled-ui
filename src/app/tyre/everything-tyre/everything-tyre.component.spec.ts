import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EverythingTyreComponent } from './everything-tyre.component';

describe('EverythingTyreComponent', () => {
  let component: EverythingTyreComponent;
  let fixture: ComponentFixture<EverythingTyreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EverythingTyreComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EverythingTyreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
