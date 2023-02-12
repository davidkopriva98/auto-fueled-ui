import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditVehicleStopsComponent } from './edit-vehicle-stops.component';

describe('EditVehicleConsumptionStopsComponent', () => {
	let component: EditVehicleStopsComponent;
	let fixture: ComponentFixture<EditVehicleStopsComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			declarations: [EditVehicleStopsComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(EditVehicleStopsComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
