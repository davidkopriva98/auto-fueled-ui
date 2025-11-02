import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TyresViewComponent } from './tyres-view.component';

xdescribe('TyresViewComponent', () => {
  let component: TyresViewComponent;
  let fixture: ComponentFixture<TyresViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TyresViewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TyresViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
