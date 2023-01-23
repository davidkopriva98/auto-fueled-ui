import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddStopConsumptionBottomSheetComponent } from './add-stop-consumption-bottom-sheet.component';

describe('VehicleBottomSheetComponent', () => {
	let component: AddStopConsumptionBottomSheetComponent;
	let fixture: ComponentFixture<AddStopConsumptionBottomSheetComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			declarations: [AddStopConsumptionBottomSheetComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(AddStopConsumptionBottomSheetComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
