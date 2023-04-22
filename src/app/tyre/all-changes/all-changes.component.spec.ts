import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllChangesComponent } from './all-changes.component';

describe('AllChangesComponent', () => {
  let component: AllChangesComponent;
  let fixture: ComponentFixture<AllChangesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AllChangesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllChangesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
