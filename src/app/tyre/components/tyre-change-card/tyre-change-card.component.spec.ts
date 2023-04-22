import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TyreChangeCardComponent } from './tyre-change-card.component';

describe('TyreChangeCardComponent', () => {
  let component: TyreChangeCardComponent;
  let fixture: ComponentFixture<TyreChangeCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TyreChangeCardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TyreChangeCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
