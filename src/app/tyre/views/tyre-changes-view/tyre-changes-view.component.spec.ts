import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TyreChangesViewComponent } from './tyre-changes-view.component';

xdescribe('TyreChangesViewComponent', () => {
  let component: TyreChangesViewComponent;
  let fixture: ComponentFixture<TyreChangesViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TyreChangesViewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TyreChangesViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
