import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditPartConsumptionBottomSheetComponent } from './edit-part-consumption-bottom-sheet.component';

describe('VehicleBottomSheetComponent', () => {
	let component: EditPartConsumptionBottomSheetComponent;
	let fixture: ComponentFixture<EditPartConsumptionBottomSheetComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			declarations: [EditPartConsumptionBottomSheetComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(EditPartConsumptionBottomSheetComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
