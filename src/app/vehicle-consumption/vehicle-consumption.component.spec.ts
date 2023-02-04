import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleConsumptionComponent } from './vehicle-consumption.component';

describe('VehicleFuelComponent', () => {
	let component: VehicleConsumptionComponent;
	let fixture: ComponentFixture<VehicleConsumptionComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			declarations: [VehicleConsumptionComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(VehicleConsumptionComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
