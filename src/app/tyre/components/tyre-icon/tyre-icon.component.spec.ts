import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TyreIconComponent } from './tyre-icon.component';

describe('TyreIconComponent', () => {
  let component: TyreIconComponent;
  let fixture: ComponentFixture<TyreIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TyreIconComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TyreIconComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
