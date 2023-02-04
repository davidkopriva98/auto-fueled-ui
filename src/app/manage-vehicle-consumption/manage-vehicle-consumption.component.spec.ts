import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageVehicleConsumptionComponent } from './manage-vehicle-consumption.component';

describe('ManageVehicleFuelComponent', () => {
	let component: ManageVehicleConsumptionComponent;
	let fixture: ComponentFixture<ManageVehicleConsumptionComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			declarations: [ManageVehicleConsumptionComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(ManageVehicleConsumptionComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
