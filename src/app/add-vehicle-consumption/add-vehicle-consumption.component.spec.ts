import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddVehicleConsumptionComponent } from './add-vehicle-consumption.component';

describe('ManageVehicleFuelComponent', () => {
	let component: AddVehicleConsumptionComponent;
	let fixture: ComponentFixture<AddVehicleConsumptionComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			declarations: [AddVehicleConsumptionComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(AddVehicleConsumptionComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
