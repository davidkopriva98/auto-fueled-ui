import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TyreNavigationViewComponent } from './tyre-navigation-view.component';

xdescribe('TyreNavigationComponent', () => {
  let component: TyreNavigationViewComponent;
  let fixture: ComponentFixture<TyreNavigationViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TyreNavigationViewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TyreNavigationViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
