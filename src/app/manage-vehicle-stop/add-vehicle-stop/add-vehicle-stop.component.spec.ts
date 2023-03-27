import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddVehicleStopComponent } from './add-vehicle-stop.component';

describe('ManageVehicleStopComponent', () => {
	let component: AddVehicleStopComponent;
	let fixture: ComponentFixture<AddVehicleStopComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			declarations: [AddVehicleStopComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(AddVehicleStopComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
