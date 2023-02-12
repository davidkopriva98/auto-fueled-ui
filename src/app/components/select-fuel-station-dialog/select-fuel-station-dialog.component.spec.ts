import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectFuelStationDialogComponent } from './select-fuel-station-dialog.component';

describe('SelectFuelStationDialogComponent', () => {
  let component: SelectFuelStationDialogComponent;
  let fixture: ComponentFixture<SelectFuelStationDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SelectFuelStationDialogComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectFuelStationDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
