import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ColourSeverityDialogComponent } from './colour-severity-dialog.component';

describe('ColourSeverityDialogComponent', () => {
  let component: ColourSeverityDialogComponent;
  let fixture: ComponentFixture<ColourSeverityDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ColourSeverityDialogComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ColourSeverityDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
